import type { SeniorityLevel } from "./relationship";
import type { DensityInfo } from "./density";

export interface ScoreDimensions {
  functionalCompatibility: number;
  evidenceScore: number;
  temporalOverlap: number;
  hierarchicalProximity: number;
}

export interface ScoreBreakdown {
  dimensions: ScoreDimensions;
  total: number;
  densityModifier: number;
  floorApplied: boolean;
  floorValue: number | null;
}

const WEIGHTS = {
  functionalCompatibility: 0.35,
  evidenceScore: 0.3,
  temporalOverlap: 0.2,
  hierarchicalProximity: 0.15,
} as const;

export type RoleCompatibility =
  | "same_function"
  | "direct_leadership"
  | "area_leadership"
  | "related_area"
  | "unrelated_area"
  | "unknown";

const FUNCTION_FAMILIES: Record<string, string[]> = {
  sales: [
    "sales", "vendas", "sdr", "bdr", "closer", "account executive", "ae",
    "comercial", "business development", "inside sales", "pre-sales",
    "pre-vendas", "customer success", "cs",
  ],
  marketing: [
    "marketing", "growth", "content", "social media", "brand", "comunicacao",
    "publicidade", "community", "pr", "relacoes publicas", "demand gen",
    "performance", "seo", "sem",
  ],
  finance: [
    "finance", "financeiro", "contabilidade", "accounting", "controller",
    "tesouraria", "fp&a", "fiscal", "tributario", "tax",
  ],
  operations: [
    "operations", "operacoes", "supply chain", "logistica", "procurement",
    "qualidade", "quality",
  ],
  engineering: [
    "engineering", "engenharia", "developer", "dev", "software", "backend",
    "frontend", "fullstack", "sre", "devops", "infra", "platform",
    "mobile", "qa", "test", "security",
  ],
  product: [
    "product", "produto", "product manager", "pm", "product owner", "po",
    "product designer",
  ],
  design: [
    "design", "ux", "ui", "creative", "art director", "visual",
    "interaction",
  ],
  hr: [
    "hr", "rh", "people", "talent", "recruiting", "recrutamento", "gente",
    "dho", "treinamento", "learning",
  ],
  legal: ["legal", "juridico", "compliance", "regulatorio", "regulatory"],
  data: [
    "data", "dados", "analytics", "bi", "data science", "machine learning",
    "ai", "inteligencia artificial",
  ],
  support: [
    "support", "suporte", "atendimento", "helpdesk", "service desk",
    "customer service",
  ],
  administrative: [
    "administrativo", "administrative", "secretaria", "office manager",
    "facilities",
  ],
};

const LEADERSHIP_OF: Record<string, string[]> = {
  sales: [
    "supervisor de vendas", "supervisor de sdr", "gerente de vendas",
    "gerente comercial", "head of sales", "head comercial", "sales manager",
    "sales director", "diretor comercial", "vp of sales", "vp comercial",
    "cro", "chief revenue officer",
  ],
  marketing: [
    "gerente de marketing", "head of marketing", "marketing manager",
    "head of growth", "growth lead", "cmo", "diretor de marketing",
    "chief marketing officer", "marketing director",
  ],
  finance: [
    "cfo", "gerente financeiro", "head of finance", "finance manager",
    "diretor financeiro", "controller", "chief financial officer",
  ],
  operations: [
    "coo", "gerente de operacoes", "head of operations",
    "operations manager", "diretor de operacoes", "chief operating officer",
  ],
  engineering: [
    "cto", "engineering manager", "head of engineering", "tech lead",
    "vp of engineering", "diretor de tecnologia", "chief technology officer",
    "engineering director",
  ],
  product: [
    "cpo", "head of product", "product director", "diretor de produto",
    "chief product officer",
  ],
  hr: [
    "chro", "head of people", "hr manager", "gerente de rh", "diretor de rh",
    "chief people officer", "people director",
  ],
  data: [
    "head of data", "data director", "chief data officer", "cdo",
    "head of analytics",
  ],
  design: ["head of design", "design director", "creative director"],
};

const FOUNDER_PATTERNS = [
  /\bfounder\b/i,
  /\bco-?founder\b/i,
  /\bfundador\b/i,
  /\bco-?fundador\b/i,
  /\bsocio[- ]?fundador\b/i,
];

