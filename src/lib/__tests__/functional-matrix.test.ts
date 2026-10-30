import { describe, it, expect } from "vitest";
import {
  detectArea,
  isLeadershipRole,
  getCSuiteArea,
  lookupCompatibility,
  classifyRoleCompatibilityV2,
  scoreFunctionalCompatibilityV2,
  getMatrixStats,
  AREAS,
} from "../functional-matrix";

// ==========================================
// 1. MATRIX COVERAGE & STATS
// ==========================================

describe("matrix coverage", () => {
  it("has all 17 canonical areas", () => {
    const stats = getMatrixStats();
    expect(stats.totalAreas).toBe(17);
  });

  it("covers all 136 cross-area pairs (C(17,2))", () => {
    const stats = getMatrixStats();
    expect(stats.totalCrossAreaPairs).toBe(136);
    expect(stats.coveredPairs).toBe(136);
    expect(stats.uncoveredPairs).toBe(0);
  });

  it("17 areas match expected list", () => {
    const expected = [
      "sales", "marketing", "cs", "product", "engineering", "design",
      "operations", "finance", "hr", "legal", "data", "infosec",
      "procurement", "strategy", "support", "supply_chain", "comms",
    ];
    expect(Object.keys(AREAS).sort()).toEqual(expected.sort());
  });
});

// ==========================================
// 2. AREA DETECTION (detectArea)
// ==========================================

describe("detectArea", () => {
  describe("basic area detection", () => {
    const cases: [string, string][] = [
      ["SDR", "sales"],
      ["Account Executive", "sales"],
      ["Inside Sales Representative", "sales"],
      ["Marketing Analyst", "marketing"],
      ["Growth Manager", "marketing"],
      ["SEO Specialist", "marketing"],
      ["Customer Success Manager", "cs"],
      ["CSM", "cs"],
      ["Onboarding Specialist", "cs"],
      ["Product Manager", "product"],
      ["Product Owner", "product"],
      ["Software Developer", "engineering"],
      ["Backend Engineer", "engineering"],
      ["QA Analyst", "engineering"],
      ["SRE", "engineering"],
      ["UX Designer", "design"],
      ["UI Designer", "design"],
      ["Art Director", "design"],
      ["Operations Manager", "operations"],
      ["PMO Lead", "operations"],
      ["Finance Analyst", "finance"],
      ["Controller", "finance"],
      ["FP&A Manager", "finance"],
      ["HR Business Partner", "hr"],
      ["Talent Acquisition", "hr"],
      ["Recruiter", "hr"],
      ["Legal Counsel", "legal"],
      ["Compliance Officer", "legal"],
      ["Data Scientist", "data"],
      ["BI Analyst", "data"],
      ["Machine Learning Engineer", "data"],
      ["Security Engineer", "infosec"],
      ["CISO", "infosec"],
      ["AppSec Analyst", "infosec"],
      ["Procurement Manager", "procurement"],
      ["Sourcing Specialist", "procurement"],
      ["Strategy Consultant", "strategy"],
      ["BizOps Analyst", "strategy"],
      ["Support Analyst", "support"],
      ["Customer Service Rep", "support"],
      ["Logistics Coordinator", "supply_chain"],
      ["Supply Chain Manager", "supply_chain"],
      ["Demand Planning Analyst", "supply_chain"],
      ["PR Specialist", "comms"],
      ["Corporate Communications Manager", "comms"],
    ];

    for (const [role, expected] of cases) {
      it(`"${role}" -> ${expected}`, () => {
        expect(detectArea(role)).toBe(expected);
      });
    }
  });

  describe("disambiguation rules", () => {
    it("'Customer Success Manager' -> cs (not sales)", () => {
      expect(detectArea("Customer Success Manager")).toBe("cs");
    });

    it("'CSM' -> cs (not sales)", () => {
      expect(detectArea("CSM")).toBe("cs");
    });

    it("'Customer Experience Lead' -> cs", () => {
      expect(detectArea("Customer Experience Lead")).toBe("cs");
    });

    it("'Security Engineer' -> infosec (not engineering)", () => {
      expect(detectArea("Security Engineer")).toBe("infosec");
    });

    it("'Cloud Security Architect' -> infosec", () => {
      expect(detectArea("Cloud Security Architect")).toBe("infosec");
    });

    it("'Data Engineering Lead' -> data (not engineering)", () => {
      expect(detectArea("Data Engineering Lead")).toBe("data");
    });

    it("'Machine Learning Engineer' -> data", () => {
      expect(detectArea("Machine Learning Engineer")).toBe("data");
    });

    it("'Supply Chain Director' -> supply_chain (not operations)", () => {
      expect(detectArea("Supply Chain Director")).toBe("supply_chain");
    });

    it("'Procurement Specialist' -> procurement (not operations)", () => {
      expect(detectArea("Procurement Specialist")).toBe("procurement");
    });

    it("'Revenue Operations Manager' -> sales", () => {
      expect(detectArea("Revenue Operations Manager")).toBe("sales");
    });

    it("'Product Marketing Manager' -> product", () => {
      expect(detectArea("Product Marketing Manager")).toBe("product");
    });

    it("'Social Media Manager' -> marketing", () => {
      expect(detectArea("Social Media Manager")).toBe("marketing");
    });
  });

  describe("PT-BR titles", () => {
    it("'Gerente de Vendas' -> sales", () => {
      expect(detectArea("Gerente de Vendas")).toBe("sales");
    });

    it("'Analista Financeiro' -> finance", () => {
      expect(detectArea("Analista Financeiro")).toBe("finance");
    });

    it("'Gerente de Operacoes' -> operations", () => {
      expect(detectArea("Gerente de Operacoes")).toBe("operations");
    });

    it("'Analista de Dados' -> data", () => {
      expect(detectArea("Analista de Dados")).toBe("data");
    });

    it("'Analista de Seguranca' -> infosec", () => {
      expect(detectArea("Analista de Seguranca")).toBe("infosec");
    });
  });

  describe("edge cases", () => {
    it("empty string -> null", () => {
      expect(detectArea("")).toBeNull();
    });

    it("unrecognized role -> null", () => {
      expect(detectArea("Astronaut")).toBeNull();
      expect(detectArea("Pilot")).toBeNull();
    });

    it("'Founder & CEO' -> null (founders have no area)", () => {
      expect(detectArea("Founder & CEO")).toBeNull();
    });

    it("'Co-Founder' -> null", () => {
      expect(detectArea("Co-Founder")).toBeNull();
    });

    it("'Socio-Fundador' -> null", () => {
      expect(detectArea("Socio-Fundador")).toBeNull();
    });
  });
});

