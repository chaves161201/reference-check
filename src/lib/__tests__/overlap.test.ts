import { describe, it, expect } from "vitest";
import {
  calculateOverlapMonths,
  findSharedCompanyOverlaps,
  bestOverlapAtCompany,
} from "../overlap";
import type { ExperienceEntry } from "../linkedin-types";
import type { CompanyIdentifier } from "../linkedin-types";

const pushMatcha: CompanyIdentifier = {
  urn: "company:69919019",
  name: "Push Matcha",
};

const contaSimples: CompanyIdentifier = {
  urn: "company:12999304",
  name: "Conta Simples",
};

function exp(
  company: CompanyIdentifier,
  position: string,
  startDate: string | null,
  endDate: string | null,
): ExperienceEntry {
  return {
    company,
    position,
    startDate,
    endDate,
    interval: "",
    period: "",
  };
}

const arthurAtPushMatcha = exp(pushMatcha, "Sales", "2022-05", "2023-07");

describe("calculateOverlapMonths", () => {
  it("full containment: Gabriel Mecchi Jan 2022 - Jan 2023 vs Arthur May 2022 - Jul 2023", () => {
    expect(calculateOverlapMonths("2022-05", "2023-07", "2022-01", "2023-01")).toBe(9);
  });

  it("exact same period returns correct count", () => {
    expect(calculateOverlapMonths("2022-05", "2023-07", "2022-05", "2023-07")).toBe(15);
  });

  it("single month overlap: Gustavo Romeo Jul 2023 - Oct 2023 vs Arthur May 2022 - Jul 2023", () => {
    expect(calculateOverlapMonths("2022-05", "2023-07", "2023-07", "2023-10")).toBe(1);
  });

  it("no overlap: Stephanie Garcia Aug 2023 - Jan 2024 vs Arthur May 2022 - Jul 2023", () => {
    expect(calculateOverlapMonths("2022-05", "2023-07", "2023-08", "2024-01")).toBe(0);
  });

  it("no overlap far apart: Catharina Apr 2024 - Apr 2025 vs Arthur May 2022 - Jul 2023", () => {
    expect(calculateOverlapMonths("2022-05", "2023-07", "2024-04", "2025-04")).toBe(0);
  });

  it("partial overlap at start: Frederico Feb 2021 - Jul 2022 vs Arthur May 2022 - Jul 2023", () => {
    expect(calculateOverlapMonths("2022-05", "2023-07", "2021-02", "2022-07")).toBe(3);
  });

  it("returns 0 when startDate is null", () => {
    expect(calculateOverlapMonths(null, "2023-07", "2022-01", "2023-01")).toBe(0);
  });

  it("returns 0 when other startDate is null", () => {
    expect(calculateOverlapMonths("2022-05", "2023-07", null, "2023-01")).toBe(0);
  });

  it("treats null endDate as current (ongoing employment)", () => {
    const result = calculateOverlapMonths("2022-05", null, "2022-05", null);
    expect(result).toBeGreaterThan(0);
  });

  it("returns 0 for invalid date format", () => {
    expect(calculateOverlapMonths("May 2022", "Jul 2023", "2022-01", "2023-01")).toBe(0);
  });
});

describe("findSharedCompanyOverlaps", () => {
  it("finds overlap between Arthur and Gabriel Mecchi at Push Matcha", () => {
    const candidate = [arthurAtPushMatcha];
    const reference = [exp(pushMatcha, "Finance & Operations Analyst", "2022-01", "2023-01")];

    const overlaps = findSharedCompanyOverlaps(candidate, reference);

    expect(overlaps).toHaveLength(1);
    expect(overlaps[0].companyId).toBe("company:69919019");
    expect(overlaps[0].overlapMonths).toBe(9);
    expect(overlaps[0].candidateRole).toBe("Sales");
    expect(overlaps[0].referenceRole).toBe("Finance & Operations Analyst");
  });

  it("returns empty when no shared company", () => {
    const candidate = [arthurAtPushMatcha];
    const reference = [exp(contaSimples, "Analyst", "2022-01", "2023-01")];

    expect(findSharedCompanyOverlaps(candidate, reference)).toHaveLength(0);
  });

  it("returns empty when same company but no time overlap", () => {
    const candidate = [arthurAtPushMatcha];
    const reference = [exp(pushMatcha, "Manager", "2024-01", "2025-01")];

    expect(findSharedCompanyOverlaps(candidate, reference)).toHaveLength(0);
  });

  it("handles multiple roles at same company (Alice Machado)", () => {
    const candidate = [arthurAtPushMatcha];
    const reference = [
      exp(pushMatcha, "Intern", "2022-05", "2023-07"),
      exp(pushMatcha, "Manager", "2023-07", "2023-09"),
    ];

    const overlaps = findSharedCompanyOverlaps(candidate, reference);

    expect(overlaps).toHaveLength(2);
    expect(overlaps[0].overlapMonths).toBe(15);
    expect(overlaps[0].referenceRole).toBe("Intern");
    expect(overlaps[1].overlapMonths).toBe(1);
    expect(overlaps[1].referenceRole).toBe("Manager");
  });

  it("sorts by overlap months descending", () => {
    const candidate = [arthurAtPushMatcha];
    const reference = [
      exp(pushMatcha, "Short Overlap", "2023-06", "2023-07"),
      exp(pushMatcha, "Long Overlap", "2022-01", "2023-07"),
    ];

    const overlaps = findSharedCompanyOverlaps(candidate, reference);

    expect(overlaps[0].referenceRole).toBe("Long Overlap");
    expect(overlaps[1].referenceRole).toBe("Short Overlap");
  });

  it("skips entries without company URN", () => {
    const candidate = [arthurAtPushMatcha];
    const noUrn: CompanyIdentifier = { urn: "", name: "Unknown Co" };
    const reference = [exp(noUrn, "Analyst", "2022-01", "2023-01")];

    expect(findSharedCompanyOverlaps(candidate, reference)).toHaveLength(0);
  });
});

describe("bestOverlapAtCompany", () => {
  it("returns best overlap for specific company", () => {
    const candidate = [arthurAtPushMatcha];
    const reference = [
      exp(pushMatcha, "Intern", "2022-05", "2023-07"),
      exp(pushMatcha, "Manager", "2023-07", "2023-09"),
    ];

    const best = bestOverlapAtCompany(candidate, reference, "company:69919019");

    expect(best).not.toBeNull();
    expect(best!.overlapMonths).toBe(15);
    expect(best!.referenceRole).toBe("Intern");
  });

  it("returns null when company not found in overlaps", () => {
    const candidate = [arthurAtPushMatcha];
    const reference = [exp(pushMatcha, "Analyst", "2022-01", "2023-01")];

    const best = bestOverlapAtCompany(candidate, reference, "company:99999999");

    expect(best).toBeNull();
  });
});
