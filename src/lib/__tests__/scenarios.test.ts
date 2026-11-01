import { describe, it, expect } from "vitest";
import { runPipeline } from "../pipeline";
import type {
  CandidateProfile,
  ReferenceCandidate,
  CompanyIdentifier,
  ExperienceEntry,
} from "../linkedin-types";

const company: CompanyIdentifier = {
  urn: "company:100",
  name: "TechCorp",
};

const otherCompany: CompanyIdentifier = {
  urn: "company:999",
  name: "Other Corp",
};

function exp(
  co: CompanyIdentifier,
  position: string,
  startDate: string | null,
  endDate: string | null,
  description?: string,
): ExperienceEntry {
  return {
    company: co,
    position,
    startDate,
    endDate,
    interval: endDate === null ? "Present" : "",
    period: "",
    ...(description !== undefined && { description }),
  };
}

function candidate(
  experience: ExperienceEntry[],
  name = "Candidato Teste",
): CandidateProfile {
  return {
    urn: "urn:li:fsd_profile:CAND",
    name,
    url: "https://linkedin.com/in/candidato",
    currentCompany: otherCompany,
    experience: [
      exp(otherCompany, "Current Role", "2024-01", null),
      ...experience,
    ],
  };
}

function ref(
  name: string,
  experience: ExperienceEntry[],
  urn = "urn:li:fsd_profile:REF",
): ReferenceCandidate {
  return {
    urn,
    name,
    url: `https://linkedin.com/in/${name.toLowerCase().replace(/\s/g, "")}`,
    currentCompany: null,
    experience,
  };
}

function runScenario(
  candidateExp: ExperienceEntry[],
  refName: string,
  refExperience: ExperienceEntry[],
  companySize?: number | null,
  candidateName = "Candidato Teste",
) {
  const cand = candidate(candidateExp, candidateName);
  const reference = ref(refName, refExperience);
  const result = runPipeline(cand, [reference], "company:100", companySize);

  if (result.scored.length === 0) {
    return {
      eligible: false,
      relationship: result.filteredByOverlap.length > 0 ? "filtered_by_overlap" : "excluded",
      score: 0,
      dimensions: null,
      densityModifier: 1.0,
      evidenceTier: 4,
      floorApplied: false,
    };
  }

  const s = result.scored[0];
  return {
    eligible: true,
    relationship: s.relationship.type,
    score: s.score,
    dimensions: s.scoreBreakdown.dimensions,
    densityModifier: s.scoreBreakdown.densityModifier,
    evidenceTier: s.evidence.tier,
    floorApplied: s.scoreBreakdown.floorApplied,
    confidence: s.confidence,
  };
}

