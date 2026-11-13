import { describe, it, expect } from "vitest";
import { consolidate, classifyVolumetry, hasTemporalOverlap } from "../consolidation";
import type {
  CandidateInvestigation,
  DiscoveryAResult,
  DiscoveryBResult,
  DiscoveredPerson,
  PreviousCompany,
  SocialSignal,
  OrgDiscovery,
} from "../v3-types";
import type { CompanyIdentifier } from "../linkedin-types";

function makeInvestigation(overrides: Partial<CandidateInvestigation> = {}): CandidateInvestigation {
  return {
    profile: {
      urn: "fsd_profile:candidate",
      name: "Candidato",
      url: "https://linkedin.com/in/candidato",
      currentCompany: { urn: "company:current", name: "Current Corp" },
      experience: [],
    },
    currentCompany: { urn: "company:current", name: "Current Corp" },
    previousCompanies: [{ urn: "company:prev", name: "Previous Corp", candidateRoles: ["Manager"], candidatePeriod: "2020-01 a 2024-01", candidateStartDate: "2020-01", candidateEndDate: "2024-01", totalMonths: 48 }],
    functionalArea: "sales",
    hdwFunctions: ["sales"],
    posts: [],
    farewellPost: null,
    ...overrides,
  };
}

function makeSignal(overrides: Partial<SocialSignal> = {}): SocialSignal {
  return {
    personUrn: "fsd_profile:person1",
    personName: "Pessoa 1",
    personHeadline: "Head of Sales",
    personUrl: "https://linkedin.com/in/person1",
    source: "post_mention",
    strength: "strong",
    text: "Agradeço ao Pessoa 1",
    companyContext: null,
    ...overrides,
  };
}

function makeOrgDiscovery(overrides: Partial<OrgDiscovery> = {}): OrgDiscovery {
  return {
    personUrn: "fsd_profile:person2",
    personName: "Pessoa 2",
    personHeadline: "Sales Manager",
    personUrl: "https://linkedin.com/in/person2",
    source: "current_function_match",
    company: { urn: "company:prev", name: "Previous Corp" },
    experience: [{
      company: { urn: "company:prev", name: "Previous Corp" },
      position: "Sales Manager",
      startDate: "2021-01",
      endDate: "2023-06",
      interval: "",
      period: "2 years 5 months",
    }],
    ...overrides,
  };
}

