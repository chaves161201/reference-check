import { eq, inArray } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { companies, experiences } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

/**
 * RN-001 (versão de 23/12): colega atual pode indicar, mas a indicação não vale pra vagas
 * da empresa onde o indicador trabalha hoje junto com o candidato. Se não dá pra saber onde
 * o candidato trabalha hoje (perfil sem experiências), a indicação de quem trabalha na empresa
 * da vaga também não vale.
 * Devolve os ids das indicações que NÃO podem ser usadas nessa vaga.
 */
export async function ineligibleForCompany(
  database: unknown,
  companyId: string,
  candidateId: string,
  refs: { id: string; referrerId: string }[],
): Promise<Set<string>> {
  const db = database as Db;
  if (!refs.length) return new Set();
  const [co] = await db.select().from(companies).where(eq(companies.id, companyId));
  if (!co) return new Set();
  const works = (urn: string | null, name: string) =>
    (!!co.linkedinUrn && urn === co.linkedinUrn) || name.trim().toLowerCase() === co.name.trim().toLowerCase();

  const ids = [...new Set([candidateId, ...refs.map((r) => r.referrerId)])];
  const exps = await db.select().from(experiences).where(inArray(experiences.userId, ids));
  const known = new Set(exps.map((e) => e.userId));
  const current = new Set(exps.filter((e) => e.endDate === null && works(e.companyUrn, e.companyName)).map((e) => e.userId));

  const candidateThere = current.has(candidateId) || !known.has(candidateId);
  return new Set(refs.filter((r) => current.has(r.referrerId) && candidateThere).map((r) => r.id));
}
