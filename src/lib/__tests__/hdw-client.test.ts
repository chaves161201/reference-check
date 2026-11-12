import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fetchProfile, searchByCompany, HdwError } from "../hdw-client";

const mockFetch = vi.fn();

beforeEach(() => {
  vi.stubGlobal("fetch", mockFetch);
});

afterEach(() => {
  vi.restoreAllMocks();
});

function jsonResponse(data: unknown, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(data),
    text: () => Promise.resolve(JSON.stringify(data)),
  };
}

const realProfile = {
  name: "Arthur Chaves",
  headline: "Graphic Designer",
  url: "https://www.linkedin.com/in/arthurchaves",
  alias: "arthurchaves",
  urn: { type: "fsd_profile", value: "ACoAAAbHjqcB" },
  experience: [
    {
      company: {
        name: "Franq Open Banking",
        urn: { type: "company", value: "14008310" },
        url: "https://www.linkedin.com/company/franq-oficial",
        alias: "franq-oficial",
      },
      position: "Graphic Designer",
      start_date: "2022-10",
      end_date: "2023-09",
      interval: "Oct 2022 - Sep 2023",
      period: null,
    },
  ],
};

describe("fetchProfile", () => {
  it("sends correct URL and params to /api/linkedin/user", async () => {
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [realProfile], total: 1 }),
    );

    const result = await fetchProfile(
      "https://www.linkedin.com/in/arthurchaves",
    );

    expect(mockFetch).toHaveBeenCalledOnce();
    const [url, opts] = mockFetch.mock.calls[0];
    expect(url).toContain("/api/linkedin/user");
    expect(opts.headers["Content-Type"]).toBe("application/json");
    const body = JSON.parse(opts.body);
    expect(body.user).toBe("https://www.linkedin.com/in/arthurchaves");
    expect(body.with_experience).toBe(true);
    expect(body.with_education).toBe(false);
    expect(result.name).toBe("Arthur Chaves");
  });

  it("sends access-token header when ANYSITE_API_KEY is set", async () => {
    vi.stubEnv("ANYSITE_API_KEY", "test-key");
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [realProfile], total: 1 }),
    );

    await fetchProfile("https://www.linkedin.com/in/arthurchaves");

    const [, opts] = mockFetch.mock.calls[0];
    expect(opts.headers["access-token"]).toBe("test-key");
    vi.unstubAllEnvs();
  });

  it("handles items-wrapped response", async () => {
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [realProfile], total: 1 }),
    );

    const result = await fetchProfile("https://linkedin.com/in/test");
    expect(result.name).toBe("Arthur Chaves");
    expect(result.urn).toEqual({ type: "fsd_profile", value: "ACoAAAbHjqcB" });
  });

  it("handles array response", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse([realProfile]));

    const result = await fetchProfile("https://linkedin.com/in/direct");
    expect(result.name).toBe("Arthur Chaves");
  });

  it("handles direct object response (not wrapped)", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse(realProfile));

    const result = await fetchProfile("https://linkedin.com/in/direct");
    expect(result.name).toBe("Arthur Chaves");
  });

  it("throws HdwError on 404", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      text: () => Promise.resolve("Not found"),
    });

    await expect(
      fetchProfile("https://linkedin.com/in/nobody"),
    ).rejects.toThrow(HdwError);
  });

  it("throws HdwError when profile is empty array", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse([]));

    await expect(
      fetchProfile("https://linkedin.com/in/ghost"),
    ).rejects.toThrow("Perfil não encontrado");
  });

  it("throws HdwError on non-ok response", async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: () => Promise.resolve("Internal error"),
    });

    try {
      await fetchProfile("https://linkedin.com/in/error");
      expect.unreachable("Should have thrown");
    } catch (e) {
      expect(e).toBeInstanceOf(HdwError);
      expect((e as HdwError).status).toBe(500);
      expect((e as HdwError).endpoint).toBe("/linkedin/user");
    }
  });
});

