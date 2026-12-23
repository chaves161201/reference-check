import type {
  CompanyIdentifier,
  ExperienceEntry,
  CandidateProfile,
  ReferenceCandidate,
} from "./linkedin-types";
import { extractCurrentCompany } from "./linkedin-types";

export interface HdwUrn {
  type: string;
  value: string;
}

export interface HdwCompanyObject {
  name: string;
  urn: HdwUrn | null;
  url: string | null;
  alias: string | null;
}

export interface HdwExperienceEntry {
  company: HdwCompanyObject;
  position: string;
  start_date: string | null;
  end_date: string | null;
  interval: string;
  period: string | null;
  location?: string;
  description?: string;
}

export interface HdwProfileResponse {
  name: string;
  headline: string;
  url: string;
  alias: string | null;
  urn: HdwUrn | null;
  experience: HdwExperienceEntry[];
  follower_count?: number | null;
  connection_count?: number | null;
  image?: string | null;
  picture?: string | null;
  profile_picture?: string | null;
  photo?: string | null;
  avatar?: string | null;
}

export interface SearchParams {
  any_company_id: string[];
}

export function buildSearchParams(companyIds: string[]): SearchParams {
  return { any_company_id: companyIds };
}

function urnToString(urn: HdwUrn | null): string {
  if (!urn) return "";
  return `${urn.type}:${urn.value}`;
}

function mapCompany(exp: HdwExperienceEntry): CompanyIdentifier {
  return {
    urn: urnToString(exp.company.urn),
    name: exp.company.name || "",
    alias: exp.company.alias || undefined,
  };
}

function mapExperience(hdwExp: HdwExperienceEntry): ExperienceEntry {
  return {
    company: mapCompany(hdwExp),
    position: hdwExp.position || "",
    startDate: hdwExp.start_date ?? null,
    endDate: hdwExp.end_date ?? null,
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
    urn: urnToString(profile.urn),
    name: profile.name || "",
    url: profile.url || "",
    headline: profile.headline || "",
    photoUrl: pickPhoto(profile),
    currentCompany,
    experience,
  };
}

function pickPhoto(p: HdwProfileResponse): string | undefined {
  const v = p.image ?? p.picture ?? p.profile_picture ?? p.photo ?? p.avatar;
  return typeof v === "string" && v.startsWith("https://") ? v : undefined;
}

export function apiResponseToReferenceCandidate(
  profile: HdwProfileResponse,
): ReferenceCandidate {
  const experience = (profile.experience || []).map(mapExperience);
  const currentCompany = extractCurrentCompany(experience);

  return {
    urn: urnToString(profile.urn),
    name: profile.name || "",
    url: profile.url || "",
    headline: profile.headline,
    currentCompany,
    experience,
  };
}
