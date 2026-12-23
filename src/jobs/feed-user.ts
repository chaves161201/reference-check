import { and, desc, eq, inArray, or } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { companies, follows, jobs, referrals, savedJobs, users } from "@/db/schema";
import { listFeed, type FeedFilters } from "./feed";
import { normRole, roleMatches } from "./roles";

type Db = NodePgDatabase<Record<string, unknown>>;

export async function toggleSaved(database: unknown, userId: string, jobId: string) {
  const db = database as Db;
  const [has] = await db.select().from(savedJobs).where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId)));
  if (has) {
    await db.delete(savedJobs).where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId)));
    return false;
  }
  await db.insert(savedJobs).values({ userId, jobId });
  return true;
}

export async function toggleFollow(database: unknown, userId: string, kind: "company" | "company_ext" | "role", ref: string) {
  const db = database as Db;
  const r = ref.trim();
  if (!r) return false;
  const cond = and(eq(follows.userId, userId), eq(follows.kind, kind), eq(follows.ref, r));
  const [has] = await db.select().from(follows).where(cond);
  if (has) {
    await db.delete(follows).where(cond);
    return false;
  }
  await db.insert(follows).values({ userId, kind, ref: r });
  return true;
}

export async function myFollows(database: unknown, userId: string) {
  const db = database as Db;
  const rows = await db.select().from(follows).where(eq(follows.userId, userId));
  const companyIds = rows.filter((r) => r.kind === "company").map((r) => r.ref);
  const cos = companyIds.length
    ? await db.select({ id: companies.id, name: companies.name }).from(companies).where(inArray(companies.id, companyIds))
    : [];
  // empresas seguidas pelo nome, que ainda não estavam na plataforma: se entraram, viram empresa de verdade
  const ext = rows.filter((r) => r.kind === "company_ext").map((r) => r.ref);
  const approved = ext.length ? await db.select({ id: companies.id, name: companies.name }).from(companies).where(eq(companies.status, "approved")) : [];
  const byName = new Map(approved.map((c) => [normRole(c.name), c]));
  const joined = ext.map((n) => byName.get(normRole(n))).filter((c): c is { id: string; name: string } => !!c);
  const waiting = ext.filter((n) => !byName.has(normRole(n)));
  const all = [...cos, ...joined.filter((j) => !cos.some((c) => c.id === j.id))];
  return { companies: all, waiting, roles: rows.filter((r) => r.kind === "role").map((r) => r.ref) };
}

export type FeedTab = "tudo" | "salvas" | "ind";

export interface FeedParams extends FeedFilters {
  roles?: string[];
}

/**
 * Abas do feed. Tudo: vagas das empresas e cargos que a pessoa segue (se não segue nada, todas).
 * Salvas: as vagas salvas. Indicações: só as que ela fez ou que fizeram dela, nunca de terceiros.
 */
export async function feedFor(database: unknown, userId: string, tab: FeedTab, f: FeedParams = {}) {
  const db = database as Db;
  if (tab === "ind") {
    const rows = await db
      .select({
        id: referrals.id,
        referrerId: referrals.referrerId,
        refereeId: referrals.refereeId,
        status: referrals.status,
        relation: referrals.relation,
        body: referrals.body,
        createdAt: referrals.createdAt,
      })
      .from(referrals)
      .where(or(eq(referrals.referrerId, userId), eq(referrals.refereeId, userId)))
      .orderBy(desc(referrals.createdAt));
    const ids = [...new Set(rows.flatMap((r) => [r.referrerId, r.refereeId]))];
    const names = ids.length ? await db.select({ id: users.id, name: users.name }).from(users).where(inArray(users.id, ids)) : [];
    const nm = new Map(names.map((n) => [n.id, n.name]));
    return {
      kind: "ind" as const,
      items: rows.map((r) => ({
        id: r.id,
        mine: r.referrerId === userId,
        other: nm.get(r.referrerId === userId ? r.refereeId : r.referrerId) ?? "",
        status: r.status,
        relation: r.relation,
        body: r.body,
        createdAt: r.createdAt,
      })),
    };
  }
  const base = await listFeed(db, userId, f);
  let list = base;
  const all = await db
    .select({ id: jobs.id, role: jobs.role, companyId: jobs.companyId })
    .from(jobs)
    .where(inArray(jobs.id, base.map((b) => b.id).length ? base.map((b) => b.id) : ["00000000-0000-0000-0000-000000000000"]));
  const meta = new Map(all.map((a) => [a.id, a]));
  if (f.roles?.length) list = list.filter((j) => f.roles!.some((r) => roleMatches(meta.get(j.id)?.role, r)));
  if (tab === "salvas") {
    const s = await db.select({ jobId: savedJobs.jobId }).from(savedJobs).where(eq(savedJobs.userId, userId));
    const set = new Set(s.map((x) => x.jobId));
    list = list.filter((j) => set.has(j.id));
  } else {
    const fl = await myFollows(db, userId);
    if (fl.companies.length || fl.roles.length) {
      const cs = new Set(fl.companies.map((c) => c.id));
      list = list.filter((j) => cs.has(meta.get(j.id)?.companyId ?? "") || fl.roles.some((r) => roleMatches(meta.get(j.id)?.role, r)));
    }
  }
  const saved = await db.select({ jobId: savedJobs.jobId }).from(savedJobs).where(eq(savedJobs.userId, userId));
  const savedSet = new Set(saved.map((x) => x.jobId));
  return {
    kind: "jobs" as const,
    items: list.map((j) => ({ ...j, role: meta.get(j.id)?.role ?? null, companyId: meta.get(j.id)?.companyId ?? "", saved: savedSet.has(j.id) })),
  };
}

