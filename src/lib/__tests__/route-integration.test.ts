import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { V3Reference, ReferenceSearchResponseV3 } from "../types";
import { ipBuckets } from "../../app/api/references/route";
import type { PipelineV3Result, EvaluatedReference, DiscoveredPerson } from "../v3-types";

const mockRunPipelineV3 = vi.fn();

vi.mock("../orchestrator", () => ({
  runPipelineV3: (...args: unknown[]) => mockRunPipelineV3(...args),
}));

vi.mock("../hdw-client", () => ({
  HdwError: class HdwError extends Error {
    status: number;
    endpoint: string;
    constructor(message: string, status: number, endpoint: string) {
      super(message);
      this.name = "HdwError";
      this.status = status;
      this.endpoint = endpoint;
    }
  },
}));

function makePerson(overrides: Partial<DiscoveredPerson> = {}): DiscoveredPerson {
  return {
    urn: "fsd_profile:test",
    name: "Test Person",
    headline: "Developer",
    url: "https://linkedin.com/in/test",
    sources: [{ stage: "2B", source: "any_company_function", company: "company:123", strength: "medium" }],
    socialSignals: [],
    orgContext: [{
      personUrn: "fsd_profile:test",
      personName: "Test Person",
      personHeadline: "Developer",
      personUrl: "https://linkedin.com/in/test",
      company: { urn: "company:123", name: "Push Matcha" },
      source: "any_company_function",
      experience: [],
    }],
    crossValidated: false,
    convergenceLevel: "none",
    verificationStatus: "confirmed_eligible",
    securityExclusionReason: null,
    ...overrides,
  };
}

function makeEvaluated(overrides: Partial<EvaluatedReference> = {}): EvaluatedReference {
  return {
    person: makePerson(),
    profile: null,
    matchedCompanyUrn: "company:123",
    evaluation: {
      dimensions: {
        potentialQuality: { value: 60, level: "good", factors: ["seniority"] },
        evidenceStrength: { value: 40, level: "moderate", factors: ["org_discovery"] },
        assessmentConfidence: { value: 50, level: "moderate", factors: ["profile_available"] },
      },
      group: "possible",
      convergenceBoost: { level: "none", points: 0, reasoning: "Single source" },
      justification: "Found through company search",
      sortKey: 50,
    },
    ...overrides,
  };
}

function makePipelineResult(overrides: Partial<PipelineV3Result> = {}): PipelineV3Result {
  return {
    eligible: [],
    excluded: [],
    pendingVerification: [],
    meta: {
      candidateName: "Arthur Chaves",
      currentCompany: "Conta Simples",
      previousCompanies: [{ name: "Push Matcha", urn: "company:123", candidatePeriod: "2020-01 a 2024-01", candidateRoles: ["Manager"] }],
      companiesSearched: ["Push Matcha"],
      stageCredits: { investigation: 2, discoveryA: 2, discoveryB: 5, enrichment: 3, expansion: 0 },
      totalCredits: 12,
      volumetry: { classification: "high", eligibleCount: 8, threshold: 5 },
      alumniSearchTriggered: false,
      stats: { totalDiscovered: 15, uniquePersons: 10, crossValidated: 2, excluded: 1, pending: 1, eligible: 8, filteredNoOverlap: 0 },
      timing: { totalMs: 5000 },
    },
    ...overrides,
  };
}

