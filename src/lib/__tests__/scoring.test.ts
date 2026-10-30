import { describe, it, expect } from "vitest";
import {
  scoreTemporalOverlap,
  classifyRoleCompatibility,
  calculateScore,
  assessConfidence,
  scoreFunctionalCompatibility,
  scoreHierarchicalProximity,
  type ScoringInput,
} from "../scoring";
import type { DensityInfo } from "../density";

const neutralDensity: DensityInfo = {
  companySize: null,
  modifier: 1.0,
  applied: false,
};

describe("scoreTemporalOverlap (diminishing returns curve)", () => {
  it("returns 0 for < 3 months (ineligible)", () => {
    expect(scoreTemporalOverlap(0)).toBe(0);
    expect(scoreTemporalOverlap(1)).toBe(0);
    expect(scoreTemporalOverlap(2)).toBe(0);
  });

  it("returns 30 at exactly 3 months", () => {
    expect(scoreTemporalOverlap(3)).toBe(30);
  });

  it("returns 55 at 6 months", () => {
    expect(scoreTemporalOverlap(6)).toBe(55);
  });

  it("returns 80 at 12 months", () => {
    expect(scoreTemporalOverlap(12)).toBe(80);
  });

  it("returns 95 at 24 months", () => {
    expect(scoreTemporalOverlap(24)).toBe(95);
  });

  it("returns 100 at 36 months", () => {
    expect(scoreTemporalOverlap(36)).toBe(100);
  });

  it("returns 100 at > 36 months", () => {
    expect(scoreTemporalOverlap(48)).toBe(100);
    expect(scoreTemporalOverlap(60)).toBe(100);
  });

  it("is monotonically increasing", () => {
    let prev = 0;
    for (let m = 3; m <= 40; m++) {
      const val = scoreTemporalOverlap(m);
      expect(val).toBeGreaterThanOrEqual(prev);
      prev = val;
    }
  });

  it("shows diminishing returns: 3-12m gains more than 12-24m", () => {
    const gain3to12 = scoreTemporalOverlap(12) - scoreTemporalOverlap(3);
    const gain12to24 = scoreTemporalOverlap(24) - scoreTemporalOverlap(12);
    expect(gain3to12).toBeGreaterThan(gain12to24);
  });
});

describe("classifyRoleCompatibility", () => {
  it("same_function: SDR vs Sales", () => {
    expect(classifyRoleCompatibility("SDR", "Sales")).toBe("same_function");
  });

  it("same_function: Marketing Analyst vs Content Analyst", () => {
    expect(classifyRoleCompatibility("Marketing Analyst", "Content Analyst")).toBe("same_function");
  });

  it("direct_leadership: SDR vs Gerente de Vendas", () => {
    expect(classifyRoleCompatibility("SDR", "Gerente de Vendas")).toBe("direct_leadership");
  });

  it("direct_leadership: Sales vs Head of Sales", () => {
    expect(classifyRoleCompatibility("Sales", "Head of Sales")).toBe("direct_leadership");
  });

  it("direct_leadership: any role vs Founder (P15)", () => {
    expect(classifyRoleCompatibility("Sales", "Founder & CEO")).toBe("direct_leadership");
    expect(classifyRoleCompatibility("Developer", "Co-Founder & CTO")).toBe("direct_leadership");
  });

  it("related_area: Sales vs Marketing Analyst", () => {
    expect(classifyRoleCompatibility("Sales", "Marketing Analyst")).toBe("related_area");
  });

  it("related_area: Finance Analyst vs Operations Manager", () => {
    expect(classifyRoleCompatibility("Finance Analyst", "Operations Manager")).toBe("related_area");
  });

  it("unrelated_area: Sales vs Developer", () => {
    expect(classifyRoleCompatibility("Sales", "Developer")).toBe("unrelated_area");
  });

  it("unrelated_area: Marketing vs Finance Analyst", () => {
    expect(classifyRoleCompatibility("Marketing Analyst", "Finance Analyst")).toBe("unrelated_area");
  });

  it("unknown: empty roles", () => {
    expect(classifyRoleCompatibility("", "")).toBe("unknown");
    expect(classifyRoleCompatibility("Sales", "")).toBe("unknown");
  });

  it("unknown: unrecognized role", () => {
    expect(classifyRoleCompatibility("Astronaut", "Pilot")).toBe("unknown");
  });
});

