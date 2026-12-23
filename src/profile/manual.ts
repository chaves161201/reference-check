import type { CandidateProfile } from "@/lib/linkedin-types";
import { hdwProfileToCandidateProfile } from "@/lib/discovery";
import { fetchProfileExact } from "@/lib/hdw-client";
import type { ProfileFetcher } from "./sync";

/** HDW só liga quando existe chave. Sem ela, o app roda no modo manual (dados declarados). */
export function hdwEnabled(): boolean {
  return !!process.env.ANYSITE_API_KEY;
}

/** "linkedin.com/in/maria-silva-a1b2c3d4" -> "Maria Silva" */
export function nameFromLinkedInUrl(url: string): string {
  const m = url.match(/\/in\/([^/?#]+)/i);
  if (!m) return "Sem nome";
  const parts = decodeURIComponent(m[1])
    .split(/[-_]+/)
    .filter((p) => p && !/^[0-9a-f]{6,}$/i.test(p) && !/^\d+$/.test(p));
  if (!parts.length) return "Sem nome";
  return parts.map((p) => p[0].toUpperCase() + p.slice(1).toLowerCase()).join(" ");
}

/**
 * Perfil montado só com o que a pessoa declarou.
 * company: nome da empresa de hoje; null = declarou que está sem empresa; undefined = não informou.
 */
export function manualProfile(url: string, name: string | undefined, company: string | null | undefined): CandidateProfile {
  const experience: CandidateProfile["experience"] = [];
  const c = typeof company === "string" ? company.trim() : company;
  if (c) {
    experience.push({
      company: { urn: "", name: c },
      position: "Declarado manualmente",
      startDate: null,
      endDate: null,
      interval: "",
      period: "",
    });
  } else if (c === null) {
    experience.push({
      company: { urn: "", name: "Sem vínculo atual" },
      position: "Declarado manualmente",
      startDate: null,
      endDate: "declarado",
      interval: "",
      period: "",
    });
  }
  return {
    urn: "",
    name: name?.trim() || nameFromLinkedInUrl(url),
    url,
    headline: "",
    currentCompany: c ? { urn: "", name: c } : null,
    experience,
  };
}

/** HDW quando há chave; senão o perfil declarado. */
export function chooseFetcher(opts: { name?: string; company?: string | null }): ProfileFetcher {
  if (hdwEnabled()) return async (u) => hdwProfileToCandidateProfile(await fetchProfileExact(u));
  return async (u) => manualProfile(u, opts.name, opts.company);
}

/** Lê o par de campos "empresa" + "sem empresa" dos formulários. */
export function readCompany(form: FormData): string | null | undefined {
  if (form.get("noCompany")) return null;
  const c = String(form.get("company") ?? "").trim();
  return c || undefined;
}
