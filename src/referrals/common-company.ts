import { inArray } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { experiences } from "@/db/schema";

type Db = NodePgDatabase<Record<string, unknown>>;

const SUFFIX = /\b(ltda|s\/?a|sa|eireli|me|inc|llc|brasil|brazil|group|grupo|tecnologia|technology)\b/g;

export function normCompany(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(SUFFIX, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function sameCompany(a: string, b: string): boolean {
  const x = normCompany(a);
  const y = normCompany(b);
  if (!x || !y) return false;
  return x === y || x.startsWith(`${y} `) || y.startsWith(`${x} `);
}

export type CommonCheck =
  | { status: "ok" }
  | { status: "unknown" }
  | { status: "not_both"; common: string[]; who: "indicado" | "voce" | "ambos" };

/**
 * Confere se a empresa informada em "Onde trabalharam juntos" está nos dois perfis do LinkedIn.
 * Perfil sem experiências importadas = "unknown" (deixa passar como vínculo não confirmado).
 */
export async function checkCommonCompany(database: unknown, referrerId: string, refereeId: string, company: string): Promise<CommonCheck> {
  const db = database as Db;
  const rows = await db.select().from(experiences).where(inArray(experiences.userId, [referrerId, refereeId]));
  const mine = rows.filter((r) => r.userId === referrerId).map((r) => r.companyName);
  const theirs = rows.filter((r) => r.userId === refereeId).map((r) => r.companyName);
  if (!mine.length || !theirs.length) return { status: "unknown" };
  const inMine = mine.some((n) => sameCompany(n, company));
  const inTheirs = theirs.some((n) => sameCompany(n, company));
  if (inMine && inTheirs) return { status: "ok" };
  const common = [...new Set(mine.filter((m) => theirs.some((t) => sameCompany(m, t))))];
  return { status: "not_both", common, who: !inMine && !inTheirs ? "ambos" : !inTheirs ? "indicado" : "voce" };
}
