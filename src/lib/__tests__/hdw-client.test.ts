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

describe("fetchProfile", () => {
  it("sends correct URL and params to /linkedin/user", async () => {
    const profile = {
      name: "Arthur Chaves",
      title: "Sales",
      url: "https://www.linkedin.com/in/arthurchaves",
      alias: "arthurchaves",
      urn: "urn:li:fsd_profile:ABC",
      company_name: "Conta Simples",
      company_id: 12999304,
      experience: [],
    };
    mockFetch.mockResolvedValueOnce(jsonResponse([profile]));

    const result = await fetchProfile(
      "https://www.linkedin.com/in/arthurchaves",
    );

    expect(mockFetch).toHaveBeenCalledOnce();
    const [url, opts] = mockFetch.mock.calls[0];
    expect(url).toContain("/linkedin/user");
    const body = JSON.parse(opts.body);
    expect(body.user).toBe("https://www.linkedin.com/in/arthurchaves");
    expect(body.with_experience).toBe(true);
    expect(body.with_education).toBe(false);
    expect(result.name).toBe("Arthur Chaves");
  });

  it("handles object-wrapped response (items array)", async () => {
    const profile = {
      name: "Test User",
      title: "Dev",
      url: "https://linkedin.com/in/test",
      alias: null,
      urn: "urn:test",
      company_name: null,
      company_id: null,
      experience: [],
    };
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ items: [profile], total: 1 }),
    );

    const result = await fetchProfile("https://linkedin.com/in/test");
    expect(result.name).toBe("Test User");
  });

  it("handles direct object response (not wrapped)", async () => {
    const profile = {
      name: "Direct",
      title: "PM",
      url: "https://linkedin.com/in/direct",
      alias: null,
      urn: "urn:direct",
      company_name: null,
      company_id: null,
      experience: [],
    };
    mockFetch.mockResolvedValueOnce(jsonResponse(profile));

    const result = await fetchProfile("https://linkedin.com/in/direct");
    expect(result.name).toBe("Direct");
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
    mockFetch.mockResolvedValueOnce(jsonResponse([]));

    await searchByCompany("69919019");

    const [url, opts] = mockFetch.mock.calls[0];
    expect(url).toContain("/linkedin/search/sql/users");
    const body = JSON.parse(opts.body);
    expect(body.any_company_id).toEqual(["69919019"]);
    expect(body.count).toBe(100);
  });

  it("returns array of profiles", async () => {
    const profiles = [
      {
        name: "Bruno Rohlfs",
        title: "Founder",
        url: "https://linkedin.com/in/brohlfs",
        alias: "brohlfs",
        urn: "urn:bruno",
        company_name: "Push Matcha",
        company_id: 69919019,
        experience: [],
      },
      {
        name: "Gabriel Mecchi",
        title: "Analyst",
        url: "https://linkedin.com/in/gmecchi",
        alias: "gmecchi",
        urn: "urn:gmecchi",
        company_name: null,
        company_id: null,
        experience: [],
      },
    ];
    mockFetch.mockResolvedValueOnce(jsonResponse(profiles));

    const result = await searchByCompany("69919019");
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe("Bruno Rohlfs");
  });

  it("handles object-wrapped response with data key", async () => {
    const profiles = [
      {
        name: "Wrapped",
        title: "",
        url: "",
        alias: null,
        urn: null,
        company_name: null,
        company_id: null,
        experience: [],
      },
    ];
    mockFetch.mockResolvedValueOnce(
      jsonResponse({ data: profiles, next_offset: 10 }),
    );

    const result = await searchByCompany("12345");
    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Wrapped");
  });

  it("accepts custom count parameter", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse([]));

    await searchByCompany("12345", 50);

    const body = JSON.parse(mockFetch.mock.calls[0][1].body);
    expect(body.count).toBe(50);
  });

  it("returns empty array on empty response", async () => {
    mockFetch.mockResolvedValueOnce(jsonResponse([]));
    const result = await searchByCompany("99999");
    expect(result).toEqual([]);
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
