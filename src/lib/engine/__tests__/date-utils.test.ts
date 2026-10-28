import { describe, it, expect } from "vitest";
import { parseDateInfo, calculateOverlap } from "../date-utils";
import type { WorkExperience } from "../types";

describe("parseDateInfo", () => {
  it("parses 'Month Year' format", () => {
    const d = parseDateInfo("March 2022");
    expect(d).toEqual({ year: 2022, month: 3, raw: "March 2022" });
  });

  it("parses Portuguese months", () => {
    const d = parseDateInfo("Janeiro 2020");
    expect(d).toEqual({ year: 2020, month: 1, raw: "Janeiro 2020" });
  });

  it("parses year-only", () => {
    const d = parseDateInfo("2021");
    expect(d).toEqual({ year: 2021, raw: "2021" });
  });

  it("parses ISO format", () => {
    const d = parseDateInfo("2022-06");
    expect(d).toEqual({ year: 2022, month: 6, raw: "2022-06" });
  });

  it("parses slash format", () => {
    const d = parseDateInfo("03/2019");
    expect(d).toEqual({ year: 2019, month: 3, raw: "03/2019" });
  });

  it("returns undefined for empty/null input", () => {
    expect(parseDateInfo(undefined)).toBeUndefined();
    expect(parseDateInfo("")).toBeUndefined();
  });
});

function makeExp(
  company: string,
  start?: string,
  end?: string
): WorkExperience {
  return {
    company,
    position: "Test",
    startDate: parseDateInfo(start),
    endDate: parseDateInfo(end),
    isCurrent: !end,
  };
}

describe("calculateOverlap", () => {
  it("calculates overlap with complete dates", () => {
    const target = makeExp("Co", "January 2020", "December 2022");
    const candidate = makeExp("Co", "June 2021", "June 2023");

    const result = calculateOverlap(target, candidate);
    expect(result.confirmed).toBe(true);
    expect(result.months).toBe(18);
  });

  it("returns 0 when no overlap", () => {
    const target = makeExp("Co", "January 2020", "December 2020");
    const candidate = makeExp("Co", "January 2022", "December 2022");

    const result = calculateOverlap(target, candidate);
    expect(result.confirmed).toBe(true);
    expect(result.months).toBe(0);
  });

  it("detects overlap below 3 months", () => {
    const target = makeExp("Co", "January 2022", "March 2022");
    const candidate = makeExp("Co", "February 2022", "June 2022");

    const result = calculateOverlap(target, candidate);
    expect(result.confirmed).toBe(true);
    expect(result.months).toBe(1);
    expect(result.reason).toContain("abaixo do mínimo");
  });

  it("marks incomplete dates as unconfirmed", () => {
    const target = makeExp("Co", "2020", "2022");
    const candidate = makeExp("Co", "2021", "2023");

    const result = calculateOverlap(target, candidate);
    expect(result.confirmed).toBe(false);
    expect(result.months).toBeNull();
    expect(result.reason).toContain("Datas incompletas");
  });

  it("handles missing start dates", () => {
    const target = makeExp("Co", undefined, "December 2022");
    const candidate = makeExp("Co", "June 2021", "June 2023");

    const result = calculateOverlap(target, candidate);
    expect(result.confirmed).toBe(false);
    expect(result.months).toBeNull();
    expect(result.reason).toContain("ausentes");
  });

  it("handles current positions", () => {
    const target = makeExp("Co", "January 2022");
    const candidate = makeExp("Co", "June 2022");

    const result = calculateOverlap(target, candidate);
    expect(result.confirmed).toBe(true);
    expect(result.months!).toBeGreaterThan(3);
  });

  it("year-only dates with no year overlap", () => {
    const target = makeExp("Co", "2018", "2019");
    const candidate = makeExp("Co", "2021", "2023");

    const result = calculateOverlap(target, candidate);
    expect(result.confirmed).toBe(false);
    expect(result.months).toBe(0);
    expect(result.reason).toContain("Sem sobreposição de anos");
  });

  it("Ana/Ricardo scenario: overlap starts at Ana's start (March 2022), not Ricardo's (Jan 2021)", () => {
    const ana = makeExp("TechStartup", "March 2022");
    const ricardo = makeExp("TechStartup", "January 2021");

    const result = calculateOverlap(ana, ricardo);
    expect(result.confirmed).toBe(true);
    expect(result.months).toBeGreaterThan(0);
    expect(result.periodDescription).toBeDefined();
    expect(result.periodDescription).toContain("Mar 2022");
    expect(result.periodDescription).not.toContain("Jan 2021");
  });

  it("returns periodDescription with correct intersection dates", () => {
    const target = makeExp("Co", "January 2020", "December 2022");
    const candidate = makeExp("Co", "June 2021", "June 2023");

    const result = calculateOverlap(target, candidate);
    expect(result.periodDescription).toBeDefined();
    expect(result.periodDescription).toContain("Jun 2021");
    expect(result.periodDescription).toContain("Dez 2022");
  });

  it("shows 'atual' when both positions are current", () => {
    const target = makeExp("Co", "January 2022");
    const candidate = makeExp("Co", "June 2022");

    const result = calculateOverlap(target, candidate);
    expect(result.periodDescription).toContain("atual");
    expect(result.periodDescription).toContain("Jun 2022");
  });

  it("does not return periodDescription for year-only dates", () => {
    const target = makeExp("Co", "2020", "2022");
    const candidate = makeExp("Co", "2021", "2023");

    const result = calculateOverlap(target, candidate);
    expect(result.periodDescription).toBeUndefined();
  });

  it("does not return periodDescription when no overlap", () => {
    const target = makeExp("Co", "January 2020", "December 2020");
    const candidate = makeExp("Co", "January 2022", "December 2022");

    const result = calculateOverlap(target, candidate);
    expect(result.months).toBe(0);
    expect(result.periodDescription).toBeUndefined();
  });
});
