import { describe, it, expect } from "vitest";
import { runPipeline } from "../pipeline";
import type { CandidateProfile, ReferenceCandidate, CompanyIdentifier, ExperienceEntry } from "../linkedin-types";

const pushMatcha: CompanyIdentifier = {
  urn: "company:69919019",
  name: "Push Matcha",
};

const contaSimples: CompanyIdentifier = {
  urn: "company:12999304",
  name: "Conta Simples",
};

function exp(
  company: CompanyIdentifier,
  position: string,
  startDate: string | null,
  endDate: string | null,
): ExperienceEntry {
  return { company, position, startDate, endDate, interval: endDate === null ? "Present" : "", period: "" };
}

const arthur: CandidateProfile = {
  urn: "urn:li:fsd_profile:ARTHUR",
  name: "Arthur Chaves",
  url: "https://www.linkedin.com/in/arthurchaves",
  currentCompany: contaSimples,
  experience: [
    exp(contaSimples, "Business Analyst", "2023-08", null),
    exp(pushMatcha, "Sales", "2022-05", "2023-07"),
  ],
};

function ref(
  urn: string,
  name: string,
  currentCompany: CompanyIdentifier | null,
  experience: ExperienceEntry[],
): ReferenceCandidate {
  return { urn, name, url: `https://linkedin.com/in/${name.toLowerCase().replace(/\s/g, "")}`, currentCompany, experience };
}

