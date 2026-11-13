import type { ScoreDimensions, EvidenceLevel } from "./scoring";
import type {
  RecommendedReference,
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

export interface ReferenceSearchResponseV3 {
  success: boolean;
  message: string;
  data?: {
    recommended: V3Reference[];
    possible: V3Reference[];
    other: V3Reference[];
  };
  excluded?: Array<{ name: string; reason: string }>;
  pendingVerification?: Array<{ name: string; headline: string | null }>;
  meta?: {
    candidateName: string;
    currentCompany: string | null;
    companiesSearched: string[];
    previousCompanies: Array<{ name: string; urn: string; candidatePeriod: string; candidateRoles: string[] }>;
    totalCredits: number;
    stageCredits: Record<string, number>;
    volumetry: { classification: string; eligibleCount: number; threshold: number };
    alumniSearchTriggered: boolean;
    stats: {
      totalDiscovered: number;
      uniquePersons: number;
      crossValidated: number;
      excluded: number;
      pending: number;
      eligible: number;
    };
    timingMs: number;
  };
}

export interface V3Reference {
  id: string;
  name: string;
  url: string | null;
  headline: string | null;
  group: "recommended" | "possible" | "other";
  discoveryTier: "interaction" | "org";
  companyName: string | null;
  companyUrn: string | null;
  dimensions: {
    potentialQuality: { value: number; level: string; factors: string[] };
    evidenceStrength: { value: number; level: string; factors: string[] };
    assessmentConfidence: { value: number; level: string; factors: string[] };
  };
  convergence: { level: string; points: number; reasoning: string };
  crossValidated: boolean;
  discoveryPaths: Array<{ stage: string; source: string; strength: string }>;
  discoveryLinks: string[];
  justification: string;
  sortKey: number;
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
  Justification,
  SupportingSignal,
  RecommendationGroup,
};

export interface SearchFormState {
  url: string;
  status: "idle" | "validating" | "processing" | "done" | "error";
  errorMessage?: string;
  results?: {
    recommended: V3Reference[];
    possible: V3Reference[];
    other: V3Reference[];
  };
  excluded?: Array<{ name: string; reason: string }>;
  pendingVerification?: Array<{ name: string; headline: string | null }>;
  meta?: ReferenceSearchResponseV3["meta"];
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
