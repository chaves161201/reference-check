import { and, eq, inArray, isNull, or } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { companies, experiences, referrals, users } from "@/db/schema";
import { isSameCompany } from "@/lib/company-match";

type Db = NodePgDatabase<Record<string, unknown>>;
export type Friend = { id: string; name: string; photoUrl: string | null };

/** Logo de cada empresa e, por empresa, até 3 pessoas ligadas a você por indicação que trabalham lá hoje. */
export async function cardExtras(database: unknown, userId: string, companyIds: string[]) {
  const db = database as Db;
  const logos = new Map<string, string | null>();
  const friends = new Map<string, Friend[]>();
  if (!companyIds.length) return { logos, friends };
  const cs = await db.select().from(companies).where(inArray(companies.id, companyIds));
  for (const c of cs) logos.set(c.id, c.logoUrl);

  const links = await db
    .select({ a: referrals.referrerId, b: referrals.refereeId })
    .from(referrals)
    .where(and(or(eq(referrals.referrerId, userId), eq(referrals.refereeId, userId)), eq(referrals.status, "accepted")));
  const peopleIds = [...new Set(links.map((l) => (l.a === userId ? l.b : l.a)))];
  if (!peopleIds.length) return { logos, friends };
  const people = await db.select({ id: users.id, name: users.name, photoUrl: users.photoUrl }).from(users).where(inArray(users.id, peopleIds));
  const exps = await db
    .select()
    .from(experiences)
    .where(and(inArray(experiences.userId, peopleIds), isNull(experiences.endDate)));
  for (const c of cs) {
    const list: Friend[] = [];
    for (const p of people) {
      const works = exps.some(
        (e) => e.userId === p.id && isSameCompany({ urn: e.companyUrn ?? "", name: e.companyName }, { urn: c.linkedinUrn ?? "", name: c.name }) === true,
      );
      if (works) list.push(p);
      if (list.length === 3) break;
    }
    if (list.length) friends.set(c.id, list);
  }
  return { logos, friends };
}
