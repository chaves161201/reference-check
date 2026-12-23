import { and, desc, eq, ilike, inArray, notInArray, or } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { blockedCompanies, companies, jobs } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

export interface FeedFilters {
  q?: string;
  workModel?: string[];
  country?: string[];
  companyIds?: string[];
  exclusiveOnly?: boolean;
}

/** Vagas abertas de empresas aprovadas, sem as empresas que o candidato bloqueou. Mais recentes primeiro. */
export async function listFeed(database: unknown, userId: string | null, f: FeedFilters = {}) {
  const db = database as Db;
  const blocked = userId
    ? (await db.select({ id: blockedCompanies.companyId }).from(blockedCompanies).where(eq(blockedCompanies.userId, userId))).map((b) => b.id)
    : [];
  const where = [eq(jobs.status, "open"), eq(companies.status, "approved")];
  if (blocked.length) where.push(notInArray(jobs.companyId, blocked));
  if (f.workModel?.length) where.push(inArray(jobs.workModel, f.workModel));
  if (f.country?.length) where.push(inArray(jobs.country, f.country));
  if (f.companyIds?.length) where.push(inArray(jobs.companyId, f.companyIds));
  if (f.exclusiveOnly) where.push(eq(jobs.exclusive, true));
  if (f.q?.trim()) {
    const like = `%${f.q.trim().replace(/[%_]/g, "")}%`;
    where.push(or(ilike(jobs.title, like), ilike(companies.name, like))!);
  }
  return db
    .select({
      id: jobs.id,
      title: jobs.title,
      workModel: jobs.workModel,
      city: jobs.city,
      country: jobs.country,
      exclusive: jobs.exclusive,
      role: jobs.role,
      salaryMin: jobs.salaryMin,
      salaryMax: jobs.salaryMax,
      companyId: jobs.companyId,
      companyName: companies.name,
      companySlug: companies.slug,
      createdAt: jobs.createdAt,
    })
    .from(jobs)
    .innerJoin(companies, eq(companies.id, jobs.companyId))
    .where(and(...where))
    .orderBy(desc(jobs.createdAt));
}

/** Busca de empresas: devolve as que existem, ou nenhuma (a tela mostra "ainda não usa a plataforma"). */
export async function searchCompanies(database: unknown, q: string) {
  const db = database as Db;
  const like = `%${q.trim().replace(/[%_]/g, "")}%`;
  return db
    .select({ id: companies.id, name: companies.name, slug: companies.slug, logoUrl: companies.logoUrl })
    .from(companies)
    .where(and(eq(companies.status, "approved"), ilike(companies.name, like)))
    .limit(20);
}

