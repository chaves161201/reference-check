import { describe, it, expect } from "vitest";
import {
  buildSearchParams,
  apiResponseToReferenceCandidate,
  hdwProfileToCandidateProfile,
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
      headline: "Founder & Rainmaker at Push Matcha",
      url: "https://www.linkedin.com/in/brohlfs",
      alias: "brohlfs",
      urn: { type: "fsd_profile", value: "BRUNO123" },
      experience: [
        {
          company: {
            name: "Push Matcha",
            urn: { type: "company", value: "69919019" },
            url: "https://www.linkedin.com/company/69919019",
            alias: "push-matcha",
          },
          position: "Founder & Rainmaker",
          start_date: "2021-02",
          end_date: null,
          interval: "Feb 2021 - Present",
          period: "5 yrs 9 mos",
        },
      ],
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);

    expect(candidate.urn).toBe("fsd_profile:BRUNO123");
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
      headline: "Finance & Operations Analyst",
      url: "https://www.linkedin.com/in/gabrielmecchi",
      alias: "gabrielmecchi",
      urn: { type: "fsd_profile", value: "MECCHI456" },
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
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);

    expect(candidate.experience[0].endDate).toBe("2023-01");
    expect(candidate.currentCompany).toBeNull();
  });

  it("handles profile with no experience", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "No Experience Person",
      headline: "",
      url: "https://www.linkedin.com/in/noexp",
      alias: null,
      urn: null,
      experience: [],
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);

    expect(candidate.urn).toBe("");
    expect(candidate.experience).toHaveLength(0);
    expect(candidate.currentCompany).toBeNull();
  });

  it("maps company alias from company object", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Test User",
      headline: "Engineer",
      url: "https://www.linkedin.com/in/testuser",
      alias: "testuser",
      urn: { type: "fsd_profile", value: "TEST" },
      experience: [
        {
          company: {
            name: "Conta Simples",
            urn: { type: "company", value: "12999304" },
            url: "https://www.linkedin.com/company/conta-simples/",
            alias: "conta-simples",
          },
          position: "Engineer",
          start_date: "2023-01",
          end_date: null,
          interval: "Jan 2023 - Present",
          period: "3 yrs 10 mos",
        },
      ],
    };

    const candidate = apiResponseToReferenceCandidate(hdwResponse);
    expect(candidate.experience[0].company.alias).toBe("conta-simples");
  });

  it("handles null company urn in experience", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Test",
      headline: "",
      url: "",
      alias: null,
      urn: null,
      experience: [
        {
          company: {
            name: "Unknown Corp",
            urn: null,
            url: null,
            alias: null,
          },
          position: "Analyst",
          start_date: "2022-01",
          end_date: "2023-01",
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

describe("hdwProfileToCandidateProfile", () => {
  it("maps Arthur profile with current and previous companies", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Arthur Chaves",
      headline: "SDR at Conta Simples",
      url: "https://www.linkedin.com/in/arthurchaves",
      alias: "arthurchaves",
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
    };

    const candidate = hdwProfileToCandidateProfile(hdwResponse);

    expect(candidate.urn).toBe("fsd_profile:ARTHUR");
    expect(candidate.name).toBe("Arthur Chaves");
    expect(candidate.url).toBe("https://www.linkedin.com/in/arthurchaves");
    expect(candidate.headline).toBe("SDR at Conta Simples");
    expect(candidate.currentCompany).not.toBeNull();
    expect(candidate.currentCompany!.urn).toBe("company:12999304");
    expect(candidate.currentCompany!.name).toBe("Conta Simples");
    expect(candidate.experience).toHaveLength(2);
  });

  it("sets currentCompany to null when all jobs ended", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Past Worker",
      headline: "Unemployed",
      url: "https://www.linkedin.com/in/pastworker",
      alias: null,
      urn: { type: "fsd_profile", value: "PAST" },
      experience: [
        {
          company: {
            name: "Old Corp",
            urn: { type: "company", value: "111" },
            url: null,
            alias: null,
          },
          position: "Dev",
          start_date: "2020-01",
          end_date: "2022-06",
          interval: "Jan 2020 - Jun 2022",
          period: "2 yrs 6 mos",
        },
      ],
    };

    const candidate = hdwProfileToCandidateProfile(hdwResponse);
    expect(candidate.currentCompany).toBeNull();
  });

  it("handles empty experience", () => {
    const hdwResponse: HdwProfileResponse = {
      name: "Empty",
      headline: "",
      url: "",
      alias: null,
      urn: null,
      experience: [],
    };

    const candidate = hdwProfileToCandidateProfile(hdwResponse);
    expect(candidate.experience).toHaveLength(0);
    expect(candidate.currentCompany).toBeNull();
    expect(candidate.urn).toBe("");
  });
});
