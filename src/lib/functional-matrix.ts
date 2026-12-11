import type { RoleCompatibility } from "./scoring";

// 17 canonical areas from docs/functional-compatibility-matrix.md
export const AREAS: Record<string, string[]> = {
  sales: [
    "sales", "vendas", "sdr", "bdr", "closer", "account executive", "ae",
    "comercial", "business development", "inside sales", "pre-sales",
    "pre-vendas", "sales engineering", "sales enablement", "channel sales",
    "revenue operations", "revops", "novos negocios", "novos negócios",
    "new business", "hunter", "farmer", "key account",
    "executivo de contas", "representante de vendas",
  ],
  marketing: [
    "marketing", "growth", "content", "brand", "demand gen",
    "performance", "seo", "sem", "inbound marketing",
    "marketing ops", "martech",
  ],
  cs: [
    "customer success", "csm", "onboarding specialist", "renewal",
    "customer experience", "cx", "professional services",
    "sucesso do cliente",
  ],
  product: [
    "product", "produto", "product manager", "product owner",
    "product designer", "product ops", "product marketing",
  ],
  engineering: [
    "engineering", "engenharia", "developer", "dev", "software", "backend",
    "frontend", "fullstack", "sre", "devops", "infra", "platform",
    "mobile", "qa", "test", "desenvolvedor", "programador",
  ],
  design: [
    "design", "ux", "ui", "creative", "art director", "visual",
    "interaction", "ux research", "ux writing", "content design",
  ],
  operations: [
    "operations", "operacoes", "operações", "project management", "pmo",
    "process", "facilities", "it operations", "helpdesk", "projetos",
  ],
  finance: [
    "finance", "financeiro", "contabilidade", "accounting", "controller",
    "tesouraria", "fp&a", "fiscal", "tributario", "tax", "auditoria",
    "investor relations",
  ],
  hr: [
    "hr", "rh", "people", "talent", "recruiting", "recruiter", "recrutamento",
    "gente", "dho", "treinamento", "learning", "compensation", "benefits",
    "people analytics", "hrbp", "business partner",
  ],
  legal: [
    "legal", "juridico", "compliance", "regulatorio", "regulatory",
    "contratos", "propriedade intelectual", "contencioso", "privacidade",
  ],
  data: [
    "data", "dados", "analytics", "bi", "data science", "machine learning",
    "ai", "inteligencia artificial", "business intelligence",
    "data engineering", "data governance",
  ],
  infosec: [
    "security", "seguranca", "infosec", "ciso", "appsec",
    "cloud security", "grc", "soc", "incident response",
    "identity", "iam",
  ],
  procurement: [
    "procurement", "compras", "sourcing", "vendor management",
    "fornecedores", "category management",
  ],
  strategy: [
    "strategy", "estrategia", "bizops", "business operations",
    "transformacao digital", "consulting",
  ],
  support: [
    "support", "suporte", "atendimento", "helpdesk", "service desk",
    "customer service", "sac", "call center",
  ],
  supply_chain: [
    "supply chain", "logistica", "logistics", "warehouse", "armazem",
    "distribuicao", "distribution", "demand planning", "import", "export",
    "comercio exterior",
  ],
  comms: [
    "comunicacao", "relacoes publicas", "public relations", "pr",
    "comunicacao interna", "comunicacao externa", "porta-voz",
    "endomarketing", "corporate communications",
  ],
};

// Disambiguation: some keywords overlap. Priority order resolves conflicts.
// "customer success" → cs, not sales (even though "cs" is in sales keywords)
// "security" → infosec, not engineering
// "product marketing" → product (when in title), marketing (when in area context)
// "social media" → marketing (moved from comms to avoid confusion)
const DISAMBIGUATION: [string, string][] = [
  ["customer success", "cs"],
  ["csm", "cs"],
  ["customer experience", "cs"],
  ["product marketing", "product"],
  ["social media", "marketing"],
  ["community", "marketing"],
  ["publicidade", "marketing"],
  ["data engineering", "data"],
  ["machine learning", "data"],
  ["supply chain", "supply_chain"],
  ["logistica", "supply_chain"],
  ["procurement", "procurement"],
  ["compras", "procurement"],
  ["infosec", "infosec"],
  ["ciso", "infosec"],
  ["appsec", "infosec"],
  ["cloud security", "infosec"],
  ["revenue operations", "sales"],
  ["revops", "sales"],
];

