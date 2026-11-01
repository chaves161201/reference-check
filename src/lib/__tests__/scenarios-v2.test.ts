import { describe, it, expect } from "vitest";
import { runPipelineV2 } from "../pipeline-v2";
import type {
  CandidateProfile,
  ReferenceCandidate,
  CompanyIdentifier,
  ExperienceEntry,
} from "../linkedin-types";

const company: CompanyIdentifier = { urn: "company:100", name: "TechCorp" };
const otherCompany: CompanyIdentifier = { urn: "company:999", name: "Other Corp" };

function exp(
  co: CompanyIdentifier,
  position: string,
  startDate: string,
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
  const currentExp = experience.find((e) => e.endDate === null);
  return {
    urn,
    name,
    url: `https://linkedin.com/in/${name.toLowerCase().replace(/\s/g, "")}`,
    currentCompany: currentExp?.company ?? null,
    experience,
  };
}

function runV2(
  candidateExp: ExperienceEntry[],
  refName: string,
  refExperience: ExperienceEntry[],
  companySize?: number | null,
  candidateName = "Candidato Teste",
) {
  const cand = candidate(candidateExp, candidateName);
  const reference = ref(refName, refExperience);
  const result = runPipelineV2(cand, [reference], "company:100", companySize);

  const allRecs = [
    ...result.recommendation.groups.recommended,
    ...result.recommendation.groups.possible,
    ...result.recommendation.groups.other,
  ];

  if (allRecs.length === 0) {
    return {
      found: false,
      group: null as string | null,
      relationship: null as string | null,
      evidenceCategory: null as string | null,
      dimensions: null as { potentialQuality: number; evidenceStrength: number; assessmentConfidence: number } | null,
      justification: null as { whyFound: string; evidenceQuality: { explicit: string[]; inferred: string[] } } | null,
      _internal: null as { evidenceTier: number; densityModifier: number } | null,
      interpreted: result.interpreted[0] ?? null,
    };
  }

  const rec = allRecs[0];
  const interp = result.interpreted.find(
    (p) => p.signals.identity.name === refName,
  );

  return {
    found: true,
    group: rec.group,
    relationship: rec.relationshipType,
    evidenceCategory: interp?.interpretations.collaboration.evidenceCategory ?? null,
    dimensions: rec.dimensions,
    justification: rec.justification,
    _internal: rec._internal,
    interpreted: interp ?? null,
  };
}

