import { and, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { blockedCompanies, candidateProfiles, experiences, companies, talentItems, talentLists, users } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

/**
 * Busca ativa: só quem está aberto ou procurando, sem quem bloqueou a empresa
 * e sem quem trabalha hoje nela (pelo ID da empresa no LinkedIn).
 */
export async function searchCandidates(database: unknown, companyId: string) {
  const db = database as Db;
  const [co] = await db.select().from(companies).where(eq(companies.id, companyId));
  if (!co) return [];
  const open = await db
    .select({ id: users.id, name: users.name, headline: candidateProfiles.headline, status: candidateProfiles.status })
    .from(candidateProfiles)
    .innerJoin(users, eq(users.id, candidateProfiles.userId));
  const out = [];
  for (const c of open) {
    if (c.status === "closed") continue;
    const [blocked] = await db
      .select({ id: blockedCompanies.id })
      .from(blockedCompanies)
      .where(and(eq(blockedCompanies.userId, c.id), eq(blockedCompanies.companyId, companyId)));
    if (blocked) continue;
    const exps = await db.select().from(experiences).where(eq(experiences.userId, c.id));
    const works = exps.some(
      (e) => e.endDate === null && ((co.linkedinUrn && e.companyUrn === co.linkedinUrn) || e.companyName.trim().toLowerCase() === co.name.trim().toLowerCase()),
    );
    if (!works) out.push(c);
  }
  return out;
}

export async function saveTalent(database: unknown, companyId: string, listName: string, candidateId: string) {
  const db = database as Db;
  let [list] = await db
    .select()
    .from(talentLists)
    .where(and(eq(talentLists.companyId, companyId), eq(talentLists.name, listName)));
  if (!list) [list] = await db.insert(talentLists).values({ companyId, name: listName }).returning();
  await db.insert(talentItems).values({ listId: list.id, candidateId }).onConflictDoNothing();
  return list.id;
}