// ==========================================
// 3. LEADERSHIP DETECTION
// ==========================================

describe("isLeadershipRole", () => {
  it("detects Head/Lead/Manager/Director titles", () => {
    expect(isLeadershipRole("Head of Sales")).toBe(true);
    expect(isLeadershipRole("Engineering Manager")).toBe(true);
    expect(isLeadershipRole("Sales Director")).toBe(true);
    expect(isLeadershipRole("Tech Lead")).toBe(true);
    expect(isLeadershipRole("VP of Marketing")).toBe(true);
    expect(isLeadershipRole("Gerente de Vendas")).toBe(true);
    expect(isLeadershipRole("Diretor Financeiro")).toBe(true);
    expect(isLeadershipRole("Coordenador de RH")).toBe(true);
  });

  it("does NOT flag individual contributor roles", () => {
    expect(isLeadershipRole("Software Developer")).toBe(false);
    expect(isLeadershipRole("SDR")).toBe(false);
    expect(isLeadershipRole("Marketing Analyst")).toBe(false);
    expect(isLeadershipRole("Data Scientist")).toBe(false);
  });
});

describe("getCSuiteArea", () => {
  const cases: [string, string][] = [
    ["CRO", "sales"],
    ["Chief Revenue Officer", "sales"],
    ["CMO", "marketing"],
    ["CFO", "finance"],
    ["COO", "operations"],
    ["CTO", "engineering"],
    ["CPO", "product"],
    ["CHRO", "hr"],
    ["CDO", "data"],
    ["CISO", "infosec"],
    ["CLO", "legal"],
  ];

  for (const [title, area] of cases) {
    it(`"${title}" -> ${area}`, () => {
      expect(getCSuiteArea(title)).toBe(area);
    });
  }

  it("returns null for non-C-suite roles", () => {
    expect(getCSuiteArea("Software Developer")).toBeNull();
    expect(getCSuiteArea("Marketing Analyst")).toBeNull();
  });
});