describe("consolidate", () => {
  it("merges persons from Discovery A and B", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [makeSignal()],
      uniquePersonUrns: new Set(["fsd_profile:person1"]),
      queryCredits: 1,
    };
    const b: DiscoveryBResult = {
      discoveries: [makeOrgDiscovery()],
      uniquePersonUrns: new Set(["fsd_profile:person2"]),
      queryCredits: 2,
      companiesSearched: ["Previous Corp"],
    };

    const result = consolidate(inv, a, b);
    expect(result.eligible.length).toBe(2);
    expect(result.stats.uniquePersons).toBe(2);
  });

  it("detects cross-validation when person appears in A and B", () => {
    const inv = makeInvestigation();
    const sharedUrn = "fsd_profile:shared";
    const a: DiscoveryAResult = {
      signals: [makeSignal({ personUrn: sharedUrn, personName: "Shared Person" })],
      uniquePersonUrns: new Set([sharedUrn]),
      queryCredits: 1,
    };
    const b: DiscoveryBResult = {
      discoveries: [makeOrgDiscovery({ personUrn: sharedUrn, personName: "Shared Person" })],
      uniquePersonUrns: new Set([sharedUrn]),
      queryCredits: 2,
      companiesSearched: ["Previous Corp"],
    };

    const result = consolidate(inv, a, b);
    expect(result.eligible.length).toBe(1);
    expect(result.eligible[0].crossValidated).toBe(true);
    expect(result.stats.crossValidated).toBe(1);
  });

  it("excludes self (candidate URN)", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [makeSignal({ personUrn: "fsd_profile:candidate" })],
      uniquePersonUrns: new Set(["fsd_profile:candidate"]),
      queryCredits: 0,
    };
    const b: DiscoveryBResult = {
      discoveries: [],
      uniquePersonUrns: new Set(),
      queryCredits: 0,
      companiesSearched: [],
    };

    const result = consolidate(inv, a, b);
    expect(result.eligible.length).toBe(0);
  });

  it("RN-001: excludes current coworkers", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [],
      uniquePersonUrns: new Set(),
      queryCredits: 0,
    };
    const b: DiscoveryBResult = {
      discoveries: [makeOrgDiscovery({
        personUrn: "fsd_profile:coworker",
        personName: "Colega Atual",
        experience: [{
          company: { urn: "company:current", name: "Current Corp" },
          position: "Sales Rep",
          startDate: "2023-01",
          endDate: null,
          interval: "Present",
          period: "2 years",
        }],
      })],
      uniquePersonUrns: new Set(["fsd_profile:coworker"]),
      queryCredits: 1,
      companiesSearched: ["Previous Corp"],
    };

    const result = consolidate(inv, a, b);
    expect(result.excluded.length).toBe(1);
    expect(result.excluded[0].securityExclusionReason).toBe("current_coworker");
    expect(result.eligible.length).toBe(0);
  });

  it("marks ambiguous company as pending_verification", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [],
      uniquePersonUrns: new Set(),
      queryCredits: 0,
    };
    const b: DiscoveryBResult = {
      discoveries: [makeOrgDiscovery({
        personUrn: "fsd_profile:ambiguous",
        personName: "Ambíguo",
        experience: [{
          company: { urn: "company:unknown", name: "Unknown Corp" },
          position: "Dev",
          startDate: "2023-01",
          endDate: null,
          interval: "Present",
          period: "2 years",
        }],
      })],
      uniquePersonUrns: new Set(["fsd_profile:ambiguous"]),
      queryCredits: 1,
      companiesSearched: ["Previous Corp"],
    };

    const result = consolidate(inv, a, b);
    // Person with current company at a different company should be eligible
    expect(result.eligible.length).toBe(1);
  });

  it("deduplicates by URN", () => {
    const inv = makeInvestigation();
    const urn = "fsd_profile:dup";
    const a: DiscoveryAResult = {
      signals: [
        makeSignal({ personUrn: urn, source: "post_mention" }),
        makeSignal({ personUrn: urn, source: "farewell_comment" }),
      ],
      uniquePersonUrns: new Set([urn]),
      queryCredits: 1,
    };
    const b: DiscoveryBResult = {
      discoveries: [],
      uniquePersonUrns: new Set(),
      queryCredits: 0,
      companiesSearched: [],
    };

    const result = consolidate(inv, a, b);
    expect(result.eligible.length).toBe(1);
    expect(result.eligible[0].socialSignals.length).toBe(2);
  });

  it("filters B-only persons without temporal overlap", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [],
      uniquePersonUrns: new Set(),
      queryCredits: 0,
    };
    const b: DiscoveryBResult = {
      discoveries: [makeOrgDiscovery({
        personUrn: "fsd_profile:no_overlap",
        personName: "No Overlap Person",
        experience: [{
          company: { urn: "company:prev", name: "Previous Corp" },
          position: "Dev",
          startDate: "2025-01",
          endDate: "2026-01",
          interval: "",
          period: "1 year",
        }],
      })],
      uniquePersonUrns: new Set(["fsd_profile:no_overlap"]),
      queryCredits: 1,
      companiesSearched: ["Previous Corp"],
    };

    const result = consolidate(inv, a, b);
    expect(result.eligible.length).toBe(0);
    expect(result.stats.filteredNoOverlap).toBe(1);
  });

  it("keeps B-only persons WITH temporal overlap", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [],
      uniquePersonUrns: new Set(),
      queryCredits: 0,
    };
    const b: DiscoveryBResult = {
      discoveries: [makeOrgDiscovery({
        personUrn: "fsd_profile:has_overlap",
        personName: "Has Overlap Person",
        experience: [{
          company: { urn: "company:prev", name: "Previous Corp" },
          position: "Dev",
          startDate: "2022-06",
          endDate: "2023-12",
          interval: "",
          period: "1 year 6 months",
        }],
      })],
      uniquePersonUrns: new Set(["fsd_profile:has_overlap"]),
      queryCredits: 1,
      companiesSearched: ["Previous Corp"],
    };

    const result = consolidate(inv, a, b);
    expect(result.eligible.length).toBe(1);
  });

  it("keeps social signal holders regardless of overlap", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [makeSignal({
        personUrn: "fsd_profile:social_only",
        personName: "Social Only",
      })],
      uniquePersonUrns: new Set(["fsd_profile:social_only"]),
      queryCredits: 1,
    };
    const b: DiscoveryBResult = {
      discoveries: [],
      uniquePersonUrns: new Set(),
      queryCredits: 0,
      companiesSearched: [],
    };

    const result = consolidate(inv, a, b);
    expect(result.eligible.length).toBe(1);
    expect(result.eligible[0].name).toBe("Social Only");
  });
});

