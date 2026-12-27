import { ineligibleForCompany } from "@/referrals/eligibility";
import { and, count, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import {
  applicationReferrals,
  jobExtras,
  applications,
  blockedCompanies,
  companies,
  jobs,
  referrals,
  users,
} from "@/db/schema";
import { notifyCompany } from "@/companies/notify";

type Db = NodePgDatabase<Record<string, unknown>>;

export const PLAN_LIMITS: Record<string, { jobs: number; team: number }> = {
  free: { jobs: 5, team: 5 },
  growth: { jobs: 25, team: 15 },
  scale: { jobs: 100, team: Number.POSITIVE_INFINITY },
  custom: { jobs: Number.POSITIVE_INFINITY, team: Number.POSITIVE_INFINITY },
};

export type PublishResult =
  | { ok: true }
  | { ok: false; reason: "not_found" | "company_not_approved" | "plan_limit" };

/** Só empresa aprovada publica, e dentro do limite de vagas abertas do plano. */
export async function publishJob(database: unknown, jobId: string): Promise<PublishResult> {
  const db = database as Db;
  const [j] = await db.select().from(jobs).where(eq(jobs.id, jobId));
  if (!j) return { ok: false, reason: "not_found" };
  const [c] = await db.select().from(companies).where(eq(companies.id, j.companyId));
  if (!c || c.status !== "approved") return { ok: false, reason: "company_not_approved" };
  if (j.status !== "open") {
    const [{ n }] = await db
      .select({ n: count() })
      .from(jobs)
      .where(and(eq(jobs.companyId, c.id), eq(jobs.status, "open")));
    const limit = (PLAN_LIMITS[c.plan] ?? PLAN_LIMITS.free).jobs;
    if (n >= limit) return { ok: false, reason: "plan_limit" };
  }
  await db.update(jobs).set({ status: "open" }).where(eq(jobs.id, jobId));
  return { ok: true };
}

export type ApplyResult =
  | { ok: true; applicationId: string }
  | {
      ok: false;
      reason: "job_closed" | "missing_extra" | "blocked_company" | "no_referral" | "too_many_referrals" | "invalid_referral" | "already_applied";
    };

/**
 * Candidatura. Regra de produto: só se candidata quem tem pelo menos uma
 * indicação aceita no perfil, e leva de 1 a 3 em destaque.
 */
export async function applyToJob(
  database: unknown,
  candidateId: string,
  jobId: string,
  referralIds: string[],
  coverText?: string,
  extraAnswers: Record<string, string> = {},
): Promise<ApplyResult> {
  const db = database as Db;
  const [j] = await db.select().from(jobs).where(eq(jobs.id, jobId));
  if (!j || j.status !== "open") return { ok: false, reason: "job_closed" };

  const [block] = await db
    .select({ id: blockedCompanies.id })
    .from(blockedCompanies)
    .where(and(eq(blockedCompanies.userId, candidateId), eq(blockedCompanies.companyId, j.companyId)));
  if (block) return { ok: false, reason: "blocked_company" };

  const [dup] = await db
    .select({ id: applications.id })
    .from(applications)
    .where(and(eq(applications.jobId, jobId), eq(applications.candidateId, candidateId)));
  if (dup) return { ok: false, reason: "already_applied" };

  let mine = await db
    .select({ id: referrals.id, referrerId: referrals.referrerId })
    .from(referrals)
    .where(and(eq(referrals.refereeId, candidateId), eq(referrals.status, "accepted")));
  const blockedRefs = await ineligibleForCompany(db, j.companyId, candidateId, mine);
  mine = mine.filter((m) => !blockedRefs.has(m.id));
  if (mine.length === 0) return { ok: false, reason: "no_referral" };

  const picked = [...new Set(referralIds)];
  if (picked.length === 0) return { ok: false, reason: "no_referral" };
  if (picked.length > 3) return { ok: false, reason: "too_many_referrals" };
  const mineIds = new Set(mine.map((m) => m.id));
  if (!picked.every((id) => mineIds.has(id))) return { ok: false, reason: "invalid_referral" };

  const extras = await db.select().from(jobExtras).where(eq(jobExtras.jobId, jobId));
  if (extras.some((e) => e.required && !extraAnswers[e.id]?.trim())) return { ok: false, reason: "missing_extra" };
  const clean = Object.fromEntries(extras.filter((e) => extraAnswers[e.id]?.trim()).map((e) => [e.id, extraAnswers[e.id].trim()]));

  const [a] = await db
    .insert(applications)
    .values({ jobId, candidateId, coverText: coverText?.trim() || null, extraAnswers: clean })
    .returning({ id: applications.id });
  await db
    .insert(applicationReferrals)
    .values(picked.map((referralId) => ({ applicationId: a.id, referralId })));
  const [cand] = await db.select({ name: users.name }).from(users).where(eq(users.id, candidateId));
  await notifyCompany(db, j.companyId, { type: "application_new", title: "Nova candidatura", subtitle: `${cand?.name ?? "Alguém"} · ${j.title}`, href: `/empresa?c=${a.id}` });
  return { ok: true, applicationId: a.id };
}

