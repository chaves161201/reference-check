import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { companies } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

/** Revisão manual do time Trust Work. Só empresa pendente muda de estado. */
export async function reviewCompany(database: unknown, companyId: string, approve: boolean) {
  const db = database as Db;
  const [c] = await db.select().from(companies).where(eq(companies.id, companyId));
  if (!c) return "not_found" as const;
  if (c.status !== "pending") return "already_reviewed" as const;
  await db.update(companies).set({ status: approve ? "approved" : "rejected" }).where(eq(companies.id, companyId));
  return "ok" as const;
}
