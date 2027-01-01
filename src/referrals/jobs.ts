import { and, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { referralJobs, referrals } from "@/db/schema";
import { listFeed } from "@/jobs/feed";
import { ineligibleForCompany } from "./eligibility";

type Db = NodePgDatabase<Record<string, unknown>>;

/** Vagas abertas que fazem sentido pra essa indicação (RN-001: fora a empresa onde os dois trabalham hoje). */
export async function jobsForReferral(database: unknown, referralId: string, referrerId: string, limit = 24) {
  const db = database as Db;
  const [ref] = await db.select().from(referrals).where(and(eq(referrals.id, referralId), eq(referrals.referrerId, referrerId)));
  if (!ref) return null;
  const feed = await listFeed(db, referrerId);
  const blockedCompany = new Map<string, boolean>();
  const out = [];
  for (const j of feed) {
    if (!blockedCompany.has(j.companyId)) {
      const bad = await ineligibleForCompany(db, j.companyId, ref.refereeId, [{ id: ref.id, referrerId }]);
      blockedCompany.set(j.companyId, bad.has(ref.id));
    }
    if (!blockedCompany.get(j.companyId)) out.push(j);
    if (out.length >= limit) break;
  }
  const picked = await db.select({ jobId: referralJobs.jobId }).from(referralJobs).where(eq(referralJobs.referralId, referralId));
  return { refereeId: ref.refereeId, jobs: out, picked: new Set(picked.map((p) => p.jobId)) };
}

/** Marca ou desmarca a vaga na indicação. Só o autor mexe. Devolve o estado novo, ou null se não é dele. */
export async function toggleReferralJob(database: unknown, referralId: string, referrerId: string, jobId: string, on?: boolean) {
  const db = database as Db;
  const [ref] = await db.select({ id: referrals.id }).from(referrals).where(and(eq(referrals.id, referralId), eq(referrals.referrerId, referrerId)));
  if (!ref) return null;
  const [has] = await db.select().from(referralJobs).where(and(eq(referralJobs.referralId, referralId), eq(referralJobs.jobId, jobId)));
  const want = on ?? !has;
  if (want && !has) await db.insert(referralJobs).values({ referralId, jobId }).onConflictDoNothing();
  if (!want && has) await db.delete(referralJobs).where(and(eq(referralJobs.referralId, referralId), eq(referralJobs.jobId, jobId)));
  return want;
}