async function callRoute(body: Record<string, unknown>) {
  const { POST } = await import("../../app/api/references/route");
  const req = new Request("http://localhost/api/references", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return POST(req as any);
}

beforeEach(() => {
  vi.clearAllMocks();
  ipBuckets.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("POST /api/references - V3 integration", () => {
  it("returns V3 response with recommended/possible/other", async () => {
    const recommended = makeEvaluated({
      person: makePerson({ urn: "fsd_profile:r1", name: "Recommended Person" }),
      evaluation: { ...makeEvaluated().evaluation, group: "recommended", sortKey: 80 },
    });
    const possible = makeEvaluated({
      person: makePerson({ urn: "fsd_profile:p1", name: "Possible Person" }),
      evaluation: { ...makeEvaluated().evaluation, group: "possible", sortKey: 50 },
    });

    mockRunPipelineV3.mockResolvedValueOnce(makePipelineResult({
      eligible: [recommended, possible],
    }));

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
    });

    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.data).toBeDefined();
    expect(json.data.recommended).toHaveLength(1);
    expect(json.data.possible).toHaveLength(1);
    expect(json.data.recommended[0].name).toBe("Recommended Person");
    expect(json.data.possible[0].name).toBe("Possible Person");
    expect(json.meta).toBeDefined();
    expect(json.meta.candidateName).toBe("Arthur Chaves");
  });

  it("includes excluded list and pending verification", async () => {
    const excluded = makePerson({
      urn: "fsd_profile:ex1",
      name: "Excluded Coworker",
      verificationStatus: "confirmed_excluded",
      securityExclusionReason: "current_coworker",
    });
    const pending = makePerson({
      urn: "fsd_profile:pv1",
      name: "Ambiguous Person",
      headline: "Manager somewhere",
      verificationStatus: "pending_verification",
      securityExclusionReason: "ambiguous_current_company",
    });

    mockRunPipelineV3.mockResolvedValueOnce(makePipelineResult({
      excluded: [excluded],
      pendingVerification: [pending],
    }));

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
    });

    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.excluded).toHaveLength(1);
    expect(json.excluded[0].name).toBe("Excluded Coworker");
    expect(json.excluded[0].reason).toBe("current_coworker");
    expect(json.pendingVerification).toHaveLength(1);
    expect(json.pendingVerification[0].name).toBe("Ambiguous Person");
  });

  it("V3 reference has correct fields", async () => {
    const evaluated = makeEvaluated({
      person: makePerson({
        urn: "fsd_profile:full",
        name: "Full Person",
        crossValidated: true,
      }),
      evaluation: {
        ...makeEvaluated().evaluation,
        group: "recommended",
        sortKey: 85,
        justification: "Cross-validated through social + org",
      },
    });

    mockRunPipelineV3.mockResolvedValueOnce(makePipelineResult({
      eligible: [evaluated],
    }));

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/test",
    });

    const json = await res.json();
    const ref = json.data.recommended[0] as V3Reference;
    expect(ref.id).toBe("fsd_profile:full");
    expect(ref.name).toBe("Full Person");
    expect(ref.group).toBe("recommended");
    expect(ref.discoveryTier).toBe("org");
    expect(ref.dimensions).toBeDefined();
    expect(ref.dimensions.potentialQuality).toBeDefined();
    expect(ref.dimensions.evidenceStrength).toBeDefined();
    expect(ref.dimensions.assessmentConfidence).toBeDefined();
    expect(ref.convergence).toBeDefined();
    expect(ref.crossValidated).toBe(true);
    expect(ref.discoveryPaths).toBeDefined();
    expect(ref.justification).toBeTypeOf("string");
    expect(ref.sortKey).toBeTypeOf("number");
  });

  it("returns 422 for invalid LinkedIn URL", async () => {
    const res = await callRoute({
      linkedinUrl: "not-a-url",
    });

    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.success).toBe(false);
  });

  it("handles pipeline error (no previous companies)", async () => {
    mockRunPipelineV3.mockRejectedValueOnce(
      new Error("Nenhuma empresa anterior encontrada no perfil."),
    );

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/noprevious",
    });

    expect(res.status).toBe(500);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.message).toContain("empresa anterior");
  });

  it("handles HdwError with correct status", async () => {
    const { HdwError } = await import("../hdw-client");
    mockRunPipelineV3.mockRejectedValueOnce(
      new HdwError("Rate limited", 429, "/linkedin/user"),
    );

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/test",
    });

    expect(res.status).toBe(429);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.message).toContain("Erro na API de dados");
  });

  it("rate limits after max requests", async () => {
    mockRunPipelineV3.mockResolvedValue(makePipelineResult());

    for (let i = 0; i < 5; i++) {
      await callRoute({ linkedinUrl: "https://www.linkedin.com/in/test" });
    }

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/test",
    });

    expect(res.status).toBe(429);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.message).toContain("Muitas requisições");
  });

  it("includes meta with stage credits and volumetry", async () => {
    mockRunPipelineV3.mockResolvedValueOnce(makePipelineResult());

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/test",
    });

    const json = await res.json();
    expect(json.meta.totalCredits).toBeTypeOf("number");
    expect(json.meta.stageCredits).toBeDefined();
    expect(json.meta.stageCredits.investigation).toBeTypeOf("number");
    expect(json.meta.volumetry).toBeDefined();
    expect(json.meta.volumetry.classification).toBe("high");
    expect(json.meta.stats).toBeDefined();
    expect(json.meta.stats.crossValidated).toBeTypeOf("number");
    expect(json.meta.timingMs).toBeTypeOf("number");
  });
});