// ==========================================
// 4. SAME-AREA PAIRS (intra-area)
// ==========================================

describe("same-area compatibility", () => {
  it("same area -> score 85, matchLevel 'same_area', confidence 'high'", () => {
    const result = lookupCompatibility("SDR", "Account Executive");
    expect(result.score).toBe(85);
    expect(result.matchLevel).toBe("same_area");
    expect(result.confidence).toBe("high");
    expect(result.candidateArea).toBe("sales");
    expect(result.referenceArea).toBe("sales");
  });

  it("engineering + engineering -> same_area", () => {
    const result = lookupCompatibility("Backend Engineer", "Frontend Developer");
    expect(result.score).toBe(85);
    expect(result.matchLevel).toBe("same_area");
    expect(result.roleCompatibility).toBe("same_function");
  });

  it("HR + HR -> same_area", () => {
    const result = lookupCompatibility("Recruiter", "HRBP");
    expect(result.score).toBe(85);
    expect(result.roleCompatibility).toBe("same_function");
  });

  it("same area with leadership reference -> area_leadership", () => {
    const result = lookupCompatibility("SDR", "Head of Sales");
    expect(result.score).toBe(85);
    expect(result.roleCompatibility).toBe("direct_leadership");
  });
});

// ==========================================
// 5. CROSS-AREA PAIRS (high compatibility)
// ==========================================

describe("high compatibility cross-area pairs (score >= 70)", () => {
  const highPairs: [string, string, number, string][] = [
    ["Product Manager", "UX Designer", 88, "product-design"],
    ["Product Manager", "Software Developer", 85, "product-engineering"],
    ["SDR", "Customer Success Manager", 80, "sales-cs"],
    ["Software Developer", "Data Engineer", 78, "engineering-data"],
    ["SDR", "Marketing Analyst", 75, "sales-marketing"],
    ["Operations Manager", "Finance Analyst", 75, "operations-finance"],
    ["Supply Chain Manager", "Procurement Specialist", 75, "supply_chain-procurement"],
    ["Software Developer", "Security Engineer", 75, "engineering-infosec"],
    ["Finance Analyst", "FP&A Manager", 85, "finance-finance (same area)"],
    ["Marketing Analyst", "Product Manager", 72, "marketing-product"],
    ["Customer Success Manager", "Product Manager", 72, "cs-product"],
    ["Data Scientist", "Product Manager", 72, "data-product"],
    ["Finance Analyst", "Procurement Manager", 73, "finance-procurement"],
    ["Legal Counsel", "Procurement Manager", 70, "legal-procurement"],
    ["Legal Counsel", "Finance Analyst", 70, "legal-finance"],
    ["HR Business Partner", "Legal Counsel", 70, "hr-legal"],
    ["Marketing Analyst", "Data Scientist", 70, "marketing-data"],
    ["Marketing Analyst", "PR Specialist", 70, "marketing-comms"],
    ["Customer Success Manager", "Support Analyst", 70, "cs-support"],
  ];

  for (const [candRole, refRole, expectedScore, label] of highPairs) {
    it(`${label}: score ${expectedScore}`, () => {
      const result = lookupCompatibility(candRole, refRole);
      expect(result.score).toBe(expectedScore);
    });
  }
});

// ==========================================
// 6. CROSS-AREA PAIRS (medium compatibility)
// ==========================================

