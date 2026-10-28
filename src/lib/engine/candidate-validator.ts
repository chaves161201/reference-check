import type { CandidateValidator } from "./interfaces";
import type {
  CandidateProfile,
  CompanyContext,
  ValidationResult,
  CandidateEvidence,
  CandidateScores,
  CandidateClassification,
  InteractionEvidence,
  InteractionStrength,
  WorkExperience,
} from "./types";
import { calculateOverlap, MIN_OVERLAP_MONTHS } from "./date-utils";

const LEADERSHIP_TITLES =
  /\b(Director|VP|Vice President|Head|Manager|CEO|CTO|CFO|COO|CMO|CRO|CIO|CISO|CPO|CLO|CDO|Partner|Principal|Lead|Founder|President|Superintendent|General Manager)\b/i;

function hasLeadershipTitle(headline: string): boolean {
  return LEADERSHIP_TITLES.test(headline);
}

function findMatchingExperience(
  candidate: CandidateProfile,
  companyName: string
): WorkExperience | null {
  return (
    candidate.experiences.find(
      (e) => e.company.toLowerCase() === companyName.toLowerCase()
    ) ?? null
  );
}

export function getInteractionStrength(type: InteractionEvidence["type"]): InteractionStrength {
  if (type === "comment" || type === "mention") return "strong";
  if (type === "endorsement") return "moderate";
  return "weak";
}

function countByStrength(interactions: InteractionEvidence[]): {
  strong: number;
  moderate: number;
  weak: number;
} {
  let strong = 0;
  let moderate = 0;
  let weak = 0;
  for (const i of interactions) {
    const s = getInteractionStrength(i.type);
    if (s === "strong") strong++;
    else if (s === "moderate") moderate++;
    else weak++;
  }
  return { strong, moderate, weak };
}

// --------------------------------------------------------------------------
// SCORING FORMULA (audited)
//
// Identity (0-3): Does this person have a visible profile?
//   +1: Has LinkedIn URL
//   +1: Has headline (not default placeholder)
//   +1: Has any interaction (strong, moderate, or weak) with target
//
// Professional (0-3): Are they at the same company with temporal overlap?
//   +1: Experience at same company found in their profile
//   +1: Confirmed overlap >= 3 months
//   +1: Confirmed overlap >= 12 months (substantial co-presence)
//   NOTE: Leadership title is NOT included here. It's used only in
//         classification rules and always combined with other evidence.
//
// Relationship (0-5): What evidence connects them to the target?
//   +1: At least 1 strong or moderate interaction exists
//   +1: Has endorsement specifically (moderate signal)
//   +1: Has comment or mention specifically (strong signal)
//   +1: Name mentioned in target's profile text (explicit clue)
//   +1: 2+ strong/moderate interactions AND confirmed overlap >= 3m
//
// Total = identity * 1 + professional * 1.5 + relationship * 3
// Max   = 3 + 4.5 + 15 = 22.5
//
// The formula heavily weights relationship evidence. Without it,
// the maximum possible score is 7.5 (I=3, P=3, R=0), which is
// low enough to keep pure coincidence far from the top of rankings.
// --------------------------------------------------------------------------

function scoreIdentity(
  candidate: CandidateProfile,
  interactions: InteractionEvidence[]
): number {
  let score = 0;
  if (candidate.url) score += 1;
  if (candidate.headline && candidate.headline !== "Cargo não informado")
    score += 1;
  const hasInteraction = interactions.some(
    (i) => i.targetId === candidate.id || i.sourceId === candidate.id
  );
  if (hasInteraction) score += 1;
  return Math.min(score, 3);
}

function scoreProfessional(
  candidate: CandidateProfile,
  company: CompanyContext,
  overlapMonths: number | null,
  overlapConfirmed: boolean
): number {
  let score = 0;
  const matchingExp = findMatchingExperience(candidate, company.company.name);
  if (matchingExp) score += 1;
  if (overlapConfirmed && overlapMonths !== null && overlapMonths >= MIN_OVERLAP_MONTHS) {
    score += 1;
  }
  if (overlapConfirmed && overlapMonths !== null && overlapMonths >= 12) {
    score += 1;
  }
  return Math.min(score, 3);
}

function scoreRelationship(
  interactions: InteractionEvidence[],
  hasClueMatch: boolean,
  overlapConfirmed: boolean,
  overlapMonths: number | null
): number {
  let score = 0;
  const strength = countByStrength(interactions);
  const strongModerate = strength.strong + strength.moderate;

  if (strongModerate > 0) score += 1;
  if (strength.moderate > 0) score += 1;
  if (strength.strong > 0) score += 1;
  if (hasClueMatch) score += 1;
  if (
    strongModerate >= 2 &&
    overlapConfirmed &&
    overlapMonths !== null &&
    overlapMonths >= MIN_OVERLAP_MONTHS
  ) {
    score += 1;
  }

  return Math.min(score, 5);
}

