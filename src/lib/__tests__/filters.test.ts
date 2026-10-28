import { describe, it, expect } from "vitest";
import { excludeCurrentCoworkers, excludeSelf } from "../filters";
import { extractCurrentCompany } from "../linkedin-types";
import type {
  CompanyIdentifier,
  ReferenceCandidate,
  ExperienceEntry,
} from "../linkedin-types";

const contaSimples: CompanyIdentifier = {
  urn: "company:12999304",
  name: "Conta Simples",
  alias: "contasimples",
};

const nubank: CompanyIdentifier = {
  urn: "company:2563080",
  name: "Nubank",
  alias: "nubank",
};

function makeExperience(
  company: CompanyIdentifier,
  overrides: Partial<ExperienceEntry> = {},
): ExperienceEntry {
  return {
    company,
    position: "Analista",
    startDate: "2023-01",
    endDate: null,
    interval: "Jan 2023 - Present",
    period: "1 yr",
    ...overrides,
  };
}

function makeCandidate(
  overrides: Partial<ReferenceCandidate> & { currentCompany: CompanyIdentifier | null },
): ReferenceCandidate {
  return {
    urn: "fsd_profile:test123",
    name: "Test Person",
    url: "https://linkedin.com/in/test",
    experience: [],
    ...overrides,
  };
}

describe("excludeCurrentCoworkers", () => {
  it("scenario 1: excludes current employee of the same company", () => {
    const ref = makeCandidate({
      name: "Colega Atual",
      currentCompany: contaSimples,
      experience: [makeExperience(contaSimples)],
    });

    const result = excludeCurrentCoworkers(contaSimples, [ref]);

    expect(result.accepted).toHaveLength(0);
    expect(result.excluded).toHaveLength(1);
    expect(result.excluded[0].reason).toBe("current_coworker");
  });

  it("scenario 2: accepts ex-employee who left the same company", () => {
    const ref = makeCandidate({
      name: "Ex-Colega",
      currentCompany: nubank,
      experience: [
        makeExperience(contaSimples, {
          endDate: "2023-06",
          interval: "Jan 2022 - Jun 2023",
        }),
        makeExperience(nubank),
      ],
    });

    const result = excludeCurrentCoworkers(contaSimples, [ref]);

    expect(result.accepted).toHaveLength(1);
    expect(result.excluded).toHaveLength(0);
    expect(result.accepted[0].name).toBe("Ex-Colega");
  });

  it("scenario 3: accepts person from a different company", () => {
    const ref = makeCandidate({
      name: "Pessoa Outra Empresa",
      currentCompany: nubank,
      experience: [makeExperience(nubank)],
    });

    const result = excludeCurrentCoworkers(contaSimples, [ref]);

    expect(result.accepted).toHaveLength(1);
    expect(result.excluded).toHaveLength(0);
  });

  it("scenario 4: excludes when current company is ambiguous (null)", () => {
    const ref = makeCandidate({
      name: "Vinculo Ambiguo",
      currentCompany: null,
      experience: [],
    });

    const result = excludeCurrentCoworkers(contaSimples, [ref]);

    expect(result.accepted).toHaveLength(0);
    expect(result.excluded).toHaveLength(1);
    expect(result.excluded[0].reason).toBe("ambiguous_current_company");
  });

  it("scenario 5: excludes person found via another path but currently at candidate's company", () => {
    const linkSchool: CompanyIdentifier = {
      urn: "company:15865871",
      name: "Link School",
      alias: "link-school",
    };

    const ref = makeCandidate({
      name: "Colega via Escola",
      currentCompany: contaSimples,
      experience: [
        makeExperience(contaSimples),
        makeExperience(linkSchool, {
          endDate: "2024-12",
          interval: "Jan 2021 - Dec 2024",
        }),
      ],
    });

    const result = excludeCurrentCoworkers(contaSimples, [ref]);

    expect(result.accepted).toHaveLength(0);
    expect(result.excluded).toHaveLength(1);
    expect(result.excluded[0].reason).toBe("current_coworker");
  });

  it("accepts person whose all experiences have ended", () => {
    const ref = makeCandidate({
      name: "Todos Encerrados",
      currentCompany: null,
      experience: [
        makeExperience(contaSimples, {
          endDate: "2023-12",
          interval: "Jan 2023 - Dec 2023",
        }),
      ],
    });

    const result = excludeCurrentCoworkers(contaSimples, [ref]);

    expect(result.accepted).toHaveLength(1);
    expect(result.excluded).toHaveLength(0);
  });

  it("handles company name variations (case, accents)", () => {
    const refCompany: CompanyIdentifier = {
      urn: "",
      name: "conta simples",
    };
    const ref = makeCandidate({
      name: "Variacao de Nome",
      currentCompany: refCompany,
      experience: [makeExperience(refCompany)],
    });

    const result = excludeCurrentCoworkers(contaSimples, [ref]);

    expect(result.accepted).toHaveLength(0);
    expect(result.excluded).toHaveLength(1);
    expect(result.excluded[0].reason).toBe("current_coworker");
  });

  it("does not filter when candidate has no current company", () => {
    const ref = makeCandidate({
      name: "Qualquer Pessoa",
      currentCompany: contaSimples,
      experience: [makeExperience(contaSimples)],
    });

    const result = excludeCurrentCoworkers(null, [ref]);

    expect(result.accepted).toHaveLength(1);
    expect(result.excluded).toHaveLength(0);
  });

  it("handles mixed results correctly", () => {
    const currentCoworker = makeCandidate({
      urn: "fsd_profile:1",
      name: "Colega Atual",
      currentCompany: contaSimples,
      experience: [makeExperience(contaSimples)],
    });
    const exCoworker = makeCandidate({
      urn: "fsd_profile:2",
      name: "Ex-Colega",
      currentCompany: nubank,
      experience: [
        makeExperience(contaSimples, { endDate: "2023-06" }),
        makeExperience(nubank),
      ],
    });
    const ambiguous = makeCandidate({
      urn: "fsd_profile:3",
      name: "Ambiguo",
      currentCompany: null,
      experience: [],
    });
    const otherCompany = makeCandidate({
      urn: "fsd_profile:4",
      name: "Outra Empresa",
      currentCompany: nubank,
      experience: [makeExperience(nubank)],
    });

    const result = excludeCurrentCoworkers(contaSimples, [
      currentCoworker,
      exCoworker,
      ambiguous,
      otherCompany,
    ]);

    expect(result.accepted).toHaveLength(2);
    expect(result.accepted.map((r) => r.name)).toEqual(["Ex-Colega", "Outra Empresa"]);
    expect(result.excluded).toHaveLength(2);
    expect(result.excluded.map((e) => e.reason)).toEqual([
      "current_coworker",
      "ambiguous_current_company",
    ]);
  });
});

