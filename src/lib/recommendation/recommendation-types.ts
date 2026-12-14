import type { RelationshipType } from "../relationship";
import type { Interpretations } from "../interpretation/interpretation-types";
import type { ExclusionReason } from "../linkedin-types";

export type RecommendationGroup = "recommended" | "possible" | "other";

export interface SupportingSignal {
  category: string;
  description: string;
  strength: "strong" | "moderate" | "weak";
  source: "explicit" | "inferred";
}

export interface Justification {
  whyFound: string;
  supportingSignals: SupportingSignal[];
  evidenceQuality: {
    explicit: string[];
    inferred: string[];
  };
  limitations: string[];
}

export interface DimensionScores {
  potentialQuality: number;
  evidenceStrength: number;
  assessmentConfidence: number;
}

export interface RecommendedReference {
  id: string;
  name: string;
  url: string;
  role: string;
  company: string;
  linkedinUrl: string | undefined;
  group: RecommendationGroup;
  relationshipType: RelationshipType;
  relationshipLabel: string;
  overlapMonths: number;
  period: string;
  justification: Justification;
  dimensions: DimensionScores;
  summary: {
    overlapClassification: string;
    functionalFitClassification: string;
    collaborationClassification: string;
    hierarchyClassification: string;
    intensityClassification: string;
    recencyClassification: string;
    reliabilityClassification: string;
  };
  _internal: {
    sortKey: number;
    evidenceTier: number;
    evidenceScore: number;
    overlapMonths: number;
    densityModifier: number;
    functionalCompatibility: number | null;
    isDirectRelationship: boolean;
  };
}

export interface ExcludedRef {
  name: string;
  url: string;
  reason: ExclusionReason;
}

export interface FilteredRef {
  name: string;
  url: string;
  overlapMonths: number;
}

export interface RecommendationResult {
  groups: {
    recommended: RecommendedReference[];
    possible: RecommendedReference[];
    other: RecommendedReference[];
  };
  excluded: ExcludedRef[];
  filteredByOverlap: FilteredRef[];
  meta: {
    candidateName: string;
    targetCompany: string;
    totalAnalyzed: number;
    totalExcluded: number;
    totalFiltered: number;
  };
}
