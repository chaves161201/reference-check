import { and, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { notifications, referrals, users } from "@/db/schema";
import { applyScore } from "./apply-score";
import { gradeWithClaude, type TextGrader } from "./grade-text";

type Db = NodePgDatabase<Record<string, unknown>>;

/** O indicado aceita ou recusa antes da indicação ir pras empresas. */
export async function respondToReferral(
  database: unknown,
  refereeId: string,
  referralId: string,
  accept: boolean,
  grade: TextGrader = gradeWithClaude,
): Promise<"ok" | "not_found" | "expired" | "already_answered"> {
  const db = database as Db;
  const [r] = await db
    .select()
    .from(referrals)
    .where(and(eq(referrals.id, referralId), eq(referrals.refereeId, refereeId)));
  if (!r) return "not_found";
  if (r.status !== "pending_acceptance" && r.status !== "expired")
    return "already_answered";
  if (r.status === "expired" || (r.expiresAt && r.expiresAt < new Date())) {
    await db.update(referrals).set({ status: "expired" }).where(eq(referrals.id, r.id));
    return "expired";
  }
  await db
    .update(referrals)
    .set({ status: accept ? "accepted" : "declined" })
    .where(eq(referrals.id, r.id));
  if (accept) await applyScore(db, r.id, grade);
  const [referee] = await db.select().from(users).where(eq(users.id, refereeId));
  await db.insert(notifications).values({
    userId: r.referrerId,
    type: accept ? "referral_accepted" : "referral_declined",
    title: `${referee?.name ?? "A pessoa"} ${accept ? "aceitou" : "recusou"} sua indicação`,
    href: "/perfil#indicacoes",
  });
  return "ok";
}