const FOUNDER_RE = /\b(co-?)?found(er|ador)\b|\bsocio[- ]?fundador\b/i;

const LEADERSHIP_PATTERNS = [
  /\b(head|lead|manager|gerente|diretor|director|coordinator|coordenador|supervisor|vp|chief|c[a-z]o)\b/i,
];

const C_SUITE_OF_AREA: Record<string, RegExp[]> = {
  sales: [/\bcro\b/i, /chief revenue officer/i, /diretor comercial/i, /vp of sales/i, /vp comercial/i],
  marketing: [/\bcmo\b/i, /chief marketing officer/i, /diretor de marketing/i, /vp of marketing/i],
  finance: [/\bcfo\b/i, /chief financial officer/i, /diretor financeiro/i, /vp of finance/i],
  operations: [/\bcoo\b/i, /chief operating officer/i, /diretor de operacoes/i],
  engineering: [/\bcto\b/i, /chief technology officer/i, /vp of engineering/i, /diretor de tecnologia/i],
  product: [/\bcpo\b/i, /chief product officer/i, /vp of product/i, /diretor de produto/i],
  hr: [/\bchro\b/i, /chief people officer/i, /vp of people/i, /diretor de rh/i],
  data: [/\bcdo\b/i, /chief data officer/i, /head of data/i],
  infosec: [/\bciso\b/i, /chief information security officer/i],
  legal: [/\bclo\b/i, /general counsel/i],
};

// ==========================================
// AREA-TO-AREA COMPATIBILITY MATRIX
// Derived from docs/functional-compatibility-matrix.md (180 entries)
// Key: [candidateArea, referenceArea] → score (0-100)
// Symmetric by default. Asymmetric where documented.
// ==========================================

const SELF_AREA_SCORE = 85;

