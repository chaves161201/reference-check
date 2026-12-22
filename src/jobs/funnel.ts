import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { applications, jobs, notifications, companies } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;
type Stage = "new" | "review" | "interview" | "offer" | "hired" | "rejected";

const STAGE_TITLE: Record<Stage, string> = {
  new: "Candidatura recebida",
  review: "Sua candidatura está em análise",
  interview: "A empresa quer conversar com você",
  offer: "Você recebeu uma proposta",
  hired: "Você foi contratado",
  rejected: "A empresa encerrou o processo",
};

export type MoveResult = "ok" | "not_found" | "reason_required";

/**
 * Move a candidatura no funil e avisa o candidato.
 * Recusa exige motivo e mensagem (regra de produto).
 */
export async function moveApplication(
  database: unknown,
  applicationId: string,
  stage: Stage,
  rejection?: { reason: string; message: string },
): Promise<MoveResult> {
  const db = database as Db;
  const [a] = await db.select().from(applications).where(eq(applications.id, applicationId));
  if (!a) return "not_found";
  if (stage === "rejected" && (!rejection?.reason.trim() || !rejection.message.trim())) return "reason_required";
  await db.update(applications).set({ stage }).where(eq(applications.id, applicationId));
  const [j] = await db.select().from(jobs).where(eq(jobs.id, a.jobId));
  const [c] = j ? await db.select().from(companies).where(eq(companies.id, j.companyId)) : [];
  await db.insert(notifications).values({
    userId: a.candidateId,
    type: `application_${stage}`,
    title: STAGE_TITLE[stage],
    subtitle: [c?.name, j?.title].filter(Boolean).join(" · "),
    href: "/perfil?aba=candidaturas",
  });
  return "ok";
}