describe("medium compatibility cross-area pairs (40-69)", () => {
  const mediumPairs: [string, string, number, string][] = [
    ["SDR", "Product Manager", 62, "sales-product"],
    ["SDR", "Software Developer", 55, "sales-engineering"],
    ["SDR", "Strategy Consultant", 55, "sales-strategy"],
    ["SDR", "Support Analyst", 50, "sales-support"],
    ["SDR", "Operations Manager", 45, "sales-operations"],
    ["SDR", "Data Scientist", 45, "sales-data"],
    ["SDR", "Finance Analyst", 40, "sales-finance"],
    ["Marketing Analyst", "UX Designer", 65, "marketing-design"],
    ["Marketing Analyst", "Customer Success Manager", 60, "marketing-cs"],
    ["HR Business Partner", "Finance Analyst", 75, "hr-finance"],
    ["Engineering Manager", "Operations Manager", 40, "engineering-operations"],
    ["Data Scientist", "Strategy Consultant", 68, "data-strategy"],
    ["Operations Manager", "Strategy Consultant", 68, "operations-strategy"],
    ["Operations Manager", "Procurement Manager", 65, "operations-procurement"],
    ["Operations Manager", "Supply Chain Manager", 65, "operations-supply_chain"],
    ["Operations Manager", "HR Business Partner", 60, "operations-hr"],
    ["Finance Analyst", "Supply Chain Manager", 65, "finance-supply_chain"],
    ["Finance Analyst", "Strategy Consultant", 72, "finance-strategy"],
  ];

  for (const [candRole, refRole, expectedScore, label] of mediumPairs) {
    it(`${label}: score ${expectedScore}`, () => {
      const result = lookupCompatibility(candRole, refRole);
      expect(result.score).toBe(expectedScore);
    });
  }
});

// ==========================================
// 7. LOW COMPATIBILITY PAIRS
// ==========================================

describe("low compatibility cross-area pairs (< 30)", () => {
  const lowPairs: [string, string, string][] = [
    ["SDR", "Security Engineer", "sales-infosec"],
    ["SDR", "Procurement Manager", "sales-procurement"],
    ["SDR", "Legal Counsel", "sales-legal"],
    ["UX Designer", "Finance Analyst", "design-finance"],
    ["UX Designer", "Legal Counsel", "design-legal"],
    ["UX Designer", "Procurement Manager", "design-procurement"],
    ["UX Designer", "Supply Chain Manager", "design-supply_chain"],
    ["Security Engineer", "PR Specialist", "infosec-comms"],
    ["Procurement Manager", "PR Specialist", "procurement-comms"],
  ];

  for (const [candRole, refRole, label] of lowPairs) {
    it(`${label}: score < 30`, () => {
      const result = lookupCompatibility(candRole, refRole);
      expect(result.score).toBeLessThan(30);
    });
  }
});

// ==========================================
// 8. SYMMETRY: A->B same score as B->A (base scores)
// ==========================================

describe("symmetry: A evaluating B scores same as B evaluating A (base scores)", () => {
  const pairs: [string, string][] = [
    ["SDR", "Marketing Analyst"],
    ["Software Developer", "UX Designer"],
    ["Finance Analyst", "Legal Counsel"],
    ["Data Scientist", "Product Manager"],
    ["HR Business Partner", "Operations Manager"],
    ["Support Analyst", "Customer Success Manager"],
    ["Procurement Manager", "Supply Chain Manager"],
  ];

  for (const [roleA, roleB] of pairs) {
    it(`${roleA} <-> ${roleB}`, () => {
      const ab = lookupCompatibility(roleA, roleB);
      const ba = lookupCompatibility(roleB, roleA);
      expect(ab.score).toBe(ba.score);
    });
  }
});

// ==========================================
// 9. DIRECTIONALITY: Leadership detection makes lookup asymmetric
// ==========================================

