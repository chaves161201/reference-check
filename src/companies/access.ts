import { and, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { companies, companyMembers } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

/** Empresa do usuário (primeira da lista), com o papel dele. */
export async function myCompany(database: unknown, userId: string) {
  const db = database as Db;
  const [row] = await db
    .select({ company: companies, role: companyMembers.role })
    .from(companyMembers)
    .innerJoin(companies, eq(companies.id, companyMembers.companyId))
    .where(eq(companyMembers.userId, userId))
    .limit(1);
  return row ?? null;
}

export async function isMemberOf(database: unknown, userId: string, companyId: string) {
  const db = database as Db;
  const [m] = await db
    .select({ id: companyMembers.id })
    .from(companyMembers)
    .where(and(eq(companyMembers.userId, userId), eq(companyMembers.companyId, companyId)));
  return !!m;
}