const CROSS_AREA_SCORES: [string, string, number][] = [
  // Sales cross-area
  ["sales", "marketing", 75],
  ["sales", "cs", 80],
  ["sales", "product", 62],
  ["sales", "engineering", 55],
  ["sales", "design", 30],
  ["sales", "operations", 45],
  ["sales", "finance", 40],
  ["sales", "hr", 35],
  ["sales", "legal", 25],
  ["sales", "data", 45],
  ["sales", "infosec", 15],
  ["sales", "procurement", 20],
  ["sales", "strategy", 55],
  ["sales", "support", 50],
  ["sales", "supply_chain", 25],
  ["sales", "comms", 35],

  // Marketing cross-area
  ["marketing", "cs", 60],
  ["marketing", "product", 72],
  ["marketing", "engineering", 40],
  ["marketing", "design", 65],
  ["marketing", "operations", 40],
  ["marketing", "finance", 35],
  ["marketing", "hr", 30],
  ["marketing", "legal", 30],
  ["marketing", "data", 70],
  ["marketing", "infosec", 15],
  ["marketing", "procurement", 20],
  ["marketing", "strategy", 55],
  ["marketing", "support", 35],
  ["marketing", "supply_chain", 20],
  ["marketing", "comms", 70],

  // CS cross-area
  ["cs", "product", 72],
  ["cs", "engineering", 45],
  ["cs", "design", 40],
  ["cs", "operations", 45],
  ["cs", "finance", 35],
  ["cs", "hr", 25],
  ["cs", "legal", 25],
  ["cs", "data", 55],
  ["cs", "infosec", 15],
  ["cs", "procurement", 15],
  ["cs", "strategy", 45],
  ["cs", "support", 70],
  ["cs", "supply_chain", 20],
  ["cs", "comms", 25],

  // Product cross-area
  ["product", "engineering", 85],
  ["product", "design", 88],
  ["product", "operations", 45],
  ["product", "finance", 35],
  ["product", "hr", 25],
  ["product", "legal", 30],
  ["product", "data", 72],
  ["product", "infosec", 40],
  ["product", "procurement", 15],
  ["product", "strategy", 68],
  ["product", "support", 40],
  ["product", "supply_chain", 20],
  ["product", "comms", 30],

  // Engineering cross-area
  ["engineering", "design", 72],
  ["engineering", "operations", 40],
  ["engineering", "finance", 25],
  ["engineering", "hr", 35],
  ["engineering", "legal", 25],
  ["engineering", "data", 78],
  ["engineering", "infosec", 75],
  ["engineering", "procurement", 20],
  ["engineering", "strategy", 45],
  ["engineering", "support", 40],
  ["engineering", "supply_chain", 25],
  ["engineering", "comms", 15],

  // Design cross-area
  ["design", "operations", 25],
  ["design", "finance", 15],
  ["design", "hr", 25],
  ["design", "legal", 15],
  ["design", "data", 45],
  ["design", "infosec", 20],
  ["design", "procurement", 10],
  ["design", "strategy", 35],
  ["design", "support", 25],
  ["design", "supply_chain", 10],
  ["design", "comms", 45],

  // Operations cross-area
  ["operations", "finance", 75],
  ["operations", "hr", 60],
  ["operations", "legal", 45],
  ["operations", "data", 50],
  ["operations", "infosec", 40],
  ["operations", "procurement", 65],
  ["operations", "strategy", 68],
  ["operations", "support", 50],
  ["operations", "supply_chain", 65],
  ["operations", "comms", 35],

  // Finance cross-area
  ["finance", "hr", 75],
  ["finance", "legal", 70],
  ["finance", "data", 55],
  ["finance", "infosec", 35],
  ["finance", "procurement", 73],
  ["finance", "strategy", 72],
  ["finance", "support", 20],
  ["finance", "supply_chain", 65],
  ["finance", "comms", 40],

  // HR cross-area
  ["hr", "legal", 70],
  ["hr", "data", 50],
  ["hr", "infosec", 25],
  ["hr", "procurement", 25],
  ["hr", "strategy", 45],
  ["hr", "support", 25],
  ["hr", "supply_chain", 15],
  ["hr", "comms", 65],

  // Legal cross-area
  ["legal", "data", 45],
  ["legal", "infosec", 55],
  ["legal", "procurement", 70],
  ["legal", "strategy", 50],
  ["legal", "support", 20],
  ["legal", "supply_chain", 55],
  ["legal", "comms", 55],

  // Data cross-area
  ["data", "infosec", 50],
  ["data", "procurement", 20],
  ["data", "strategy", 68],
  ["data", "support", 35],
  ["data", "supply_chain", 40],
  ["data", "comms", 25],

  // InfoSec cross-area
  ["infosec", "procurement", 30],
  ["infosec", "strategy", 40],
  ["infosec", "support", 25],
  ["infosec", "supply_chain", 20],
  ["infosec", "comms", 20],

  // Procurement cross-area
  ["procurement", "strategy", 45],
  ["procurement", "support", 20],
  ["procurement", "supply_chain", 75],
  ["procurement", "comms", 15],

  // Strategy cross-area
  ["strategy", "support", 30],
  ["strategy", "supply_chain", 50],
  ["strategy", "comms", 45],

  // Support cross-area
  ["support", "supply_chain", 25],
  ["support", "comms", 30],

  // Supply chain cross-area
  ["supply_chain", "comms", 20],
];

// Related areas for fallback (from doc section 6.3)
const RELATED_AREAS: [string, string][] = [
  ["sales", "marketing"],
  ["sales", "cs"],
  ["product", "engineering"],
  ["product", "design"],
  ["design", "engineering"],
  ["data", "engineering"],
  ["finance", "operations"],
  ["finance", "procurement"],
  ["hr", "operations"],
  ["legal", "finance"],
  ["supply_chain", "operations"],
  ["supply_chain", "procurement"],
  ["strategy", "operations"],
  ["comms", "marketing"],
  ["support", "cs"],
  ["infosec", "engineering"],
];

