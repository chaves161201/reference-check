import { and, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { blockedCompanies, candidateProfiles, companies } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

export interface Preferences {
  workModels: string[];
  countries: string[];
  interestRoles: string[];
  salaryExpectation: number | null;
}

const MODELS = new Set(["remote", "hybrid", "onsite"]);
const COUNTRIES = new Set(["BR", "PT", "MX"]);

/** Só aceita valores conhecidos. Salário é opcional e só visível pra empresas se o candidato deixar. */
export async function savePreferences(database: unknown, userId: string, p: Partial<Preferences>) {
  const db = database as Db;
  const set: Record<string, unknown> = {};
  if (p.workModels) set.workModels = p.workModels.filter((m) => MODELS.has(m));
  if (p.countries) set.countries = p.countries.filter((c) => COUNTRIES.has(c));
  if (p.interestRoles) set.interestRoles = [...new Set(p.interestRoles.map((r) => r.trim()).filter(Boolean))].slice(0, 20);
  if (p.salaryExpectation !== undefined)
    set.salaryExpectation = p.salaryExpectation && p.salaryExpectation > 0 ? Math.round(p.salaryExpectation) : null;
  if (Object.keys(set).length)
    await db.update(candidateProfiles).set(set).where(eq(candidateProfiles.userId, userId));
}

export async function getPreferences(database: unknown, userId: string) {
  const db = database as Db;
  const [p] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, userId));
  const blocked = await db
    .select({ id: blockedCompanies.companyId, name: companies.name, origin: blockedCompanies.origin })
    .from(blockedCompanies)
    .innerJoin(companies, eq(companies.id, blockedCompanies.companyId))
    .where(eq(blockedCompanies.userId, userId));
  return {
    workModels: p?.workModels ?? [],
    countries: p?.countries ?? [],
    interestRoles: p?.interestRoles ?? [],
    salaryExpectation: p?.salaryExpectation ?? null,
    blocked,
  };
}

export async function blockCompanyByName(database: unknown, userId: string, name: string) {
  const db = database as Db;
  const [c] = await db.select().from(companies).where(eq(companies.name, name.trim()));
  if (!c) return "not_found" as const;
  await db.insert(blockedCompanies).values({ userId, companyId: c.id, origin: "manual" }).onConflictDoNothing();
  return "ok" as const;
}

/** Bloqueio automático (empresa atual) não se remove na mão: ele sai quando você sai da empresa. */
export async function unblockCompany(database: unknown, userId: string, companyId: string) {
  const db = database as Db;
  const [b] = await db
    .select()
    .from(blockedCompanies)
    .where(and(eq(blockedCompanies.userId, userId), eq(blockedCompanies.companyId, companyId)));
  if (!b) return "not_found" as const;
  if (b.origin === "auto") return "auto_locked" as const;
  await db.delete(blockedCompanies).where(and(eq(blockedCompanies.userId, userId), eq(blockedCompanies.companyId, companyId)));
  return "ok" as const;
}
