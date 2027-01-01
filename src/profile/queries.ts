import { desc, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { applications, candidateProfiles, companies, contactRequests, experiences, interviewOffers, jobs, referralRequests, referrals, users } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

export interface ProfileData {
  name: string;
  photoUrl: string | null;
  linkedinUrl: string | null;
  headline: string | null;
  links: { kind: string; url: string }[];
  syncedAt: Date | null;
  experiences: { id: string; edited: boolean; company: string; urn: string | null; title: string; start: string | null; end: string | null; location: string | null; description: string | null }[];
  received: { id: string; from: string; relation: string; body: string; status: string }[];
  given: { id: string; to: string; relation: string; body: string; status: string }[];
  applications: {
    id: string; job: string; company: string; stage: string;
    offer: { id: string; slots: Date[]; chosen: Date | null } | null;
  }[];
  contacts?: { id: string; company: string; candidate: string; status: string }[];
  requests: { id: string; direction: "sent" | "received"; other: string; status: string; message: string | null }[];
}

/** Atual primeiro, depois por início mais recente (não depende da ordem física no banco). */
export function byRecent(a: { startDate: string | null; endDate: string | null }, b: { startDate: string | null; endDate: string | null }) {
  const cur = (x: { endDate: string | null }) => (x.endDate === null ? 1 : 0);
  if (cur(a) !== cur(b)) return cur(b) - cur(a);
  return (b.startDate ?? "").localeCompare(a.startDate ?? "");
}

export async function getProfileData(database: unknown, userId: string): Promise<ProfileData | null> {
  const db = database as Db;
  const [u] = await db.select().from(users).where(eq(users.id, userId));
  if (!u) return null;
  const [p] = await db.select().from(candidateProfiles).where(eq(candidateProfiles.userId, userId));
  const exps = await db.select().from(experiences).where(eq(experiences.userId, userId));
  const recv = await db
    .select({
      id: referrals.id,
      from: users.name,
      relation: referrals.relation,
      body: referrals.body,
      status: referrals.status,
    })
    .from(referrals)
    .innerJoin(users, eq(users.id, referrals.referrerId))
    .where(eq(referrals.refereeId, userId))
    .orderBy(desc(referrals.createdAt));
  const given = await db
    .select({ id: referrals.id, to: users.name, relation: referrals.relation, body: referrals.body, status: referrals.status })
    .from(referrals)
    .innerJoin(users, eq(users.id, referrals.refereeId))
    .where(eq(referrals.referrerId, userId))
    .orderBy(desc(referrals.createdAt));
  const apps = await db
    .select({ id: applications.id, stage: applications.stage, job: jobs.title, company: companies.name })
    .from(applications)
    .innerJoin(jobs, eq(jobs.id, applications.jobId))
    .innerJoin(companies, eq(companies.id, jobs.companyId))
    .where(eq(applications.candidateId, userId))
    .orderBy(desc(applications.createdAt));
  const appsOut: ProfileData["applications"] = [];
  for (const a of apps) {
    const [o] = await db.select().from(interviewOffers).where(eq(interviewOffers.applicationId, a.id)).orderBy(desc(interviewOffers.createdAt)).limit(1);
    appsOut.push({ ...a, offer: o ? { id: o.id, slots: o.slots, chosen: o.chosen } : null });
  }
  const sent = await db
    .select({ id: referralRequests.id, other: users.name, status: referralRequests.status, message: referralRequests.message })
    .from(referralRequests)
    .innerJoin(users, eq(users.id, referralRequests.targetId))
    .where(eq(referralRequests.requesterId, userId));
  const got = await db
    .select({ id: referralRequests.id, other: users.name, status: referralRequests.status, message: referralRequests.message })
    .from(referralRequests)
    .innerJoin(users, eq(users.id, referralRequests.requesterId))
    .where(eq(referralRequests.targetId, userId));
  const contacts = await db
    .select({ id: contactRequests.id, status: contactRequests.status, company: companies.name, candidateId: applications.candidateId })
    .from(contactRequests)
    .innerJoin(companies, eq(companies.id, contactRequests.companyId))
    .innerJoin(applications, eq(applications.id, contactRequests.applicationId))
    .where(eq(contactRequests.referrerId, userId))
    .orderBy(desc(contactRequests.createdAt));
  const candNames = new Map<string, string>();
  for (const c of contacts) {
    if (!candNames.has(c.candidateId)) {
      const [cu] = await db.select({ name: users.name }).from(users).where(eq(users.id, c.candidateId));
      candNames.set(c.candidateId, cu?.name ?? "");
    }
  }
  return {
    name: u.name,
    photoUrl: u.photoUrl,
    linkedinUrl: u.linkedinUrl,
    headline: p?.headline ?? null,
    links: p?.links ?? [],
    syncedAt: p?.syncedAt ?? null,
    experiences: [...exps].sort(byRecent).map((e) => ({ id: e.id, edited: e.edited, company: e.companyName, urn: e.companyUrn, title: e.title, start: e.startDate, end: e.endDate, location: e.location, description: e.description })),
    received: recv,
    given,
    applications: appsOut,
    contacts: contacts.map((c) => ({ id: c.id, company: c.company, candidate: candNames.get(c.candidateId) ?? "", status: c.status })),
    requests: [
      ...sent.map((r) => ({ ...r, direction: "sent" as const })),
      ...got.map((r) => ({ ...r, direction: "received" as const })),
    ],
  };
}
