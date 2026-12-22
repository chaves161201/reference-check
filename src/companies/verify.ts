const FREE_DOMAINS = new Set([
  "gmail.com", "hotmail.com", "outlook.com", "yahoo.com", "yahoo.com.br",
  "icloud.com", "live.com", "proton.me", "protonmail.com", "bol.com.br",
  "uol.com.br", "terra.com.br",
]);

export function cnpjDigits(c: string) {
  return c.replace(/\D/g, "");
}

/** Valida o CNPJ pelos dois dígitos verificadores. */
export function cnpjIsValid(raw: string): boolean {
  const c = cnpjDigits(raw);
  if (c.length !== 14 || /^(\d)\1+$/.test(c)) return false;
  const dv = (len: number) => {
    let sum = 0;
    let p = len - 7;
    for (let i = 0; i < len; i++) {
      sum += Number(c[i]) * p--;
      if (p < 2) p = 9;
    }
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return dv(12) === Number(c[12]) && dv(13) === Number(c[13]);
}

export function siteDomain(site: string): string {
  return site
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split(/[/?#]/)[0];
}

export type EmailCheck = "ok" | "free_provider" | "domain_mismatch" | "invalid";

/** E-mail profissional: não pode ser provedor gratuito e o domínio precisa bater com o site. */
export function checkWorkEmail(email: string, site: string): EmailCheck {
  const m = email.trim().toLowerCase().match(/^[^@\s]+@([^@\s]+\.[^@\s]+)$/);
  if (!m) return "invalid";
  const domain = m[1];
  if (FREE_DOMAINS.has(domain)) return "free_provider";
  const s = siteDomain(site);
  if (domain === s || domain.endsWith("." + s) || s.endsWith("." + domain)) return "ok";
  return "domain_mismatch";
}

const norm = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9 ]/g, " ");

/** A razão social precisa citar o nome da empresa (ex.: "NU PAGAMENTOS" para Nubank passa por alias, quando houver). */
export function legalNameMatches(legalName: string, companyName: string, aliases: string[] = []): boolean {
  const legal = norm(legalName);
  return [companyName, ...aliases].some((n) => {
    const tokens = norm(n).split(/\s+/).filter((t) => t.length > 2);
    return tokens.length > 0 && tokens.every((t) => legal.includes(t));
  });
}

export interface ReceitaRecord {
  legalName: string;
  status: string; // "ATIVA", "BAIXADA"...
}
export type ReceitaLookup = (cnpj: string) => Promise<ReceitaRecord | null>;

/** Consulta pública (BrasilAPI). Retorna null se não achar ou se a consulta falhar. */
export const lookupBrasilApi: ReceitaLookup = async (cnpj) => {
  const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpjDigits(cnpj)}`).catch(() => null);
  if (!res || !res.ok) return null;
  const d = (await res.json()) as { razao_social?: string; descricao_situacao_cadastral?: string };
  if (!d.razao_social) return null;
  return { legalName: d.razao_social, status: String(d.descricao_situacao_cadastral ?? "").toUpperCase() };
};
