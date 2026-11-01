import { describe, it, expect } from "vitest";
import type { HdwProfileResponse } from "../discovery";
import {
  hdwProfileToCandidateProfile,
  apiResponseToReferenceCandidate,
} from "../discovery";
import { runPipelineV2 } from "../pipeline-v2";

const CONTA_SIMPLES_URN = "company:12999304";

const marcosHdw: HdwProfileResponse = {
  name: "Marcos Vinicius",
  headline: "Head de Vendas na Conta Simples",
  url: "https://www.linkedin.com/in/marcos-vinicius-vendas",
  alias: "marcos-vinicius-vendas",
  urn: { type: "fsd_profile", value: "ACoAABmarcos001" },
  experience: [
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Head de Vendas",
      start_date: "2026-01", end_date: null, interval: "Jan 2026 - Present", period: null,
    },
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Coordenador de Vendas",
      start_date: "2024-06", end_date: "2025-12", interval: "Jun 2024 - Dec 2025", period: "1 yr 7 mos",
    },
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Account Executive Senior",
      start_date: "2023-01", end_date: "2024-05", interval: "Jan 2023 - May 2024", period: "1 yr 5 mos",
    },
    {
      company: { name: "TechPay", urn: { type: "company", value: "88001122" }, url: null, alias: "techpay" },
      position: "Account Executive",
      start_date: "2021-03", end_date: "2022-12", interval: "Mar 2021 - Dec 2022", period: "1 yr 10 mos",
      description: "Responsável por contas enterprise no segmento financeiro. Trabalhei com Ricardo Gottschalk na estratégia de expansão.",
    },
    {
      company: { name: "SalesForce Brasil", urn: { type: "company", value: "77002233" }, url: null, alias: "salesforcebr" },
      position: "SDR Senior",
      start_date: "2019-06", end_date: "2021-02", interval: "Jun 2019 - Feb 2021", period: "1 yr 9 mos",
      description: "Prospecção outbound para grandes contas. Reportava para Felipe Sartori, gerente de pré-vendas.",
    },
  ],
};

// Golden reference 1: Ricardo Gottschalk - ex-gestor direto na TechPay
const ricardoGottschalkHdw: HdwProfileResponse = {
  name: "Ricardo Gottschalk",
  headline: "VP de Vendas na TechPay",
  url: "https://www.linkedin.com/in/ricardo-gottschalk",
  alias: "ricardo-gottschalk",
  urn: { type: "fsd_profile", value: "ACoAABricardo01" },
  experience: [
    {
      company: { name: "TechPay", urn: { type: "company", value: "88001122" }, url: null, alias: "techpay" },
      position: "VP de Vendas",
      start_date: "2020-01", end_date: "2023-06", interval: "Jan 2020 - Jun 2023", period: "3 yr 6 mos",
      description: "Liderança da equipe comercial com 15 AEs. Marcos Vinicius foi um dos melhores AEs do time, responsável pela expansão enterprise.",
    },
  ],
};

// Golden reference 2: Guilherme Leonardi - par na Conta Simples
const guilhermeLeonardiHdw: HdwProfileResponse = {
  name: "Guilherme Leonardi",
  headline: "Account Executive Senior na Conta Simples",
  url: "https://www.linkedin.com/in/guilherme-leonardi",
  alias: "guilherme-leonardi",
  urn: { type: "fsd_profile", value: "ACoAABguilherm01" },
  experience: [
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Account Executive Senior",
      start_date: "2023-03", end_date: "2025-09", interval: "Mar 2023 - Sep 2025", period: "2 yr 7 mos",
      description: "Vendas consultivas para PMEs. Trabalhei ao lado de Marcos Vinicius no time de vendas enterprise.",
    },
  ],
};

// Golden reference 3: Felipe Sartori - ex-gestor direto na SalesForce Brasil
const felipeSartoriHdw: HdwProfileResponse = {
  name: "Felipe Sartori",
  headline: "Gerente de Pré-Vendas",
  url: "https://www.linkedin.com/in/felipe-sartori",
  alias: "felipe-sartori",
  urn: { type: "fsd_profile", value: "ACoAABfelipe001" },
  experience: [
    {
      company: { name: "SalesForce Brasil", urn: { type: "company", value: "77002233" }, url: null, alias: "salesforcebr" },
      position: "Gerente de Pré-Vendas",
      start_date: "2018-06", end_date: "2021-12", interval: "Jun 2018 - Dec 2021", period: "3 yr 7 mos",
      description: "Gestão do time de SDRs outbound, incluindo Marcos Vinicius. Responsável por pipeline de grandes contas.",
    },
  ],
};

