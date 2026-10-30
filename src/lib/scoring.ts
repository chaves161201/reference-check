import type { SeniorityLevel } from "./relationship";

export interface ScoreDimensions {
  roleCompatibility: number;
  relationshipStrength: number;
  temporalOverlap: number;
  hierarchicalProximity: number;
  recency: number;
}

export interface ScoreBreakdown {
  dimensions: ScoreDimensions;
  total: number;
}

const WEIGHTS = {
  roleCompatibility: 0.30,
  relationshipStrength: 0.25,
  temporalOverlap: 0.20,
  hierarchicalProximity: 0.15,
  recency: 0.10,
} as const;

export type RoleCompatibility =
  | "same_function"
  | "direct_leadership"
  | "area_leadership"
  | "related_area"
  | "unrelated_area"
  | "unknown";

const FUNCTION_FAMILIES: Record<string, string[]> = {
  sales: ["sales", "vendas", "sdr", "bdr", "closer", "account executive", "ae", "comercial", "business development", "inside sales"],
  marketing: ["marketing", "growth", "content", "social media", "brand", "comunicacao", "publicidade", "community"],
  finance: ["finance", "financeiro", "contabilidade", "accounting", "controller", "tesouraria", "fp&a"],
  operations: ["operations", "operacoes", "supply chain", "logistica", "procurement"],
  engineering: ["engineering", "engenharia", "developer", "dev", "software", "backend", "frontend", "fullstack", "sre", "devops", "infra"],
  product: ["product", "produto", "product manager", "pm", "product owner", "po"],
  design: ["design", "ux", "ui", "creative", "art director"],
  hr: ["hr", "rh", "people", "talent", "recruiting", "recrutamento", "gente"],
  legal: ["legal", "juridico", "compliance"],
  data: ["data", "dados", "analytics", "bi", "data science", "machine learning"],
};

const LEADERSHIP_OF: Record<string, string[]> = {
  sales: ["supervisor de vendas", "supervisor de sdr", "gerente de vendas", "gerente comercial", "head of sales", "head comercial", "sales manager", "sales director", "diretor comercial", "vp of sales", "vp comercial", "cro"],
  marketing: ["gerente de marketing", "head of marketing", "marketing manager", "head of growth", "growth lead", "cmo", "diretor de marketing"],
  finance: ["cfo", "gerente financeiro", "head of finance", "finance manager", "diretor financeiro", "controller"],
  operations: ["coo", "gerente de operacoes", "head of operations", "operations manager", "diretor de operacoes"],
  engineering: ["cto", "engineering manager", "head of engineering", "tech lead", "vp of engineering", "diretor de tecnologia"],
  product: ["cpo", "head of product", "product director", "diretor de produto"],
  hr: ["chro", "head of people", "hr manager", "gerente de rh", "diretor de rh"],
};

function detectFunctionFamily(position: string): string | null {
  const lower = position.toLowerCase();
  for (const [family, keywords] of Object.entries(FUNCTION_FAMILIES)) {
    if (keywords.some((kw) => lower.includes(kw))) return family;
  }
  return null;
}

function isDirectLeadershipOf(refPosition: string, candidateFamily: string): boolean {
  const leaders = LEADERSHIP_OF[candidateFamily];
  if (!leaders) return false;
  const lower = refPosition.toLowerCase();
  return leaders.some((l) => lower.includes(l));
}

function isAreaLeadership(refPosition: string, candidateFamily: string): boolean {
  const refFamily = detectFunctionFamily(refPosition);
  if (refFamily === candidateFamily) {
    const lower = refPosition.toLowerCase();
    return /\b(head|lead|manager|gerente|diretor|director|coordinator|coordenador|supervisor|vp|chief|c[a-z]o)\b/i.test(lower);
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

  if (!candFamily && !refFamily) return "unknown";

  if (candFamily && isDirectLeadershipOf(referenceRole, candFamily)) {
    return "direct_leadership";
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
    ];
    const isRelated = relatedPairs.some(
      ([a, b]) =>
        (candFamily === a && refFamily === b) ||
        (candFamily === b && refFamily === a),
    );
    return isRelated ? "related_area" : "unrelated_area";
  }

  return "unknown";
}

