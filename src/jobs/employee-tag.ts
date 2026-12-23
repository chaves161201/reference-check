import { eq, inArray } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { applicationReferrals, applications, companies, experiences, jobs, referrals } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

/**
 * Candidaturas cujo indicador em destaque trabalha hoje na empresa da vaga.
 * Devolve o conjunto de ids das candidaturas com a tag "Indicado por funcionário".
 */
export async function employeeReferredApplications(database: unknown, companyId: string): Promise<Set<string>> {
  const db = database as Db;
  const [co] = await db.select().from(companies).where(eq(companies.id, companyId));
  if (!co) return new Set();
  const apps = await db
    .select({ appId: applications.id, referrerId: referrals.referrerId })
    .from(applications)
    .innerJoin(jobs, eq(jobs.id, applications.jobId))
    .innerJoin(applicationReferrals, eq(applicationReferrals.applicationId, applications.id))
    .innerJoin(referrals, eq(referrals.id, applicationReferrals.referralId))
    .where(eq(jobs.companyId, companyId));
  if (!apps.length) return new Set();
  const refIds = [...new Set(apps.map((a) => a.referrerId))];
  const exps = await db.select().from(experiences).where(inArray(experiences.userId, refIds));
  const works = new Set(
    exps
      .filter((e) => e.endDate === null && ((co.linkedinUrn && e.companyUrn === co.linkedinUrn) || e.companyName.trim().toLowerCase() === co.name.trim().toLowerCase()))
      .map((e) => e.userId),
  );
  return new Set(apps.filter((a) => works.has(a.referrerId)).map((a) => a.appId));
}
