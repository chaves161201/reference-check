import { desc, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { notifications } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

export async function listNotifications(database: unknown, userId: string, limit = 20) {
  const db = database as Db;
  return db.select().from(notifications).where(eq(notifications.userId, userId)).orderBy(desc(notifications.createdAt)).limit(limit);
}

export async function markAllRead(database: unknown, userId: string) {
  const db = database as Db;
  await db.update(notifications).set({ read: true }).where(eq(notifications.userId, userId));
}
