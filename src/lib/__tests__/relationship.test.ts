import { describe, it, expect } from "vitest";
import {
  isNonOperationalRole,
  classifySeniority,
  assessRelationship,
} from "../relationship";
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

const arthurExp = [exp(pushMatcha, "Sales", "2022-05", "2023-07")];

describe("isNonOperationalRole", () => {
  it("detects Angel Investor", () => {
    expect(isNonOperationalRole("Angel Investor")).toBe(true);
  });

  it("detects Investidor Anjo", () => {
    expect(isNonOperationalRole("Investidor Anjo")).toBe(true);
  });

  it("detects Advisor", () => {
    expect(isNonOperationalRole("Advisory Board Member")).toBe(true);
  });

  it("detects Mentor", () => {
    expect(isNonOperationalRole("Mentor de Startups")).toBe(true);
  });

  it("detects Consultant", () => {
    expect(isNonOperationalRole("Consultant")).toBe(true);
  });

  it("detects Consultor", () => {
    expect(isNonOperationalRole("Consultor de negócios")).toBe(true);
  });

  it("does not flag operational roles", () => {
    expect(isNonOperationalRole("Finance & Operations Analyst")).toBe(false);
    expect(isNonOperationalRole("Sales Manager")).toBe(false);
    expect(isNonOperationalRole("Intern")).toBe(false);
    expect(isNonOperationalRole("CEO")).toBe(false);
    expect(isNonOperationalRole("Estagiário")).toBe(false);
  });
});

describe("classifySeniority", () => {
  it("classifies CEO as executive", () => {
    expect(classifySeniority("CEO")).toBe("executive");
  });

  it("classifies Founder as executive", () => {
    expect(classifySeniority("Co-Founder & CEO")).toBe("executive");
  });

  it("classifies Diretor as executive", () => {
    expect(classifySeniority("Diretor Comercial")).toBe("executive");
  });

  it("classifies VP as executive", () => {
    expect(classifySeniority("VP of Sales")).toBe("executive");
  });

  it("classifies Manager as senior", () => {
    expect(classifySeniority("Sales Manager")).toBe("senior");
  });

  it("classifies Gerente as senior", () => {
    expect(classifySeniority("Gerente Comercial")).toBe("senior");
  });

  it("classifies Head as senior", () => {
    expect(classifySeniority("Head of Growth")).toBe("senior");
  });

  it("classifies Coordenador as senior", () => {
    expect(classifySeniority("Coordenador de Vendas")).toBe("senior");
  });

  it("classifies Intern as junior", () => {
    expect(classifySeniority("Intern")).toBe("junior");
  });

  it("classifies Estagiário as junior", () => {
    expect(classifySeniority("Estagiário de Marketing")).toBe("junior");
  });

  it("classifies Trainee as junior", () => {
    expect(classifySeniority("Trainee")).toBe("junior");
  });

  it("classifies generic roles as mid", () => {
    expect(classifySeniority("Sales")).toBe("mid");
    expect(classifySeniority("Finance & Operations Analyst")).toBe("mid");
    expect(classifySeniority("Growth Analyst")).toBe("mid");
  });

  it("returns unknown for empty string", () => {
    expect(classifySeniority("")).toBe("unknown");
  });
});

