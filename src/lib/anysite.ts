const BASE_URL = "https://api.anysite.io";

function getApiKey(): string | null {
  return process.env.ANYSITE_API_KEY ?? null;
}

export class AnysiteError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public apiCode?: number
  ) {
    super(message);
    this.name = "AnysiteError";
  }
}

async function request<T>(path: string, params: Record<string, unknown>): Promise<T> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new AnysiteError("Serviço de busca não configurado.", 503);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(`${BASE_URL}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "access-token": apiKey,
      },
      body: JSON.stringify(params),
      signal: controller.signal,
    });

    if (res.status === 412) {
      throw new AnysiteError("Perfil não encontrado no LinkedIn.", 404, 412);
    }

    if (res.status === 429) {
      throw new AnysiteError("Limite de requisições atingido. Tente novamente em alguns minutos.", 429, 429);
    }

    if (!res.ok) {
      throw new AnysiteError(
        "Erro ao consultar dados profissionais.",
        res.status >= 500 ? 502 : res.status
      );
    }

    return (await res.json()) as T;
  } catch (err) {
    if (err instanceof AnysiteError) throw err;
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new AnysiteError("Tempo de resposta excedido.", 504);
    }
    throw new AnysiteError("Erro de conexão com o serviço de busca.", 502);
  } finally {
    clearTimeout(timeout);
  }
}

export interface LinkedInExperience {
  company: string;
  position: string;
  interval: string;
  start_date?: string;
  end_date?: string;
  period?: string;
  location?: string;
  description?: string;
}

export interface LinkedInProfile {
  internal_id: string;
  urn: string;
  name: string;
  first_name?: string;
  last_name?: string;
  alias: string;
  url: string;
  headline: string;
  location?: string;
  image?: string;
  experience: LinkedInExperience[];
}

export interface LinkedInSearchResult {
  internal_id: string;
  urn: string;
  name: string;
  alias: string;
  url: string;
  headline: string;
  location?: string;
  image?: string;
}

export async function fetchLinkedInProfile(alias: string): Promise<LinkedInProfile> {
  const data = await request<LinkedInProfile[]>("/linkedin/user", {
    user: alias,
    with_experience: true,
    with_education: false,
    with_skills: false,
    with_certificates: false,
    with_honors: false,
    with_languages: false,
    with_patents: false,
    with_description_and_top_skills: false,
    with_profile_details: false,
  });

  if (!data || !Array.isArray(data) || data.length === 0) {
    throw new AnysiteError("Perfil não encontrado no LinkedIn.", 404);
  }

  return data[0];
}

export async function searchLinkedInUsers(params: {
  currentCompany?: string;
  pastCompany?: string;
  jobTitle?: string;
  count: number;
}): Promise<LinkedInSearchResult[]> {
  const searchParams: Record<string, unknown> = {
    count: params.count,
  };

  if (params.currentCompany) {
    searchParams.current_company = params.currentCompany;
  }
  if (params.pastCompany) {
    searchParams.past_company = params.pastCompany;
  }
  if (params.jobTitle) {
    searchParams.job_title = params.jobTitle;
  }

  const data = await request<LinkedInSearchResult[]>(
    "/linkedin/search/users",
    searchParams
  );

  return Array.isArray(data) ? data : [];
}
