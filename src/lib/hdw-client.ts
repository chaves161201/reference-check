import type { HdwProfileResponse } from "./discovery";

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

export async function searchByCompany(
  companyId: string,
  count = 100,
): Promise<HdwProfileResponse[]> {
  const data = await hdwPost<unknown>("/linkedin/search/sql/users", {
    any_company_id: [companyId],
    count,
  });

  const items = extractItems(data);

  const needsEnrichment = items.length > 0 && items.every(
    (item) => !item.experience || item.experience.length === 0,
  );

  if (!needsEnrichment) return items;

  const enriched: HdwProfileResponse[] = [];
  for (const item of items) {
    if (!item.url) {
      enriched.push(item);
      continue;
    }
    try {
      const full = await fetchProfile(item.url);
      enriched.push(full);
    } catch {
      enriched.push(item);
    }
  }
  return enriched;
}