describe("assessRelationship", () => {
  it("Gabriel Mecchi: operational_overlap (Finance Analyst, 9 months)", () => {
    const refExp = [exp(pushMatcha, "Finance & Operations Analyst", "2022-01", "2023-01")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("operational_overlap");
    expect(result.overlapMonths).toBe(9);
    expect(result.referenceRole).toBe("Finance & Operations Analyst");
    expect(result.seniorityLevel).toBe("mid");
  });

  it("Alice Machado: operational_overlap (best overlap is as Intern, 15 months)", () => {
    const refExp = [
      exp(pushMatcha, "Intern", "2022-05", "2023-07"),
      exp(pushMatcha, "Manager", "2023-07", "2023-09"),
    ];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("operational_overlap");
    expect(result.overlapMonths).toBe(15);
    expect(result.seniorityLevel).toBe("junior");
  });

  it("Joao Pedro Perpetuo: non_operational (Angel Investor)", () => {
    const refExp = [exp(pushMatcha, "Angel Investor", "2021-01", "2026-05")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("non_operational");
    expect(result.overlapMonths).toBe(15);
    expect(result.confirmed).toBe(true);
    expect(result.reasoning).toContain("nao operacional");
  });

  it("Stephanie Garcia: no_overlap (entered after Arthur left)", () => {
    const refExp = [exp(pushMatcha, "Community Manager", "2023-08", "2024-01")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("no_overlap");
    expect(result.overlapMonths).toBe(0);
  });

  it("Catharina P.: no_overlap (entered 9 months after Arthur left)", () => {
    const refExp = [exp(pushMatcha, "Gerente Comercial", "2024-04", "2025-04")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("no_overlap");
    expect(result.overlapMonths).toBe(0);
    expect(result.seniorityLevel).toBe("senior");
  });

  it("Victória Codecco: operational_overlap (Intern, 6 months)", () => {
    const refExp = [exp(pushMatcha, "Intern", "2022-11", "2023-05")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("operational_overlap");
    expect(result.overlapMonths).toBe(7);
    expect(result.seniorityLevel).toBe("junior");
  });

  it("Gustavo Romeo: operational_overlap (Comercial, 1 month)", () => {
    const refExp = [exp(pushMatcha, "Departamento comercial", "2023-07", "2023-10")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("operational_overlap");
    expect(result.overlapMonths).toBe(1);
  });

  it("Frederico Starling: operational_overlap (Growth Analyst, 3 months)", () => {
    const refExp = [exp(pushMatcha, "Growth Analyst", "2021-02", "2022-07")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("operational_overlap");
    expect(result.overlapMonths).toBe(3);
  });

  it("Isabella Hasbani: operational_overlap (Estagiário, 1 month)", () => {
    const refExp = [exp(pushMatcha, "Estagiário marketing eventos", "2023-07", "2024-01")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("operational_overlap");
    expect(result.overlapMonths).toBe(1);
    expect(result.seniorityLevel).toBe("junior");
  });

  it("Gabriela Tavares: operational_overlap (Publicidade, 2 months)", () => {
    const refExp = [exp(pushMatcha, "Publicidade", "2022-06", "2022-07")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("operational_overlap");
    expect(result.overlapMonths).toBe(2);
  });

  it("reference with no experience at target company: insufficient_data", () => {
    const otherCompany: CompanyIdentifier = {
      urn: "company:99999",
      name: "Other Corp",
    };
    const refExp = [exp(otherCompany, "Analyst", "2022-01", "2023-01")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("insufficient_data");
  });

  it("possible_leadership: Gerente with overlap vs mid-level candidate", () => {
    const refExp = [exp(pushMatcha, "Gerente de Vendas", "2022-01", "2023-12")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("possible_leadership");
    expect(result.seniorityLevel).toBe("senior");
    expect(result.confirmed).toBe(false);
  });

  it("does NOT classify leadership for same-level peers", () => {
    const refExp = [exp(pushMatcha, "Marketing Analyst", "2022-01", "2023-12")];
    const result = assessRelationship(arthurExp, refExp, "company:69919019");

    expect(result.type).toBe("operational_overlap");
    expect(result.seniorityLevel).toBe("mid");
  });

  describe("role changes at same company", () => {
    it("operational then non-operational: classifies by operational overlap", () => {
      const refExp = [
        exp(pushMatcha, "Gerente Comercial", "2022-01", "2022-12"),
        exp(pushMatcha, "Advisor", "2023-01", "2025-01"),
      ];
      const result = assessRelationship(arthurExp, refExp, "company:69919019");

      expect(result.type).toBe("possible_leadership");
      expect(result.referenceRole).toBe("Gerente Comercial");
      expect(result.overlapMonths).toBe(8);
      expect(result.seniorityLevel).toBe("senior");
    });

    it("non-operational then operational: classifies by operational overlap", () => {
      const refExp = [
        exp(pushMatcha, "Advisor", "2021-01", "2022-06"),
        exp(pushMatcha, "Growth Analyst", "2022-06", "2023-06"),
      ];
      const result = assessRelationship(arthurExp, refExp, "company:69919019");

      expect(result.type).toBe("operational_overlap");
      expect(result.referenceRole).toBe("Growth Analyst");
      expect(result.overlapMonths).toBe(13);
    });

    it("operational before candidate + non-operational during: classifies as non_operational", () => {
      const refExp = [
        exp(pushMatcha, "Gerente Comercial", "2020-01", "2022-04"),
        exp(pushMatcha, "Advisor", "2022-05", "2024-01"),
      ];
      const result = assessRelationship(arthurExp, refExp, "company:69919019");

      expect(result.type).toBe("non_operational");
      expect(result.referenceRole).toBe("Advisor");
      expect(result.overlapMonths).toBe(15);
    });

    it("non-operational during candidate + operational after: classifies as non_operational", () => {
      const refExp = [
        exp(pushMatcha, "Consultor de negócios", "2022-01", "2023-06"),
        exp(pushMatcha, "Gerente de Vendas", "2023-08", "2024-01"),
      ];
      const result = assessRelationship(arthurExp, refExp, "company:69919019");

      expect(result.type).toBe("non_operational");
      expect(result.referenceRole).toBe("Consultor de negócios");
      expect(result.overlapMonths).toBe(14);
    });
  });

  describe("direct evidence from candidate description (Fix 3)", () => {
    const arthurWithDescription = [
      exp(
        pushMatcha,
        "Sales",
        "2022-05",
        "2023-07",
        "Empresa de bens de consumo com foco em bebidas energéticas e bem-estar.\n\nTrabalhei diretamente com o fundador, auxiliando na tomada de decisões relacionadas a estratégias de go to market, novos produtos, estratégia de vendas e contratações.",
      ),
    ];

    it("Bruno Rohlfs: confirmed leadership via candidate description mentioning fundador", () => {
      const refExp = [exp(pushMatcha, "Founder & Rainmaker", "2021-02", null)];
      const result = assessRelationship(
        arthurWithDescription,
        refExp,
        "company:69919019",
        "Bruno Rohlfs",
      );

      expect(result.type).toBe("possible_leadership");
      expect(result.confirmed).toBe(true);
      expect(result.reasoning).toContain("confirmada");
      expect(result.reasoning).toContain("Evidencia");
    });

    it("no confirmation when description has no direct work pattern", () => {
      const arthurNoPattern = [
        exp(
          pushMatcha,
          "Sales",
          "2022-05",
          "2023-07",
          "Atuei na área de vendas B2B, focando em prospecção e fechamento.",
        ),
      ];
      const refExp = [exp(pushMatcha, "Founder & Rainmaker", "2021-02", null)];
      const result = assessRelationship(
        arthurNoPattern,
        refExp,
        "company:69919019",
        "Bruno Rohlfs",
      );

      expect(result.type).toBe("possible_leadership");
      expect(result.confirmed).toBe(false);
    });

    it("no confirmation when description is absent", () => {
      const refExp = [exp(pushMatcha, "Founder & Rainmaker", "2021-02", null)];
      const result = assessRelationship(
        arthurExp,
        refExp,
        "company:69919019",
        "Bruno Rohlfs",
      );

      expect(result.type).toBe("possible_leadership");
      expect(result.confirmed).toBe(false);
    });

    it("confirmed when description mentions reference name directly", () => {
      const arthurNameMention = [
        exp(
          pushMatcha,
          "Sales",
          "2022-05",
          "2023-07",
          "Trabalhei diretamente com Bruno na definição de estratégias comerciais.",
        ),
      ];
      const refExp = [exp(pushMatcha, "Founder & Rainmaker", "2021-02", null)];
      const result = assessRelationship(
        arthurNameMention,
        refExp,
        "company:69919019",
        "Bruno Rohlfs",
      );

      expect(result.type).toBe("possible_leadership");
      expect(result.confirmed).toBe(true);
    });

    it("confirmed for operational_overlap with evidence (peer with direct pattern)", () => {
      const arthurEvidence = [
        exp(
          pushMatcha,
          "Sales",
          "2022-05",
          "2023-07",
          "Worked closely with Gabriel on financial planning and operations.",
        ),
      ];
      const refExp = [exp(pushMatcha, "Finance & Operations Analyst", "2022-01", "2023-01")];
      const result = assessRelationship(
        arthurEvidence,
        refExp,
        "company:69919019",
        "Gabriel Mecchi",
      );

      expect(result.type).toBe("operational_overlap");
      expect(result.confirmed).toBe(true);
      expect(result.reasoning).toContain("confirmada");
    });

    it("no confirmation without referenceName param (backward compat)", () => {
      const refExp = [exp(pushMatcha, "Founder & Rainmaker", "2021-02", null)];
      const result = assessRelationship(
        arthurWithDescription,
        refExp,
        "company:69919019",
      );

      expect(result.type).toBe("possible_leadership");
      expect(result.confirmed).toBe(false);
    });
  });
});
