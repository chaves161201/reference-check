import { describe, it, expect } from "vitest";
import { DefaultCandidateValidator } from "../candidate-validator";
import { parseDateInfo } from "../date-utils";
import type {
  CandidateProfile,
  CompanyContext,
  InteractionEvidence,
} from "../types";

function makeProfile(
  overrides: Partial<CandidateProfile> & { id: string; name: string }
): CandidateProfile {
  return {
    headline: "",
    url: "",
    experiences: [],
    ...overrides,
  };
}

function makeCompanyCtx(
  name: string,
  start: string,
  end?: string,
  size: "small" | "medium" | "large" | "unknown" = "medium"
): CompanyContext {
  return {
    company: { id: name.toLowerCase(), name, size },
    experience: {
      company: name,
      position: "Test",
      startDate: parseDateInfo(start),
      endDate: parseDateInfo(end),
      isCurrent: !end,
    },
    overlapRelevance: "high",
  };
}

describe("DefaultCandidateValidator", () => {
  it("classifies same-company when only company overlap exists", () => {
    const validator = new DefaultCandidateValidator();

    const candidate = makeProfile({
      id: "c1",
      name: "Test User",
      headline: "Analyst at Acme",
      url: "https://linkedin.com/in/test",
      experiences: [
        {
          company: "Acme",
          position: "Analyst",
          startDate: parseDateInfo("January 2021"),
          endDate: parseDateInfo("December 2022"),
          isCurrent: false,
        },
      ],
    });

    const target = makeProfile({ id: "t1", name: "Target" });
    const company = makeCompanyCtx("Acme", "June 2020", "June 2023");

    const result = validator.validate(candidate, target, company);
    expect(result.classification).toBe("same-company");
    expect(result.overlap.confirmed).toBe(true);
    expect(result.overlap.months).toBeGreaterThanOrEqual(3);
  });

  it("leadership title alone does NOT confirm leader classification", () => {
    const validator = new DefaultCandidateValidator();

    const candidate = makeProfile({
      id: "c2",
      name: "Director Person",
      headline: "Engineering Director at Acme",
      url: "https://linkedin.com/in/director",
      experiences: [
        {
          company: "Acme",
          position: "Engineering Director",
          startDate: parseDateInfo("January 2020"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        },
      ],
    });

    const target = makeProfile({ id: "t1", name: "Target" });
    const company = makeCompanyCtx("Acme", "June 2020", "June 2023");

    const result = validator.validate(candidate, target, company);

    expect(result.classification).not.toBe("confirmed-leader");

    const inferredEvidence = result.evidences.find(
      (e) => e.category === "inferred" && e.fact.includes("liderança")
    );
    expect(inferredEvidence).toBeDefined();
  });

  it("classifies likely-leader with interactions + leadership title + overlap", () => {
    const interactions: InteractionEvidence[] = [
      {
        type: "endorsement",
        sourceId: "c3",
        targetId: "t1",
        targetName: "Manager",
        context: "endorsed skills",
      },
      {
        type: "comment",
        sourceId: "c3",
        targetId: "t1",
        targetName: "Manager",
        context: "commented on post",
      },
    ];

    const validator = new DefaultCandidateValidator(interactions);

    const candidate = makeProfile({
      id: "c3",
      name: "Manager Person",
      headline: "Engineering Manager at Acme",
      url: "https://linkedin.com/in/manager",
      experiences: [
        {
          company: "Acme",
          position: "Engineering Manager",
          startDate: parseDateInfo("January 2020"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        },
      ],
    });

    const target = makeProfile({ id: "t1", name: "Target" });
    const company = makeCompanyCtx("Acme", "June 2020", "June 2022");

    const result = validator.validate(candidate, target, company);
    expect(result.classification).toBe("likely-leader");
  });

  it("classifies confirmed-leader only with clue + title + overlap", () => {
    const clueNames = new Set(["boss person"]);
    const validator = new DefaultCandidateValidator([], clueNames);

    const candidate = makeProfile({
      id: "c4",
      name: "Boss Person",
      headline: "VP Engineering at Acme",
      url: "https://linkedin.com/in/boss",
      experiences: [
        {
          company: "Acme",
          position: "VP Engineering",
          startDate: parseDateInfo("January 2019"),
          endDate: parseDateInfo("December 2023"),
          isCurrent: false,
        },
      ],
    });

    const target = makeProfile({ id: "t1", name: "Target" });
    const company = makeCompanyCtx("Acme", "June 2020", "June 2022");

    const result = validator.validate(candidate, target, company);
    expect(result.classification).toBe("confirmed-leader");
  });

  it("marks overlap as unconfirmed when dates are incomplete", () => {
    const validator = new DefaultCandidateValidator();

    const candidate = makeProfile({
      id: "c5",
      name: "Incomplete Dates",
      headline: "Engineer at Acme",
      url: "https://linkedin.com/in/incomplete",
      experiences: [
        {
          company: "Acme",
          position: "Engineer",
          startDate: parseDateInfo("2021"),
          endDate: parseDateInfo("2023"),
          isCurrent: false,
        },
      ],
    });

    const target = makeProfile({ id: "t1", name: "Target" });
    const company = makeCompanyCtx("Acme", "2020", "2022");

    const result = validator.validate(candidate, target, company);
    expect(result.overlap.confirmed).toBe(false);
    expect(result.overlap.months).toBeNull();

    const missingEvidence = result.evidences.find(
      (e) => e.category === "missing"
    );
    expect(missingEvidence).toBeDefined();
  });

  it("classifies same-team with interactions + overlap but no leadership title", () => {
    const interactions: InteractionEvidence[] = [
      {
        type: "endorsement",
        sourceId: "c6",
        targetId: "t1",
        targetName: "Peer",
        context: "endorsed skills",
      },
    ];

    const validator = new DefaultCandidateValidator(interactions);

    const candidate = makeProfile({
      id: "c6",
      name: "Peer Person",
      headline: "Software Engineer at Acme",
      url: "https://linkedin.com/in/peer",
      experiences: [
        {
          company: "Acme",
          position: "Software Engineer",
          startDate: parseDateInfo("March 2021"),
          endDate: parseDateInfo("March 2023"),
          isCurrent: false,
        },
      ],
    });

    const target = makeProfile({ id: "t1", name: "Target" });
    const company = makeCompanyCtx("Acme", "January 2021", "December 2022");

    const result = validator.validate(candidate, target, company);
    expect(result.classification).toBe("same-team");
  });
});
