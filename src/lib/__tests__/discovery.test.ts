import { describe, it, expect } from "vitest";
import {
  buildSearchParams,
  apiResponseToReferenceCandidate,
  type HdwProfileResponse,
} from "../discovery";

describe("buildSearchParams", () => {
  it("uses any_company_id, not past_company_id", () => {
    const params = buildSearchParams(["69919019"]);
    expect(params).toHaveProperty("any_company_id");
    expect(params.any_company_id).toEqual(["69919019"]);
    expect(params).not.toHaveProperty("past_company_id");
  });

  it("accepts multiple company IDs", () => {
    const params = buildSearchParams(["69919019", "12999304"]);
    expect(params.any_company_id).toEqual(["69919019", "12999304"]);
  });
});

describe("apiResponseToReferenceCandidate", () => {
  it("maps Bruno Rohlfs (current Push Matcha employee) correctly", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Bruno Rohlfs",
      title: "Founder & Rainmaker at Push Matcha",
      url: "https://www.linkedin.com/in/brohlfs",
      alias: "brohlfs",
      urn: "urn:li:fsd_profile:BRUNO123",
      company_name: "Push Matcha",
      company_id: 69919019,
      experience: [
        {
          company: "Push Matcha",
          company_id: 69919019,
          company_url: "https://www.linkedin.com/company/69919019",
          title: "Founder & Rainmaker",
          date_range: { start_date: "2021-02", end_date: null },
          interval: "Feb 2021 - Present",
          period: "5 yrs 9 mos",
        },
      ],
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);

    expect(candidate.urn).toBe("urn:li:fsd_profile:BRUNO123");
    expect(candidate.name).toBe("Bruno Rohlfs");
    expect(candidate.url).toBe("https://www.linkedin.com/in/brohlfs");
    expect(candidate.headline).toBe("Founder & Rainmaker at Push Matcha");
    expect(candidate.experience).toHaveLength(1);
    expect(candidate.experience[0].company.urn).toBe("company:69919019");
    expect(candidate.experience[0].company.name).toBe("Push Matcha");
    expect(candidate.experience[0].position).toBe("Founder & Rainmaker");
    expect(candidate.experience[0].startDate).toBe("2021-02");
    expect(candidate.experience[0].endDate).toBeNull();
    expect(candidate.currentCompany).not.toBeNull();
    expect(candidate.currentCompany!.urn).toBe("company:69919019");
  });

  it("maps Gabriel Mecchi (left Push Matcha) correctly", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Gabriel Mecchi",
      title: "Finance & Operations Analyst",
      url: "https://www.linkedin.com/in/gabrielmecchi",
      alias: "gabrielmecchi",
      urn: "urn:li:fsd_profile:MECCHI456",
      company_name: null,
      company_id: null,
      experience: [
        {
          company: "Push Matcha",
          company_id: 69919019,
          company_url: "https://www.linkedin.com/company/69919019",
          title: "Finance & Operations Analyst",
          date_range: { start_date: "2022-01", end_date: "2023-01" },
          interval: "Jan 2022 - Jan 2023",
          period: "1 yr 1 mo",
        },
      ],
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);

    expect(candidate.experience[0].endDate).toBe("2023-01");
    expect(candidate.currentCompany).toBeNull();
  });

  it("handles profile with no experience", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "No Experience Person",
      title: "",
      url: "https://www.linkedin.com/in/noexp",
      alias: null,
      urn: null,
      company_name: null,
      company_id: null,
      experience: [],
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);

    expect(candidate.urn).toBe("");
    expect(candidate.experience).toHaveLength(0);
    expect(candidate.currentCompany).toBeNull();
  });

  it("maps company alias from company_url", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Test User",
      title: "Engineer",
      url: "https://www.linkedin.com/in/testuser",
      alias: "testuser",
      urn: "urn:test",
      company_name: "Conta Simples",
      company_id: 12999304,
      experience: [
        {
          company: "Conta Simples",
          company_id: 12999304,
          company_url: "https://www.linkedin.com/company/conta-simples/",
          title: "Engineer",
          date_range: { start_date: "2023-01", end_date: null },
          interval: "Jan 2023 - Present",
          period: "3 yrs 10 mos",
        },
      ],
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);
    expect(candidate.experience[0].company.alias).toBe("conta-simples");
  });

  it("handles null company_id in experience", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Test",
      title: "",
      url: "",
      alias: null,
      urn: null,
      company_name: null,
      company_id: null,
      experience: [
        {
          company: "Unknown Corp",
          company_id: null,
          company_url: null,
          title: "Analyst",
          date_range: { start_date: "2022-01", end_date: "2023-01" },
          interval: "",
          period: "",
        },
      ],
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);
    expect(candidate.experience[0].company.urn).toBe("");
    expect(candidate.experience[0].company.name).toBe("Unknown Corp");
  });
});
