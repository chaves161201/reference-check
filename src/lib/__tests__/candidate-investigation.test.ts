import { describe, it, expect } from "vitest";
import {
  isFarewellPost,
  extractAllPreviousCompanies,
  mapAreaToHdwFunction,
  inferCurrentCompanyFromFarewell,
} from "../candidate-investigation";
import type { ExperienceEntry } from "../linkedin-types";
import type { CandidatePost } from "../v3-types";

describe("isFarewellPost", () => {
  it("detects farewell post with keyword and high comments", () => {
    expect(isFarewellPost("Chegou a hora de um novo desafio na minha carreira", 25)).toBe(true);
  });

  it("detects English farewell", () => {
    expect(isFarewellPost("Excited to share I'm moving on to a new chapter", 15)).toBe(true);
  });

  it("rejects post with keyword but low comments", () => {
    expect(isFarewellPost("Novo desafio pessoal: correr uma maratona", 3)).toBe(false);
  });

  it("rejects post with high comments but no keyword", () => {
    expect(isFarewellPost("Muito feliz com a promoção!", 30)).toBe(false);
  });

  it("rejects empty text", () => {
    expect(isFarewellPost("", 50)).toBe(false);
  });
});

describe("extractAllPreviousCompanies", () => {
  const experience: ExperienceEntry[] = [
    {
      company: { urn: "company:111", name: "Empresa Atual" },
      position: "Head of Sales",
      startDate: "2025-01",
      endDate: null,
      interval: "Present",
      period: "10 months",
    },
    {
      company: { urn: "company:222", name: "Empresa Anterior A" },
      position: "Sales Manager",
      startDate: "2022-03",
      endDate: "2024-12",
      interval: "",
      period: "2 years 9 months",
    },
    {
      company: { urn: "company:222", name: "Empresa Anterior A" },
      position: "SDR",
      startDate: "2021-01",
      endDate: "2022-03",
      interval: "",
      period: "1 year 2 months",
    },
    {
      company: { urn: "company:333", name: "Empresa Anterior B" },
      position: "Intern",
      startDate: "2020-06",
      endDate: "2020-12",
      interval: "",
      period: "6 months",
    },
  ];

  it("extracts previous companies excluding current", () => {
    const result = extractAllPreviousCompanies(experience, "company:111");
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe("Empresa Anterior A");
    expect(result[1].name).toBe("Empresa Anterior B");
  });

  it("calculates total months", () => {
    const result = extractAllPreviousCompanies(experience, "company:111");
    expect(result[0].totalMonths).toBeGreaterThan(30);
    expect(result[1].totalMonths).toBe(6);
  });

  it("sorts by total months descending", () => {
    const result = extractAllPreviousCompanies(experience, "company:111");
    expect(result[0].totalMonths).toBeGreaterThan(result[1].totalMonths);
  });

  it("collects multiple roles at same company", () => {
    const result = extractAllPreviousCompanies(experience, "company:111");
    expect(result[0].candidateRoles).toEqual(["Sales Manager", "SDR"]);
  });

  it("returns empty for no previous companies", () => {
    const onlyCurrent: ExperienceEntry[] = [experience[0]];
    const result = extractAllPreviousCompanies(onlyCurrent, "company:111");
    expect(result).toHaveLength(0);
  });

  it("excludes entries without URN", () => {
    const noUrn: ExperienceEntry[] = [{
      company: { urn: "", name: "No URN Co" },
      position: "Dev",
      startDate: "2020-01",
      endDate: "2021-01",
      interval: "",
      period: "1 year",
    }];
    expect(extractAllPreviousCompanies(noUrn, null)).toHaveLength(0);
  });
});

describe("mapAreaToHdwFunction", () => {
  it("maps sales to HDW sales", () => {
    expect(mapAreaToHdwFunction("sales")).toEqual(["sales"]);
  });

  it("maps cs to HDW sales", () => {
    expect(mapAreaToHdwFunction("cs")).toEqual(["sales"]);
  });

  it("maps data to HDW engineering", () => {
    expect(mapAreaToHdwFunction("data")).toEqual(["engineering"]);
  });

  it("returns empty for null", () => {
    expect(mapAreaToHdwFunction(null)).toEqual([]);
  });

  it("returns empty for unknown area", () => {
    expect(mapAreaToHdwFunction("underwater_basket_weaving")).toEqual([]);
  });
});

describe("inferCurrentCompanyFromFarewell", () => {
  function makePost(mentions: Array<{ urn: string; name: string }>): CandidatePost {
    return {
      urn: "post:1",
      text: "Farewell post text",
      createdAt: "2026-10-01",
      url: "https://www.linkedin.com/posts/test-post",
      mentionedPersons: mentions.map(m => ({
        urn: m.urn,
        name: m.name,
        headline: null,
        url: null,
      })),
      commentCount: 20,
      reactionCount: 50,
    };
  }

  it("infers new company from farewell mentions excluding previous companies", () => {
    const post = makePost([
      { urn: "company:111", name: "Old Company" },
      { urn: "company:222", name: "New Company" },
      { urn: "fsd_profile:abc", name: "Some Person" },
    ]);
    const previousUrns = new Set(["company:111"]);

    const result = inferCurrentCompanyFromFarewell(post, previousUrns);
    expect(result).toEqual({ urn: "company:222", name: "New Company" });
  });

  it("returns null when no company mentions exist", () => {
    const post = makePost([
      { urn: "fsd_profile:abc", name: "Person A" },
      { urn: "fsd_profile:def", name: "Person B" },
    ]);
    const result = inferCurrentCompanyFromFarewell(post, new Set());
    expect(result).toBeNull();
  });

  it("returns null when all mentioned companies are previous employers", () => {
    const post = makePost([
      { urn: "company:111", name: "Old Company A" },
      { urn: "company:222", name: "Old Company B" },
    ]);
    const previousUrns = new Set(["company:111", "company:222"]);

    const result = inferCurrentCompanyFromFarewell(post, previousUrns);
    expect(result).toBeNull();
  });

  it("returns null when multiple non-previous companies mentioned (ambiguous)", () => {
    const post = makePost([
      { urn: "company:111", name: "Old Company" },
      { urn: "company:222", name: "New Company A" },
      { urn: "company:333", name: "New Company B" },
    ]);
    const previousUrns = new Set(["company:111"]);

    const result = inferCurrentCompanyFromFarewell(post, previousUrns);
    expect(result).toBeNull();
  });

  it("returns null when mentions array is empty", () => {
    const post = makePost([]);
    const result = inferCurrentCompanyFromFarewell(post, new Set());
    expect(result).toBeNull();
  });

  it("correctly handles Marcos benchmark case (Conta Simples + Fintalk)", () => {
    const post = makePost([
      { urn: "company:12999304", name: "Conta Simples" },
      { urn: "company:20154824", name: "Fintalk" },
      { urn: "fsd_profile:abc", name: "Ricardo Gottschalk" },
      { urn: "fsd_profile:def", name: "Guilherme Leonardi" },
    ]);
    const previousUrns = new Set(["company:12999304"]);

    const result = inferCurrentCompanyFromFarewell(post, previousUrns);
    expect(result).toEqual({ urn: "company:20154824", name: "Fintalk" });
  });
});