describe("scoreHierarchicalProximity", () => {
  it("returns 100 for direct relationship", () => {
    expect(scoreHierarchicalProximity("mid", "senior", true)).toBe(100);
  });

  it("same seniority returns 70", () => {
    expect(scoreHierarchicalProximity("mid", "mid", false)).toBe(70);
  });

  it("1 level diff returns 90 base, +5 if ref is senior", () => {
    expect(scoreHierarchicalProximity("mid", "senior", false)).toBe(95);
    expect(scoreHierarchicalProximity("senior", "mid", false)).toBe(90);
  });

  it("2 level diff returns 50 base, +5 if ref is senior", () => {
    expect(scoreHierarchicalProximity("junior", "senior", false)).toBe(55);
    expect(scoreHierarchicalProximity("senior", "junior", false)).toBe(50);
  });

  it("3+ level diff returns 30 base, +5 if ref is senior", () => {
    expect(scoreHierarchicalProximity("junior", "executive", false)).toBe(35);
    expect(scoreHierarchicalProximity("executive", "junior", false)).toBe(30);
  });
});

describe("calculateScore (4 dimensions)", () => {
  const baseInput: ScoringInput = {
    functionalCompatibility: 90,
    evidenceTier: 2,
    evidenceScore: 78,
    overlapMonths: 15,
    densityInfo: neutralDensity,
    candidateSeniority: "mid",
    referenceSeniority: "senior",
    isDirectRelationship: true,
    isNonOperational: false,
  };

  it("returns score between 0 and 100", () => {
    const result = calculateScore(baseInput);
    expect(result.total).toBeGreaterThanOrEqual(0);
    expect(result.total).toBeLessThanOrEqual(100);
  });

  it("returns all 4 dimension scores", () => {
    const result = calculateScore(baseInput);
    expect(result.dimensions.functionalCompatibility).toBeGreaterThanOrEqual(0);
    expect(result.dimensions.evidenceScore).toBeGreaterThanOrEqual(0);
    expect(result.dimensions.temporalOverlap).toBeGreaterThanOrEqual(0);
    expect(result.dimensions.hierarchicalProximity).toBeGreaterThanOrEqual(0);
  });

  it("SDR Supervisor scores higher than Head of Growth for sales candidate", () => {
    const sdrSupervisor = calculateScore({
      ...baseInput,
      functionalCompatibility: scoreFunctionalCompatibility("direct_leadership"),
      evidenceScore: 30,
      evidenceTier: 4,
      overlapMonths: 12,
      isDirectRelationship: true,
    });

    const headOfGrowth = calculateScore({
      ...baseInput,
      functionalCompatibility: scoreFunctionalCompatibility("related_area"),
      evidenceScore: 30,
      evidenceTier: 4,
      overlapMonths: 12,
      isDirectRelationship: false,
    });

    expect(sdrSupervisor.total).toBeGreaterThan(headOfGrowth.total);
  });

  it("higher evidence scores higher than low evidence", () => {
    const highEvidence = calculateScore({
      ...baseInput,
      evidenceTier: 1,
      evidenceScore: 92,
    });
    const lowEvidence = calculateScore({
      ...baseInput,
      evidenceTier: 4,
      evidenceScore: 30,
    });

    expect(highEvidence.total).toBeGreaterThan(lowEvidence.total);
  });

  it("longer overlap scores higher", () => {
    const long = calculateScore({ ...baseInput, overlapMonths: 24 });
    const short = calculateScore({ ...baseInput, overlapMonths: 4 });

    expect(long.total).toBeGreaterThan(short.total);
  });

  it("direct_manager has max hierarchical proximity", () => {
    const result = calculateScore(baseInput);
    expect(result.dimensions.hierarchicalProximity).toBe(100);
  });

  it("floor applies for Tier 1 evidence", () => {
    const result = calculateScore({
      ...baseInput,
      functionalCompatibility: 20,
      evidenceTier: 1,
      evidenceScore: 92,
      overlapMonths: 3,
      isDirectRelationship: false,
    });
    expect(result.total).toBeGreaterThanOrEqual(85);
    expect(result.floorApplied).toBe(true);
  });

  it("floor applies for Tier 2 evidence", () => {
    const result = calculateScore({
      ...baseInput,
      functionalCompatibility: 20,
      evidenceTier: 2,
      evidenceScore: 75,
      overlapMonths: 3,
      isDirectRelationship: false,
    });
    expect(result.total).toBeGreaterThanOrEqual(75);
  });

  it("floor does NOT apply for Tier 3 evidence", () => {
    const result = calculateScore({
      ...baseInput,
      functionalCompatibility: 20,
      evidenceTier: 3,
      evidenceScore: 50,
      overlapMonths: 3,
      isDirectRelationship: false,
    });
    expect(result.floorApplied).toBe(false);
  });

  it("floor does NOT apply for non_operational", () => {
    const result = calculateScore({
      ...baseInput,
      functionalCompatibility: 20,
      evidenceTier: 1,
      evidenceScore: 92,
      overlapMonths: 3,
      isDirectRelationship: false,
      isNonOperational: true,
    });
    expect(result.floorApplied).toBe(false);
  });

  it("density modifier affects temporal overlap", () => {
    const smallCompany = calculateScore({
      ...baseInput,
      densityInfo: { companySize: 5, modifier: 1.25, applied: true },
    });
    const bigCompany = calculateScore({
      ...baseInput,
      densityInfo: { companySize: 5000, modifier: 0.8, applied: true },
    });

    expect(smallCompany.dimensions.temporalOverlap).toBeGreaterThan(
      bigCompany.dimensions.temporalOverlap,
    );
  });
});