function isFounderRole(position: string): boolean {
  return FOUNDER_PATTERNS.some((p) => p.test(position));
}

function detectFunctionFamily(position: string): string | null {
  const lower = position.toLowerCase();
  for (const [family, keywords] of Object.entries(FUNCTION_FAMILIES)) {
    if (keywords.some((kw) => lower.includes(kw))) return family;
  }
  return null;
}

function isDirectLeadershipOf(
  refPosition: string,
  candidateFamily: string,
): boolean {
  if (isFounderRole(refPosition)) return true;

  const leaders = LEADERSHIP_OF[candidateFamily];
  if (!leaders) return false;
  const lower = refPosition.toLowerCase();
  return leaders.some((l) => lower.includes(l));
}

function isAreaLeadership(
  refPosition: string,
  candidateFamily: string,
): boolean {
  const refFamily = detectFunctionFamily(refPosition);
  if (refFamily === candidateFamily) {
    const lower = refPosition.toLowerCase();
    return /\b(head|lead|manager|gerente|diretor|director|coordinator|coordenador|supervisor|vp|chief|c[a-z]o)\b/i.test(
      lower,
    );
  }
  return false;
}

export function classifyRoleCompatibility(
  candidateRole: string,
  referenceRole: string,
): RoleCompatibility {
  if (!candidateRole || !referenceRole) return "unknown";

  const candFamily = detectFunctionFamily(candidateRole);
  const refFamily = detectFunctionFamily(referenceRole);

  if (candFamily && isDirectLeadershipOf(referenceRole, candFamily)) {
    return "direct_leadership";
  }

  if (!candFamily && !refFamily) {
    if (isFounderRole(referenceRole)) return "area_leadership";
    return "unknown";
  }

  if (candFamily && refFamily && candFamily === refFamily) {
    if (isAreaLeadership(referenceRole, candFamily)) {
      return "area_leadership";
    }
    return "same_function";
  }

  if (candFamily && refFamily && candFamily !== refFamily) {
    const relatedPairs: [string, string][] = [
      ["sales", "marketing"],
      ["product", "design"],
      ["product", "engineering"],
      ["data", "engineering"],
      ["finance", "operations"],
      ["hr", "operations"],
      ["sales", "support"],
      ["marketing", "design"],
    ];
    const isRelated = relatedPairs.some(
      ([a, b]) =>
        (candFamily === a && refFamily === b) ||
        (candFamily === b && refFamily === a),
    );
    return isRelated ? "related_area" : "unrelated_area";
  }

  if (isFounderRole(referenceRole)) return "area_leadership";

  return "unknown";
}

export function scoreFunctionalCompatibility(
  compat: RoleCompatibility,
): number {
  const map: Record<RoleCompatibility, number> = {
    same_function: 90,
    direct_leadership: 100,
    area_leadership: 80,
    related_area: 50,
    unrelated_area: 20,
    unknown: 40,
  };
  return map[compat];
}

export function scoreTemporalOverlap(months: number): number {
  if (months < 3) return 0;
  if (months <= 6) return 30 + Math.round(((months - 3) / 3) * 25);
  if (months <= 12) return 55 + Math.round(((months - 6) / 6) * 25);
  if (months <= 24) return 80 + Math.round(((months - 12) / 12) * 15);
  if (months <= 36) return 95 + Math.round(((months - 24) / 12) * 5);
  return 100;
}

export function scoreHierarchicalProximity(
  candidateSeniority: SeniorityLevel,
  referenceSeniority: SeniorityLevel,
  isDirectRelationship: boolean,
): number {
  if (isDirectRelationship) return 100;

  const levels: Record<SeniorityLevel, number> = {
    executive: 4,
    senior: 3,
    mid: 2,
    junior: 1,
    unknown: 2,
  };

  const candLevel = levels[candidateSeniority];
  const refLevel = levels[referenceSeniority];
  const diff = Math.abs(candLevel - refLevel);

  let base: number;
  if (diff === 0) base = 70;
  else if (diff === 1) base = 90;
  else if (diff === 2) base = 50;
  else base = 30;

  if (refLevel > candLevel) base = Math.min(base + 5, 100);

  return base;
}