// C-suite leadership pairs (from doc block 3, entries 156-169)
const LEADERSHIP_CROSS_SCORES: [string, string, number][] = [
  ["sales", "engineering", 70],
  ["sales", "product", 85],
  ["sales", "marketing", 82],
  ["sales", "cs", 80],
  ["marketing", "product", 80],
  ["product", "engineering", 85],
  ["product", "data", 72],
  ["engineering", "infosec", 78],
  ["finance", "legal", 75],
  ["finance", "operations", 80],
  ["finance", "hr", 75],
  ["operations", "hr", 75],
];

// ==========================================
// BUILD LOOKUP MAP
// ==========================================

function makeKey(a: string, b: string): string {
  return a <= b ? `${a}|${b}` : `${b}|${a}`;
}

const scoreMap = new Map<string, number>();

for (const [a, b, score] of CROSS_AREA_SCORES) {
  scoreMap.set(makeKey(a, b), score);
}

const relatedSet = new Set<string>();
for (const [a, b] of RELATED_AREAS) {
  relatedSet.add(makeKey(a, b));
}

const leadershipMap = new Map<string, number>();
for (const [a, b, score] of LEADERSHIP_CROSS_SCORES) {
  leadershipMap.set(makeKey(a, b), score);
}

// ==========================================
// AREA DETECTION
// ==========================================

function keywordMatches(lower: string, kw: string): boolean {
  if (kw.length <= 3) {
    const re = new RegExp(`\\b${kw}\\b`, "i");
    return re.test(lower);
  }
  return lower.includes(kw);
}

export function detectArea(position: string): string | null {
  if (!position) return null;
  const lower = position.toLowerCase().trim();

  if (FOUNDER_RE.test(position)) return null;

  for (const [keyword, area] of DISAMBIGUATION) {
    if (keywordMatches(lower, keyword)) return area;
  }

  for (const [area, keywords] of Object.entries(AREAS)) {
    if (keywords.some((kw) => keywordMatches(lower, kw))) return area;
  }

  const csuite = getCSuiteArea(position);
  if (csuite) return csuite;

  return null;
}

export function isLeadershipRole(position: string): boolean {
  return LEADERSHIP_PATTERNS.some((p) => p.test(position));
}

export function getCSuiteArea(position: string): string | null {
  for (const [area, patterns] of Object.entries(C_SUITE_OF_AREA)) {
    if (patterns.some((p) => p.test(position))) return area;
  }
  return null;
}

// ==========================================
// COMPATIBILITY LOOKUP
// ==========================================

export interface CompatibilityResult {
  score: number | null;
  roleCompatibility: RoleCompatibility;
  candidateArea: string | null;
  referenceArea: string | null;
  matchLevel: "same_area" | "cross_area" | "related" | "leadership" | "fallback" | "insufficient_data";
  confidence: "high" | "medium" | "low" | "very_low" | "none";
}

function isDirectLeadershipOf(refPosition: string, candidateArea: string): boolean {
  if (FOUNDER_RE.test(refPosition)) return true;

  const csuite = getCSuiteArea(refPosition);
  if (csuite === candidateArea) return true;

  const refArea = detectArea(refPosition);
  if (refArea === candidateArea && isLeadershipRole(refPosition)) return true;

  return false;
}

function deriveRoleCompatibility(
  candidateArea: string | null,
  referenceArea: string | null,
  candidateRole: string,
  referenceRole: string,
  score: number,
): RoleCompatibility {
  if (!candidateRole || !referenceRole) return "unknown";

  if (candidateArea && isDirectLeadershipOf(referenceRole, candidateArea)) {
    return "direct_leadership";
  }

  if (candidateArea && referenceArea && candidateArea === referenceArea) {
    if (isLeadershipRole(referenceRole)) return "area_leadership";
    return "same_function";
  }

  if (score >= 60) return "related_area";
  if (score >= 20) return "unrelated_area";
  if (candidateArea === null && referenceArea === null) return "unknown";

  return "unrelated_area";
}