describe("V2 Scenarios: 4 Discovery Pathways", () => {
  describe("Pathway 1: Explicit textual evidence", () => {
    it("S1: Direct manager with strong evidence → recommended", () => {
      const r = runV2(
        [exp(company, "SDR", "2022-01", "2023-06", "Trabalhei diretamente com meu gestor Maria na prospecção de clientes B2B.")],
        "Maria Santos",
        [exp(company, "Gerente de Vendas", "2021-01", "2024-01", "Managed Candidato directly on outbound sales strategy.")],
        120,
        "Candidato Teste",
      );

      expect(r.found).toBe(true);
      expect(r.group).toBe("recommended");
      expect(r.relationship).toBe("direct_manager");
      expect(r._internal!.evidenceTier).toBeLessThanOrEqual(2);
    });

    it("S2: Textual evidence with founder in small company → recommended", () => {
      const r = runV2(
        [exp(company, "Sales", "2021-01", "2022-06", "Trabalhei diretamente com o fundador na estratégia de growth.")],
        "Pedro Founder",
        [exp(company, "Founder & CEO", "2020-01", "2024-06")],
        7,
      );

      expect(r.found).toBe(true);
      expect(r.group).toBe("recommended");
      expect(r._internal!.evidenceTier).toBeLessThanOrEqual(2);
    });
  });

  describe("Pathway 2: Hierarchical correlation", () => {
    it("S3: VP/Co-Founder leading RevOps area without textual evidence → recommended or possible", () => {
      const r = runV2(
        [exp(company, "Revenue Operations Coordinator", "2023-01", "2024-06")],
        "VP RevOps",
        [exp(company, "VP & Co-Founder", "2022-01", null, "Leads Pre-Sales, Sales, Onboarding, CS, Support and Revenue Ops.")],
        200,
      );

      expect(r.found).toBe(true);
      expect(["recommended", "possible"]).toContain(r.group);
      expect(r.evidenceCategory).not.toBe("F");
    });

    it("S4: Head of same area without textual evidence → recommended or possible", () => {
      const r = runV2(
        [exp(company, "Analista de Marketing", "2022-01", "2023-06")],
        "Head Marketing",
        [exp(company, "Head de Marketing", "2021-01", "2024-01", "Responsible for Marketing strategy and team.")],
        100,
      );

      expect(r.found).toBe(true);
      expect(["recommended", "possible"]).toContain(r.group);
      expect(r.evidenceCategory).not.toBe("F");
    });

    it("S5: Executive of unrelated area → classification reflects low relevance", () => {
      const r = runV2(
        [exp(company, "Backend Engineer", "2022-01", "2023-08")],
        "Helena CFO",
        [exp(company, "CFO", "2020-01", "2024-01")],
        300,
      );

      expect(r.found).toBe(true);
      expect(r.group).not.toBe("recommended");
    });
  });

  describe("Pathway 3: Functional/temporal correlation", () => {
    it("S6: Same function peers with substantial overlap → recommended or possible", () => {
      const r = runV2(
        [exp(company, "Product Manager", "2022-01", "2024-01")],
        "Joao PM",
        [exp(company, "Product Manager", "2022-01", "2024-01")],
        200,
      );

      expect(r.found).toBe(true);
      expect(["recommended", "possible"]).toContain(r.group);
      expect(r.interpreted!.interpretations.relationship.type).toBe("same_team_peer");
    });

    it("S7: Related area (Sales x Marketing) with moderate overlap → possible or recommended", () => {
      const r = runV2(
        [exp(company, "SDR", "2022-01", "2023-01")],
        "Ana DemandGen",
        [exp(company, "Demand Gen Manager", "2022-01", "2023-06")],
        80,
      );

      expect(r.found).toBe(true);
      expect(["recommended", "possible"]).toContain(r.group);
    });

    it("S8: Unrelated areas, no evidence → other", () => {
      const r = runV2(
        [exp(company, "Frontend Engineer", "2022-01", "2023-06")],
        "Patricia FPA",
        [exp(company, "Analista de FP&A", "2022-01", "2023-06")],
        150,
      );

      expect(r.found).toBe(true);
      expect(r.group).toBe("other");
    });
  });

  describe("Pathway 4: Organizational context", () => {
    it("S9: Founder in tiny company (<=50 employees) with moderate overlap → possible or recommended", () => {
      const r = runV2(
        [exp(company, "Sales", "2022-01", "2023-06")],
        "Founder Micro",
        [exp(company, "Founder & CEO", "2020-01", null)],
        10,
      );

      expect(r.found).toBe(true);
      expect(["recommended", "possible"]).toContain(r.group);
    });

    it("S10: Same company in micro startup, no evidence → possible (density helps)", () => {
      const r = runV2(
        [exp(company, "Sales", "2022-01", "2023-06")],
        "Colleague Micro",
        [exp(company, "Finance", "2022-01", "2023-06")],
        5,
      );

      expect(r.found).toBe(true);
      expect(r._internal!.densityModifier).toBeGreaterThan(1.0);
    });
  });
});

describe("V2 Scenarios: Evidence Categories", () => {
  it("S11: Category B (textual tier <= 2) when strong text evidence exists", () => {
    const r = runV2(
      [exp(company, "SDR", "2022-01", "2023-06", "Trabalhei diretamente com Maria.")],
      "Maria Manager",
      [exp(company, "Gerente de Vendas", "2021-01", "2024-01", "Managed Candidato in sales team.")],
      100,
      "Candidato Teste",
    );

    expect(r.evidenceCategory).toBe("B");
  });

  it("S12: Category A (hierarchy + same area + 7+ months) when structural signals strong", () => {
    const r = runV2(
      [exp(company, "Revenue Operations", "2022-01", "2023-06")],
      "Head RevOps",
      [exp(company, "Head de Revenue Operations", "2021-01", "2024-01", "Leading the RevOps team and strategy.")],
      100,
    );

    expect(r.found).toBe(true);
    expect(["A", "B"]).toContain(r.evidenceCategory);
  });

  it("S13: Category C (functional fit + 7+ months) without hierarchy", () => {
    const r = runV2(
      [exp(company, "SDR", "2022-01", "2023-06")],
      "Sales Peer",
      [exp(company, "Account Executive", "2022-01", "2023-06")],
      200,
    );

    expect(r.found).toBe(true);
    expect(["B", "C"]).toContain(r.evidenceCategory);
  });

  it("S14: Category D or E when signals are weak", () => {
    const r = runV2(
      [exp(company, "Designer", "2022-01", "2023-06")],
      "Finance Person",
      [exp(company, "Controller", "2022-01", "2023-06")],
      300,
    );

    expect(r.found).toBe(true);
    expect(["D", "E", "F"]).toContain(r.evidenceCategory);
  });

  it("S15: Category D or lower when overlap is minimal and areas are related", () => {
    const r = runV2(
      [exp(company, "Sales", "2022-01", "2022-04")],
      "Short Overlap",
      [exp(company, "Marketing", "2022-02", "2023-01")],
      100,
    );

    if (r.found) {
      expect(["D", "E", "F"]).toContain(r.evidenceCategory);
    }
  });
});

