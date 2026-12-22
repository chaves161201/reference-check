import { eq } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { companies, companyMembers } from "@/db/schema";
import { checkWorkEmail, cnpjDigits, cnpjIsValid, legalNameMatches, type ReceitaLookup } from "./verify";

type Db = NodePgDatabase<Record<string, unknown>>;

export interface RegisterInput {
  name: string;
  slug: string;
  site: string;
  email: string;
  cnpj: string;
  linkedinUrl?: string;
}

export type RegisterResult =
  | { ok: true; companyId: string }
  | {
      ok: false;
      reason:
        | "email_free_provider" | "email_domain_mismatch" | "email_invalid"
        | "cnpj_invalid" | "cnpj_not_found" | "cnpj_inactive" | "cnpj_name_mismatch"
        | "slug_taken";
      detail?: string;
    };

/**
 * Cadastro da empresa: e-mail profissional, CNPJ ativo e razão social compatível.
 * A empresa nasce pendente (revisão manual de todas, no começo) e quem cadastrou vira dono.
 */
export async function registerCompany(
  database: unknown,
  userId: string,
  input: RegisterInput,
  lookup: ReceitaLookup,
  aliases: string[] = [],
): Promise<RegisterResult> {
  const db = database as Db;
  const mail = checkWorkEmail(input.email, input.site);
  if (mail === "free_provider") return { ok: false, reason: "email_free_provider" };
  if (mail === "domain_mismatch") return { ok: false, reason: "email_domain_mismatch" };
  if (mail === "invalid") return { ok: false, reason: "email_invalid" };
  if (!cnpjIsValid(input.cnpj)) return { ok: false, reason: "cnpj_invalid" };

  const found = await lookup(input.cnpj);
  if (found === null) return { ok: false, reason: "cnpj_not_found" };
  // Receita fora do ar: segue como não verificado. A revisão manual confere antes de aprovar.
  const rec = found === "unavailable" ? { legalName: "", status: "NAO_VERIFICADO" } : found;
  if (found !== "unavailable") {
    if (rec.status !== "ATIVA") return { ok: false, reason: "cnpj_inactive", detail: rec.status.toLowerCase() };
    if (!legalNameMatches(rec.legalName, input.name, aliases))
      return { ok: false, reason: "cnpj_name_mismatch", detail: rec.legalName };
  }

  const [taken] = await db.select({ id: companies.id }).from(companies).where(eq(companies.slug, input.slug));
  if (taken) return { ok: false, reason: "slug_taken" };

  const domain = input.email.split("@")[1].toLowerCase();
  const [c] = await db
    .insert(companies)
    .values({
      name: input.name,
      slug: input.slug,
      website: input.site,
      emailDomain: domain,
      cnpj: cnpjDigits(input.cnpj),
      legalName: rec.legalName,
      receitaStatus: rec.status,
      linkedinUrl: input.linkedinUrl ?? null,
    })
    .returning({ id: companies.id });
  await db.insert(companyMembers).values({ companyId: c.id, userId, role: "owner", permissions: ["all"] });
  return { ok: true, companyId: c.id };
}