describe("directionality via leadership", () => {
  it("IC -> Manager: direct_leadership (ref is manager of candidate area)", () => {
    const result = lookupCompatibility("SDR", "Head of Sales");
    expect(result.roleCompatibility).toBe("direct_leadership");
  });

  it("Manager candidate + IC reference from same area: same_function", () => {
    const result = lookupCompatibility("Head of Sales", "SDR");
    expect(result.roleCompatibility).toBe("same_function");
    expect(result.matchLevel).toBe("same_area");
  });

  it("IC -> cross-area Manager: related_area (not direct leadership)", () => {
    const result = lookupCompatibility("SDR", "Head of Marketing");
    expect(result.roleCompatibility).toBe("related_area");
    expect(result.score).toBe(75);
  });

  it("C-suite cross-area: leadership bonus when both are leaders", () => {
    const icToIc = lookupCompatibility("SDR", "Marketing Analyst");
    const cToC = lookupCompatibility("VP of Sales", "CMO");
    expect(cToC.score).not.toBeNull();
    expect(icToIc.score).not.toBeNull();
    expect(cToC.score!).toBeGreaterThan(icToIc.score!);
    expect(cToC.matchLevel).toBe("leadership");
  });

  it("CTO -> Engineering IC: direct_leadership", () => {
    const result = lookupCompatibility("Software Developer", "CTO");
    expect(result.roleCompatibility).toBe("direct_leadership");
  });

  it("CFO -> Finance IC: direct_leadership", () => {
    const result = lookupCompatibility("Finance Analyst", "CFO");
    expect(result.roleCompatibility).toBe("direct_leadership");
  });
});

// ==========================================
// 10. FOUNDERS
// ==========================================

describe("founder handling", () => {
  it("Founder evaluating any candidate -> direct_leadership, score 90", () => {
    const result = lookupCompatibility("SDR", "Founder & CEO");
    expect(result.roleCompatibility).toBe("direct_leadership");
    expect(result.score).toBe(90);
    expect(result.matchLevel).toBe("leadership");
  });

  it("Co-Founder evaluating engineering candidate -> direct_leadership", () => {
    const result = lookupCompatibility("Software Developer", "Co-Founder & CTO");
    expect(result.roleCompatibility).toBe("direct_leadership");
    expect(result.score).toBe(90);
  });

  it("Socio-Fundador -> direct_leadership", () => {
    const result = lookupCompatibility("Marketing Analyst", "Socio-Fundador");
    expect(result.roleCompatibility).toBe("direct_leadership");
    expect(result.score).toBe(90);
  });

  it("both unknown: founder ref -> area_leadership, score 80", () => {
    const result = lookupCompatibility("Astronaut", "Co-Founder");
    expect(result.roleCompatibility).toBe("area_leadership");
    expect(result.score).toBe(80);
  });
});

// ==========================================
// 11. REQUIREMENT #8: Absence != Incompatibility
// ==========================================

describe("absence of specific combination is NOT incompatibility", () => {
  it("unknown role pair -> score null, insufficient_data", () => {
    const result = lookupCompatibility("Astronaut", "Pilot");
    expect(result.score).toBeNull();
    expect(result.roleCompatibility).toBe("unknown");
    expect(result.matchLevel).toBe("insufficient_data");
    expect(result.confidence).toBe("none");
  });

  it("one known area + unknown role -> score null, insufficient_data", () => {
    const result = lookupCompatibility("SDR", "Astronaut");
    expect(result.score).toBeNull();
    expect(result.roleCompatibility).toBe("unknown");
    expect(result.matchLevel).toBe("insufficient_data");
  });

  it("unknown + known -> score null, insufficient_data", () => {
    const result = lookupCompatibility("Pilot", "Software Developer");
    expect(result.score).toBeNull();
    expect(result.roleCompatibility).toBe("unknown");
    expect(result.matchLevel).toBe("insufficient_data");
  });

  it("empty roles -> score null (no false measurement)", () => {
    const result = lookupCompatibility("", "");
    expect(result.score).toBeNull();
    expect(result.roleCompatibility).toBe("unknown");
    expect(result.matchLevel).toBe("insufficient_data");
  });

  it("one empty role -> insufficient_data, not low", () => {
    const result = lookupCompatibility("SDR", "");
    expect(result.score).toBeNull();
    expect(result.roleCompatibility).toBe("unknown");
    expect(result.matchLevel).toBe("insufficient_data");
  });

  it("lowest known cross-area pair is 10, not 0", () => {
    const allScores: number[] = [];
    const areas = Object.keys(AREAS);
    for (let i = 0; i < areas.length; i++) {
      for (let j = i + 1; j < areas.length; j++) {
        const candKw = AREAS[areas[i]][0];
        const refKw = AREAS[areas[j]][0];
        const result = lookupCompatibility(candKw, refKw);
        expect(result.score).not.toBeNull();
        allScores.push(result.score!);
      }
    }
    expect(Math.min(...allScores)).toBeGreaterThanOrEqual(10);
  });

  it("insufficient_data is a distinct state, not a low score", () => {
    const unknown = lookupCompatibility("Astronaut", "Pilot");
    const low = lookupCompatibility("UX Designer", "Finance Analyst");
    expect(unknown.matchLevel).toBe("insufficient_data");
    expect(unknown.score).toBeNull();
    expect(low.matchLevel).not.toBe("insufficient_data");
    expect(low.score).not.toBeNull();
  });
});