describe("assessConfidence", () => {
  it("corroborated: Tier 1 with bidirectional evidence", () => {
    const result = assessConfidence(1, 98, 12, true);
    expect(result.level).toBe("corroborated");
    expect(result.score).toBeGreaterThan(50);
    expect(result.factors.length).toBeGreaterThan(0);
  });

  it("candidate_declared: Tier 1 without bidirectional", () => {
    const result = assessConfidence(1, 92, 12, false);
    expect(result.level).toBe("candidate_declared");
    expect(result.score).toBeGreaterThan(40);
  });

  it("candidate_declared: Tier 2", () => {
    const result = assessConfidence(2, 78, 12, false);
    expect(result.level).toBe("candidate_declared");
  });

  it("profile_inferred: Tier 3", () => {
    const result = assessConfidence(3, 55, 12, false);
    expect(result.level).toBe("profile_inferred");
  });

  it("not_confirmed: Tier 4", () => {
    const result = assessConfidence(4, 30, 0, false);
    expect(result.level).toBe("not_confirmed");
  });

  it("longer overlap adds more confidence", () => {
    const long = assessConfidence(3, 55, 18, false);
    const short = assessConfidence(3, 55, 4, false);
    expect(long.score).toBeGreaterThan(short.score);
  });

  it("all confidence scores are 0-100", () => {
    const cases = [
      assessConfidence(1, 98, 36, true),
      assessConfidence(2, 78, 12, false),
      assessConfidence(4, 30, 0, false),
    ];
    for (const c of cases) {
      expect(c.score).toBeGreaterThanOrEqual(0);
      expect(c.score).toBeLessThanOrEqual(100);
    }
  });
});