describe("excludeSelf", () => {
  it("excludes the candidate by URN match", () => {
    const ref = makeCandidate({
      urn: "urn:li:fsd_profile:CANDIDATE",
      name: "Arthur Chaves",
      currentCompany: contaSimples,
    });

    const result = excludeSelf("urn:li:fsd_profile:CANDIDATE", [ref]);

    expect(result.excluded).toHaveLength(1);
    expect(result.excluded[0].reason).toBe("self_excluded");
    expect(result.accepted).toHaveLength(0);
  });

  it("does not exclude when URNs differ", () => {
    const ref = makeCandidate({
      urn: "urn:li:fsd_profile:OTHER",
      name: "Arthur Chaves",
      currentCompany: contaSimples,
    });

    const result = excludeSelf("urn:li:fsd_profile:CANDIDATE", [ref]);

    expect(result.accepted).toHaveLength(1);
    expect(result.excluded).toHaveLength(0);
  });

  it("does not exclude when candidate URN is empty", () => {
    const ref = makeCandidate({
      urn: "urn:li:fsd_profile:OTHER",
      name: "Someone",
      currentCompany: null,
    });

    const result = excludeSelf("", [ref]);

    expect(result.accepted).toHaveLength(1);
    expect(result.excluded).toHaveLength(0);
  });

  it("does not exclude when reference URN is empty", () => {
    const ref = makeCandidate({
      urn: "",
      name: "No URN Person",
      currentCompany: null,
    });

    const result = excludeSelf("urn:li:fsd_profile:CANDIDATE", [ref]);

    expect(result.accepted).toHaveLength(1);
    expect(result.excluded).toHaveLength(0);
  });

  it("handles mixed list: excludes only self", () => {
    const self = makeCandidate({
      urn: "urn:li:fsd_profile:SELF",
      name: "Self",
      currentCompany: contaSimples,
    });
    const other = makeCandidate({
      urn: "urn:li:fsd_profile:OTHER",
      name: "Other",
      currentCompany: nubank,
    });

    const result = excludeSelf("urn:li:fsd_profile:SELF", [self, other]);

    expect(result.accepted).toHaveLength(1);
    expect(result.accepted[0].name).toBe("Other");
    expect(result.excluded).toHaveLength(1);
    expect(result.excluded[0].candidate.name).toBe("Self");
  });
});

describe("extractCurrentCompany", () => {
  it("extracts company when endDate is null and interval says Present", () => {
    const exp: ExperienceEntry[] = [
      {
        company: contaSimples,
        position: "Analista",
        startDate: "2023-01",
        endDate: null,
        interval: "Jan 2023 - Present",
        period: "1 yr",
      },
    ];
    expect(extractCurrentCompany(exp)).toEqual(contaSimples);
  });

  it("returns null when endDate is null but interval has a past date (data inconsistency)", () => {
    const exp: ExperienceEntry[] = [
      {
        company: contaSimples,
        position: "Analista",
        startDate: "2022-01",
        endDate: null,
        interval: "Jan 2022 - Dec 2022",
        period: "1 yr",
      },
    ];
    expect(extractCurrentCompany(exp)).toBeNull();
  });

  it("returns company when endDate is null and interval is empty (no cross-validation possible)", () => {
    const exp: ExperienceEntry[] = [
      {
        company: contaSimples,
        position: "Analista",
        startDate: "2023-01",
        endDate: null,
        interval: "",
        period: "1 yr",
      },
    ];
    expect(extractCurrentCompany(exp)).toEqual(contaSimples);
  });
});
