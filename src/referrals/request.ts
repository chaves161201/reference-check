import { and, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { notifications, referralRequests, users } from "@/db/schema";
import { coworkerBlock } from "./create";

type Db = NodePgDatabase<Record<string, unknown>>;

export type RequestResult =
  | { ok: true; requestId: string }
  | { ok: false; reason: "self" | "duplicate" | "current_coworker" | "ambiguous_company" | "not_found" };

/** Pedir indicação pro perfil. Mesma RN-001: quem trabalha junto hoje não pode indicar. */
export async function createRequest(
  database: unknown,
  requesterId: string,
  targetId: string,
  message?: string,
): Promise<RequestResult> {
  const db = database as Db;
  if (requesterId === targetId) return { ok: false, reason: "self" };
  const [me] = await db.select().from(users).where(eq(users.id, requesterId));
  const [target] = await db.select().from(users).where(eq(users.id, targetId));
  if (!me || !target) return { ok: false, reason: "not_found" };
  const [dup] = await db
    .select({ id: referralRequests.id })
    .from(referralRequests)
    .where(
      and(
        eq(referralRequests.requesterId, requesterId),
        eq(referralRequests.targetId, targetId),
        eq(referralRequests.status, "sent"),
      ),
    );
  if (dup) return { ok: false, reason: "duplicate" };
  const block = await coworkerBlock(db, targetId, requesterId);
  if (block) return { ok: false, reason: block };
  const [r] = await db
    .insert(referralRequests)
    .values({ requesterId, targetId, message: message?.trim() || null })
    .returning({ id: referralRequests.id });
  await db.insert(notifications).values({
    userId: targetId,
    type: "referral_requested",
    title: `${me.name} pediu uma indicação`,
    subtitle: "Você decide se indica",
    href: "/indicar",
  });
  return { ok: true, requestId: r.id };
}