export type RelationshipTypeForScoring =
  | "direct_manager"
  | "indirect_manager"
  | "subordinate"
  | "same_team_peer"
  | "other_area_peer"
  | "founder_executive"
  | "non_operational"
  | "unidentified";

export type EvidenceLevel =
  | "candidate_declared"
  | "profile_inferred"
  | "corroborated"
  | "not_confirmed";

export interface ConfidenceBreakdown {
  level: EvidenceLevel;
  score: number;
  factors: string[];
}

export function assessConfidence(
  evidenceTier: number,
  evidenceScore: number,
  overlapMonths: number,
  hasBidirectional: boolean,
): ConfidenceBreakdown {
  const factors: string[] = [];
  let score = 0;

  if (overlapMonths >= 12) {
    factors.push(`Sobreposição de ${overlapMonths} meses (longa)`);
    score += 25;
  } else if (overlapMonths >= 6) {
    factors.push(`Sobreposição de ${overlapMonths} meses (moderada)`);
    score += 15;
  } else if (overlapMonths >= 3) {
    factors.push(`Sobreposição de ${overlapMonths} meses (mínima)`);
    score += 8;
  }

  let level: EvidenceLevel;

  if (evidenceTier === 1) {
    if (hasBidirectional) {
      factors.push("Evidência bidirecional: ambos confirmam trabalho conjunto");
      score += 40;
      level = "corroborated";
    } else {
      factors.push("Evidência direta com identidade confirmada por nome");
      score += 35;
      level = "candidate_declared";
    }
  } else if (evidenceTier === 2) {
    factors.push("Evidência forte com identificação parcial");
    score += 25;
    level = "candidate_declared";
  } else if (evidenceTier === 3) {
    factors.push("Evidência indireta encontrada");
    score += 15;
    level = "profile_inferred";
  } else {
    factors.push(
      "Relação baseada em coincidência de empresa/período, sem evidência textual",
    );
    score += 5;
    level = "not_confirmed";
  }

  factors.push(`Score de evidência: ${evidenceScore}/100 (Tier ${evidenceTier})`);

  return { level, score: Math.min(score, 100), factors };
}

export interface ScoringInput {
  functionalCompatibility: number;
  evidenceTier: 1 | 2 | 3 | 4;
  evidenceScore: number;
  overlapMonths: number;
  densityInfo: DensityInfo;
  candidateSeniority: SeniorityLevel;
  referenceSeniority: SeniorityLevel;
  isDirectRelationship: boolean;
  isNonOperational: boolean;
}

const FLOOR_BY_TIER: Record<number, number | null> = {
  1: 85,
  2: 75,
  3: null,
  4: null,
};

export function calculateScore(input: ScoringInput): ScoreBreakdown {
  const rawOverlap = scoreTemporalOverlap(input.overlapMonths);
  const densityMod = input.densityInfo.applied
    ? input.densityInfo.modifier
    : 1.0;
  const adjustedOverlap = Math.min(
    Math.round(rawOverlap * densityMod),
    100,
  );

  const dims: ScoreDimensions = {
    functionalCompatibility: input.functionalCompatibility,
    evidenceScore: input.evidenceScore,
    temporalOverlap: adjustedOverlap,
    hierarchicalProximity: scoreHierarchicalProximity(
      input.candidateSeniority,
      input.referenceSeniority,
      input.isDirectRelationship,
    ),
  };

  let total = Math.round(
    dims.functionalCompatibility * WEIGHTS.functionalCompatibility +
      dims.evidenceScore * WEIGHTS.evidenceScore +
      dims.temporalOverlap * WEIGHTS.temporalOverlap +
      dims.hierarchicalProximity * WEIGHTS.hierarchicalProximity,
  );

  total = Math.min(total, 100);

  const floorValue = FLOOR_BY_TIER[input.evidenceTier] ?? null;
  let floorApplied = false;

  if (floorValue !== null && !input.isNonOperational) {
    if (total < floorValue) {
      total = floorValue;
      floorApplied = true;
    }
  }

  return {
    dimensions: dims,
    total,
    densityModifier: densityMod,
    floorApplied,
    floorValue,
  };
}
