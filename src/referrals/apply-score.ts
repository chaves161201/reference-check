import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { referrals } from "@/db/schema";
import { RUBRIC_VERSION, type TextGrader } from "./grade-text";
import { credibilityScore, referralScore } from "./score";

type Db = NodePgDatabase<Record<string, unknown>>;

/** v0: força da relação a partir do tempo juntos (50 a 95). Vira o motor de relação depois. */
export function relationFromMonths(months: number | null): number {
  const m = Math.min(Math.max(months ?? 12, 0), 36);
  return Math.round(50 + (m / 36) * 45);
}

/**
 * Calcula e grava o score. Sem nota de IA (chave ausente ou falha), o texto vale
 * 50 e rubric_version fica nulo, marcando a indicação pra recálculo.
 */
export async function applyScore(database: unknown, referralId: string, grade: TextGrader) {
  const db = database as Db;
  const [r] = await db.select().from(referrals).where(eq(referrals.id, referralId));
  if (!r) return null;
  const credibility = credibilityScore({
    relationStrength: relationFromMonths(r.togetherMonths),
    invitesSent: 0,
    invitesAccepted: 0,
    reachedInterview: 0,
    consistency: 1,
  });
  const graded = await grade(r.body).catch(() => null);
  const text = graded ?? 50;
  const score = referralScore(credibility, text);
  await db
    .update(referrals)
    .set({
      credibilityScore: credibility,
      textScore: text,
      score,
      rubricVersion: graded === null ? null : RUBRIC_VERSION,
    })
    .where(eq(referrals.id, referralId));
  return { credibility, text, score };
}