describe("12 cenarios de validacao", () => {
  it("C1: Gestor direto, mesma funcao, 18 meses, empresa pequena, evidencia Tier 1", () => {
    const r = runScenario(
      [exp(company, "SDR", "2022-01", "2023-06", "Trabalhei diretamente com Maria na prospecção de clientes B2B.")],
      "Maria Santos",
      [exp(company, "Gerente de Vendas", "2021-01", "2024-01", "Managed Candidato directly on outbound sales strategy.")],
      15,
      "Candidato Teste",
    );

    expect(r.eligible).toBe(true);
    expect(r.relationship).toBe("direct_manager");
    expect(r.evidenceTier).toBe(1);
    expect(r.score).toBeGreaterThanOrEqual(85);
    expect(r.dimensions!.functionalCompatibility).toBe(100);
    expect(r.dimensions!.hierarchicalProximity).toBe(100);
    expect(r.densityModifier).toBe(1.15);
  });

  it("C2: Par mesma funcao, 12 meses, sem evidencia, empresa grande", () => {
    const r = runScenario(
      [exp(company, "Sales", "2022-01", "2023-01")],
      "Joao Peer",
      [exp(company, "Sales Associate", "2022-01", "2023-01")],
      5000,
    );

    expect(r.eligible).toBe(true);
    expect(r.relationship).toBe("same_team_peer");
    expect(r.evidenceTier).toBe(4);
    expect(r.dimensions!.functionalCompatibility).toBe(90);
    expect(r.floorApplied).toBe(false);
    expect(r.densityModifier).toBe(0.8);
  });

  it("C3: Founder como referencia, 24 meses, Tier 2 evidence", () => {
    const r = runScenario(
      [exp(company, "Marketing Analyst", "2021-01", "2023-01", "Trabalhei diretamente com o fundador na estratégia de growth.")],
      "Pedro Founder",
      [exp(company, "Founder & CEO", "2020-01", "2024-06")],
      20,
    );

    expect(r.eligible).toBe(true);
    expect(r.relationship).toBe("direct_manager");
    expect(r.evidenceTier).toBeLessThanOrEqual(2);
    expect(r.score).toBeGreaterThanOrEqual(75);
    expect(r.dimensions!.functionalCompatibility).toBe(100);
  });

  it("C4: Non-operational (Investor), bypasses overlap minimum", () => {
    const r = runScenario(
      [exp(company, "Developer", "2022-01", "2023-01")],
      "Angel Person",
      [exp(company, "Angel Investor", "2022-06", "2023-06")],
    );

    expect(r.eligible).toBe(true);
    expect(r.relationship).toBe("non_operational");
    expect(r.floorApplied).toBe(false);
  });

  it("C5: Area correlata (Sales vs Marketing), 6 meses, Tier 3 evidence", () => {
    const r = runScenario(
      [exp(company, "Sales", "2022-01", "2022-07", "Participei do projeto de lançamento do novo produto com o time de marketing.")],
      "Ana Ribeiro",
      [exp(company, "Marketing Analyst", "2022-01", "2023-01")],
    );

    expect(r.eligible).toBe(true);
    expect(r.relationship).toBe("other_area_peer");
    expect(r.dimensions!.functionalCompatibility).toBe(50);
    expect(r.floorApplied).toBe(false);
  });

  it("C6: Area sem relacao (Sales vs Engineering), senior, P19 fix", () => {
    const r = runScenario(
      [exp(company, "Sales", "2022-01", "2023-06")],
      "Tech Lead",
      [exp(company, "Engineering Manager", "2022-01", "2024-01")],
    );

    expect(r.eligible).toBe(true);
    expect(r.relationship).toBe("other_area_peer");
    expect(r.dimensions!.functionalCompatibility).toBe(20);
  });

  it("C7: Overlap insuficiente (2 meses), filtrado", () => {
    const r = runScenario(
      [exp(company, "Sales", "2022-01", "2022-02")],
      "Short Person",
      [exp(company, "Sales", "2022-01", "2023-01")],
    );

    expect(r.eligible).toBe(false);
    expect(r.relationship).toBe("filtered_by_overlap");
  });

  it("C8: Subordinado (candidato senior, referencia junior)", () => {
    const r = runScenario(
      [exp(company, "Diretor Comercial", "2022-01", "2023-06")],
      "Junior Analyst",
      [exp(company, "SDR", "2022-01", "2023-01")],
    );

    expect(r.eligible).toBe(true);
    expect(r.relationship).toBe("subordinate");
    expect(r.dimensions!.hierarchicalProximity).toBe(100);
  });

  it("C9: Floor score Tier 1 (evidencia forte eleva score minimo)", () => {
    const r = runScenario(
      [exp(company, "Intern", "2022-06", "2022-10", "Trabalhei diretamente com Carlos durante meu estágio.")],
      "Carlos Mentor",
      [exp(company, "Engineering Manager", "2020-01", "2024-01")],
    );

    expect(r.eligible).toBe(true);
    expect(r.evidenceTier).toBeLessThanOrEqual(2);
    expect(r.score).toBeGreaterThanOrEqual(75);
  });

  it("C10: Empresa muito grande (>8000), density reduz overlap", () => {
    const r = runScenario(
      [exp(company, "Sales", "2022-01", "2023-06", "Trabalhei diretamente com o time comercial.")],
      "Big Company Peer",
      [exp(company, "Sales Associate", "2022-01", "2023-06")],
      15000,
    );

    expect(r.eligible).toBe(true);
    expect(r.densityModifier).toBe(0.75);

    const withoutDensity = runScenario(
      [exp(company, "Sales", "2022-01", "2023-06", "Trabalhei diretamente com o time comercial.")],
      "Small Company Peer",
      [exp(company, "Sales Associate", "2022-01", "2023-06")],
      null,
    );

    expect(r.dimensions!.temporalOverlap).toBeLessThan(
      withoutDensity.dimensions!.temporalOverlap,
    );
  });

  it("C11: Bidirectional evidence boosts confidence to corroborated", () => {
    const r = runScenario(
      [exp(company, "Sales", "2022-01", "2023-06", "Trabalhei diretamente com Lucas na análise de dados e métricas de vendas.")],
      "Lucas Analytics",
      [exp(company, "Data Analyst", "2022-01", "2023-06", "Collaborated closely with Candidato on sales metrics and dashboards.")],
      50,
      "Candidato Teste",
    );

    expect(r.eligible).toBe(true);
    expect(r.evidenceTier).toBe(1);
    expect(r.confidence!.level).toBe("corroborated");
  });

  it("C12: Sem evidencia nenhuma, Tier 4, sem floor", () => {
    const r = runScenario(
      [exp(company, "Sales", "2022-01", "2023-06")],
      "Unknown Person",
      [exp(company, "Designer", "2022-01", "2023-06")],
    );

    expect(r.eligible).toBe(true);
    expect(r.evidenceTier).toBe(4);
    expect(r.floorApplied).toBe(false);
    expect(r.confidence!.level).toBe("not_confirmed");
    expect(r.score).toBeLessThan(75);
  });
});
