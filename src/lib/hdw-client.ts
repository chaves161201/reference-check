import type { HdwProfileResponse, HdwExperienceEntry, HdwUrn } from "./discovery";

const HDW_BASE_URL = process.env.HDW_API_URL || "https://api.anysite.io";

export class HdwError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly endpoint: string,
  ) {
    super(message);
    this.name = "HdwError";
  }
}

async function hdwPost<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "access-token": process.env.ANYSITE_API_KEY || "",
  };

  const res = await fetch(`${HDW_BASE_URL}/api${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new HdwError(
      `HDW ${path}: ${res.status} ${text}`.trim(),
      res.status,
      path,
    );
  }

  return res.json() as Promise<T>;
}

function extractItems(data: unknown): HdwProfileResponse[] {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj.items)) return obj.items;
    if (Array.isArray(obj.data)) return obj.data;
  }
  return [];
}

function extractRawItems(data: unknown): Record<string, unknown>[] {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj.items)) return obj.items;
    if (Array.isArray(obj.data)) return obj.data;
  }
  return [];
}

function normalizeSearchItem(raw: Record<string, unknown>): HdwProfileResponse {
  const name = ((raw.name ?? raw.full_name ?? "") as string);
  const url = ((raw.url ?? raw.linkedin_url ?? "") as string);
  const headline = ((raw.headline ?? raw.title ?? "") as string);
  const alias = (raw.alias as string) || null;

  let urn: HdwUrn | null = null;
  if (raw.urn && typeof raw.urn === "object") {
    urn = raw.urn as HdwUrn;
  } else if (typeof raw.id === "string" && (raw.id as string).includes(":")) {
    const parts = (raw.id as string).split(":");
    urn = { type: parts[0], value: parts.slice(1).join(":") };
  }

  const experience = Array.isArray(raw.experience)
    ? (raw.experience as HdwExperienceEntry[])
    : [];

  return {
    name,
    url,
    headline,
    alias,
    urn,
    experience,
    follower_count: (raw.follower_count as number) ?? null,
    connection_count: (raw.connection_count as number) ?? null,
  };
}

export async function fetchProfile(
  linkedinUrl: string,
): Promise<HdwProfileResponse> {
  const data = await hdwPost<unknown>("/linkedin/user", {
    user: linkedinUrl,
    with_experience: true,
    with_education: false,
    with_honors: false,
    with_certificates: false,
    with_languages: false,
    with_patents: false,
    with_skills: false,
    with_description_and_top_skills: false,
    with_profile_details: false,
  });

  const items = extractItems(data);
  const profile = items[0] ?? (Array.isArray(data) ? undefined : (data as HdwProfileResponse));

  if (!profile || typeof profile !== "object" || !("name" in profile)) {
    throw new HdwError("Perfil não encontrado.", 404, "/linkedin/user");
  }

  return profile;
}

/** Perfil com os cargos exatamente como no LinkedIn (1 chamada extra). Usar nos fluxos do app. */
export async function fetchProfileExact(linkedinUrl: string): Promise<HdwProfileResponse> {
  return withExactExperience(await fetchProfile(linkedinUrl));
}

/**
 * O /linkedin/user devolve cargos de uma versão em cache/outro idioma (ex.: "Pre-Sales Coordinator").
 * O endpoint dedicado de experiências devolve os cargos exatamente como estão no LinkedIn.
 * Se ele falhar, ficamos com os dados do perfil.
 */
export async function withExactExperience(profile: HdwProfileResponse): Promise<HdwProfileResponse> {
  const urn = profile.urn?.value;
  if (!urn) return profile;
  try {
    const raw = await hdwPost<unknown>("/linkedin/user/experience", {
      urn: urn.includes(":") ? urn : `fsd_profile:${urn}`,
      count: 40,
    });
    const list = extractRawItems(raw) as unknown as HdwExperienceEntry[];
    if (!list.length || !list.every((x) => typeof x?.position === "string")) return profile;
    const complete = list.every((x) => x.company && typeof x.company === "object" && "start_date" in x);
    if (complete) {
      const byId = new Map(profile.experience.map((e) => [(e as unknown as { id?: string }).id, e]));
      const merged = list.map((x) => {
        const old = byId.get((x as unknown as { id?: string }).id);
        return { ...x, description: x.description ?? old?.description, location: x.location ?? old?.location };
      });
      return { ...profile, experience: merged };
    }
    if (list.length === profile.experience.length) {
      return {
        ...profile,
        experience: profile.experience.map((e, i) => ({ ...e, position: list[i].position, location: list[i].location ?? e.location })),
      };
    }
  } catch {
    // mantém os dados do perfil
  }
  return profile;
}

const SENIOR_PATTERNS =
  /\b(founder|co-founder|ceo|cto|coo|cfo|cmo|cpo|cro|vp|vice.president|head|director|partner|principal|lead|manager|gerente|diretor|s[eê]nior|sr\.)\b/i;

const MAX_ENRICHMENT = Number(process.env.HDW_MAX_ENRICH) || 15;

function rankForEnrichment(items: HdwProfileResponse[]): HdwProfileResponse[] {
  const scored = items.map((item) => {
    let priority = 0;
    const h = item.headline ?? "";
    if (SENIOR_PATTERNS.test(h)) priority += 10;
    if (item.follower_count && item.follower_count > 500) priority += 3;
    if (item.connection_count && item.connection_count > 500) priority += 2;
    return { item, priority };
  });
  scored.sort((a, b) => b.priority - a.priority);
  return scored.map((s) => s.item);
}

export async function searchByCompany(
  companyId: string,
  count = 100,
): Promise<HdwProfileResponse[]> {
  const data = await hdwPost<unknown>("/linkedin/search/sql/users", {
    any_company_id: [companyId],
    count,
  });

  const rawItems = extractRawItems(data);
  const items = rawItems.map(normalizeSearchItem);

  if (items.length === 0) return [];

  const ready: HdwProfileResponse[] = [];
  const needEnrichment: HdwProfileResponse[] = [];

  for (const item of items) {
    if (item.experience.length > 0) {
      ready.push(item);
    } else if (item.url) {
      needEnrichment.push(item);
    }
  }

  if (needEnrichment.length === 0) return ready;

  const ranked = rankForEnrichment(needEnrichment);
  const toEnrich = ranked.slice(0, MAX_ENRICHMENT);

  for (const item of toEnrich) {
    try {
      const full = await fetchProfile(item.url);
      ready.push(full);
    } catch {
      ready.push(item);
    }
  }

  return ready;
}

/** Diagnóstico: endpoint dedicado de experiências (formato cru). */
export async function fetchExperienceRaw(urn: string): Promise<unknown> {
  return hdwPost<unknown>("/linkedin/user/experience", { urn, count: 20 });
}

/** Diagnóstico: testa se o endpoint aceita um parâmetro de idioma. */
export async function fetchProfileWithParam(linkedinUrl: string, extra: Record<string, unknown>): Promise<unknown> {
  return hdwPost<unknown>("/linkedin/user", { user: linkedinUrl, with_experience: true, ...extra });
}


export interface LinkedInCompanyHit {
  name: string;
  slug: string;
  url: string;
  logo: string | null;
  industry: string | null;
  location: string | null;
}

/** Busca páginas de empresa no LinkedIn pelo nome (1 chamada = alguns créditos, só no clique do usuário). */
export async function searchLinkedInCompanies(q: string, count = 6): Promise<LinkedInCompanyHit[]> {
  const data = await hdwPost<unknown>("/linkedin/search/companies", { keywords: q, count });
  const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);
  return extractRawItems(data)
    .map((raw) => {
      const name = str(raw.name) ?? "";
      const url = str(raw.url) ?? str(raw.company_url) ?? str(raw.linkedin_url) ?? "";
      const slug = str(raw.alias) ?? str(raw.slug) ?? url.match(/\/company\/([^/?#]+)/)?.[1] ?? "";
      const loc = raw.location;
      return {
        name,
        slug: slug.toLowerCase(),
        url,
        logo: str(raw.logo) ?? str(raw.logo_url) ?? str(raw.image) ?? str(raw.picture),
        industry: str(raw.industry),
        location: typeof loc === "string" ? loc : loc && typeof loc === "object" ? str((loc as Record<string, unknown>).name) ?? str((loc as Record<string, unknown>).city) : null,
      };
    })
    .filter((h) => h.name && h.slug);
}