describe("V2 Scenarios: Dimension Independence", () => {
  it("S16: potentialQuality can be high even with tier 4 evidence (structural signals)", () => {
    const r = runV2(
      [exp(company, "Revenue Operations", "2022-01", "2023-06")],
      "Head Same Area",
      [exp(company, "Head de Revenue Operations", "2021-01", "2024-01", "Leading the RevOps team.")],
      50,
    );

    expect(r.found).toBe(true);
    expect(r.dimensions!.potentialQuality).toBeGreaterThanOrEqual(30);
  });

  it("S17: evidenceStrength incorporates structural evidence, not just textual", () => {
    const withStructure = runV2(
      [exp(company, "Revenue Operations", "2022-01", "2023-06")],
      "Head RevOps Struct",
      [exp(company, "Head de Revenue Operations", "2021-01", "2024-01", "Leading the Revenue Operations team.")],
      50,
    );

    const withoutStructure = runV2(
      [exp(company, "Designer", "2022-01", "2023-06")],
      "Unrelated No Struct",
      [exp(company, "Controller", "2022-01", "2023-06")],
      500,
    );

    expect(withStructure.dimensions!.evidenceStrength).toBeGreaterThan(
      withoutStructure.dimensions!.evidenceStrength,
    );
  });

  it("S18: assessmentConfidence reflects evidence category quality", () => {
    const strongEvidence = runV2(
      [exp(company, "SDR", "2022-01", "2023-06", "Trabalhei diretamente com Carlos.")],
      "Carlos Manager",
      [exp(company, "Gerente Comercial", "2021-01", "2024-01", "Managed Candidato directly.")],
      100,
      "Candidato Teste",
    );

    const noEvidence = runV2(
      [exp(company, "Designer", "2022-01", "2023-06")],
      "Random Person",
      [exp(company, "Accountant", "2022-01", "2023-06")],
      500,
    );

    expect(strongEvidence.dimensions!.assessmentConfidence).toBeGreaterThan(
      noEvidence.dimensions!.assessmentConfidence,
    );
  });
});

describe("V2 Scenarios: Density Modifier (no tier gate)", () => {
  it("S19: Density modifier applies regardless of evidence tier", () => {
    const smallCompany = runV2(
      [exp(company, "Sales", "2022-01", "2023-06")],
      "Small Co Peer",
      [exp(company, "Marketing", "2022-01", "2023-06")],
      10,
    );

    const largeCompany = runV2(
      [exp(company, "Sales", "2022-01", "2023-06")],
      "Large Co Peer",
      [exp(company, "Marketing", "2022-01", "2023-06")],
      5000,
    );

    expect(smallCompany._internal!.densityModifier).toBeGreaterThan(1.0);
    expect(largeCompany._internal!.densityModifier).toBeLessThan(1.0);
  });

  it("S20: Density modifier values match spec faixas", () => {
    const sizes = [
      { size: 5, expected: 1.25 },
      { size: 20, expected: 1.15 },
      { size: 50, expected: 1.05 },
      { size: 200, expected: 1.0 },
      { size: 1000, expected: 0.9 },
      { size: 5000, expected: 0.8 },
      { size: 10000, expected: 0.75 },
    ];

    for (const { size, expected } of sizes) {
      const r = runV2(
        [exp(company, "Sales", "2022-01", "2023-06")],
        `Peer ${size}`,
        [exp(company, "Sales", "2022-01", "2023-06")],
        size,
      );

      expect(r._internal!.densityModifier).toBe(expected);
    }
  });
});

