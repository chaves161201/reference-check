import { and, eq, inArray } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { applicationReferrals, applications, referrals } from "@/db/schema";
import { relationFromMonths } from "./apply-score";
import { credibilityScore, type ReferrerStats } from "./score";

type Db = NodePgDatabase<Record<string, unknown>>;

export interface ReferrerSummary {
  stats: ReferrerStats;
  given: number;
  accepted: number;
  reachedInterview: number;
}

/** Histórico de quem indica: quantas fez, quantas foram aceitas e quantas chegaram a entrevista. */
export async function referrerSummary(database: unknown, userId: string): Promise<ReferrerSummary> {
  const db = database as Db;
  const mine = await db.select().from(referrals).where(eq(referrals.referrerId, userId));
  const acceptedRows = mine.filter((r) => r.status === "accepted");
  let reached = 0;
  if (acceptedRows.length) {
    const rows = await db
      .selectDistinct({ id: applicationReferrals.referralId })
      .from(applicationReferrals)
      .innerJoin(applications, eq(applications.id, applicationReferrals.applicationId))
      .where(and(inArray(applicationReferrals.referralId, acceptedRows.map((r) => r.id)), inArray(applications.stage, ["interview", "offer", "hired"])));
    reached = rows.length;
  }
  const relation = mine.length ? mine.reduce((s, r) => s + relationFromMonths(r.togetherMonths), 0) / mine.length : 0;
  return {
    given: mine.length,
    accepted: acceptedRows.length,
    reachedInterview: reached,
    stats: { relationStrength: relation, invitesSent: mine.length, invitesAccepted: acceptedRows.length, reachedInterview: reached, consistency: 1 },
  };
}

/** Credibilidade como indicador (0 a 100). Nulo se a pessoa nunca indicou ninguém. */
export async function referrerCredibility(database: unknown, userId: string) {
  const s = await referrerSummary(database, userId);
  return s.given === 0 ? null : { score: credibilityScore(s.stats), given: s.given, accepted: s.accepted, reachedInterview: s.reachedInterview };
}