// --------------------------------------------------------------------------
// CLASSIFICATION RULES (evidence-based, independent of numeric score)
//
// confirmed-leader:
//   Explicit name clue in target's profile text (e.g., "Reporto ao [Name]")
//   AND candidate has leadership title
//   AND confirmed overlap >= 3 months
//   Rationale: specific textual evidence of reporting relationship
//
// likely-leader:
//   Candidate has leadership title
//   AND confirmed overlap >= 3 months
//   AND (name clue OR at least 1 strong interaction)
//   Rationale: leader title combined with deliberate engagement signal
//
// same-team:
//   Confirmed overlap >= 3 months
//   AND meaningful interaction evidence:
//     2+ strong/moderate interactions
//     OR 1+ strong/moderate interaction AND name clue
//   Rationale: temporal overlap + multiple signals of proximity
//   NOTE: A single reaction, endorsement, or mention does NOT qualify alone
//
// same-company:
//   Confirmed overlap >= 3 months
//   Rationale: verified co-presence at the same organization
//
// insufficient-data:
//   All other cases (no confirmed overlap, or overlap < 3 months)
// --------------------------------------------------------------------------

function classify(
  interactions: InteractionEvidence[],
  hasClueMatch: boolean,
  overlapConfirmed: boolean,
  overlapMonths: number | null,
  isLeader: boolean
): CandidateClassification {
  const strength = countByStrength(interactions);
  const strongModerate = strength.strong + strength.moderate;
  const hasMinOverlap =
    overlapConfirmed && (overlapMonths ?? 0) >= MIN_OVERLAP_MONTHS;

  if (hasClueMatch && isLeader && hasMinOverlap) {
    return "confirmed-leader";
  }

  if (isLeader && hasMinOverlap && (hasClueMatch || strength.strong >= 1)) {
    return "likely-leader";
  }

  if (
    hasMinOverlap &&
    (strongModerate >= 2 || (strongModerate >= 1 && hasClueMatch))
  ) {
    return "same-team";
  }

  if (hasMinOverlap) {
    return "same-company";
  }

  return "insufficient-data";
}

export class DefaultCandidateValidator implements CandidateValidator {
  private interactions: InteractionEvidence[];
  private clueMatches: Set<string>;

  constructor(
    interactions: InteractionEvidence[] = [],
    clueMatches: Set<string> = new Set()
  ) {
    this.interactions = interactions;
    this.clueMatches = clueMatches;
  }

  validate(
    candidate: CandidateProfile,
    target: CandidateProfile,
    company: CompanyContext
  ): ValidationResult {
    const candidateExp = findMatchingExperience(
      candidate,
      company.company.name
    );

    const overlap = candidateExp
      ? calculateOverlap(company.experience, candidateExp)
      : {
          months: null,
          confirmed: false,
          reason: "Experiência do candidato na empresa não encontrada.",
        };

    const candidateInteractions = this.interactions.filter(
      (i) => i.targetId === candidate.id || i.sourceId === candidate.id
    );

    const hasClue = this.clueMatches.has(candidate.name.toLowerCase());
    const isLeader = hasLeadershipTitle(candidate.headline);

    const evidences: CandidateEvidence[] = [];

    evidences.push({
      fact: `Registro de experiência na empresa ${company.company.name}`,
      category: candidateExp ? "verified" : "inferred",
      source: candidateExp ? "perfil do candidato" : "resultado de busca",
    });

    if (candidate.headline && candidate.headline !== "Cargo não informado") {
      evidences.push({
        fact: `Headline: ${candidate.headline}`,
        category: "verified",
        source: "perfil público",
      });
    }

    if (overlap.confirmed && overlap.months !== null) {
      const period = overlap.periodDescription
        ? ` (${overlap.periodDescription})`
        : "";
      if (overlap.months >= MIN_OVERLAP_MONTHS) {
        evidences.push({
          fact: `Sobreposição de ${overlap.months} meses na mesma empresa${period}`,
          category: "verified",
          source: "datas de experiência",
        });
      } else {
        evidences.push({
          fact: `Sobreposição de apenas ${overlap.months} mês(es) (mínimo: 3)${period}`,
          category: "verified",
          source: "datas de experiência",
        });
      }
    } else if (overlap.months === null) {
      evidences.push({
        fact: overlap.reason,
        category: "missing",
        source: "datas ausentes ou incompletas",
      });
    }

    if (isLeader) {
      evidences.push({
        fact: "Título sugere cargo de liderança, mas relação direta de gestão não confirmada",
        category: "inferred",
        source: "headline do candidato",
      });
    }

    for (const interaction of candidateInteractions) {
      const str = getInteractionStrength(interaction.type);
      const category =
        str === "strong" ? "verified" : "inferred";
      evidences.push({
        fact: `Interação (${interaction.type}): ${interaction.context}`,
        category,
        source: `${interaction.type} no LinkedIn`,
      });
    }

    if (hasClue) {
      evidences.push({
        fact: "Nome mencionado em descrição do perfil-alvo",
        category: "explicit-clue",
        source: "descrição do perfil",
      });
    }

    const identity = scoreIdentity(candidate, candidateInteractions);
    const professional = scoreProfessional(
      candidate,
      company,
      overlap.months,
      overlap.confirmed
    );
    const relationship = scoreRelationship(
      candidateInteractions,
      hasClue,
      overlap.confirmed,
      overlap.months
    );

    const total =
      identity * 1 + professional * 1.5 + relationship * 3;

    const scores: CandidateScores = {
      identity,
      professional,
      relationship,
      total,
    };

    const classification = classify(
      candidateInteractions,
      hasClue,
      overlap.confirmed,
      overlap.months,
      isLeader
    );

    return { overlap, evidences, classification, scores };
  }
}