function scoreRoleCompatibility(compat: RoleCompatibility): number {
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

export type RelationshipTypeForScoring =
  | "direct_manager"
  | "indirect_manager"
  | "subordinate"
  | "same_team_peer"
  | "other_area_peer"
  | "founder_executive"
  | "non_operational"
  | "unidentified";

function scoreRelationshipStrength(
  relType: RelationshipTypeForScoring,
  confirmed: boolean,
): number {
  const base: Record<RelationshipTypeForScoring, number> = {
    direct_manager: 100,
    indirect_manager: 75,
    subordinate: 60,
    same_team_peer: 80,
    other_area_peer: 50,
    founder_executive: 70,
    non_operational: 15,
    unidentified: 30,
  };
  const raw = base[relType];
  return confirmed ? raw : Math.round(raw * 0.7);
}

export function scoreTemporalOverlap(months: number): number {
  if (months < 3) return 0;
  if (months <= 6) return 30 + Math.round(((months - 3) / 3) * 25);
  if (months <= 12) return 55 + Math.round(((months - 6) / 6) * 25);
  if (months <= 24) return 80 + Math.round(((months - 12) / 12) * 15);
  if (months <= 36) return 95 + Math.round(((months - 24) / 12) * 5);
  return 100;
}

function scoreHierarchicalProximity(
  candidateSeniority: SeniorityLevel,
  referenceSeniority: SeniorityLevel,
  relType: RelationshipTypeForScoring,
): number {
  if (relType === "direct_manager" || relType === "subordinate") return 100;

  const levels: Record<SeniorityLevel, number> = {
    executive: 4,
    senior: 3,
    mid: 2,
    junior: 1,
    unknown: 2,
  };

  const diff = Math.abs(levels[candidateSeniority] - levels[referenceSeniority]);
  if (diff === 0) return 70;
  if (diff === 1) return 90;
  if (diff === 2) return 50;
  return 30;
}

function scoreRecency(endDate: string | null): number {
  if (!endDate) return 100;
  const [yearStr, monthStr] = endDate.split("-");
  const endMonths = parseInt(yearStr) * 12 + parseInt(monthStr);
  const now = new Date();
  const nowMonths = now.getFullYear() * 12 + (now.getMonth() + 1);
  const monthsAgo = nowMonths - endMonths;
  if (monthsAgo <= 6) return 100;
  if (monthsAgo <= 12) return 85;
  if (monthsAgo <= 24) return 70;
  if (monthsAgo <= 36) return 55;
  if (monthsAgo <= 60) return 40;
  return 25;
}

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
  confirmed: boolean,
  evidenceSource: "candidate_description" | "reference_description" | null,
  overlapMonths: number,
  hasSameCompany: boolean,
): ConfidenceBreakdown {
  const factors: string[] = [];
  let score = 0;

  if (hasSameCompany) {
    factors.push("Mesma empresa confirmada no perfil profissional");
    score += 30;
  }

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

  if (confirmed && evidenceSource === "candidate_description") {
    factors.push("Relação declarada pelo candidato em descrição de experiência");
    score += 25;
    level = "candidate_declared";
  } else if (confirmed && evidenceSource) {
    factors.push("Relação corroborada por fonte independente");
    score += 35;
    level = "corroborated";
  } else if (hasSameCompany && overlapMonths >= 3) {
    factors.push("Relação inferida a partir do perfil profissional");
    score += 10;
    level = "profile_inferred";
  } else {
    factors.push("Relação não confirmada por evidências disponíveis");
    level = "not_confirmed";
  }

  return { level, score: Math.min(score, 100), factors };
}

export interface ScoringInput {
  roleCompatibility: RoleCompatibility;
  relationshipType: RelationshipTypeForScoring;
  confirmed: boolean;
  overlapMonths: number;
  candidateSeniority: SeniorityLevel;
  referenceSeniority: SeniorityLevel;
  referenceEndDate: string | null;
}

export function calculateScore(input: ScoringInput): ScoreBreakdown {
  const dims: ScoreDimensions = {
    roleCompatibility: scoreRoleCompatibility(input.roleCompatibility),
    relationshipStrength: scoreRelationshipStrength(
      input.relationshipType,
      input.confirmed,
    ),
    temporalOverlap: scoreTemporalOverlap(input.overlapMonths),
    hierarchicalProximity: scoreHierarchicalProximity(
      input.candidateSeniority,
      input.referenceSeniority,
      input.relationshipType,
    ),
    recency: scoreRecency(input.referenceEndDate),
  };

  const total = Math.round(
    dims.roleCompatibility * WEIGHTS.roleCompatibility +
      dims.relationshipStrength * WEIGHTS.relationshipStrength +
      dims.temporalOverlap * WEIGHTS.temporalOverlap +
      dims.hierarchicalProximity * WEIGHTS.hierarchicalProximity +
      dims.recency * WEIGHTS.recency,
  );

  return { dimensions: dims, total: Math.min(total, 100) };
}