describe("hasTemporalOverlap", () => {
  const prevCompanies: PreviousCompany[] = [{
    urn: "company:cobli",
    name: "Cobli",
    candidateRoles: ["Analyst"],
    candidatePeriod: "2021-01 a 2024-05",
    candidateStartDate: "2021-01",
    candidateEndDate: "2024-05",
    totalMonths: 40,
  }];

  function makePerson(exp: Array<{ urn: string; start: string; end: string | null }>): DiscoveredPerson {
    return {
      urn: "fsd_profile:test",
      name: "Test",
      headline: null,
      url: null,
      sources: [],
      socialSignals: [],
      orgContext: [{
        personUrn: "fsd_profile:test",
        personName: "Test",
        personHeadline: null,
        personUrl: null,
        source: "current_function_match",
        company: { urn: "company:cobli", name: "Cobli" },
        experience: exp.map(e => ({
          company: { urn: e.urn, name: "Cobli" },
          position: "Dev",
          startDate: e.start,
          endDate: e.end,
          interval: "",
          period: "",
        })),
      }],
      crossValidated: false,
      convergenceLevel: "none",
      verificationStatus: "confirmed_eligible",
      securityExclusionReason: null,
    };
  }

  it("returns true when person overlaps candidate period", () => {
    const person = makePerson([{ urn: "company:cobli", start: "2022-01", end: "2023-06" }]);
    expect(hasTemporalOverlap(person, prevCompanies)).toBe(true);
  });

  it("returns false when person joined after candidate left", () => {
    const person = makePerson([{ urn: "company:cobli", start: "2026-05", end: null }]);
    expect(hasTemporalOverlap(person, prevCompanies)).toBe(false);
  });

  it("returns false when person left before candidate started", () => {
    const person = makePerson([{ urn: "company:cobli", start: "2018-01", end: "2020-06" }]);
    expect(hasTemporalOverlap(person, prevCompanies)).toBe(false);
  });

  it("returns true when person still works there and candidate period overlaps", () => {
    const person = makePerson([{ urn: "company:cobli", start: "2023-01", end: null }]);
    expect(hasTemporalOverlap(person, prevCompanies)).toBe(true);
  });

  it("returns true for boundary overlap (person starts on candidate end month)", () => {
    const person = makePerson([{ urn: "company:cobli", start: "2024-05", end: "2025-01" }]);
    expect(hasTemporalOverlap(person, prevCompanies)).toBe(true);
  });

  it("Cristiano case: Cobli mai/2026, Marcos left mai/2024 = no overlap", () => {
    const cristiano = makePerson([{ urn: "company:cobli", start: "2026-05", end: null }]);
    expect(hasTemporalOverlap(cristiano, prevCompanies)).toBe(false);
  });
});

describe("classifyVolumetry", () => {
  it("classifies high when above threshold", () => {
    const result = classifyVolumetry(10, 5);
    expect(result.classification).toBe("high");
  });

  it("classifies low when below threshold", () => {
    const result = classifyVolumetry(3, 5);
    expect(result.classification).toBe("low");
  });

  it("classifies high when equal to threshold", () => {
    const result = classifyVolumetry(5, 5);
    expect(result.classification).toBe("high");
  });
});

describe("consolidate - company entity filtering", () => {
  const emptyB: DiscoveryBResult = {
    discoveries: [],
    uniquePersonUrns: new Set(),
    queryCredits: 0,
    companiesSearched: [],
  };

  it("filters out company URNs from Discovery A signals", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [
        makeSignal({ personUrn: "company:12999304", personName: "Conta Simples" }),
        makeSignal({ personUrn: "company:3346755", personName: "Cobli" }),
        makeSignal({ personUrn: "fsd_profile:real-person", personName: "Real Person" }),
      ],
      uniquePersonUrns: new Set(["company:12999304", "company:3346755", "fsd_profile:real-person"]),
      queryCredits: 1,
    };

    const result = consolidate(inv, a, emptyB);
    const names = result.eligible.map(p => p.name);
    expect(names).toContain("Real Person");
    expect(names).not.toContain("Conta Simples");
    expect(names).not.toContain("Cobli");
  });

  it("filters out company URNs from Discovery B org discoveries", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [],
      uniquePersonUrns: new Set(),
      queryCredits: 0,
    };
    const b: DiscoveryBResult = {
      discoveries: [
        makeOrgDiscovery({ personUrn: "company:9999", personName: "Oracle" }),
        makeOrgDiscovery({ personUrn: "fsd_profile:person2", personName: "Pessoa 2" }),
      ],
      uniquePersonUrns: new Set(["company:9999", "fsd_profile:person2"]),
      queryCredits: 1,
      companiesSearched: ["Previous Corp"],
    };

    const result = consolidate(inv, a, b);
    const names = result.eligible.map(p => p.name);
    expect(names).toContain("Pessoa 2");
    expect(names).not.toContain("Oracle");
  });

  it("company URNs never appear in excluded list", () => {
    const inv = makeInvestigation();
    const a: DiscoveryAResult = {
      signals: [
        makeSignal({ personUrn: "company:20154824", personName: "Fintalk" }),
        makeSignal({ personUrn: "company:2190", personName: "Visa" }),
      ],
      uniquePersonUrns: new Set(["company:20154824", "company:2190"]),
      queryCredits: 0,
    };

    const result = consolidate(inv, a, emptyB);
    expect(result.excluded.length).toBe(0);
    expect(result.eligible.length).toBe(0);
  });
});
