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
/** record: achou. null: o provedor respondeu que o CNPJ não existe. "unavailable": não deu pra consultar. */
export type ReceitaLookup = (cnpj: string) => Promise<ReceitaRecord | null | "unavailable">;

type Provider = (digits: string) => Promise<ReceitaRecord | null | "unavailable">;

async function getJson(url: string): Promise<{ status: number; body: Record<string, unknown> | null } | null> {
  try {
    const res = await fetch(url, { headers: { accept: "application/json", "user-agent": "trust-work/1.0" }, signal: AbortSignal.timeout(8000) });
    const body = res.ok ? ((await res.json()) as Record<string, unknown>) : null;
    return { status: res.status, body };
  } catch {
    return null;
  }
}

const brasilApi: Provider = async (d) => {
  const r = await getJson(`https://brasilapi.com.br/api/cnpj/v1/${d}`);
  if (!r) return "unavailable";
  if (r.status === 404) return null;
  if (!r.body?.razao_social) return "unavailable";
  return { legalName: String(r.body.razao_social), status: String(r.body.descricao_situacao_cadastral ?? "").toUpperCase() };
};

const cnpjWs: Provider = async (d) => {
  const r = await getJson(`https://publica.cnpj.ws/cnpj/${d}`);
  if (!r) return "unavailable";
  if (r.status === 404) return null;
  const b = r.body as { razao_social?: string; estabelecimento?: { situacao_cadastral?: string } } | null;
  if (!b?.razao_social) return "unavailable";
  return { legalName: b.razao_social, status: String(b.estabelecimento?.situacao_cadastral ?? "").toUpperCase() };
};

const receitaWs: Provider = async (d) => {
  const r = await getJson(`https://receitaws.com.br/v1/cnpj/${d}`);
  if (!r || !r.body) return "unavailable";
  const b = r.body as { nome?: string; situacao?: string; status?: string };
  if (b.status === "ERROR" || !b.nome) return "unavailable";
  return { legalName: b.nome, status: String(b.situacao ?? "").toUpperCase() };
};

/** Tenta BrasilAPI, CNPJ.ws e ReceitaWS em ordem. Só diz que não existe se um provedor confirmar. */
export const lookupReceita: ReceitaLookup = async (cnpj) => {
  const d = cnpjDigits(cnpj);
  let sawNotFound = false;
  for (const p of [brasilApi, cnpjWs, receitaWs]) {
    const r = await p(d);
    if (r === "unavailable") continue;
    if (r === null) { sawNotFound = true; continue; }
    return r;
  }
  return sawNotFound ? null : "unavailable";
};

/** Compatibilidade com o nome antigo. */
export const lookupBrasilApi = lookupReceita;
