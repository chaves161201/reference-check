import type { ExperienceEntry } from "./linkedin-types";
import { scanDescriptions, type TextEvidence } from "./evidence-patterns";

export interface EvidenceItem {
  source: "candidate_description" | "reference_description";
  hasDirectPattern: boolean;
  hasParticipationPattern: boolean;
  mentionsName: boolean;
  mentionsRole: boolean;
  position: string;
}

export interface EvidenceResult {
  tier: 1 | 2 | 3 | 4;
  score: number;
  items: EvidenceItem[];
  hasBidirectional: boolean;
  independentSources: number;
  corroborationBonus: number;
  floorEligible: boolean;
  reasoning: string;
}

function toEvidenceItem(te: TextEvidence): EvidenceItem {
  return {
    source: te.source,
    hasDirectPattern: te.hasDirectPattern,
    hasParticipationPattern: te.hasParticipationPattern,
    mentionsName: te.mentionsName,
    mentionsRole: te.mentionsRole,
    position: te.position,
  };
}

function countIndependentSources(items: EvidenceItem[]): number {
  const sources = new Set<string>();
  for (const item of items) {
    if (item.hasDirectPattern || item.hasParticipationPattern) {
      sources.add(item.source);
    }
  }
  return sources.size;
}

function hasPattern(item: EvidenceItem): boolean {
  return item.hasDirectPattern || item.hasParticipationPattern;
}

function classifyTier(items: EvidenceItem[]): {
  tier: 1 | 2 | 3 | 4;
  baseScore: number;
  reasoning: string;
} {
  const candidateItems = items.filter((i) => i.source === "candidate_description");
  const referenceItems = items.filter((i) => i.source === "reference_description");

  const candDirectWithName = candidateItems.some(
    (i) => i.hasDirectPattern && i.mentionsName,
  );
  const refDirectWithName = referenceItems.some(
    (i) => i.hasDirectPattern && i.mentionsName,
  );
  const candDirectWithRole = candidateItems.some(
    (i) => i.hasDirectPattern && i.mentionsRole,
  );
  const refDirectWithRole = referenceItems.some(
    (i) => i.hasDirectPattern && i.mentionsRole,
  );
  const candParticipationWithName = candidateItems.some(
    (i) => i.hasParticipationPattern && i.mentionsName,
  );
  const refParticipationWithName = referenceItems.some(
    (i) => i.hasParticipationPattern && i.mentionsName,
  );
  const anyDirectPattern = items.some((i) => i.hasDirectPattern);
  const anyParticipation = items.some((i) => i.hasParticipationPattern);
  const anyNameMention = items.some((i) => i.mentionsName);
  const anyRoleMention = items.some((i) => i.mentionsRole);

  if (candDirectWithName && refDirectWithName) {
    return {
      tier: 1,
      baseScore: 98,
      reasoning:
        "Evidência bidirecional: ambos descrevem trabalho direto mencionando o outro por nome.",
    };
  }

  if (candDirectWithName || refDirectWithName) {
    return {
      tier: 1,
      baseScore: 92,
      reasoning: `Evidência direta com identidade confirmada por nome (${candDirectWithName ? "candidato" : "referência"}).`,
    };
  }

  if (
    (candDirectWithRole && refDirectWithRole) ||
    (candDirectWithRole && refDirectWithName) ||
    (candDirectWithName && refDirectWithRole)
  ) {
    return {
      tier: 2,
      baseScore: 85,
      reasoning:
        "Evidência bidirecional com identificação por cargo e/ou nome.",
    };
  }

  if (candDirectWithRole || refDirectWithRole) {
    return {
      tier: 2,
      baseScore: 78,
      reasoning: `Padrão de trabalho direto com menção ao cargo (${candDirectWithRole ? "candidato" : "referência"}).`,
    };
  }

  if (candParticipationWithName || refParticipationWithName) {
    return {
      tier: 2,
      baseScore: 75,
      reasoning: `Participação conjunta com menção por nome (${candParticipationWithName ? "candidato" : "referência"}).`,
    };
  }

  if (anyDirectPattern && anyNameMention) {
    return {
      tier: 2,
      baseScore: 72,
      reasoning:
        "Padrão de trabalho direto e menção ao nome, mas em trechos diferentes.",
    };
  }

  if (anyDirectPattern && anyRoleMention) {
    return {
      tier: 3,
      baseScore: 60,
      reasoning:
        "Padrão de trabalho direto com menção ao cargo, sem confirmação de identidade por nome.",
    };
  }

  if (anyDirectPattern) {
    return {
      tier: 3,
      baseScore: 55,
      reasoning:
        "Padrão de trabalho direto encontrado, mas sem menção a nome ou cargo da referência.",
    };
  }

  if (anyParticipation) {
    return {
      tier: 3,
      baseScore: 48,
      reasoning:
        "Participação em projeto/iniciativa mencionada, sem evidência de trabalho direto.",
    };
  }

  if (anyNameMention || anyRoleMention) {
    return {
      tier: 3,
      baseScore: 45,
      reasoning:
        "Menção a nome ou cargo encontrada, sem padrão de trabalho direto.",
    };
  }

  return {
    tier: 4,
    baseScore: 30,
    reasoning:
      "Nenhuma evidência textual encontrada. Avaliação baseada em coincidência empresa/período.",
  };
}

