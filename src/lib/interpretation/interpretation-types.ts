import type { RelationshipType, SeniorityLevel } from "../relationship";
import type { RelationshipTypeForScoring, RoleCompatibility } from "../scoring";
import type { CollectedSignals } from "../signals/signal-types";

export type OverlapClassification = "insufficient" | "minimal" | "moderate" | "substantial" | "extensive";
export type FunctionalFitClassification = "high" | "good" | "partial" | "low" | "unknown" | "insufficient_data";
export type CollaborationClassification = "confirmed" | "strong" | "probable" | "possible" | "not_found";
export type HierarchyClassification = "direct" | "close" | "peer" | "distant";
export type IntensityClassification = "intense" | "regular" | "occasional" | "sporadic";
export type DensityEffect = "amplifies" | "neutral" | "diminishes";
export type RecencyClassification = "recent" | "moderate" | "distant" | "very_distant" | "unknown";
export type ReliabilityClassification = "high" | "good" | "moderate" | "low";

export interface OverlapInterpretation {
  overlapMonths: number;
  classification: OverlapClassification;
  isEliminatory: boolean;
  reasoning: string;
}

export interface FunctionalFitInterpretation {
  classification: FunctionalFitClassification;
  matrixScore: number | null;
  matchLevel: string;
  reasoning: string;
}

export type EvidenceCategory = "A" | "B" | "C" | "D" | "E" | "F";

export interface CollaborationInterpretation {
  classification: CollaborationClassification;
  evidenceTier: 1 | 2 | 3 | 4;
  evidenceScore: number;
  hasBidirectional: boolean;
  independentSources: number;
  evidenceCategory: EvidenceCategory;
  reasoning: string;
}

export interface RelationshipInterpretation {
  type: RelationshipType;
  scoringType: RelationshipTypeForScoring;
  candidateSeniority: SeniorityLevel;
  referenceSeniority: SeniorityLevel;
  roleCompatibility: RoleCompatibility;
  isDirectRelationship: boolean;
  reasoning: string;
}

export interface HierarchyInterpretation {
  classification: HierarchyClassification;
  hierarchyDiff: number;
  direction: "above" | "same" | "below";
  reasoning: string;
}

export interface IntensityInterpretation {
  classification: IntensityClassification;
  overlapMonths: number;
  companySize: number | null;
  densityEffect: DensityEffect;
  densityModifier: number;
  reasoning: string;
}

export interface DensityInterpretation {
  companySize: number | null;
  modifier: number;
  applied: boolean;
  reasoning: string;
}

export interface RecencyInterpretation {
  yearsSinceDeparture: number | null;
  classification: RecencyClassification;
  reasoning: string;
}

export interface ReliabilityInterpretation {
  classification: ReliabilityClassification;
  factors: string[];
  reasoning: string;
}

export interface EligibilityInterpretation {
  eligible: boolean;
  exclusionReason: string | null;
  exclusionRule: string | null;
}

export interface Interpretations {
  overlap: OverlapInterpretation;
  functionalFit: FunctionalFitInterpretation;
  collaboration: CollaborationInterpretation;
  relationship: RelationshipInterpretation;
  hierarchy: HierarchyInterpretation;
  intensity: IntensityInterpretation;
  density: DensityInterpretation;
  recency: RecencyInterpretation;
  reliability: ReliabilityInterpretation;
  eligibility: EligibilityInterpretation;
}

export interface InterpretedProfile {
  signals: CollectedSignals;
  interpretations: Interpretations;
}