describe("runPipeline", () => {
  describe("self-exclusion by URN", () => {
    it("excludes the candidate themselves from results", () => {
      const arthurAsRef = ref(
        "urn:li:fsd_profile:ARTHUR",
        "Arthur Chaves",
        contaSimples,
        [exp(pushMatcha, "Sales", "2022-05", "2023-07")],
      );
      const otherRef = ref(
        "urn:li:fsd_profile:MECCHI",
        "Gabriel Mecchi",
        null,
        [exp(pushMatcha, "Finance & Operations Analyst", "2022-01", "2023-01")],
      );

      const result = runPipeline(arthur, [arthurAsRef, otherRef], "company:69919019");

      const excludedUrns = result.excluded.map((e) => e.candidate.urn);
      expect(excludedUrns).toContain("urn:li:fsd_profile:ARTHUR");
      expect(result.excluded.find((e) => e.candidate.urn === "urn:li:fsd_profile:ARTHUR")!.reason).toBe("self_excluded");
    });

    it("does not exclude when URNs differ", () => {
      const otherRef = ref(
        "urn:li:fsd_profile:OTHER",
        "Arthur Chaves",
        null,
        [exp(pushMatcha, "Sales", "2022-01", "2023-12")],
      );

      const result = runPipeline(arthur, [otherRef], "company:69919019");

      expect(result.excluded).toHaveLength(0);
    });
  });

  describe("RN-001: current coworker exclusion", () => {
    it("excludes people currently at Conta Simples (candidate current company)", () => {
      const contaSimplesEmployee = ref(
        "urn:li:fsd_profile:CS_EMP",
        "Colega Conta Simples",
        contaSimples,
        [
          exp(contaSimples, "Product Manager", "2023-01", null),
          exp(pushMatcha, "Intern", "2022-01", "2022-12"),
        ],
      );

      const result = runPipeline(arthur, [contaSimplesEmployee], "company:69919019");

      expect(result.excluded).toHaveLength(1);
      expect(result.excluded[0].reason).toBe("current_coworker");
    });

    it("does NOT exclude people currently at Push Matcha (searched company)", () => {
      const brunoRohlfs = ref(
        "urn:li:fsd_profile:BRUNO",
        "Bruno Rohlfs",
        pushMatcha,
        [exp(pushMatcha, "Founder & Rainmaker", "2021-02", null)],
      );

      const result = runPipeline(arthur, [brunoRohlfs], "company:69919019");

      const excludedUrns = result.excluded.map((e) => e.candidate.urn);
      expect(excludedUrns).not.toContain("urn:li:fsd_profile:BRUNO");
    });

    it("Bruno Rohlfs: scored as possible_leadership with 15 months overlap", () => {
      const brunoRohlfs = ref(
        "urn:li:fsd_profile:BRUNO",
        "Bruno Rohlfs",
        pushMatcha,
        [exp(pushMatcha, "Founder & Rainmaker", "2021-02", null)],
      );

      const result = runPipeline(arthur, [brunoRohlfs], "company:69919019");

      expect(result.scored).toHaveLength(1);
      expect(result.scored[0].relationship.type).toBe("possible_leadership");
      expect(result.scored[0].relationship.overlapMonths).toBe(15);
      expect(result.scored[0].relationship.seniorityLevel).toBe("executive");
    });

    it("Gabriel Wanderley: current Push Matcha employee, NOT excluded", () => {
      const gabrielW = ref(
        "urn:li:fsd_profile:GWAND",
        "Gabriel Wanderley",
        pushMatcha,
        [exp(pushMatcha, "Co-Founder & Creative Art Director", "2020-10", null)],
      );

      const result = runPipeline(arthur, [gabrielW], "company:69919019");

      expect(result.excluded).toHaveLength(0);
      expect(result.scored).toHaveLength(1);
      expect(result.scored[0].relationship.type).toBe("possible_leadership");
    });
  });

  describe("minimum overlap of 3 months", () => {
    it("keeps Gabriel Mecchi with 9 months overlap", () => {
      const mecchi = ref(
        "urn:li:fsd_profile:MECCHI",
        "Gabriel Mecchi",
        null,
        [exp(pushMatcha, "Finance & Operations Analyst", "2022-01", "2023-01")],
      );

      const result = runPipeline(arthur, [mecchi], "company:69919019");

      expect(result.scored).toHaveLength(1);
      expect(result.scored[0].relationship.overlapMonths).toBe(9);
    });

    it("keeps Frederico Starling with exactly 3 months overlap", () => {
      const frederico = ref(
        "urn:li:fsd_profile:FRED",
        "Frederico Starling",
        null,
        [exp(pushMatcha, "Growth Analyst", "2021-02", "2022-07")],
      );

      const result = runPipeline(arthur, [frederico], "company:69919019");

      expect(result.scored).toHaveLength(1);
      expect(result.scored[0].relationship.overlapMonths).toBe(3);
    });

    it("filters Gustavo Romeo with only 1 month overlap", () => {
      const gustavo = ref(
        "urn:li:fsd_profile:GUSTAVO",
        "Gustavo Romeo",
        null,
        [exp(pushMatcha, "Departamento comercial", "2023-07", "2023-10")],
      );

      const result = runPipeline(arthur, [gustavo], "company:69919019");

      expect(result.scored).toHaveLength(0);
      expect(result.filteredByOverlap).toHaveLength(1);
      expect(result.filteredByOverlap[0].name).toBe("Gustavo Romeo");
    });

    it("filters Isabella Hasbani with only 1 month overlap", () => {
      const isabella = ref(
        "urn:li:fsd_profile:ISABELLA",
        "Isabella Hasbani",
        null,
        [exp(pushMatcha, "Estagiário marketing eventos", "2023-07", "2024-01")],
      );

      const result = runPipeline(arthur, [isabella], "company:69919019");

      expect(result.scored).toHaveLength(0);
      expect(result.filteredByOverlap).toHaveLength(1);
    });

    it("filters Gabriela Tavares with only 2 months overlap", () => {
      const gabriela = ref(
        "urn:li:fsd_profile:GABRIELA",
        "Gabriela Tavares",
        null,
        [exp(pushMatcha, "Publicidade", "2022-06", "2022-07")],
      );

      const result = runPipeline(arthur, [gabriela], "company:69919019");

      expect(result.scored).toHaveLength(0);
      expect(result.filteredByOverlap).toHaveLength(1);
    });

    it("filters Stephanie Garcia with 0 months overlap", () => {
      const stephanie = ref(
        "urn:li:fsd_profile:STEPH",
        "Stephanie Garcia",
        null,
        [exp(pushMatcha, "Community Manager", "2023-08", "2024-01")],
      );

      const result = runPipeline(arthur, [stephanie], "company:69919019");

      expect(result.scored).toHaveLength(0);
      expect(result.filteredByOverlap).toHaveLength(1);
    });

    it("non-operational roles bypass overlap minimum", () => {
      const investor = ref(
        "urn:li:fsd_profile:JOAO",
        "Joao Pedro Perpetuo",
        null,
        [exp(pushMatcha, "Angel Investor", "2025-01", "2025-02")],
      );

      const result = runPipeline(arthur, [investor], "company:69919019");

      expect(result.scored).toHaveLength(1);
      expect(result.scored[0].relationship.type).toBe("non_operational");
    });
  });

  describe("scoring and ranking", () => {
    it("ranks possible_leadership above operational_overlap", () => {
      const leadership = ref(
        "urn:li:fsd_profile:LEADER",
        "Leader Person",
        null,
        [exp(pushMatcha, "Gerente de Vendas", "2022-01", "2023-12")],
      );
      const peer = ref(
        "urn:li:fsd_profile:PEER",
        "Peer Person",
        null,
        [exp(pushMatcha, "Finance Analyst", "2022-01", "2023-12")],
      );

      const result = runPipeline(arthur, [peer, leadership], "company:69919019");

      expect(result.scored[0].candidate.name).toBe("Leader Person");
      expect(result.scored[0].relationship.type).toBe("possible_leadership");
      expect(result.scored[1].candidate.name).toBe("Peer Person");
      expect(result.scored[1].relationship.type).toBe("operational_overlap");
    });

    it("ranks higher overlap above lower overlap for same type", () => {
      const longOverlap = ref(
        "urn:li:fsd_profile:LONG",
        "Long Overlap",
        null,
        [exp(pushMatcha, "Analyst", "2022-01", "2023-07")],
      );
      const shortOverlap = ref(
        "urn:li:fsd_profile:SHORT",
        "Short Overlap",
        null,
        [exp(pushMatcha, "Analyst", "2022-05", "2022-10")],
      );

      const result = runPipeline(arthur, [shortOverlap, longOverlap], "company:69919019");

      expect(result.scored[0].candidate.name).toBe("Long Overlap");
      expect(result.scored[0].score).toBeGreaterThan(result.scored[1].score);
    });
  });

  describe("full pipeline integration with real Push Matcha data", () => {
    it("processes all 10 real results correctly", () => {
      const allRefs: ReferenceCandidate[] = [
        ref("urn:li:fsd_profile:ARTHUR", "Arthur Chaves", contaSimples,
          [exp(pushMatcha, "Sales", "2022-05", "2023-07")]),
        ref("urn:li:fsd_profile:BRUNO", "Bruno Rohlfs", pushMatcha,
          [exp(pushMatcha, "Founder & Rainmaker", "2021-02", null)]),
        ref("urn:li:fsd_profile:MECCHI", "Gabriel Mecchi", null,
          [exp(pushMatcha, "Finance & Operations Analyst", "2022-01", "2023-01")]),
        ref("urn:li:fsd_profile:ALICE", "Alice Machado", null,
          [exp(pushMatcha, "Intern", "2022-05", "2023-07"), exp(pushMatcha, "Manager", "2023-07", "2023-09")]),
        ref("urn:li:fsd_profile:JOAO", "Joao Pedro Perpetuo", null,
          [exp(pushMatcha, "Angel Investor", "2021-01", "2026-05")]),
        ref("urn:li:fsd_profile:VICTORIA", "Victoria Codecco", null,
          [exp(pushMatcha, "Intern", "2022-11", "2023-05")]),
        ref("urn:li:fsd_profile:GUSTAVO", "Gustavo Romeo", null,
          [exp(pushMatcha, "Departamento comercial", "2023-07", "2023-10")]),
        ref("urn:li:fsd_profile:STEPH", "Stephanie Garcia", null,
          [exp(pushMatcha, "Community Manager", "2023-08", "2024-01")]),
        ref("urn:li:fsd_profile:FRED", "Frederico Starling", null,
          [exp(pushMatcha, "Growth Analyst", "2021-02", "2022-07")]),
        ref("urn:li:fsd_profile:ISABELLA", "Isabella Hasbani", null,
          [exp(pushMatcha, "Estagiário marketing eventos", "2023-07", "2024-01")]),
      ];

      const result = runPipeline(arthur, allRefs, "company:69919019");

      // Arthur excluded (self)
      expect(result.excluded.find((e) => e.reason === "self_excluded")).toBeTruthy();

      // Bruno NOT excluded (Push Matcha employee, not Conta Simples)
      const scoredNames = result.scored.map((s) => s.candidate.name);
      expect(scoredNames).toContain("Bruno Rohlfs");

      // Scored with >= 3 months or non-operational: Bruno, Mecchi, Alice, Joao, Victoria, Frederico
      expect(result.scored).toHaveLength(6);

      // Filtered by overlap < 3 months: Gustavo (1m), Stephanie (0m), Isabella (1m)
      expect(result.filteredByOverlap).toHaveLength(3);

      // Non-operational bypasses overlap: Joao Pedro (Angel Investor)
      expect(scoredNames).toContain("Joao Pedro Perpetuo");

      // Bruno ranked high (possible_leadership, executive, 15 months)
      expect(result.scored[0].candidate.name).toBe("Bruno Rohlfs");
      expect(result.scored[0].relationship.type).toBe("possible_leadership");
    });
  });
});
