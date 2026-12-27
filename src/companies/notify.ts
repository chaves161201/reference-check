import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { companyMembers, notifications } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

/** Avisa no sino todo mundo da equipe da empresa. */
export async function notifyCompany(database: unknown, companyId: string, n: { type: string; title: string; subtitle?: string; href?: string }) {
  const db = database as Db;
  const members = await db.select({ userId: companyMembers.userId }).from(companyMembers).where(eq(companyMembers.companyId, companyId));
  if (!members.length) return;
  await db.insert(notifications).values(members.map((m) => ({ userId: m.userId, type: n.type, title: n.title, subtitle: n.subtitle ?? null, href: n.href ?? "/empresa" })));
}
