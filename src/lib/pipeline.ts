import type {
  CandidateProfile,
  ReferenceCandidate,
  ExcludedReference,
} from "./linkedin-types";
import { excludeSelf, excludeCurrentCoworkers } from "./filters";
import { assessRelationship, type RelationshipAssessment } from "./relationship";

const MIN_OVERLAP_MONTHS = 3;

export interface ScoredReference {
  candidate: ReferenceCandidate;
  relationship: RelationshipAssessment;
  score: number;
}

export interface PipelineResult {
  scored: ScoredReference[];
  excluded: ExcludedReference[];
  filteredByOverlap: ReferenceCandidate[];
}

function calculateScore(rel: RelationshipAssessment): number {
  const typeScores: Record<string, number> = {
    possible_leadership: 100,
    operational_overlap: 80,
    non_operational: 40,
    no_overlap: 10,
    insufficient_data: 0,
  };

  let score = typeScores[rel.type] ?? 0;
  score += Math.min(rel.overlapMonths, 24);

  const seniorityBonus: Record<string, number> = {
    executive: 15,
    senior: 10,
    mid: 5,
    junior: 2,
    unknown: 0,
  };
  score += seniorityBonus[rel.seniorityLevel] ?? 0;

  return score;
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
      scored.push({
        candidate: ref,
        relationship,
        score: calculateScore(relationship),
      });
      continue;
    }

    if (relationship.overlapMonths < MIN_OVERLAP_MONTHS) {
      filteredByOverlap.push(ref);
      continue;
    }

    scored.push({
      candidate: ref,
      relationship,
      score: calculateScore(relationship),
    });
  }

  scored.sort((a, b) => b.score - a.score);

  return { scored, excluded: allExcluded, filteredByOverlap };
}
