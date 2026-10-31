import type { ScoreDimensions, EvidenceLevel } from "./scoring";
import type {
  RecommendedReference,
  DimensionScores,
  Justification,
  SupportingSignal,
  RecommendationGroup,
} from "./recommendation/recommendation-types";

export type ReferenceType = "ex-leaders" | "peers" | "all";

export interface ReferenceSearchRequest {
  linkedinUrl: string;
  referenceType: ReferenceType;
}

export interface CompanyGroupV2 {
  companyName: string;
  companyUrn: string;
  candidateRole: string;
  candidatePeriod: string;
  recommended: RecommendedReference[];
  possible: RecommendedReference[];
  other: RecommendedReference[];
}

export interface ReferenceSearchResponse {
  success: boolean;
  message: string;
  data?: CompanyGroupV2[];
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

export type {
  RecommendedReference,
  DimensionScores,
  Justification,
  SupportingSignal,
  RecommendationGroup,
};

export interface SearchFormState {
  url: string;
  referenceType: ReferenceType;
  status: "idle" | "validating" | "processing" | "done" | "error";
  errorMessage?: string;
  results?: CompanyGroupV2[];
  meta?: ReferenceSearchResponse["meta"];
}

// Legacy types kept for backward compat with existing tests
export interface CompanyGroup {
  companyName: string;
  companyUrn: string;
  candidateRole: string;
  candidatePeriod: string;
  references: ReferenceResult[];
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