// Golden reference 4: Brunna Theobaldo - par na Conta Simples (CS)
const brunnaTheobaldoHdw: HdwProfileResponse = {
  name: "Brunna Theobaldo",
  headline: "Customer Success Manager na Conta Simples",
  url: "https://www.linkedin.com/in/brunna-theobaldo",
  alias: "brunna-theobaldo",
  urn: { type: "fsd_profile", value: "ACoAABbrunna001" },
  experience: [
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Customer Success Manager",
      start_date: "2023-06", end_date: "2025-12", interval: "Jun 2023 - Dec 2025", period: "2 yr 7 mos",
      description: "Gestão de carteira de clientes enterprise. Recebi handoff de vendas do Marcos Vinicius em diversas contas.",
    },
  ],
};

// Golden reference 5: Filipi Kikuchi - par na TechPay
const filipiKikuchiHdw: HdwProfileResponse = {
  name: "Filipi Kikuchi",
  headline: "Sales Engineer",
  url: "https://www.linkedin.com/in/filipi-kikuchi",
  alias: "filipi-kikuchi",
  urn: { type: "fsd_profile", value: "ACoAABfilipi001" },
  experience: [
    {
      company: { name: "TechPay", urn: { type: "company", value: "88001122" }, url: null, alias: "techpay" },
      position: "Sales Engineer",
      start_date: "2021-01", end_date: "2023-03", interval: "Jan 2021 - Mar 2023", period: "2 yr 3 mos",
      description: "Suporte técnico em vendas enterprise. Trabalhei com Marcos Vinicius em demos e propostas para grandes contas.",
    },
  ],
};

const GOLDEN_NAMES = [
  "Ricardo Gottschalk",
  "Guilherme Leonardi",
  "Felipe Sartori",
  "Brunna Theobaldo",
  "Filipi Kikuchi",
];