// ==========================================
// 12. REQUIREMENT #9: Functional compatibility != evidence of relationship
// ==========================================

describe("functional compatibility is independent of evidence", () => {
  it("lookupCompatibility does not consider evidence/overlap", () => {
    const result = lookupCompatibility("SDR", "Marketing Analyst");
    expect(result).not.toHaveProperty("evidence");
    expect(result).not.toHaveProperty("overlapMonths");
    expect(result).not.toHaveProperty("evidenceTier");
  });

  it("same roles produce same compatibility regardless of context", () => {
    const r1 = lookupCompatibility("Product Manager", "UX Designer");
    const r2 = lookupCompatibility("Product Manager", "UX Designer");
    expect(r1.score).toBe(r2.score);
    expect(r1.roleCompatibility).toBe(r2.roleCompatibility);
  });
});

// ==========================================
// 13. CLASSIFICATION THRESHOLDS (interpreter integration)
// ==========================================

describe("score-to-classification mapping", () => {
  it("score >= 80 -> 'high' classification potential", () => {
    const result = lookupCompatibility("Product Manager", "UX Designer");
    expect(result.score).not.toBeNull();
    expect(result.score!).toBeGreaterThanOrEqual(80);
  });

  it("score 60-79 -> 'good' classification potential", () => {
    const result = lookupCompatibility("SDR", "Marketing Analyst");
    expect(result.score).not.toBeNull();
    expect(result.score!).toBeGreaterThanOrEqual(60);
    expect(result.score!).toBeLessThan(80);
  });

  it("score 40-59 -> 'partial' classification potential", () => {
    const result = lookupCompatibility("SDR", "Operations Manager");
    expect(result.score).not.toBeNull();
    expect(result.score!).toBeGreaterThanOrEqual(40);
    expect(result.score!).toBeLessThan(60);
  });

  it("score < 40 -> 'low' classification potential", () => {
    const result = lookupCompatibility("UX Designer", "Finance Analyst");
    expect(result.score).not.toBeNull();
    expect(result.score!).toBeLessThan(40);
  });

  it("null score -> 'insufficient_data' classification", () => {
    const result = lookupCompatibility("Astronaut", "Pilot");
    expect(result.score).toBeNull();
    expect(result.matchLevel).toBe("insufficient_data");
  });
});

// ==========================================
// 14. BRIDGE FUNCTIONS (backward compatibility)
// ==========================================

describe("classifyRoleCompatibilityV2", () => {
  it("delegates to lookupCompatibility", () => {
    const direct = lookupCompatibility("SDR", "Account Executive");
    const bridge = classifyRoleCompatibilityV2("SDR", "Account Executive");
    expect(bridge).toBe(direct.roleCompatibility);
  });
});

describe("scoreFunctionalCompatibilityV2", () => {
  it("delegates to lookupCompatibility", () => {
    const direct = lookupCompatibility("SDR", "Marketing Analyst");
    const bridge = scoreFunctionalCompatibilityV2("SDR", "Marketing Analyst");
    expect(bridge).toBe(direct.score);
  });
});

// ==========================================
// 15. LEADERSHIP CROSS-AREA BONUS
// ==========================================

