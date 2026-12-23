export interface CompanyIdentifier {
  urn: string;
  name: string;
  alias?: string;
}

export interface ExperienceEntry {
  company: CompanyIdentifier;
  position: string;
  startDate: string | null;
  endDate: string | null;
  interval: string;
  period: string;
  location?: string;
  description?: string;
}

export interface CandidateProfile {
  urn: string;
  name: string;
  url: string;
  headline?: string;
  photoUrl?: string;
  currentCompany: CompanyIdentifier | null;
  experience: ExperienceEntry[];
}

export interface ReferenceCandidate {
  urn: string;
  name: string;
  url: string;
  headline?: string;
  currentCompany: CompanyIdentifier | null;
  experience: ExperienceEntry[];
}

export type ExclusionReason =
  | "current_coworker"
  | "ambiguous_current_company"
  | "self_excluded";

export interface ExcludedReference {
  candidate: ReferenceCandidate;
  reason: ExclusionReason;
}

export interface FilterResult {
  accepted: ReferenceCandidate[];
  excluded: ExcludedReference[];
}

export function extractCurrentCompany(
  experience: ExperienceEntry[],
): CompanyIdentifier | null {
  const current = experience.find((e) => {
    if (e.endDate !== null) return false;
    if (e.interval) {
      return /present/i.test(e.interval);
    }
    return true;
  });
  return current?.company ?? null;
}
