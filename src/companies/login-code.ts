import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { and, desc, eq, gt, isNull } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { candidateProfiles, loginCodes, users } from "@/db/schema";
import { CONSENT_VERSION } from "@/auth/upsert-user";

type Db = NodePgDatabase<Record<string, unknown>>;

const FREE_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "hotmail.com", "outlook.com", "yahoo.com", "yahoo.com.br",
  "icloud.com", "live.com", "msn.com", "proton.me", "protonmail.com", "bol.com.br", "uol.com.br", "terra.com.br",
]);

export const CODE_TTL_MIN = 10;
export const MAX_ATTEMPTS = 5;
export const MAX_REQUESTS = 3;
export const REQUEST_WINDOW_MIN = 15;

export type LoginEmailCheck = { ok: true; email: string } | { ok: false; reason: "invalid" | "free_provider" };

function isAdminEmail(email: string): boolean {
  return (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean).includes(email);
}

/** Login de empresa só com e-mail profissional. Quem está em ADMIN_EMAILS pode usar qualquer e-mail (pra testar). */
export function checkLoginEmail(raw: string): LoginEmailCheck {
  const email = raw.trim().toLowerCase();
  const m = email.match(/^[^@\s]+@([^@\s]+\.[^@\s]+)$/);
  if (!m) return { ok: false, reason: "invalid" };
  if (FREE_DOMAINS.has(m[1]) && !isAdminEmail(email)) return { ok: false, reason: "free_provider" };
  return { ok: true, email };
}

function hash(email: string, code: string): string {
  const secret = process.env.AUTH_SECRET ?? "dev-only-secret";
  return createHmac("sha256", secret).update(`${email}:${code}`).digest("hex");
}

export type IssueResult = { ok: true; code: string } | { ok: false; reason: "too_many" };

/** Gera um código novo. No máximo 3 pedidos a cada 15 minutos por e-mail. */
export async function issueCode(database: unknown, email: string, now = new Date()): Promise<IssueResult> {
  const db = database as Db;
  const since = new Date(now.getTime() - REQUEST_WINDOW_MIN * 60_000);
  const recent = await db.select({ id: loginCodes.id }).from(loginCodes).where(and(eq(loginCodes.email, email), gt(loginCodes.createdAt, since)));
  if (recent.length >= MAX_REQUESTS) return { ok: false, reason: "too_many" };
  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await db.insert(loginCodes).values({
    email,
    codeHash: hash(email, code),
    expiresAt: new Date(now.getTime() + CODE_TTL_MIN * 60_000),
  });
  return { ok: true, code };
}

export type VerifyResult = { ok: true } | { ok: false; reason: "wrong" | "expired" | "locked" };

/** Confere o código mais recente. Cada código tem 5 tentativas e só vale uma vez. */
export async function verifyCode(database: unknown, email: string, code: string, now = new Date()): Promise<VerifyResult> {
  const db = database as Db;
  const [row] = await db
    .select()
    .from(loginCodes)
    .where(and(eq(loginCodes.email, email), isNull(loginCodes.usedAt)))
    .orderBy(desc(loginCodes.createdAt))
    .limit(1);
  if (!row) return { ok: false, reason: "expired" };
  if (row.expiresAt.getTime() < now.getTime()) return { ok: false, reason: "expired" };
  if (row.attempts >= MAX_ATTEMPTS) return { ok: false, reason: "locked" };
  const good = timingSafeEqual(Buffer.from(hash(email, code.trim())), Buffer.from(row.codeHash));
  if (!good) {
    await db.update(loginCodes).set({ attempts: row.attempts + 1 }).where(eq(loginCodes.id, row.id));
    return { ok: false, reason: row.attempts + 1 >= MAX_ATTEMPTS ? "locked" : "wrong" };
  }
  await db.update(loginCodes).set({ usedAt: now }).where(eq(loginCodes.id, row.id));
  return { ok: true };
}

const titleCase = (s: string) => s.replace(/[._-]+/g, " ").replace(/\b\p{L}/gu, (c) => c.toUpperCase());

/** Acha ou cria o usuário desse e-mail. Quem já entrou por LinkedIn com o mesmo e-mail continua a mesma pessoa. */
export async function userForEmail(database: unknown, email: string) {
  const db = database as Db;
  const [found] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  if (found) return found;
  const [u] = await db
    .insert(users)
    .values({ email, name: titleCase(email.split("@")[0]), consentAt: new Date(), consentVersion: CONSENT_VERSION })
    .returning();
  await db.insert(candidateProfiles).values({ userId: u.id }).onConflictDoNothing();
  return u;
}