describe("V2 Scenarios: Justification Quality", () => {
  it("S21: Inferred management relationships are marked as not confirmed", () => {
    const r = runV2(
      [exp(company, "Revenue Operations", "2022-01", "2023-06")],
      "VP Inferred",
      [exp(company, "VP & Co-Founder", "2020-01", null, "Leads Revenue Ops at TechCorp.")],
      200,
    );

    expect(r.found).toBe(true);
    if (r.justification) {
      const allText = [
        ...r.justification.evidenceQuality.explicit,
        ...r.justification.evidenceQuality.inferred,
        r.justification.whyFound,
      ].join(" ");

      const claimsDirectManager = /gestor direto|direct manager/i.test(allText);
      const markedInferred = /inferid|não confirmad|nao confirmad|inferred/i.test(allText);

      if (claimsDirectManager) {
        expect(markedInferred).toBe(true);
      }
    }
  });

  it("S22: Facts and inferences are always separated in justification", () => {
    const r = runV2(
      [exp(company, "SDR", "2022-01", "2023-06", "Trabalhei diretamente com Ana na estratégia.")],
      "Ana Leader",
      [exp(company, "Head de Vendas", "2021-01", "2024-01")],
      100,
    );

    expect(r.found).toBe(true);
    expect(r.justification).not.toBeNull();
    expect(Array.isArray(r.justification!.evidenceQuality.explicit)).toBe(true);
    expect(Array.isArray(r.justification!.evidenceQuality.inferred)).toBe(true);
  });
});

describe("V2 Scenarios: Seniority Classification (Brazilian tech)", () => {
  it("Coordenador should be mid, not senior", () => {
    const r = runV2(
      [exp(company, "Analista", "2022-01", "2023-06")],
      "Coord Test",
      [exp(company, "Coordenador de Vendas", "2021-01", "2024-01")],
      100,
    );

    expect(r.found).toBe(true);
    expect(r.interpreted!.signals.orgStructure.referenceSeniority).toBe("mid");
  });

  it("Supervisor should be mid, not senior", () => {
    const r = runV2(
      [exp(company, "Analista", "2022-01", "2023-06")],
      "Supervisor Test",
      [exp(company, "Supervisor de Operações", "2021-01", "2024-01")],
      100,
    );

    expect(r.found).toBe(true);
    expect(r.interpreted!.signals.orgStructure.referenceSeniority).toBe("mid");
  });

  it("Head should be senior", () => {
    const r = runV2(
      [exp(company, "Analista", "2022-01", "2023-06")],
      "Head Test",
      [exp(company, "Head de Vendas", "2021-01", "2024-01")],
      100,
    );

    expect(r.found).toBe(true);
    expect(r.interpreted!.signals.orgStructure.referenceSeniority).toBe("senior");
  });

  it("Partner should be executive", () => {
    const r = runV2(
      [exp(company, "Analista", "2022-01", "2023-06")],
      "Partner Test",
      [exp(company, "Partner & Head of Revenue", "2021-01", "2024-01")],
      100,
    );

    expect(r.found).toBe(true);
    expect(r.interpreted!.signals.orgStructure.referenceSeniority).toBe("executive");
  });
});

describe("V2 Scenarios: Founder without textual evidence", () => {
  it("Founder without evidence should NOT be classified as direct_manager", () => {
    const r = runV2(
      [exp(company, "Analista de Dados", "2022-01", "2023-06")],
      "Founder NoEvidence",
      [exp(company, "Founder & CEO", "2020-01", null)],
      20,
    );

    expect(r.found).toBe(true);
    expect(r.relationship).not.toBe("direct_manager");
    expect(["founder_executive", "indirect_manager"]).toContain(r.relationship);
  });

  it("Founder WITH textual evidence can be direct_manager", () => {
    const r = runV2(
      [exp(company, "Analista", "2022-01", "2023-06", "Trabalhei diretamente com o fundador João.")],
      "Joao Founder",
      [exp(company, "Founder & CEO", "2020-01", null)],
      10,
    );

    expect(r.found).toBe(true);
    expect(r.relationship).toBe("direct_manager");
  });
});
