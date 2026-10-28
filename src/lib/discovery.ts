import type {
  CompanyIdentifier,
  ExperienceEntry,
  CandidateProfile,
  ReferenceCandidate,
} from "./linkedin-types";
import { extractCurrentCompany } from "./linkedin-types";

export interface HdwExperienceEntry {
  company: string;
  company_id: number | null;
  company_url: string | null;
  title: string;
  date_range: {
    start_date: string | null;
    end_date: string | null;
  };
  interval: string;
  period: string;
  location?: string;
  description?: string;
}

export interface HdwProfileResponse {
  name: string;
  title: string;
  url: string;
  alias: string | null;
  urn: string | null;
  company_name: string | null;
  company_id: number | null;
  experience: HdwExperienceEntry[];
}

export interface SearchParams {
  any_company_id: string[];
}

export function buildSearchParams(companyIds: string[]): SearchParams {
  return { any_company_id: companyIds };
}

function mapCompany(exp: HdwExperienceEntry): CompanyIdentifier {
  return {
    urn: exp.company_id ? `company:${exp.company_id}` : "",
    name: exp.company || "",
    alias: exp.company_url
      ? exp.company_url.replace(/.*\/company\//, "").replace(/\/$/, "")
      : undefined,
  };
}

function mapExperience(hdwExp: HdwExperienceEntry): ExperienceEntry {
  return {
    company: mapCompany(hdwExp),
    position: hdwExp.title || "",
    startDate: hdwExp.date_range?.start_date ?? null,
    endDate: hdwExp.date_range?.end_date ?? null,
    interval: hdwExp.interval || "",
    period: hdwExp.period || "",
    location: hdwExp.location,
    description: hdwExp.description,
  };
}

export function hdwProfileToCandidateProfile(
  profile: HdwProfileResponse,
): CandidateProfile {
  const experience = (profile.experience || []).map(mapExperience);
  const currentCompany = extractCurrentCompany(experience);

  return {
    urn: profile.urn || "",
    name: profile.name || "",
    url: profile.url || "",
    headline: profile.title || "",
    currentCompany,
    experience,
  };
}

export function apiResponseToReferenceCandidate(
  profile: HdwProfileResponse,
): ReferenceCandidate {
  const experience = (profile.experience || []).map(mapExperience);
  const currentCompany = extractCurrentCompany(experience);

  return {
    urn: profile.urn || "",
    name: profile.name || "",
    url: profile.url || "",
    headline: profile.title,
    currentCompany,
    experience,
  };
}
