import type { CandidateProfile, ReferenceCandidate, ExcludedReference } from "./linkedin-types";
import { excludeSelf, excludeCurrentCoworkers } from "./filters";
import { collectSignals } from "./signals/collector";
import { interpretSignals } from "./interpretation/interpreter";
import { buildRecommendation } from "./recommendation/recommender";
import type { InterpretedProfile } from "./interpretation/interpretation-types";
import type {
  RecommendedReference,
  RecommendationResult,
  ExcludedRef,
  FilteredRef,
} from "./recommendation/recommendation-types";

export interface PipelineV2Result {
  recommendation: RecommendationResult;
  interpreted: InterpretedProfile[];
}

export function runPipelineV2(
  candidate: CandidateProfile,
  rawReferences: ReferenceCandidate[],
  targetCompanyUrn: string,
  companySize?: number | null,
): PipelineV2Result {
  const allExcluded: ExcludedReference[] = [];

  const selfResult = excludeSelf(candidate.urn, rawReferences);
  allExcluded.push(...selfResult.excluded);

  const coworkerResult = excludeCurrentCoworkers(
    candidate.currentCompany,
    selfResult.accepted,
  );
  allExcluded.push(...coworkerResult.excluded);

  const interpreted: InterpretedProfile[] = [];
  const filteredByOverlap: FilteredRef[] = [];

  for (const ref of coworkerResult.accepted) {
    const signals = collectSignals(candidate, ref, targetCompanyUrn, companySize ?? null);
    const profile = interpretSignals(signals);

    if (!profile.interpretations.eligibility.eligible) {
      filteredByOverlap.push({
        name: ref.name,
        url: ref.url,
        overlapMonths: profile.interpretations.overlap.overlapMonths,
      });
      continue;
    }

    interpreted.push(profile);
  }

  const recommendations = buildRecommendation(interpreted);

  const recommended = recommendations.filter((r) => r.group === "recommended");
  const possible = recommendations.filter((r) => r.group === "possible");
  const other = recommendations.filter((r) => r.group === "other");

  const excludedRefs: ExcludedRef[] = allExcluded.map((e) => ({
    name: e.candidate.name,
    url: e.candidate.url,
    reason: e.reason,
  }));

  const companyName = recommended[0]?.company ?? possible[0]?.company ?? other[0]?.company ?? "";

  return {
    recommendation: {
      groups: { recommended, possible, other },
      excluded: excludedRefs,
      filteredByOverlap,
      meta: {
        candidateName: candidate.name,
        targetCompany: companyName,
        totalAnalyzed: rawReferences.length,
        totalExcluded: allExcluded.length,
        totalFiltered: filteredByOverlap.length,
      },
    },
    interpreted,
  };
}
