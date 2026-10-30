import type { ScoreDimensions, EvidenceLevel } from "./scoring";

export type ReferenceType = "ex-leaders" | "peers" | "all";

export interface ReferenceSearchRequest {
  linkedinUrl: string;
  referenceType: ReferenceType;
}

export interface CompanyGroup {
  companyName: string;
  companyUrn: string;
  candidateRole: string;
  candidatePeriod: string;
  references: ReferenceResult[];
}

export interface ReferenceSearchResponse {
  success: boolean;
  message: string;
  data?: CompanyGroup[];
  meta?: {
    candidateName: string;
    targetCompanies: string[];
    totalFound: number;
    excluded: number;
    filteredByOverlap: number;
    companiesSearched: number;
    creditsUsed: number;
  };
}

export interface ReferenceResult {
  id: string;
  name: string;
  role: string;
  company: string;
  sourceCompany?: string;
  relationship: string;
  relationshipLabel: string;
  period: string;
  linkedinUrl?: string;
  score: number;
  scoreDimensions: ScoreDimensions;
  evidenceTier: number;
  densityModifier: number;
  floorApplied: boolean;
  confidence: number;
  confidenceLevel: EvidenceLevel;
  confidenceFactors: string[];
  overlapMonths: number;
  seniorityLevel: string;
  roleCompatibility: string;
  reasoning: string;
}

export interface SearchFormState {
  url: string;
  referenceType: ReferenceType;
  status: "idle" | "validating" | "processing" | "done" | "error";
  errorMessage?: string;
  results?: CompanyGroup[];
  meta?: ReferenceSearchResponse["meta"];
}