describe("Benchmark: Marcos Vinicius - 5 golden references", () => {
  const candidate = hdwProfileToCandidateProfile(marcosHdw);

  function runForCompany(companyUrn: string, refs: HdwProfileResponse[]) {
    const candidates = refs.map(apiResponseToReferenceCandidate);
    return runPipelineV2(candidate, candidates, companyUrn);
  }

  it("candidate profile is correctly parsed", () => {
    expect(candidate.name).toBe("Marcos Vinicius");
    expect(candidate.currentCompany?.urn).toBe(CONTA_SIMPLES_URN);
    expect(candidate.experience.length).toBe(5);
  });

  describe("TechPay (company:88001122)", () => {
    const techPayRefs = [ricardoGottschalkHdw, filipiKikuchiHdw];

    it("finds Ricardo Gottschalk as reference", () => {
      const result = runForCompany("company:88001122", techPayRefs);
      const all = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible, ...result.recommendation.groups.other];
      const names = all.map(r => r.name);
      expect(names).toContain("Ricardo Gottschalk");
    });

    it("Ricardo Gottschalk is recommended or possible (direct manager with bidirectional mention)", () => {
      const result = runForCompany("company:88001122", techPayRefs);
      const recOrPossible = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible];
      const ricardo = recOrPossible.find(r => r.name === "Ricardo Gottschalk");
      expect(ricardo).toBeDefined();
      expect(ricardo!.relationshipType).toBe("direct_manager");
      expect(ricardo!.dimensions.potentialQuality).toBeGreaterThanOrEqual(70);
    });

    it("finds Filipi Kikuchi as reference", () => {
      const result = runForCompany("company:88001122", techPayRefs);
      const all = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible, ...result.recommendation.groups.other];
      const names = all.map(r => r.name);
      expect(names).toContain("Filipi Kikuchi");
    });

    it("Filipi Kikuchi has evidence of collaboration", () => {
      const result = runForCompany("company:88001122", techPayRefs);
      const all = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible, ...result.recommendation.groups.other];
      const filipi = all.find(r => r.name === "Filipi Kikuchi");
      expect(filipi).toBeDefined();
      expect(filipi!._internal.evidenceTier).toBeLessThanOrEqual(3);
    });
  });

  describe("SalesForce Brasil (company:77002233)", () => {
    const sfRefs = [felipeSartoriHdw];

    it("finds Felipe Sartori as reference", () => {
      const result = runForCompany("company:77002233", sfRefs);
      const all = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible, ...result.recommendation.groups.other];
      const names = all.map(r => r.name);
      expect(names).toContain("Felipe Sartori");
    });

    it("Felipe Sartori is recommended or possible (bidirectional mention + manager)", () => {
      const result = runForCompany("company:77002233", sfRefs);
      const all = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible];
      const felipe = all.find(r => r.name === "Felipe Sartori");
      expect(felipe).toBeDefined();
      expect(felipe!.dimensions.potentialQuality).toBeGreaterThan(0);
    });
  });

  describe("Conta Simples - ex-colegas (company:12999304)", () => {
    const csRefs = [guilhermeLeonardiHdw, brunnaTheobaldoHdw];

    it("finds Guilherme Leonardi as reference (same team peer)", () => {
      const result = runForCompany(CONTA_SIMPLES_URN, csRefs);
      const all = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible, ...result.recommendation.groups.other];
      const guilherme = all.find(r => r.name === "Guilherme Leonardi");
      expect(guilherme).toBeDefined();
      expect(guilherme!.overlapMonths).toBeGreaterThanOrEqual(12);
    });

    it("finds Brunna Theobaldo as reference (cross-area peer)", () => {
      const result = runForCompany(CONTA_SIMPLES_URN, csRefs);
      const all = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible, ...result.recommendation.groups.other];
      const brunna = all.find(r => r.name === "Brunna Theobaldo");
      expect(brunna).toBeDefined();
      expect(brunna!.dimensions.evidenceStrength).toBeGreaterThan(0);
    });
  });

  describe("All 5 golden references quality checks", () => {
    it("all golden references are found across companies", () => {
      const techPay = runForCompany("company:88001122", [ricardoGottschalkHdw, filipiKikuchiHdw]);
      const sf = runForCompany("company:77002233", [felipeSartoriHdw]);
      const cs = runForCompany(CONTA_SIMPLES_URN, [guilhermeLeonardiHdw, brunnaTheobaldoHdw]);

      const allRefs = [
        ...techPay.recommendation.groups.recommended,
        ...techPay.recommendation.groups.possible,
        ...techPay.recommendation.groups.other,
        ...sf.recommendation.groups.recommended,
        ...sf.recommendation.groups.possible,
        ...sf.recommendation.groups.other,
        ...cs.recommendation.groups.recommended,
        ...cs.recommendation.groups.possible,
        ...cs.recommendation.groups.other,
      ];

      const foundNames = allRefs.map(r => r.name);
      for (const golden of GOLDEN_NAMES) {
        expect(foundNames, `Expected to find ${golden}`).toContain(golden);
      }
    });

    it("no golden reference is excluded by RN-001 (none are current coworkers)", () => {
      const techPay = runForCompany("company:88001122", [ricardoGottschalkHdw, filipiKikuchiHdw]);
      const sf = runForCompany("company:77002233", [felipeSartoriHdw]);
      const cs = runForCompany(CONTA_SIMPLES_URN, [guilhermeLeonardiHdw, brunnaTheobaldoHdw]);

      const excluded = [
        ...techPay.recommendation.excluded,
        ...sf.recommendation.excluded,
        ...cs.recommendation.excluded,
      ].map(e => e.name);

      for (const golden of GOLDEN_NAMES) {
        expect(excluded, `${golden} should not be excluded`).not.toContain(golden);
      }
    });

    it("all golden references have dimensions scores > 0", () => {
      const techPay = runForCompany("company:88001122", [ricardoGottschalkHdw, filipiKikuchiHdw]);
      const sf = runForCompany("company:77002233", [felipeSartoriHdw]);
      const cs = runForCompany(CONTA_SIMPLES_URN, [guilhermeLeonardiHdw, brunnaTheobaldoHdw]);

      const allRefs = [
        ...techPay.recommendation.groups.recommended,
        ...techPay.recommendation.groups.possible,
        ...techPay.recommendation.groups.other,
        ...sf.recommendation.groups.recommended,
        ...sf.recommendation.groups.possible,
        ...sf.recommendation.groups.other,
        ...cs.recommendation.groups.recommended,
        ...cs.recommendation.groups.possible,
        ...cs.recommendation.groups.other,
      ];

      for (const golden of GOLDEN_NAMES) {
        const ref = allRefs.find(r => r.name === golden);
        expect(ref, `${golden} should be in results`).toBeDefined();
        expect(ref!.dimensions.potentialQuality, `${golden} potentialQuality`).toBeGreaterThan(0);
        expect(ref!.dimensions.evidenceStrength, `${golden} evidenceStrength`).toBeGreaterThanOrEqual(0);
        expect(ref!.dimensions.assessmentConfidence, `${golden} assessmentConfidence`).toBeGreaterThan(0);
      }
    });

    it("at least 3 golden references are in recommended or possible groups", () => {
      const techPay = runForCompany("company:88001122", [ricardoGottschalkHdw, filipiKikuchiHdw]);
      const sf = runForCompany("company:77002233", [felipeSartoriHdw]);
      const cs = runForCompany(CONTA_SIMPLES_URN, [guilhermeLeonardiHdw, brunnaTheobaldoHdw]);

      const recOrPossible = [
        ...techPay.recommendation.groups.recommended,
        ...techPay.recommendation.groups.possible,
        ...sf.recommendation.groups.recommended,
        ...sf.recommendation.groups.possible,
        ...cs.recommendation.groups.recommended,
        ...cs.recommendation.groups.possible,
      ];

      const goldenInTop = GOLDEN_NAMES.filter(name =>
        recOrPossible.some(r => r.name === name)
      );

      expect(goldenInTop.length, `Only ${goldenInTop.join(", ")} in recommended/possible`).toBeGreaterThanOrEqual(3);
    });
  });
});
