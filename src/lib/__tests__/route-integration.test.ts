import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import type { HdwProfileResponse } from "../discovery";
import type { CompanyGroupV2, RecommendedReference } from "../types";
import { ipBuckets } from "../../app/api/references/route";

const mockFetchProfile = vi.fn();
const mockSearchByCompany = vi.fn();

vi.mock("../hdw-client", () => ({
  fetchProfile: (...args: unknown[]) => mockFetchProfile(...args),
  searchByCompany: (...args: unknown[]) => mockSearchByCompany(...args),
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

function makeProfile(overrides: Partial<HdwProfileResponse>): HdwProfileResponse {
  return {
    name: "Test",
    headline: "",
    url: "",
    alias: null,
    urn: null,
    experience: [],
    ...overrides,
  };
}

function flattenNames(groups: CompanyGroupV2[]): string[] {
  return groups.flatMap((g) => [
    ...g.recommended.map((r) => r.name),
    ...g.possible.map((r) => r.name),
    ...g.other.map((r) => r.name),
  ]);
}

function flattenRefs(groups: CompanyGroupV2[]): RecommendedReference[] {
  return groups.flatMap((g) => [...g.recommended, ...g.possible, ...g.other]);
}

const arthurProfile = makeProfile({
  name: "Arthur Chaves",
  headline: "Sales at Conta Simples",
  url: "https://www.linkedin.com/in/arthurchaves",
  urn: { type: "fsd_profile", value: "ARTHUR" },
  experience: [
    {
      company: {
        name: "Conta Simples",
        urn: { type: "company", value: "12999304" },
        url: "https://www.linkedin.com/company/conta-simples/",
        alias: "conta-simples",
      },
      position: "SDR",
      start_date: "2023-08",
      end_date: null,
      interval: "Aug 2023 - Present",
      period: "3 yrs 3 mos",
    },
    {
      company: {
        name: "Push Matcha",
        urn: { type: "company", value: "69919019" },
        url: "https://www.linkedin.com/company/69919019",
        alias: null,
      },
      position: "Sales",
      start_date: "2022-05",
      end_date: "2023-07",
      interval: "May 2022 - Jul 2023",
      period: "1 yr 3 mos",
    },
  ],
});

const brunoProfile = makeProfile({
  name: "Bruno Rohlfs",
  headline: "Founder & Rainmaker at Push Matcha",
  url: "https://www.linkedin.com/in/brohlfs",
  urn: { type: "fsd_profile", value: "BRUNO" },
  experience: [
    {
      company: {
        name: "Push Matcha",
        urn: { type: "company", value: "69919019" },
        url: "https://www.linkedin.com/company/69919019",
        alias: null,
      },
      position: "Founder & Rainmaker",
      start_date: "2021-02",
      end_date: null,
      interval: "Feb 2021 - Present",
      period: "5 yrs 9 mos",
    },
  ],
});

const gabrielProfile = makeProfile({
  name: "Gabriel Mecchi",
  headline: "Finance & Operations Analyst",
  url: "https://www.linkedin.com/in/gabrielmecchi",
  urn: { type: "fsd_profile", value: "MECCHI" },
  experience: [
    {
      company: {
        name: "Push Matcha",
        urn: { type: "company", value: "69919019" },
        url: "https://www.linkedin.com/company/69919019",
        alias: null,
      },
      position: "Finance & Operations Analyst",
      start_date: "2022-01",
      end_date: "2023-01",
      interval: "Jan 2022 - Jan 2023",
      period: "1 yr 1 mo",
    },
  ],
});

const contaSimplesEmployee = makeProfile({
  name: "Coworker at Conta Simples",
  headline: "Developer at Conta Simples",
  url: "https://www.linkedin.com/in/csemployee",
  urn: { type: "fsd_profile", value: "CS_EMPLOYEE" },
  experience: [
    {
      company: {
        name: "Conta Simples",
        urn: { type: "company", value: "12999304" },
        url: "https://www.linkedin.com/company/conta-simples/",
        alias: "conta-simples",
      },
      position: "Developer",
      start_date: "2021-01",
      end_date: null,
      interval: "Jan 2021 - Present",
      period: "5 yrs 10 mos",
    },
    {
      company: {
        name: "Push Matcha",
        urn: { type: "company", value: "69919019" },
        url: "https://www.linkedin.com/company/69919019",
        alias: null,
      },
      position: "Intern",
      start_date: "2020-06",
      end_date: "2021-01",
      interval: "Jun 2020 - Jan 2021",
      period: "8 mos",
    },
  ],
});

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

describe("POST /api/references - integration with mocked HDW", () => {
  it("returns references grouped by company with v2 structure", async () => {
    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([
      brunoProfile,
      gabrielProfile,
    ]);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "all",
    });

    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.data).toBeDefined();
    expect(Array.isArray(json.data)).toBe(true);
    expect(json.meta).toBeDefined();
    expect(json.meta.candidateName).toBe("Arthur Chaves");
    expect(json.meta.targetCompanies).toContain("Push Matcha");

    if (json.data.length > 0) {
      const group = json.data[0] as CompanyGroupV2;
      expect(group.companyName).toBeDefined();
      expect(group.companyUrn).toBeDefined();
      expect(Array.isArray(group.recommended)).toBe(true);
      expect(Array.isArray(group.possible)).toBe(true);
      expect(Array.isArray(group.other)).toBe(true);
    }
  });

  it("RN-001: excludes Conta Simples employees from results", async () => {
    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([
      brunoProfile,
      gabrielProfile,
      contaSimplesEmployee,
    ]);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "all",
    });

    const json = await res.json();
    expect(json.success).toBe(true);

    const names = flattenNames(json.data);
    expect(names).not.toContain("Coworker at Conta Simples");
    expect(json.meta.excluded).toBeGreaterThan(0);
  });

  it("does NOT exclude Bruno Rohlfs (Push Matcha employee, not Conta Simples)", async () => {
    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([brunoProfile, gabrielProfile]);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "all",
    });

    const json = await res.json();
    const names = flattenNames(json.data);
    expect(names).toContain("Bruno Rohlfs");
  });

  it("excludes self (Arthur) from results", async () => {
    const arthurAsResult = makeProfile({
      ...arthurProfile,
    });

    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([
      arthurAsResult,
      brunoProfile,
      gabrielProfile,
    ]);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "all",
    });

    const json = await res.json();
    const names = flattenNames(json.data);
    expect(names).not.toContain("Arthur Chaves");
  });

  it("uses most recent previous employer (Push Matcha) as target", async () => {
    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([brunoProfile]);

    await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "all",
    });

    expect(mockSearchByCompany).toHaveBeenCalledWith("69919019");
  });

  it("filters by referenceType 'ex-leaders'", async () => {
    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([brunoProfile, gabrielProfile]);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "ex-leaders",
    });

    const json = await res.json();
    const refs = flattenRefs(json.data);
    for (const ref of refs) {
      expect(["direct_manager", "indirect_manager", "founder_executive"]).toContain(ref.relationshipType);
    }
  });

  it("filters by referenceType 'peers'", async () => {
    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([brunoProfile, gabrielProfile]);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "peers",
    });

    const json = await res.json();
    const refs = flattenRefs(json.data);
    for (const ref of refs) {
      expect(["same_team_peer", "other_area_peer"]).toContain(ref.relationshipType);
    }
  });

  it("returns 422 for invalid LinkedIn URL", async () => {
    const res = await callRoute({
      linkedinUrl: "not-a-url",
      referenceType: "all",
    });

    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.success).toBe(false);
  });

  it("returns 422 for invalid referenceType", async () => {
    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/test",
      referenceType: "invalid",
    });

    expect(res.status).toBe(422);
  });

  it("returns 422 when no previous employer has URN", async () => {
    const noUrnProfile = makeProfile({
      name: "No URN",
      headline: "",
      url: "https://www.linkedin.com/in/nourn",
      urn: { type: "fsd_profile", value: "NOURN" },
      experience: [
        {
          company: {
            name: "Current Co",
            urn: { type: "company", value: "12999304" },
            url: null,
            alias: null,
          },
          position: "Dev",
          start_date: "2023-01",
          end_date: null,
          interval: "Jan 2023 - Present",
          period: "3 yrs",
        },
        {
          company: {
            name: "No URN Corp",
            urn: null,
            url: null,
            alias: null,
          },
          position: "Intern",
          start_date: "2022-01",
          end_date: "2023-01",
          interval: "Jan 2022 - Jan 2023",
          period: "1 yr",
        },
      ],
    });

    mockFetchProfile.mockResolvedValueOnce(noUrnProfile);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/nourn",
      referenceType: "all",
    });

    expect(res.status).toBe(422);
    const json = await res.json();
    expect(json.message).toContain("empresa anterior");
  });

  it("handles HDW API error gracefully", async () => {
    const { HdwError } = await import("../hdw-client");
    mockFetchProfile.mockRejectedValueOnce(
      new HdwError("Rate limited", 429, "/linkedin/user"),
    );

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/test",
      referenceType: "all",
    });

    expect(res.status).toBe(429);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.message).toContain("Erro na API de dados");
  });

  it("v2: each reference has group, justification, and summary", async () => {
    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([brunoProfile, gabrielProfile]);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "all",
    });

    const json = await res.json();
    const refs = flattenRefs(json.data);
    for (const ref of refs) {
      expect(["recommended", "possible", "other"]).toContain(ref.group);
      expect(ref.justification).toBeDefined();
      expect(ref.justification.whyFound).toBeTypeOf("string");
      expect(ref.justification.supportingSignals).toBeDefined();
      expect(ref.justification.evidenceQuality).toBeDefined();
      expect(ref.summary).toBeDefined();
      expect(ref.summary.overlapClassification).toBeTypeOf("string");
      expect(ref.summary.collaborationClassification).toBeTypeOf("string");
      expect(ref.relationshipType).toBeTypeOf("string");
      expect(ref.overlapMonths).toBeTypeOf("number");
    }
  });

  it("v2: references sorted by group priority then sortKey", async () => {
    mockFetchProfile.mockResolvedValueOnce(arthurProfile);
    mockSearchByCompany.mockResolvedValueOnce([brunoProfile, gabrielProfile]);

    const res = await callRoute({
      linkedinUrl: "https://www.linkedin.com/in/arthurchaves",
      referenceType: "all",
    });

    const json = await res.json();
    for (const group of json.data as CompanyGroupV2[]) {
      const checkSorted = (refs: RecommendedReference[]) => {
        for (let i = 1; i < refs.length; i++) {
          expect(refs[i - 1]._internal.sortKey).toBeGreaterThanOrEqual(refs[i]._internal.sortKey);
        }
      };
      checkSorted(group.recommended);
      checkSorted(group.possible);
      checkSorted(group.other);
    }
  });
});
