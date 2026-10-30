import type { CompanyIdentifier, ExperienceEntry } from "../linkedin-types";
import type { RoleCompatibility } from "../scoring";
import type { SeniorityLevel } from "../relationship";
import type { EvidenceItem, EvidenceResult } from "../evidence";

export interface IdentitySignals {
  urn: string;
  name: string;
  url: string;
  headline: string | null;
}

export interface HistorySignals {
  experiencesAtTarget: ExperienceEntry[];
  allExperiences: ExperienceEntry[];
  currentCompany: CompanyIdentifier | null;
  totalMonthsAtTarget: number;
  roleProgression: string[];
}

export interface FunctionalFitSignals {
  candidateArea: string | null;
  referenceArea: string | null;
  matrixScore: number | null;
  matchLevel: "exact" | "leadership" | "same_area" | "related" | "unrelated" | "unknown" | "insufficient_data";
  roleCompatibility: RoleCompatibility;
}

export interface RelationEvidenceSignals {
  tier: 1 | 2 | 3 | 4;
  score: number;
  items: EvidenceItem[];
  hasBidirectional: boolean;
  independentSources: number;
  corroborationBonus: number;
  floorEligible: boolean;
  reasoning: string;
}

export interface OrgStructureSignals {
  candidateSeniority: SeniorityLevel;
  referenceSeniority: SeniorityLevel;
  isFounder: boolean;
  isNonOperational: boolean;
  hierarchyDiff: number;
  hierarchyDirection: "above" | "same" | "below";
}

export interface CompanyContextSignals {
  companyUrn: string;
  companyName: string;
  companyAlias: string | null;
  companySize: number | null;
}

export interface DataQualitySignals {
  hasDescriptions: boolean;
  descriptionCount: number;
  hasCompleteDates: boolean;
  isEnriched: boolean;
  experienceCountAtTarget: number;
}

export interface CollectedSignals {
  identity: IdentitySignals;
  history: HistorySignals;
  functionalFit: FunctionalFitSignals;
  relationEvidence: RelationEvidenceSignals;
  orgStructure: OrgStructureSignals;
  companyContext: CompanyContextSignals;
  dataQuality: DataQualitySignals;
}
