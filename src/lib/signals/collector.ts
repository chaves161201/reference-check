import type { CandidateProfile, ReferenceCandidate, ExperienceEntry } from "../linkedin-types";
import type { CollectedSignals } from "./signal-types";
import { collectEvidence, noEvidence } from "../evidence";
import { classifyRoleCompatibility, scoreFunctionalCompatibility, type RoleCompatibility } from "../scoring";
import { classifySeniority, isNonOperationalRole } from "../relationship";
import { calculateTotalOverlapAtCompany, calculateOverlapMonths } from "../overlap";
import { detectArea, lookupCompatibility } from "../functional-matrix";
import { isSameCompany } from "../company-match";

function classifyMatchLevel(compat: RoleCompatibility, compatMatchLevel: string): CollectedSignals["functionalFit"]["matchLevel"] {
  if (compatMatchLevel === "insufficient_data") return "insufficient_data";
  switch (compat) {
    case "same_function": return "same_area";
    case "direct_leadership": return "leadership";
    case "area_leadership": return "same_area";
    case "related_area": return "related";
    case "unrelated_area": return "unrelated";
    default: return "unknown";
  }
}

const FOUNDER_RE = /\b(co-?)?found(er|ador)\b|\bsocio[- ]?fundador\b/i;

function calculateOverlapFromEntries(candEntries: ExperienceEntry[], refEntries: ExperienceEntry[]): number {
  let maxOverlap = 0;
  for (const ce of candEntries) {
    for (const re of refEntries) {
      const months = calculateOverlapMonths(ce.startDate, ce.endDate, re.startDate, re.endDate);
      if (months > maxOverlap) maxOverlap = months;
    }
  }
  return maxOverlap;
}

export function collectSignals(
  candidate: CandidateProfile,
  reference: ReferenceCandidate,
  targetCompanyUrn: string,
  companySize: number | null,
): CollectedSignals {
  let refAtTarget = reference.experience.filter((e) => e.company.urn === targetCompanyUrn);
  let candAtTarget = candidate.experience.filter((e) => e.company.urn === targetCompanyUrn);

  // Fallback: if one side has no match by URN, try name-based matching
  if (refAtTarget.length === 0 && candAtTarget.length > 0) {
    const targetCompanyName = candAtTarget[0].company.name;
    const targetCompanyAlias = candAtTarget[0].company.alias;
    refAtTarget = reference.experience.filter((e) => {
      const match = isSameCompany(
        { urn: e.company.urn, name: e.company.name, alias: e.company.alias },
        { urn: targetCompanyUrn, name: targetCompanyName, alias: targetCompanyAlias },
      );
      return match === true;
    });
  } else if (candAtTarget.length === 0 && refAtTarget.length > 0) {
    const targetCompanyName = refAtTarget[0].company.name;
    const targetCompanyAlias = refAtTarget[0].company.alias;
    candAtTarget = candidate.experience.filter((e) => {
      const match = isSameCompany(
        { urn: e.company.urn, name: e.company.name, alias: e.company.alias },
        { urn: targetCompanyUrn, name: targetCompanyName, alias: targetCompanyAlias },
      );
      return match === true;
    });
  }

  let totalMonths = calculateTotalOverlapAtCompany(
    candidate.experience,
    reference.experience,
    targetCompanyUrn,
  );

  // If URN-based overlap is 0 but we have name-matched experiences, calculate directly
  if (totalMonths === 0 && candAtTarget.length > 0 && refAtTarget.length > 0) {
    totalMonths = calculateOverlapFromEntries(candAtTarget, refAtTarget);
  }

  const candidateRole = candAtTarget[0]?.position ?? "";
  const referenceRole = refAtTarget[0]?.position ?? "";

  const evidence = reference.name
    ? collectEvidence(
        candidate.experience,
        reference.experience,
        targetCompanyUrn,
        reference.name,
        referenceRole,
        candidate.name,
        candidateRole,
      )
    : noEvidence();

  const compat = lookupCompatibility(candidateRole, referenceRole);
  const roleCompat = compat.roleCompatibility;
  const candSeniority = classifySeniority(candidateRole);
  const refSeniority = classifySeniority(referenceRole);

  const seniorityLevels: Record<string, number> = { executive: 4, senior: 3, mid: 2, junior: 1, unknown: 2 };
  const diff = Math.abs(seniorityLevels[candSeniority] - seniorityLevels[refSeniority]);
  const refLevel = seniorityLevels[refSeniority];
  const candLevel = seniorityLevels[candSeniority];

  const descriptionCount = [...candAtTarget, ...refAtTarget].filter((e) => e.description).length;

  return {
    identity: {
      urn: reference.urn,
      name: reference.name,
      url: reference.url,
      headline: reference.headline ?? null,
    },
    history: {
      experiencesAtTarget: refAtTarget,
      allExperiences: reference.experience,
      currentCompany: reference.currentCompany,
      totalMonthsAtTarget: totalMonths,
      roleProgression: refAtTarget.map((e) => e.position),
    },
    functionalFit: {
      candidateArea: compat.candidateArea,
      referenceArea: compat.referenceArea,
      matrixScore: compat.score,
      matchLevel: classifyMatchLevel(roleCompat, compat.matchLevel),
      roleCompatibility: roleCompat,
    },
    relationEvidence: {
      tier: evidence.tier,
      score: evidence.score,
      items: evidence.items,
      hasBidirectional: evidence.hasBidirectional,
      independentSources: evidence.independentSources,
      corroborationBonus: evidence.corroborationBonus,
      floorEligible: evidence.floorEligible,
      reasoning: evidence.reasoning,
    },
    orgStructure: {
      candidateSeniority: candSeniority,
      referenceSeniority: refSeniority,
      isFounder: FOUNDER_RE.test(referenceRole),
      isNonOperational: isNonOperationalRole(referenceRole),
      hierarchyDiff: diff,
      hierarchyDirection: refLevel > candLevel ? "above" : refLevel < candLevel ? "below" : "same",
    },
    companyContext: {
      companyUrn: targetCompanyUrn,
      companyName: refAtTarget[0]?.company.name ?? candAtTarget[0]?.company.name ?? "",
      companyAlias: refAtTarget[0]?.company.alias ?? null,
      companySize,
    },
    dataQuality: {
      hasDescriptions: descriptionCount > 0,
      descriptionCount,
      hasCompleteDates: refAtTarget.every((e) => e.startDate !== null),
      isEnriched: false,
      experienceCountAtTarget: refAtTarget.length,
    },
  };
}
