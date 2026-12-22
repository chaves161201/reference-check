import { and, eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { experiences, notifications, referrals, users } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

export const MIN_TEXT = 140;
export const EXPIRES_DAYS = 7;

export type CreateReferralInput = {
  relation: string;
  togetherMonths?: number;
  body: string;
};

export type CreateReferralResult =
  | { ok: true; referralId: string }
  | {
      ok: false;
      reason:
        | "self"
        | "text_too_short"
        | "duplicate"
        | "current_coworker"
        | "ambiguous_company"
        | "not_found";
    };

type Current = { known: boolean; urns: Set<string>; names: Set<string> };

/** Empresas atuais (endDate nulo). `known` é falso se a pessoa nunca foi sincronizada. */
async function currentCompanies(db: Db, userId: string): Promise<Current> {
  const all = await db
    .select()
    .from(experiences)
    .where(eq(experiences.userId, userId));
  const cur = all.filter((e) => e.endDate === null);
  return {
    known: all.length > 0,
    urns: new Set(cur.map((e) => e.companyUrn).filter(Boolean) as string[]),
    names: new Set(cur.map((e) => e.companyName.trim().toLowerCase())),
  };
}

/** RN-001: null se pode seguir, senão o motivo do bloqueio. */
export async function coworkerBlock(
  db: Db,
  referrerId: string,
  refereeId: string,
): Promise<"current_coworker" | "ambiguous_company" | null> {
  const a = await currentCompanies(db, referrerId);
  const b = await currentCompanies(db, refereeId);
  if (!a.known || !b.known) return "ambiguous_company";
  for (const urn of a.urns) if (b.urns.has(urn)) return "current_coworker";
  for (const n of a.names) if (b.names.has(n)) return "current_coworker";
  return null;
}

/**
 * Cria uma indicação do perfil. RN-001: quem indica não pode trabalhar hoje
 * na mesma empresa do indicado. Vínculo atual confirmado bloqueia, e vínculo
 * incerto (perfil sem experiências importadas) também bloqueia.
 */
export async function createReferral(
  database: unknown,
  referrerId: string,
  refereeId: string,
  input: CreateReferralInput,
): Promise<CreateReferralResult> {
  const db = database as Db;
  if (referrerId === refereeId) return { ok: false, reason: "self" };
  if (input.body.trim().length < MIN_TEXT)
    return { ok: false, reason: "text_too_short" };

  const [referrer] = await db.select().from(users).where(eq(users.id, referrerId));
  const [referee] = await db.select().from(users).where(eq(users.id, refereeId));
  if (!referrer || !referee) return { ok: false, reason: "not_found" };

  const [dup] = await db
    .select({ id: referrals.id })
    .from(referrals)
    .where(and(eq(referrals.referrerId, referrerId), eq(referrals.refereeId, refereeId)));
  if (dup) return { ok: false, reason: "duplicate" };

  const block = await coworkerBlock(db, referrerId, refereeId);
  if (block) return { ok: false, reason: block };

  const expiresAt = new Date(Date.now() + EXPIRES_DAYS * 86_400_000);
  const [r] = await db
    .insert(referrals)
    .values({
      referrerId,
      refereeId,
      relation: input.relation,
      togetherMonths: input.togetherMonths ?? null,
      body: input.body.trim(),
      expiresAt,
    })
    .returning({ id: referrals.id });
  await db.insert(notifications).values({
    userId: refereeId,
    type: "referral_received",
    title: `${referrer.name} te indicou`,
    subtitle: "Aceite pra ela aparecer no seu perfil",
    href: `/perfil#indicacoes`,
  });
  return { ok: true, referralId: r.id };
}