export function lookupCompatibility(
  candidateRole: string,
  referenceRole: string,
): CompatibilityResult {
  const candidateArea = detectArea(candidateRole);
  const referenceArea = detectArea(referenceRole);

  const isFounder = FOUNDER_RE.test(referenceRole);

  if (candidateArea && isFounder) {
    return {
      score: 90,
      roleCompatibility: "direct_leadership",
      candidateArea,
      referenceArea: null,
      matchLevel: "leadership",
      confidence: "medium",
    };
  }

  if (!candidateArea && !referenceArea) {
    if (isFounder) {
      return {
        score: 80,
        roleCompatibility: "area_leadership",
        candidateArea: null,
        referenceArea: null,
        matchLevel: "fallback",
        confidence: "very_low",
      };
    }
    return {
      score: null,
      roleCompatibility: "unknown",
      candidateArea: null,
      referenceArea: null,
      matchLevel: "insufficient_data",
      confidence: "none",
    };
  }

  if (candidateArea && referenceArea && candidateArea === referenceArea) {
    const roleCompat = deriveRoleCompatibility(candidateArea, referenceArea, candidateRole, referenceRole, SELF_AREA_SCORE);
    return {
      score: SELF_AREA_SCORE,
      roleCompatibility: roleCompat,
      candidateArea,
      referenceArea,
      matchLevel: "same_area",
      confidence: "high",
    };
  }

  if (candidateArea && referenceArea) {
    const key = makeKey(candidateArea, referenceArea);
    const matrixScore = scoreMap.get(key);

    if (matrixScore !== undefined) {
      const bothLeadership = isLeadershipRole(candidateRole) && isLeadershipRole(referenceRole);
      let finalScore = matrixScore;
      let level: CompatibilityResult["matchLevel"] = "cross_area";

      if (bothLeadership) {
        const leaderScore = leadershipMap.get(key);
        if (leaderScore !== undefined && leaderScore >= matrixScore) {
          finalScore = leaderScore;
          level = "leadership";
        }
      }

      const roleCompat = deriveRoleCompatibility(candidateArea, referenceArea, candidateRole, referenceRole, finalScore);
      return {
        score: finalScore,
        roleCompatibility: roleCompat,
        candidateArea,
        referenceArea,
        matchLevel: level,
        confidence: finalScore >= 60 ? "high" : "medium",
      };
    }

    if (relatedSet.has(key)) {
      const roleCompat = deriveRoleCompatibility(candidateArea, referenceArea, candidateRole, referenceRole, 40);
      return {
        score: 40,
        roleCompatibility: roleCompat,
        candidateArea,
        referenceArea,
        matchLevel: "related",
        confidence: "low",
      };
    }

    return {
      score: 20,
      roleCompatibility: "unrelated_area",
      candidateArea,
      referenceArea,
      matchLevel: "fallback",
      confidence: "low",
    };
  }

  return {
    score: null,
    roleCompatibility: "unknown",
    candidateArea,
    referenceArea,
    matchLevel: "insufficient_data",
    confidence: "none",
  };
}

// Bridge functions for backward compatibility with scoring.ts
export function classifyRoleCompatibilityV2(
  candidateRole: string,
  referenceRole: string,
): RoleCompatibility {
  return lookupCompatibility(candidateRole, referenceRole).roleCompatibility;
}

export function scoreFunctionalCompatibilityV2(
  candidateRole: string,
  referenceRole: string,
): number {
  return lookupCompatibility(candidateRole, referenceRole).score ?? 50;
}

// Stats for diagnostics
export function getMatrixStats(): {
  totalAreas: number;
  totalCrossAreaPairs: number;
  coveredPairs: number;
  relatedPairs: number;
  uncoveredPairs: number;
} {
  const areas = Object.keys(AREAS);
  const totalAreas = areas.length;
  const totalPairs = (totalAreas * (totalAreas - 1)) / 2;

  const coveredPairs = scoreMap.size;
  const relatedOnly = [...relatedSet].filter((k) => !scoreMap.has(k)).length;

  return {
    totalAreas,
    totalCrossAreaPairs: totalPairs,
    coveredPairs,
    relatedPairs: relatedOnly,
    uncoveredPairs: totalPairs - coveredPairs - relatedOnly,
  };
}
