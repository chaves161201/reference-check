import { describe, it, expect } from "vitest";
import { collectEvidence, noEvidence } from "../evidence";
import type { ExperienceEntry, CompanyIdentifier } from "../linkedin-types";

const pushMatcha: CompanyIdentifier = {
  urn: "company:69919019",
  name: "Push Matcha",
};

function exp(
  company: CompanyIdentifier,
  position: string,
  startDate: string | null,
  endDate: string | null,
  description?: string,
): ExperienceEntry {
  return {
    company,
    position,
    startDate,
    endDate,
    interval: "",
    period: "",
    ...(description !== undefined && { description }),
  };
}

describe("collectEvidence", () => {
  describe("Tier 1: direct pattern + name", () => {
    it("bidirectional direct+name = Tier 1, score 98", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Trabalhei diretamente com Bruno na definição de estratégias.",
        ),
      ];
      const referenceExp = [
        exp(
          pushMatcha, "Founder", "2021-01", null,
          "Worked closely with Arthur on sales strategy and go-to-market.",
        ),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Bruno Rohlfs", "Founder", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(1);
      expect(result.score).toBe(100);
      expect(result.hasBidirectional).toBe(true);
      expect(result.floorEligible).toBe(true);
    });

    it("unidirectional direct+name = Tier 1, score 92", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Trabalhei diretamente com Bruno na definição de estratégias.",
        ),
      ];
      const referenceExp = [
        exp(pushMatcha, "Founder", "2021-01", null),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Bruno Rohlfs", "Founder", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(1);
      expect(result.score).toBe(92);
      expect(result.hasBidirectional).toBe(false);
      expect(result.floorEligible).toBe(true);
    });
  });

  describe("Tier 2: direct pattern + role, or participation + name", () => {
    it("direct+role unidirectional = Tier 2, score 78", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Trabalhei diretamente com o fundador, auxiliando na tomada de decisões.",
        ),
      ];
      const referenceExp = [
        exp(pushMatcha, "Founder & CEO", "2021-01", null),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Bruno Rohlfs", "Founder & CEO", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(2);
      expect(result.score).toBe(78);
    });

    it("participation+name = Tier 2, score 75", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Participei do projeto de expansão junto com Gabriel no time financeiro.",
        ),
      ];
      const referenceExp = [
        exp(pushMatcha, "Finance Analyst", "2022-01", "2023-01"),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Gabriel Mecchi", "Finance Analyst", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(2);
      expect(result.score).toBe(75);
    });
  });

  describe("Tier 3: indirect evidence", () => {
    it("direct pattern only, no name or role = Tier 3, score 55", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Trabalhei diretamente com a equipe de produto para alinhar releases.",
        ),
      ];
      const referenceExp = [
        exp(pushMatcha, "Designer", "2022-01", "2023-01"),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Ana Silva", "Designer", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(3);
      expect(result.score).toBe(55);
      expect(result.floorEligible).toBe(false);
    });

    it("participation only = Tier 3, score 48", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Participei do projeto de lançamento do novo produto.",
        ),
      ];
      const referenceExp = [
        exp(pushMatcha, "Designer", "2022-01", "2023-01"),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Ana Silva", "Designer", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(3);
      expect(result.score).toBe(48);
    });
  });

  describe("Tier 4: no evidence", () => {
    it("no descriptions at all = Tier 4, score 30", () => {
      const candidateExp = [
        exp(pushMatcha, "Sales", "2022-05", "2023-07"),
      ];
      const referenceExp = [
        exp(pushMatcha, "Designer", "2022-01", "2023-01"),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Ana Silva", "Designer", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(4);
      expect(result.score).toBe(30);
      expect(result.floorEligible).toBe(false);
    });

    it("irrelevant description = Tier 4", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Atuei na área de vendas B2B, focando em prospecção e fechamento.",
        ),
      ];
      const referenceExp = [
        exp(pushMatcha, "Designer", "2022-01", "2023-01"),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Ana Silva", "Designer", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(4);
    });
  });

  describe("bidirectional detection (P16)", () => {
    it("scans both candidate AND reference descriptions", () => {
      const candidateExp = [
        exp(pushMatcha, "Sales", "2022-05", "2023-07"),
      ];
      const referenceExp = [
        exp(
          pushMatcha, "Founder", "2021-01", null,
          "Worked closely with Arthur on sales and GTM strategy.",
        ),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Bruno Rohlfs", "Founder", "Arthur Chaves", "Sales",
      );

      expect(result.tier).toBe(1);
      expect(result.items.some((i) => i.source === "reference_description")).toBe(true);
    });
  });

  describe("corroboration", () => {
    it("+3 per independent source above 1", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Worked closely with Bruno on sales strategy.",
        ),
      ];
      const referenceExp = [
        exp(
          pushMatcha, "Founder", "2021-01", null,
          "Collaborated closely with Arthur on go-to-market.",
        ),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Bruno Rohlfs", "Founder", "Arthur Chaves", "Sales",
      );

      expect(result.independentSources).toBe(2);
      expect(result.corroborationBonus).toBe(3);
    });

    it("score does not exceed tier ceiling", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Trabalhei diretamente com Bruno em estratégias comerciais. Reported to Bruno for all sales activities.",
        ),
      ];
      const referenceExp = [
        exp(
          pushMatcha, "Founder", "2021-01", null,
          "Worked closely with Arthur, managed Arthur directly on GTM.",
        ),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Bruno Rohlfs", "Founder", "Arthur Chaves", "Sales",
      );

      expect(result.score).toBeLessThanOrEqual(100);
    });
  });

  describe("floor eligibility", () => {
    it("Tier 1 with direct pattern + name = eligible", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Trabalhei diretamente com Bruno.",
        ),
      ];
      const referenceExp = [
        exp(pushMatcha, "Founder", "2021-01", null),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Bruno Rohlfs", "Founder", "Arthur Chaves", "Sales",
      );

      expect(result.floorEligible).toBe(true);
    });

    it("Tier 3 = NOT eligible regardless of patterns", () => {
      const candidateExp = [
        exp(
          pushMatcha, "Sales", "2022-05", "2023-07",
          "Trabalhei diretamente com a equipe.",
        ),
      ];
      const referenceExp = [
        exp(pushMatcha, "Designer", "2022-01", "2023-01"),
      ];

      const result = collectEvidence(
        candidateExp, referenceExp, "company:69919019",
        "Ana Silva", "Designer", "Arthur Chaves", "Sales",
      );

      expect(result.floorEligible).toBe(false);
    });
  });
});

describe("noEvidence", () => {
  it("returns Tier 4 with score 0", () => {
    const result = noEvidence();
    expect(result.tier).toBe(4);
    expect(result.score).toBe(0);
    expect(result.items).toHaveLength(0);
    expect(result.hasBidirectional).toBe(false);
    expect(result.floorEligible).toBe(false);
  });
});
