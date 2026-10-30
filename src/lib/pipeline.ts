import type {
  CandidateProfile,
  ReferenceCandidate,
  ExcludedReference,
} from "./linkedin-types";
import { excludeSelf, excludeCurrentCoworkers } from "./filters";
import {
  assessRelationship,
  isNonOperationalRole,
  type RelationshipAssessment,
} from "./relationship";
import {
  calculateScore,
  assessConfidence,
  scoreFunctionalCompatibility,
  type ScoreBreakdown,
  type ConfidenceBreakdown,
  type ScoringInput,
} from "./scoring";
import { collectEvidence, noEvidence, type EvidenceResult } from "./evidence";
import { calculateDensityModifier, type DensityInfo } from "./density";

const MIN_OVERLAP_MONTHS = 3;

export interface ScoredReference {
  candidate: ReferenceCandidate;
  relationship: RelationshipAssessment;
  evidence: EvidenceResult;
  densityInfo: DensityInfo;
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
  companySize?: number | null,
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

  const candidateRole =
    candidate.experience.find((e) => e.company.urn === targetCompanyUrn)
      ?.position ?? "";

  for (const ref of coworkerResult.accepted) {
    const refRoleAtCompany =
      ref.experience.find((e) => e.company.urn === targetCompanyUrn)
        ?.position ?? "";

    const evidence = ref.name
      ? collectEvidence(
          candidate.experience,
          ref.experience,
          targetCompanyUrn,
          ref.name,
          refRoleAtCompany,
          candidate.name,
          candidateRole,
        )
      : noEvidence();

    const relationship = assessRelationship(
      candidate.experience,
      ref.experience,
      targetCompanyUrn,
      evidence,
    );

    if (relationship.type === "non_operational") {
      const densityInfo = calculateDensityModifier(
        companySize ?? null,
        evidence.tier,
      );

      const fcScore = scoreFunctionalCompatibility(
        relationship.roleCompatibility,
      );
      const input: ScoringInput = {
        functionalCompatibility: fcScore,
        evidenceTier: evidence.tier,
        evidenceScore: evidence.score,
        overlapMonths: relationship.overlapMonths,
        densityInfo,
        candidateSeniority: relationship.candidateSeniority,
        referenceSeniority: relationship.seniorityLevel,
        isDirectRelationship: false,
        isNonOperational: true,
      };
      const scoreBreakdown = calculateScore(input);
      const confidence = assessConfidence(
        evidence.tier,
        evidence.score,
        relationship.overlapMonths,
        evidence.hasBidirectional,
      );

      scored.push({
        candidate: ref,
        relationship,
        evidence,
        densityInfo,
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

    const densityInfo = calculateDensityModifier(
      companySize ?? null,
      evidence.tier,
    );

    const fcScore = scoreFunctionalCompatibility(
      relationship.roleCompatibility,
    );
    const isDirectRelationship =
      relationship.type === "direct_manager" ||
      relationship.type === "subordinate";

    const input: ScoringInput = {
      functionalCompatibility: fcScore,
      evidenceTier: evidence.tier,
      evidenceScore: evidence.score,
      overlapMonths: relationship.overlapMonths,
      densityInfo,
      candidateSeniority: relationship.candidateSeniority,
      referenceSeniority: relationship.seniorityLevel,
      isDirectRelationship,
      isNonOperational: false,
    };
    const scoreBreakdown = calculateScore(input);
    const confidence = assessConfidence(
      evidence.tier,
      evidence.score,
      relationship.overlapMonths,
      evidence.hasBidirectional,
    );

    scored.push({
      candidate: ref,
      relationship,
      evidence,
      densityInfo,
      score: scoreBreakdown.total,
      scoreBreakdown,
      confidence,
    });
  }

  scored.sort((a, b) => b.score - a.score);

  return { scored, excluded: allExcluded, filteredByOverlap };
}
