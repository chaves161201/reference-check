import type { HdwProfileResponse, HdwExperienceEntry, HdwUrn } from "./discovery";
import { ProxyAgent, fetch as undiciFetch } from "undici";
import * as fs from "fs";

const HDW_BASE_URL = process.env.HDW_API_URL || "https://api.anysite.io";

let proxyDispatcher: ProxyAgent | undefined;
if (process.env.HTTPS_PROXY && process.env.NODE_ENV !== "test") {
  const caPath = process.env.NODE_EXTRA_CA_CERTS;
  proxyDispatcher = new ProxyAgent({
    uri: process.env.HTTPS_PROXY,
    requestTls: caPath ? { ca: fs.readFileSync(caPath) } : undefined,
  });
}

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

export async function hdwPost<T>(path: string, body: Record<string, unknown>): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (process.env.ANYSITE_API_KEY) {
    headers["access-token"] = process.env.ANYSITE_API_KEY;
  }

  const url = `${HDW_BASE_URL}/api${path}`;
  const opts = { method: "POST" as const, headers, body: JSON.stringify(body) };

  const res = proxyDispatcher
    ? await undiciFetch(url, { ...opts, dispatcher: proxyDispatcher })
    : await fetch(url, opts);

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

export function extractItems(data: unknown): HdwProfileResponse[] {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object") {
    const obj = data as Record<string, unknown>;
    if (Array.isArray(obj.items)) return obj.items;
    if (Array.isArray(obj.data)) return obj.data;
  }
  return [];
}

function extractGenericItems<T>(data: unknown): T[] {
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

// --- HDW post types ---

export interface HdwPostMention {
  name: string;
  headline: string | null;
  url: string | null;
  urn: { type: string; value: string } | null;
}

export interface HdwPost {
  urn: string | { type: string; value: string };
  text: string;
  created_at: string;
  mentioned: HdwPostMention[];
  comment_count: number;
  reaction_count: number;
  url: string;
}

export function normalizePostUrn(urn: string | { type: string; value: string }): string {
  if (typeof urn === "string") return urn;
  return `${urn.type}:${urn.value}`;
}

export interface HdwComment {
  text: string;
  created_at: string;
  author: {
    name: string;
    headline: string | null;
    url: string | null;
    urn: { type: string; value: string } | null;
  };
}

// --- New fetch methods for v3 pipeline ---

export async function fetchProfileFull(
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
    with_skills: true,
    with_description_and_top_skills: true,
    with_profile_details: false,
  });

  const items = extractItems(data);
  const profile = items[0] ?? (Array.isArray(data) ? undefined : (data as HdwProfileResponse));

  if (!profile || typeof profile !== "object" || !("name" in profile)) {
    throw new HdwError("Perfil não encontrado.", 404, "/linkedin/user");
  }

  return profile;
}

export async function fetchUserPosts(
  urn: string,
  count = 20,
): Promise<HdwPost[]> {
  const data = await hdwPost<unknown>("/linkedin/user/posts", {
    urn,
    count,
  });
  return extractGenericItems<HdwPost>(data);
}

export async function fetchPostComments(
  postUrn: string,
  count = 50,
): Promise<HdwComment[]> {
  const urn = postUrn.includes(":") ? postUrn : `activity:${postUrn}`;
  const data = await hdwPost<unknown>("/linkedin/post/comments", {
    urn,
    count,
  });
  return extractGenericItems<HdwComment>(data);
}

export async function fetchEndorsers(
  userIdentifier: string,
): Promise<HdwProfileResponse[]> {
  const data = await hdwPost<unknown>("/linkedin/user/endorsers", {
    user: userIdentifier,
  });
  return extractItems(data);
}

export async function searchCurrentColleagues(
  companyId: string,
  functions: string[],
  count = 50,
): Promise<HdwProfileResponse[]> {
  const data = await hdwPost<unknown>("/linkedin/search/sql/users", {
    current_company_id: [companyId],
    function: functions,
    count,
  });
  return extractItems(data);
}

export async function searchCurrentLeadership(
  companyId: string,
  functions: string[],
  seniorityMin = "head",
  count = 50,
): Promise<HdwProfileResponse[]> {
  const data = await hdwPost<unknown>("/linkedin/search/sql/users", {
    current_company_id: [companyId],
    any_function: functions,
    seniority_min: seniorityMin,
    count,
  });
  return extractItems(data);
}

export async function searchAlumniByFunction(
  companyId: string,
  functions: string[],
  count = 50,
): Promise<HdwProfileResponse[]> {
  const data = await hdwPost<unknown>("/linkedin/search/sql/users", {
    past_company_id: [companyId],
    function: functions,
    count,
  });
  return extractItems(data);
}

export async function searchAlumniLeadership(
  companyId: string,
  seniorityMin = "head",
  count = 50,
): Promise<HdwProfileResponse[]> {
  const data = await hdwPost<unknown>("/linkedin/search/sql/users", {
    past_company_id: [companyId],
    seniority_min: seniorityMin,
    count,
  });
  return extractItems(data);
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
