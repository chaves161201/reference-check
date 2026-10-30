import type {
  CandidateProfile,
  ReferenceCandidate,
  ExcludedReference,
} from "./linkedin-types";
import { excludeSelf, excludeCurrentCoworkers } from "./filters";
import { assessRelationship, type RelationshipAssessment } from "./relationship";
import {
  calculateScore,
  assessConfidence,
  type ScoreBreakdown,
  type ConfidenceBreakdown,
  type ScoringInput,
} from "./scoring";

const MIN_OVERLAP_MONTHS = 3;

export interface ScoredReference {
  candidate: ReferenceCandidate;
  relationship: RelationshipAssessment;
  score: number;
  scoreBreakdown: ScoreBreakdown;
  confidence: ConfidenceBreakdown;
}

export interface PipelineResult {
  scored: ScoredReference[];
  excluded: ExcludedReference[];
  filteredByOverlap: ReferenceCandidate[];
}

export function runPipeline(
  candidate: CandidateProfile,
  rawReferences: ReferenceCandidate[],
  targetCompanyUrn: string,
): PipelineResult {
  const allExcluded: ExcludedReference[] = [];

  const selfResult = excludeSelf(candidate.urn, rawReferences);
  allExcluded.push(...selfResult.excluded);

  const coworkerResult = excludeCurrentCoworkers(
    candidate.currentCompany,
    selfResult.accepted,
  );
  allExcluded.push(...coworkerResult.excluded);

  const scored: ScoredReference[] = [];
  const filteredByOverlap: ReferenceCandidate[] = [];

  for (const ref of coworkerResult.accepted) {
    const relationship = assessRelationship(
      candidate.experience,
      ref.experience,
      targetCompanyUrn,
      ref.name,
    );

    if (relationship.type === "non_operational") {
      const input: ScoringInput = {
        roleCompatibility: relationship.roleCompatibility,
        relationshipType: relationship.scoringType,
        confirmed: relationship.confirmed,
        overlapMonths: relationship.overlapMonths,
        candidateSeniority: relationship.candidateSeniority,
        referenceSeniority: relationship.seniorityLevel,
        referenceEndDate: relationship.referenceEndDate,
      };
      const scoreBreakdown = calculateScore(input);
      const confidence = assessConfidence(
        relationship.confirmed,
        relationship.evidenceSource,
        relationship.overlapMonths,
        true,
      );

      scored.push({
        candidate: ref,
        relationship,
        score: scoreBreakdown.total,
        scoreBreakdown,
        confidence,
      });
      continue;
    }

    if (relationship.overlapMonths < MIN_OVERLAP_MONTHS) {
      filteredByOverlap.push(ref);
      continue;
    }

    const input: ScoringInput = {
      roleCompatibility: relationship.roleCompatibility,
      relationshipType: relationship.scoringType,
      confirmed: relationship.confirmed,
      overlapMonths: relationship.overlapMonths,
      candidateSeniority: relationship.candidateSeniority,
      referenceSeniority: relationship.seniorityLevel,
      referenceEndDate: relationship.referenceEndDate,
    };
    const scoreBreakdown = calculateScore(input);
    const confidence = assessConfidence(
      relationship.confirmed,
      relationship.evidenceSource,
      relationship.overlapMonths,
      true,
    );

    scored.push({
      candidate: ref,
      relationship,
      score: scoreBreakdown.total,
      scoreBreakdown,
      confidence,
    });
  }

  scored.sort((a, b) => b.score - a.score);

  return { scored, excluded: allExcluded, filteredByOverlap };
}