describe("leadership cross-area bonus", () => {
  it("two leaders in covered pair get higher score", () => {
    const icPair = lookupCompatibility("SDR", "Marketing Analyst");
    const leaderPair = lookupCompatibility("VP of Sales", "CMO");
    expect(leaderPair.score).not.toBeNull();
    expect(icPair.score).not.toBeNull();
    expect(leaderPair.score!).toBeGreaterThan(icPair.score!);
  });

  it("only one leader: no bonus", () => {
    const result = lookupCompatibility("VP of Sales", "Marketing Analyst");
    expect(result.matchLevel).toBe("cross_area");
  });

  it("product-engineering leadership pair", () => {
    const result = lookupCompatibility("CPO", "CTO");
    expect(result.matchLevel).toBe("leadership");
    expect(result.score).toBe(85);
  });

  it("finance-operations leadership pair", () => {
    const result = lookupCompatibility("CFO", "COO");
    expect(result.matchLevel).toBe("leadership");
    expect(result.score).toBe(80);
  });

  it("leadership pair NOT in table uses base score", () => {
    const result = lookupCompatibility("Head of Design", "Head of Legal");
    expect(result.matchLevel).toBe("cross_area");
  });
});

// ==========================================
// 16. EDGE CASES & ROBUSTNESS
// ==========================================

describe("edge cases", () => {
  it("case insensitive", () => {
    const lower = lookupCompatibility("sdr", "marketing analyst");
    const upper = lookupCompatibility("SDR", "MARKETING ANALYST");
    expect(lower.score).toBe(upper.score);
  });

  it("handles extra whitespace in titles", () => {
    expect(detectArea(" Software Developer ")).toBe("engineering");
  });

  it("handles compound titles with multiple areas", () => {
    const result = lookupCompatibility("Product Marketing Manager", "Software Developer");
    expect(result.candidateArea).toBe("product");
  });

  it("very long title still detects area", () => {
    const result = detectArea("Senior Staff Software Development Engineer II - Platform Infrastructure");
    expect(result).toBe("engineering");
  });

  it("title with special chars", () => {
    const result = detectArea("FP&A Manager");
    expect(result).toBe("finance");
  });
});

// ==========================================
// 17. COMPREHENSIVE SIMULATION: All 17 areas against each other
// ==========================================

describe("all 17x17 area combinations produce valid results", () => {
  const areaRoles: Record<string, string> = {
    sales: "SDR",
    marketing: "Marketing Analyst",
    cs: "Customer Success Manager",
    product: "Product Manager",
    engineering: "Software Developer",
    design: "UX Designer",
    operations: "Operations Manager",
    finance: "Finance Analyst",
    hr: "Recruiter",
    legal: "Legal Counsel",
    data: "Data Scientist",
    infosec: "Security Engineer",
    procurement: "Procurement Specialist",
    strategy: "Strategy Consultant",
    support: "Support Analyst",
    supply_chain: "Supply Chain Manager",
    comms: "PR Specialist",
  };

  const areas = Object.keys(areaRoles);

  for (const candArea of areas) {
    for (const refArea of areas) {
      it(`${candArea} -> ${refArea}: valid result`, () => {
        const result = lookupCompatibility(areaRoles[candArea], areaRoles[refArea]);
        expect(result.score).not.toBeNull();
        expect(result.score!).toBeGreaterThanOrEqual(10);
        expect(result.score!).toBeLessThanOrEqual(100);
        expect(result.candidateArea).toBe(candArea);
        expect(result.referenceArea).toBe(refArea);
        expect(["same_area", "cross_area", "related", "leadership", "fallback"]).toContain(result.matchLevel);
        expect(["high", "medium", "low", "very_low"]).toContain(result.confidence);
        expect([
          "same_function", "direct_leadership", "area_leadership",
          "related_area", "unrelated_area", "unknown",
        ]).toContain(result.roleCompatibility);

        if (candArea === refArea) {
          expect(result.matchLevel).toBe("same_area");
          expect(result.score).toBe(85);
        }
      });
    }
  }
});
