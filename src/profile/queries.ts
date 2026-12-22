import { desc, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { candidateProfiles, experiences, referrals, users } from "@/db/schema";
import { strength } from "@/referrals/score";

type Db = NodePgDatabase<Record<string, unknown>>;

export interface ProfileData {
  name: string;
  photoUrl: string | null;
  linkedinUrl: string | null;
  headline: string | null;
  status: "closed" | "open" | "looking";
  statusText: string | null;
  syncedAt: Date | null;
  experiences: { company: string; title: string; start: string | null; end: string | null }[];
  received: { id: string; from: string; relation: string; body: string; status: string; score: number | null }[];
  strength: number | null;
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
      score: referrals.score,
    })
    .from(referrals)
    .innerJoin(users, eq(users.id, referrals.referrerId))
    .where(eq(referrals.refereeId, userId))
    .orderBy(desc(referrals.createdAt));
  const accepted = recv.filter((r) => r.status === "accepted" && r.score !== null).map((r) => r.score as number);
  return {
    name: u.name,
    photoUrl: u.photoUrl,
    linkedinUrl: u.linkedinUrl,
    headline: p?.headline ?? null,
    status: p?.status ?? "closed",
    statusText: p?.statusText ?? null,
    syncedAt: p?.syncedAt ?? null,
    experiences: exps.map((e) => ({ company: e.companyName, title: e.title, start: e.startDate, end: e.endDate })),
    received: recv,
    strength: strength(accepted),
  };
}
