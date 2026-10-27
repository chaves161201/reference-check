import type {
  CandidateProfile,
  CompanyContext,
  ProfileAnalysis,
  InteractionEvidence,
  CollectionConfig,
  ProfileClue,
  ResolvedClue,
  ValidationResult,
  ReferenceCandidate,
  BudgetState,
  ExpansionStrategy,
} from "./types";

export interface ProfileAnalyzer {
  analyze(url: string): Promise<ProfileAnalysis>;
}

export interface EvidenceCollector {
  collectInteractions(
    profileId: string,
    profileUrn: string,
    config: CollectionConfig
  ): Promise<InteractionEvidence[]>;
}

export interface ClueResolver {
  resolve(
    clues: ProfileClue[],
    companies: CompanyContext[]
  ): Promise<ResolvedClue[]>;
}

export interface CandidateValidator {
  validate(
    candidate: CandidateProfile,
    target: CandidateProfile,
    company: CompanyContext
  ): ValidationResult;
}

export interface AdaptiveExpander {
  shouldExpand(
    currentResults: ReferenceCandidate[],
    budget: BudgetState
  ): boolean;

  getStrategy(
    company: CompanyContext,
    currentResults: ReferenceCandidate[],
    budget: BudgetState
  ): ExpansionStrategy;
}

export interface DataProvider {
  fetchProfile(alias: string): Promise<CandidateProfile>;
  fetchCompany(name: string): Promise<{ employeeCount?: number; industry?: string } | null>;
  searchUsers(params: {
    company?: string;
    title?: string;
    keywords?: string;
    count: number;
  }): Promise<CandidateProfile[]>;
  fetchEndorsers(urn: string, count: number): Promise<InteractionEvidence[]>;
  fetchPostInteractions(
    urn: string,
    count: number
  ): Promise<InteractionEvidence[]>;
}