describe("searchByCompany", () => {
  it("sends correct params to search endpoint", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse({ items: [], total: 0 }));

    await searchByCompany("69919019");

    const [url, opts] = mockFetch.mock.calls[0];
    expect(url).toContain("/api/linkedin/search/sql/users");
    const body = JSON.parse(opts.body);
    expect(body.any_company_id).toEqual(["69919019"]);
    expect(body.count).toBe(100);
  });

  it("returns array of profiles from items wrapper", async () => {
    const profiles = [
      { ...realProfile, name: "Bruno Rohlfs" },
      { ...realProfile, name: "Gabriel Mecchi" },
    ];
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: profiles, total: 2 }),
    );

    const result = await searchByCompany("69919019");
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe("Bruno Rohlfs");
  });

  it("handles data-wrapped response", async () => {
    const profiles = [{ ...realProfile, name: "Wrapped" }];
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ data: profiles, next_offset: 10 }),
    );

    const result = await searchByCompany("12345");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Wrapped");
  });

  it("accepts custom count parameter", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse({ items: [], total: 0 }));

    await searchByCompany("12345", 50);

    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.count).toBe(50);
  });

  it("returns empty array on empty response", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse({ items: [], total: 0 }));
    const result = await searchByCompany("99999");
    expect(result).toEqual([]);
  });

  it("enriches profiles individually when search returns no experience", async () => {
    const shortProfile = { ...realProfile, experience: [] };
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [shortProfile], total: 1 }),
    );
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [realProfile], total: 1 }),
    );

    const result = await searchByCompany("69919019");
    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(result[0].experience).toHaveLength(1);
    const secondUrl = mockFetch.mock.calls[1][0];
    expect(secondUrl).toContain("/api/linkedin/user");
  });

  it("enriches only profiles without experience (per-profile, not all-or-nothing)", async () => {
    const withExp = { ...realProfile, name: "Has Experience", url: "https://linkedin.com/in/has-exp" };
    const withoutExp = { ...realProfile, name: "No Experience", experience: [], url: "https://linkedin.com/in/no-exp" };

    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [withExp, withoutExp], total: 2 }),
    );
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [{ ...realProfile, name: "Enriched" }] }),
    );

    const result = await searchByCompany("69919019");
    expect(mockFetch).toHaveBeenCalledTimes(2);
    expect(result).toHaveLength(2);
    expect(result.find((r) => r.name === "Has Experience")).toBeDefined();
    expect(result.find((r) => r.name === "Enriched")).toBeDefined();
  });

  it("drops profiles without experience AND without URL (unenrichable)", async () => {
    const withUrl = { ...realProfile, name: "Has URL", experience: [], url: "https://linkedin.com/in/has-url" };
    const noUrl = { ...realProfile, name: "No URL", experience: [], url: undefined };

    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [withUrl, noUrl], total: 2 }),
    );
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [{ ...realProfile, name: "Enriched" }] }),
    );

    const result = await searchByCompany("69919019");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Enriched");
  });

  it("normalizes linkedin_url and full_name from search results", async () => {
    const normalizedItem = {
      full_name: "Lucas Machado",
      linkedin_url: "https://linkedin.com/in/lucasmachado",
      title: "Software Engineer",
      id: "fsd_profile:ABC123",
    };

    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [normalizedItem], total: 1 }),
    );
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [{ ...realProfile, name: "Lucas Enriched" }] }),
    );

    const result = await searchByCompany("12999304");
    expect(mockFetch).toHaveBeenCalledTimes(2);
    const enrichCall = mockFetch.mock.calls[1];
    const body = JSON.parse(enrichCall[1].body);
    expect(body.user).toBe("https://linkedin.com/in/lucasmachado");
    expect(result[0].name).toBe("Lucas Enriched");
  });

  it("parses id field into urn when urn object is missing", async () => {
    const itemWithId = {
      full_name: "Test User",
      linkedin_url: "https://linkedin.com/in/test",
      id: "fsd_profile:XYZ789",
      experience: [realProfile.experience[0]],
    };

    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [itemWithId], total: 1 }),
    );

    const result = await searchByCompany("12345");
    expect(result).toHaveLength(1);
    expect(result[0].urn).toEqual({ type: "fsd_profile", value: "XYZ789" });
    expect(result[0].name).toBe("Test User");
  });

  it("falls back to original profile when enrichment fails", async () => {
    const stub = { ...realProfile, name: "Fallback", experience: [], url: "https://linkedin.com/in/fail" };

    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [stub], total: 1 }),
    );
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      text: () => Promise.resolve("server error"),
    });

    const result = await searchByCompany("69919019");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Fallback");
  });

  it("skips enrichment when search results already have experience", async () => {
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [realProfile], total: 1 }),
    );

    const result = await searchByCompany("69919019");
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(result[0].experience).toHaveLength(1);
  });
});

describe("HdwError", () => {
  it("has correct properties", () => {
    const err = new HdwError("test error", 429, "/linkedin/user");
    expect(err.message).toBe("test error");
    expect(err.status).toBe(429);
    expect(err.endpoint).toBe("/linkedin/user");
    expect(err.name).toBe("HdwError");
    expect(err).toBeInstanceOf(Error);
  });
});