const TIER_CEILINGS: Record<number, number> = {
  1: 100,
  2: 91,
  3: 71,
  4: 44,
};

const CORROBORATION_PER_SOURCE = 3;

export function collectEvidence(
  candidateExperience: ExperienceEntry[],
  referenceExperience: ExperienceEntry[],
  targetCompanyUrn: string,
  referenceName: string,
  referenceRole: string,
  candidateName: string,
  candidateRole: string,
): EvidenceResult {
  const rawEvidence = scanDescriptions(
    candidateExperience,
    referenceExperience,
    targetCompanyUrn,
    referenceName,
    referenceRole,
    candidateName,
    candidateRole,
  );

  const items = rawEvidence
    .filter((te) => hasPattern(toEvidenceItem(te)) || te.mentionsName || te.mentionsRole)
    .map(toEvidenceItem);

  if (items.length === 0) {
    return {
      tier: 4,
      score: 30,
      items: [],
      hasBidirectional: false,
      independentSources: 0,
      corroborationBonus: 0,
      floorEligible: false,
      reasoning:
        "Nenhuma evidência textual encontrada. Avaliação baseada em coincidência empresa/período.",
    };
  }

  const { tier, baseScore, reasoning } = classifyTier(items);
  const independentSources = countIndependentSources(items);

  let corroborationBonus = 0;
  if (independentSources > 1) {
    corroborationBonus = (independentSources - 1) * CORROBORATION_PER_SOURCE;
  }

  const ceiling = TIER_CEILINGS[tier];
  const score = Math.min(baseScore + corroborationBonus, ceiling);

  const hasCandidateEvidence = items.some(
    (i) => i.source === "candidate_description" && hasPattern(i),
  );
  const hasReferenceEvidence = items.some(
    (i) => i.source === "reference_description" && hasPattern(i),
  );
  const hasBidirectional = hasCandidateEvidence && hasReferenceEvidence;

  const hasDirectPatternInItems = items.some((i) => i.hasDirectPattern);
  const hasNameInItems = items.some((i) => i.mentionsName);
  const floorEligible =
    (tier === 1 || tier === 2) && hasDirectPatternInItems && hasNameInItems;

  return {
    tier,
    score,
    items,
    hasBidirectional,
    independentSources,
    corroborationBonus,
    floorEligible,
    reasoning,
  };
}

export function noEvidence(): EvidenceResult {
  return {
    tier: 4,
    score: 0,
    items: [],
    hasBidirectional: false,
    independentSources: 0,
    corroborationBonus: 0,
    floorEligible: false,
    reasoning: "Sem dados para avaliação de evidência.",
  };
}
