import { describe, it, expect } from "vitest";
import {
  scoreTemporalOverlap,
  classifyRoleCompatibility,
  calculateScore,
  assessConfidence,
  type ScoringInput,
} from "../scoring";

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

describe("calculateScore", () => {
  const baseInput: ScoringInput = {
    roleCompatibility: "same_function",
    relationshipType: "direct_manager",
    confirmed: true,
    overlapMonths: 15,
    candidateSeniority: "mid",
    referenceSeniority: "senior",
    referenceEndDate: null,
  };

  it("returns score between 0 and 100", () => {
    const result = calculateScore(baseInput);
    expect(result.total).toBeGreaterThanOrEqual(0);
    expect(result.total).toBeLessThanOrEqual(100);
  });

  it("returns all 5 dimension scores", () => {
    const result = calculateScore(baseInput);
    expect(result.dimensions.roleCompatibility).toBeGreaterThanOrEqual(0);
    expect(result.dimensions.relationshipStrength).toBeGreaterThanOrEqual(0);
    expect(result.dimensions.temporalOverlap).toBeGreaterThanOrEqual(0);
    expect(result.dimensions.hierarchicalProximity).toBeGreaterThanOrEqual(0);
    expect(result.dimensions.recency).toBeGreaterThanOrEqual(0);
  });

  it("SDR Supervisor scores higher than Head of Growth for sales candidate", () => {
    const sdrSupervisor = calculateScore({
      roleCompatibility: "direct_leadership",
      relationshipType: "direct_manager",
      confirmed: false,
      overlapMonths: 12,
      candidateSeniority: "mid",
      referenceSeniority: "senior",
      referenceEndDate: "2023-07",
    });

    const headOfGrowth = calculateScore({
      roleCompatibility: "related_area",
      relationshipType: "indirect_manager",
      confirmed: false,
      overlapMonths: 12,
      candidateSeniority: "mid",
      referenceSeniority: "senior",
      referenceEndDate: "2023-07",
    });

    expect(sdrSupervisor.total).toBeGreaterThan(headOfGrowth.total);
  });

  it("confirmed relationship scores higher than unconfirmed", () => {
    const confirmed = calculateScore({ ...baseInput, confirmed: true });
    const unconfirmed = calculateScore({ ...baseInput, confirmed: false });

    expect(confirmed.total).toBeGreaterThan(unconfirmed.total);
  });

  it("longer overlap scores higher", () => {
    const long = calculateScore({ ...baseInput, overlapMonths: 24 });
    const short = calculateScore({ ...baseInput, overlapMonths: 4 });

    expect(long.total).toBeGreaterThan(short.total);
  });

  it("non_operational has low relationship strength", () => {
    const nonOp = calculateScore({
      ...baseInput,
      relationshipType: "non_operational",
      roleCompatibility: "unknown",
    });

    expect(nonOp.dimensions.relationshipStrength).toBeLessThan(30);
  });

  it("direct_manager has max hierarchical proximity", () => {
    const result = calculateScore(baseInput);
    expect(result.dimensions.hierarchicalProximity).toBe(100);
  });

  it("recent reference (no endDate = still there) gets max recency", () => {
    const result = calculateScore({ ...baseInput, referenceEndDate: null });
    expect(result.dimensions.recency).toBe(100);
  });
});

describe("assessConfidence", () => {
  it("candidate_declared: confirmed with candidate description", () => {
    const result = assessConfidence(true, "candidate_description", 12, true);
    expect(result.level).toBe("candidate_declared");
    expect(result.score).toBeGreaterThan(50);
    expect(result.factors.length).toBeGreaterThan(0);
  });

  it("corroborated: confirmed with other source", () => {
    const result = assessConfidence(true, "reference_description", 12, true);
    expect(result.level).toBe("corroborated");
    expect(result.score).toBeGreaterThan(60);
  });

  it("profile_inferred: not confirmed but same company with overlap", () => {
    const result = assessConfidence(false, null, 12, true);
    expect(result.level).toBe("profile_inferred");
  });

  it("not_confirmed: no company, no overlap", () => {
    const result = assessConfidence(false, null, 0, false);
    expect(result.level).toBe("not_confirmed");
    expect(result.score).toBe(0);
  });

  it("longer overlap adds more confidence", () => {
    const long = assessConfidence(false, null, 18, true);
    const short = assessConfidence(false, null, 4, true);
    expect(long.score).toBeGreaterThan(short.score);
  });

  it("all confidence scores are 0-100", () => {
    const cases = [
      assessConfidence(true, "candidate_description", 36, true),
      assessConfidence(true, "reference_description", 36, true),
      assessConfidence(false, null, 0, false),
    ];
    for (const c of cases) {
      expect(c.score).toBeGreaterThanOrEqual(0);
      expect(c.score).toBeLessThanOrEqual(100);
    }
  });
});
