import { and, eq, ne } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { notifications, referralRequests, referrals, users } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

export class UrlInUseError extends Error {
  constructor() {
    super("url_in_use");
    this.name = "UrlInUseError";
  }
}

function tokens(name: string): string[] {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
}

/** Mesmo primeiro e último nome (sem acento nem caixa). */
export function sameName(a: string, b: string): boolean {
  const x = tokens(a);
  const y = tokens(b);
  if (!x.length || !y.length) return false;
  return x[0] === y[0] && x[x.length - 1] === y[y.length - 1];
}

/**
 * Quem foi indicado (ou pediu indicação) antes de ter conta existe como usuário "sombra",
 * identificado só pelo link do LinkedIn. Quando a pessoa entra e confirma esse link,
 * trazemos indicações, pedidos e avisos pra conta real e apagamos a sombra.
 * Segurança: só junta se o nome do perfil bater com o nome da conta que entrou.
 * Devolve "none" se não há sombra e "merged" se juntou. Se o link é de outra pessoa, lança UrlInUseError.
 */
export async function claimShadowUser(database: unknown, realUserId: string, normalizedUrl: string): Promise<"none" | "merged"> {
  const db = database as Db;
  const [other] = await db.select().from(users).where(and(eq(users.linkedinUrl, normalizedUrl), ne(users.id, realUserId)));
  if (!other) return "none";
  const [me] = await db.select().from(users).where(eq(users.id, realUserId));
  if (other.linkedinUrn || !me || !sameName(other.name, me.name)) throw new UrlInUseError();

  const moves: [() => Promise<unknown>][] = [
    [() => db.update(referrals).set({ refereeId: realUserId }).where(eq(referrals.refereeId, other.id))],
    [() => db.update(referrals).set({ referrerId: realUserId }).where(eq(referrals.referrerId, other.id))],
    [() => db.update(referralRequests).set({ targetId: realUserId }).where(eq(referralRequests.targetId, other.id))],
    [() => db.update(referralRequests).set({ requesterId: realUserId }).where(eq(referralRequests.requesterId, other.id))],
    [() => db.update(notifications).set({ userId: realUserId }).where(eq(notifications.userId, other.id))],
  ];
  for (const [run] of moves) {
    try {
      await run();
    } catch {
      // conflito de unicidade (par já existe na conta real): o que sobrar some com a sombra
    }
  }
  await db.delete(users).where(eq(users.id, other.id));
  return "merged";
}
