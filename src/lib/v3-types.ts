import type { CompanyIdentifier, ExperienceEntry, CandidateProfile, ReferenceCandidate } from "./linkedin-types";

// --- Stage 1: Candidate Investigation ---

export interface PreviousCompany {
  urn: string;
  name: string;
  alias?: string;
  candidateRoles: string[];
  candidatePeriod: string;
  candidateStartDate: string | null;
  candidateEndDate: string | null;
  totalMonths: number;
}

export interface CandidatePost {
  urn: string;
  text: string;
  createdAt: string;
  url: string;
  mentionedPersons: MentionedPerson[];
  commentCount: number;
  reactionCount: number;
}

export interface MentionedPerson {
  urn: string;
  name: string;
  headline: string | null;
  url: string | null;
}

export interface CandidateInvestigation {
  profile: CandidateProfile;
  currentCompany: CompanyIdentifier | null;
  currentCompanySource?: "experience" | "farewell_inference";
  previousCompanies: PreviousCompany[];
  functionalArea: string | null;
  hdwFunctions: string[];
  posts: CandidatePost[];
  farewellPost: CandidatePost | null;
}

// --- Stage 2A: Discovery A (Social Signals) ---

export type SocialSignalSource =
  | "post_mention"
  | "farewell_comment"
  | "post_comment"
  | "endorser"
  | "post_reaction"
  | "expansion_mention";

export interface SocialSignal {
  personUrn: string;
  personName: string;
  personHeadline: string | null;
  personUrl: string | null;
  source: SocialSignalSource;
  strength: "strong" | "medium" | "weak";
  text: string | null;
  companyContext: CompanyIdentifier | null;
  postUrl?: string;
}

export interface DiscoveryAResult {
  signals: SocialSignal[];
  uniquePersonUrns: Set<string>;
  queryCredits: number;
}

// --- Stage 2B: Discovery B (Org Context) ---

export type OrgDiscoverySource =
  | "current_function_match"
  | "current_leadership"
  | "alumni_function"
  | "alumni_leadership"
  | "any_company_function";

export interface OrgDiscovery {
  personUrn: string;
  personName: string;
  personHeadline: string | null;
  personUrl: string | null;
  source: OrgDiscoverySource;
  company: CompanyIdentifier;
  experience: ExperienceEntry[];
}

export interface DiscoveryBResult {
  discoveries: OrgDiscovery[];
  uniquePersonUrns: Set<string>;
  queryCredits: number;
  companiesSearched: string[];
}

// --- Stage 3: Consolidation ---

export interface DiscoverySource {
  stage: "2A" | "2B" | "4";
  source: SocialSignalSource | OrgDiscoverySource | "expansion_mention" | "expansion_coworker";
  company: string | null;
  strength: "strong" | "medium" | "weak";
}

export type VerificationStatus = "confirmed_eligible" | "confirmed_excluded" | "pending_verification";

export interface DiscoveredPerson {
  urn: string;
  name: string;
  headline: string | null;
  url: string | null;
  sources: DiscoverySource[];
  socialSignals: SocialSignal[];
  orgContext: OrgDiscovery[];
  crossValidated: boolean;
  convergenceLevel: ConvergenceLevel;
  verificationStatus: VerificationStatus;
  securityExclusionReason: string | null;
}

export type ConvergenceLevel = "none" | "low" | "partial" | "high" | "total";

export interface ConsolidatedPool {
  eligible: DiscoveredPerson[];
  excluded: DiscoveredPerson[];
  pendingVerification: DiscoveredPerson[];
  stats: ConsolidationStats;
}

export interface ConsolidationStats {
  totalDiscovered: number;
  uniquePersons: number;
  crossValidated: number;
  excluded: number;
  pending: number;
  eligible: number;
  filteredNoOverlap: number;
}

// --- Volumetry Classification ---

export type VolumetryClassification = "high" | "low";

export interface VolumetryResult {
  classification: VolumetryClassification;
  eligibleCount: number;
  threshold: number;
}

// --- Stage 4: Expansion ---

export interface ExpansionConfig {
  maxPersonsToExpand: number;
  maxCreditsPerPerson: number;
  maxTotalCredits: number;
  maxNewDiscoveriesPerPerson: number;
}

export const DEFAULT_EXPANSION_CONFIG: ExpansionConfig = {
  maxPersonsToExpand: 5,
  maxCreditsPerPerson: 3,
  maxTotalCredits: 15,
  maxNewDiscoveriesPerPerson: 10,
};

export interface ExpansionResult {
  newDiscoveries: DiscoveredPerson[];
  expandedPersons: string[];
  queryCredits: number;
}

// --- Stage 5: Evaluation ---

export interface ConvergenceBoost {
  level: ConvergenceLevel;
  points: number;
  reasoning: string;
}

// --- Orchestrator ---

export interface PipelineConfig {
  maxCompaniesFullDiscovery: number;
  volumetryThreshold: number;
  maxOrgEnrichment: number;
  expansion: ExpansionConfig;
  maxTotalCredits: number;
}

export const DEFAULT_PIPELINE_CONFIG: PipelineConfig = {
  maxCompaniesFullDiscovery: 3,
  volumetryThreshold: 5,
  maxOrgEnrichment: 10,
  expansion: DEFAULT_EXPANSION_CONFIG,
  maxTotalCredits: 50,
};

export interface PipelineV3Result {
  eligible: EvaluatedReference[];
  excluded: DiscoveredPerson[];
  pendingVerification: DiscoveredPerson[];
  meta: PipelineMeta;
}

export interface EvaluatedReference {
  person: DiscoveredPerson;
  profile: ReferenceCandidate | null;
  evaluation: ReferenceEvaluation;
  matchedCompanyUrn: string | null;
}

export interface ReferenceEvaluation {
  group: "recommended" | "possible" | "other";
  dimensions: {
    potentialQuality: DimensionDetail;
    evidenceStrength: DimensionDetail;
    assessmentConfidence: DimensionDetail;
  };
  convergenceBoost: ConvergenceBoost;
  sortKey: number;
  justification: string;
}

export interface DimensionDetail {
  value: number;
  level: "high" | "good" | "moderate" | "low";
  factors: string[];
}

export interface PipelineMeta {
  candidateName: string;
  currentCompany: string | null;
  previousCompanies: Array<{ name: string; urn: string; alias?: string; candidatePeriod: string; candidateRoles: string[] }>;
  companiesSearched: string[];
  stageCredits: {
    investigation: number;
    discoveryA: number;
    discoveryB: number;
    enrichment: number;
    expansion: number;
  };
  totalCredits: number;
  volumetry: VolumetryResult;
  alumniSearchTriggered: boolean;
  stats: ConsolidationStats;
  timing: {
    totalMs: number;
  };
}
