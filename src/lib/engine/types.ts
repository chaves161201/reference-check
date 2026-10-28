export interface DateInfo {
  year: number;
  month?: number;
  raw: string;
}

export interface WorkExperience {
  company: string;
  companyId?: string;
  position: string;
  startDate?: DateInfo;
  endDate?: DateInfo;
  isCurrent: boolean;
  period?: string;
  description?: string;
  location?: string;
}

export interface CandidateProfile {
  id: string;
  name: string;
  headline: string;
  url: string;
  urn?: string;
  alias?: string;
  experiences: WorkExperience[];
  description?: string;
  skills?: string[];
}

export type CompanySize = "small" | "medium" | "large" | "unknown";

export interface CompanyInfo {
  id: string;
  name: string;
  employeeCount?: number;
  industry?: string;
  size: CompanySize;
}

export interface CompanyContext {
  company: CompanyInfo;
  experience: WorkExperience;
  overlapRelevance: "high" | "medium" | "low";
}

export type ClueSource =
  | "headline"
  | "description"
  | "experience-description"
  | "endorsement"
  | "post-mention"
  | "comment-interaction";

export interface ProfileClue {
  type:
    | "name-mention"
    | "relationship-hint"
    | "team-reference"
    | "project-reference";
  text: string;
  source: ClueSource;
  confidence: number;
}

export interface InvestigationPriority {
  companyName: string;
  companyId?: string;
  priority: number;
  reason: string;
  strategy: "interaction-first" | "search-first" | "targeted-search";
}

export interface ProfileAnalysis {
  profile: CandidateProfile;
  companies: CompanyContext[];
  clues: ProfileClue[];
  priorities: InvestigationPriority[];
}

export type InteractionType =
  | "endorsement"
  | "comment"
  | "reaction"
  | "mention"
  | "post-interaction";

export type InteractionStrength = "strong" | "moderate" | "weak";

export interface InteractionEvidence {
  type: InteractionType;
  sourceId: string;
  targetId: string;
  targetName: string;
  targetHeadline?: string;
  context: string;
  timestamp?: number;
}

export interface CollectionConfig {
  maxCredits: number;
  sources: ("endorsements" | "posts" | "comments" | "reactions")[];
  timeWindow?: { after: number };
}

export interface ResolvedClue {
  originalClue: ProfileClue;
  resolvedPerson?: CandidateProfile;
  confidence: number;
  method: string;
}

export type EvidenceCategory =
  | "verified"
  | "explicit-clue"
  | "inferred"
  | "missing";

export interface CandidateEvidence {
  fact: string;
  category: EvidenceCategory;
  source: string;
}

export interface CandidateScores {
  identity: number;
  professional: number;
  relationship: number;
  total: number;
}

export type CandidateClassification =
  | "confirmed-leader"
  | "likely-leader"
  | "same-team"
  | "same-company"
  | "insufficient-data";

export interface OverlapResult {
  months: number | null;
  confirmed: boolean;
  reason: string;
  periodDescription?: string;
}

export interface ValidationResult {
  overlap: OverlapResult;
  evidences: CandidateEvidence[];
  classification: CandidateClassification;
  scores: CandidateScores;
}

export interface ReferenceCandidate {
  profile: CandidateProfile;
  company: string;
  evidences: CandidateEvidence[];
  scores: CandidateScores;
  classification: CandidateClassification;
  overlap: OverlapResult;
}

export interface QueryLog {
  endpoint: string;
  params: Record<string, unknown>;
  credits: number;
  timestamp: number;
  resultCount: number;
}

export interface BudgetState {
  totalBudget: number;
  spent: number;
  remaining: number;
  queries: QueryLog[];
}

export type ExpansionType =
  | "broaden-search"
  | "deeper-interaction"
  | "adjacent-company"
  | "stop";

export interface ExpansionStrategy {
  type: ExpansionType;
  params: Record<string, unknown>;
  estimatedCredits: number;
  reason: string;
}

export interface InvestigationResult {
  targetProfile: CandidateProfile;
  candidates: ReferenceCandidate[];
  budget: BudgetState;
  limitations: string[];
  stoppedReason: string;
}
