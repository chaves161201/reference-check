import type { CandidateValidator } from "./interfaces";
import type {
  CandidateProfile,
  CompanyContext,
  ValidationResult,
  CandidateEvidence,
  CandidateScores,
  CandidateClassification,
  InteractionEvidence,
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

  score += 1;

  const matchingExp = findMatchingExperience(candidate, company.company.name);
  if (matchingExp) score += 1;

  if (overlapConfirmed && overlapMonths !== null && overlapMonths >= MIN_OVERLAP_MONTHS) {
    score += 1;
  }

  if (hasLeadershipTitle(candidate.headline)) {
    score += 1;
  }

  return Math.min(score, 4);
}

function scoreRelationship(
  interactions: InteractionEvidence[],
  hasClueMatch: boolean,
  overlapConfirmed: boolean,
  overlapMonths: number | null
): number {
  let score = 0;

  if (interactions.length > 0) score += 1;

  const endorsements = interactions.filter((i) => i.type === "endorsement");
  if (endorsements.length > 0) score += 1;

  const postInteractions = interactions.filter(
    (i) => i.type === "comment" || i.type === "reaction" || i.type === "mention"
  );
  if (postInteractions.length > 0) score += 1;

  if (hasClueMatch) score += 1;

  if (
    overlapConfirmed &&
    overlapMonths !== null &&
    overlapMonths >= MIN_OVERLAP_MONTHS &&
    interactions.length >= 2
  ) {
    score += 1;
  }

  return Math.min(score, 5);
}

function classify(
  scores: CandidateScores,
  interactions: InteractionEvidence[],
  hasClueMatch: boolean,
  overlapConfirmed: boolean,
  overlapMonths: number | null,
  isLeader: boolean
): CandidateClassification {
  if (hasClueMatch && isLeader && overlapConfirmed && (overlapMonths ?? 0) >= MIN_OVERLAP_MONTHS) {
    return "confirmed-leader";
  }

  if (
    isLeader &&
    interactions.length >= 2 &&
    overlapConfirmed &&
    (overlapMonths ?? 0) >= MIN_OVERLAP_MONTHS
  ) {
    return "likely-leader";
  }

  if (interactions.length >= 1 && overlapConfirmed && (overlapMonths ?? 0) >= MIN_OVERLAP_MONTHS) {
    return "same-team";
  }

  if (scores.professional >= 1) {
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
      : { months: null, confirmed: false, reason: "Experiência do candidato na empresa não encontrada." };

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
      if (overlap.months >= MIN_OVERLAP_MONTHS) {
        evidences.push({
          fact: `Sobreposição de ${overlap.months} meses na mesma empresa`,
          category: "verified",
          source: "datas de experiência",
        });
      } else {
        evidences.push({
          fact: `Sobreposição de apenas ${overlap.months} mês(es) (mínimo: 3)`,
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
      evidences.push({
        fact: `Interação: ${interaction.context}`,
        category: "explicit-clue",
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
      identity * 1 + professional * 1.5 + relationship * 2;

    const scores: CandidateScores = {
      identity,
      professional,
      relationship,
      total,
    };

    const classification = classify(
      scores,
      candidateInteractions,
      hasClue,
      overlap.confirmed,
      overlap.months,
      isLeader
    );

    return { overlap, evidences, classification, scores };
  }
}
