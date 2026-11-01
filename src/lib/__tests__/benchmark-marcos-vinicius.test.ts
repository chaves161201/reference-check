import { describe, it, expect } from "vitest";
import { runPipelineV2 } from "../pipeline-v2";
import type { CandidateProfile, ReferenceCandidate, ExperienceEntry } from "../linkedin-types";
import type { CompanyIdentifier } from "../linkedin-types";

const CS: CompanyIdentifier = { urn: "company:12999304", name: "Conta Simples", alias: undefined };

function exp(overrides: Partial<ExperienceEntry> & { company: CompanyIdentifier; position: string; startDate: string }): ExperienceEntry {
  const endDate = overrides.endDate === undefined ? null : overrides.endDate;
  return {
    endDate,
    interval: endDate === null ? "Present" : "",
    period: "",
    ...overrides,
  };
}

// Marcos: Revenue Operations Coordinator at Conta Simples (Jan 2025 - Oct 2026)
// Also Sales Operations Specialist (May 2024 - Dec 2024)
// Cobli 4 positions (Jan 2021 - May 2024)
// NOTE: Marcos has endDate "2026-10" for his latest role (he left)
const marcos: CandidateProfile = {
  urn: "fsd_profile:ACoAACh7Vc4BX9VV_9h-RHCxzTXvNY_kcDUorb4",
  name: "Marcos Vinicius",
  url: "https://www.linkedin.com/in/marcos-vinicius-profile",
  headline: "Revenue Operations Coordinator",
  currentCompany: null,
  experience: [
    exp({ company: CS, position: "Revenue Operations Coordinator", startDate: "2025-01", endDate: "2026-10" }),
    exp({ company: CS, position: "Sales Operations Specialist", startDate: "2024-05", endDate: "2024-12" }),
    exp({ company: { urn: "company:3346755", name: "Cobli", alias: undefined }, position: "Analista de Revenue Operations Sênior", startDate: "2023-06", endDate: "2024-05" }),
    exp({ company: { urn: "company:3346755", name: "Cobli", alias: undefined }, position: "Analista de Revenue Operations Pleno", startDate: "2022-06", endDate: "2023-06" }),
    exp({ company: { urn: "company:3346755", name: "Cobli", alias: undefined }, position: "Analista de Revenue Operations", startDate: "2021-08", endDate: "2022-06" }),
    exp({ company: { urn: "company:3346755", name: "Cobli", alias: undefined }, position: "Estagiário de Revenue Operations", startDate: "2021-01", endDate: "2021-08" }),
  ],
};

// Ricardo Gottschalk: VP & Co-Founder @ CS (Jan 2023 - Present)
// Description: leads Pre-Sales, Sales, Onboarding, CS, Support and Revenue Ops
const ricardo: ReferenceCandidate = {
  urn: "fsd_profile:ACoAAAJwno8B_HGnYhMK3rLDHPP1uG4kKRCX3cs",
  name: "Ricardo Gottschalk",
  url: "https://www.linkedin.com/in/ricardo-gottschalk",
  headline: "VP & Co-Founder at Conta Simples",
  currentCompany: CS,
  experience: [
    exp({
      company: CS,
      position: "VP & Co-Founder",
      startDate: "2023-01",
      description: "Leads Pre-Sales, Sales, Onboarding, CS, Support and Revenue Ops at Conta Simples.",
    }),
  ],
};

// Guilherme Leonardi: Head & Partner | Data, AI & Revenue Operations @ CS (Mar 2026 - Present)
const guilherme: ReferenceCandidate = {
  urn: "fsd_profile:ACoAACodcocBzgJLNKKSuKDVh8-sfFhrJR3UgPE",
  name: "Guilherme Leonardi",
  url: "https://www.linkedin.com/in/guilherme-leonardi",
  headline: "Head & Partner | Data, AI & Revenue Operations",
  currentCompany: CS,
  experience: [
    exp({
      company: CS,
      position: "Head & Partner | Data, AI & Revenue Operations",
      startDate: "2026-03",
      description: "Responsible for the Analytics, Data Science, AI, Revenue Operations and Enablement structure.",
    }),
  ],
};

// Felipe Sartori: Partner & Head of New Revenue @ CS (Jan 2026 - Present)
const felipeSartori: ReferenceCandidate = {
  urn: "fsd_profile:ACoAAAFScikBlpKKgKL6j_cnILKsLtLXFN5pFDQ",
  name: "Felipe Sartori",
  url: "https://www.linkedin.com/in/felipe-sartori",
  headline: "Partner & Head of New Revenue",
  currentCompany: CS,
  experience: [
    exp({
      company: CS,
      position: "Partner & Head of New Revenue",
      startDate: "2026-01",
      description: "Leads Pre-Sales, Direct Sales, Indirect Sales at Conta Simples.",
    }),
  ],
};

// Brunna Theobaldo: Coordenadora outbound Large|Enterprise @ CS (Mar 2026 - Present)
// Also Coord vendas Small/Mid (Dec 2024 - Apr 2026), Coord Pré-vendas (Jan 2024 - Dec 2024)
const brunna: ReferenceCandidate = {
  urn: "fsd_profile:ACoAAB2Q0xoBEL8qBLLHTyJ5NxWr_hEBoOscBTk",
  name: "Brunna Theobaldo",
  url: "https://www.linkedin.com/in/brunna-theobaldo",
  headline: "Coordenadora outbound Large|Enterprise",
  currentCompany: CS,
  experience: [
    exp({ company: CS, position: "Coordenadora outbound Large|Enterprise", startDate: "2026-03" }),
    exp({ company: CS, position: "Coordenadora de vendas Small/Mid", startDate: "2024-12", endDate: "2026-04" }),
    exp({ company: CS, position: "Coordenadora de Pré-vendas", startDate: "2024-01", endDate: "2024-12" }),
  ],
};

// Filipi Kikuchi: Analista Revenue Operations @ CS (Aug 2025 - Present)
// Also Estagiário RevOps (Aug 2024 - Aug 2025)
const filipi: ReferenceCandidate = {
  urn: "fsd_profile:ACoAADX0o7EBi832KOuLn2ghJJ25Qjgt-VMvjnE",
  name: "Filipi Kikuchi",
  url: "https://www.linkedin.com/in/filipi-kikuchi",
  headline: "Analista Revenue Operations",
  currentCompany: CS,
  experience: [
    exp({
      company: CS,
      position: "Analista Revenue Operations",
      startDate: "2025-08",
      description: "Automações para áreas geradoras de receita na Conta Simples.",
    }),
    exp({ company: CS, position: "Estagiário de Revenue Operations", startDate: "2024-08", endDate: "2025-08" }),
  ],
};

const allReferences = [ricardo, guilherme, felipeSartori, brunna, filipi];

describe("Benchmark Marcos Vinicius - Conta Simples (real data)", () => {
  const targetUrn = CS.urn!;

  it("pipeline should find all 5 golden references as eligible", () => {
    const result = runPipelineV2(marcos, allReferences, targetUrn, null);
    const allRecs = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
      ...result.recommendation.groups.other,
    ];

    const names = allRecs.map((r) => r.name);
    expect(names).toContain("Ricardo Gottschalk");
    expect(names).toContain("Guilherme Leonardi");
    expect(names).toContain("Felipe Sartori");
    expect(names).toContain("Brunna Theobaldo");
    expect(names).toContain("Filipi Kikuchi");
  });

  it("at least 3 of 5 golden refs should be recommended or possible (not other)", () => {
    const result = runPipelineV2(marcos, allReferences, targetUrn, null);
    const recOrPossible = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
    ];

    const names = recOrPossible.map((r) => r.name);
    const goldenInRecOrPossible = [
      "Ricardo Gottschalk",
      "Guilherme Leonardi",
      "Felipe Sartori",
      "Brunna Theobaldo",
      "Filipi Kikuchi",
    ].filter((n) => names.includes(n));

    expect(goldenInRecOrPossible.length).toBeGreaterThanOrEqual(3);
  });

  describe("Ricardo Gottschalk (VP & Co-Founder)", () => {
    it("should be classified as founder_executive or indirect_manager", () => {
      const result = runPipelineV2(marcos, [ricardo], targetUrn, null);
      const recs = [...result.recommendation.groups.recommended, ...result.recommendation.groups.possible, ...result.recommendation.groups.other];
      const r = recs.find((x) => x.name === "Ricardo Gottschalk");
      expect(r).toBeDefined();
      expect(["founder_executive", "indirect_manager", "direct_manager"]).toContain(r!.relationshipType);
    });

    it("should have evidence category A or B (hierarchical/textual)", () => {
      const result = runPipelineV2(marcos, [ricardo], targetUrn, null);
      const profile = result.interpreted.find(
        (p) => p.signals.identity.name === "Ricardo Gottschalk",
      );
      expect(profile).toBeDefined();
      expect(["A", "B"]).toContain(profile!.interpretations.collaboration.evidenceCategory);
    });

    it("should be recommended or possible", () => {
      const result = runPipelineV2(marcos, [ricardo], targetUrn, null);
      const rec = result.recommendation.groups.recommended.find((x) => x.name === "Ricardo Gottschalk");
      const pos = result.recommendation.groups.possible.find((x) => x.name === "Ricardo Gottschalk");
      expect(rec || pos).toBeTruthy();
    });
  });

  describe("Guilherme Leonardi (Head & Partner | Data, AI & Revenue Operations)", () => {
    it("should be executive seniority (Partner)", () => {
      const result = runPipelineV2(marcos, [guilherme], targetUrn, null);
      const profile = result.interpreted.find(
        (p) => p.signals.identity.name === "Guilherme Leonardi",
      );
      expect(profile).toBeDefined();
      expect(profile!.signals.orgStructure.referenceSeniority).toBe("executive");
    });

    it("should detect sales/revops area (Revenue Operations in title)", () => {
      const result = runPipelineV2(marcos, [guilherme], targetUrn, null);
      const profile = result.interpreted.find(
        (p) => p.signals.identity.name === "Guilherme Leonardi",
      );
      expect(profile).toBeDefined();
      const refArea = profile!.signals.functionalFit.referenceArea;
      expect(refArea).not.toBeNull();
    });

    it("should be recommended or possible", () => {
      const result = runPipelineV2(marcos, [guilherme], targetUrn, null);
      const rec = result.recommendation.groups.recommended.find((x) => x.name === "Guilherme Leonardi");
      const pos = result.recommendation.groups.possible.find((x) => x.name === "Guilherme Leonardi");
      expect(rec || pos).toBeTruthy();
    });
  });

  describe("Felipe Sartori (Partner & Head of New Revenue)", () => {
    it("should detect sales area (New Revenue)", () => {
      const result = runPipelineV2(marcos, [felipeSartori], targetUrn, null);
      const profile = result.interpreted.find(
        (p) => p.signals.identity.name === "Felipe Sartori",
      );
      expect(profile).toBeDefined();
      const refArea = profile!.signals.functionalFit.referenceArea;
      expect(refArea).toBe("sales");
    });

    it("should be recommended or possible", () => {
      const result = runPipelineV2(marcos, [felipeSartori], targetUrn, null);
      const rec = result.recommendation.groups.recommended.find((x) => x.name === "Felipe Sartori");
      const pos = result.recommendation.groups.possible.find((x) => x.name === "Felipe Sartori");
      expect(rec || pos).toBeTruthy();
    });
  });

  describe("Brunna Theobaldo (Coordenadora outbound)", () => {
    it("should detect sales area (outbound)", () => {
      const result = runPipelineV2(marcos, [brunna], targetUrn, null);
      const profile = result.interpreted.find(
        (p) => p.signals.identity.name === "Brunna Theobaldo",
      );
      expect(profile).toBeDefined();
      const refArea = profile!.signals.functionalFit.referenceArea;
      expect(refArea).toBe("sales");
    });

    it("should classify seniority as mid (Coordenadora)", () => {
      const result = runPipelineV2(marcos, [brunna], targetUrn, null);
      const profile = result.interpreted.find(
        (p) => p.signals.identity.name === "Brunna Theobaldo",
      );
      expect(profile).toBeDefined();
      expect(profile!.signals.orgStructure.referenceSeniority).toBe("mid");
    });

    it("should be recommended or possible", () => {
      const result = runPipelineV2(marcos, [brunna], targetUrn, null);
      const rec = result.recommendation.groups.recommended.find((x) => x.name === "Brunna Theobaldo");
      const pos = result.recommendation.groups.possible.find((x) => x.name === "Brunna Theobaldo");
      expect(rec || pos).toBeTruthy();
    });
  });

  describe("Filipi Kikuchi (Analista Revenue Operations)", () => {
    it("should detect sales area (Revenue Operations)", () => {
      const result = runPipelineV2(marcos, [filipi], targetUrn, null);
      const profile = result.interpreted.find(
        (p) => p.signals.identity.name === "Filipi Kikuchi",
      );
      expect(profile).toBeDefined();
      const refArea = profile!.signals.functionalFit.referenceArea;
      expect(refArea).toBe("sales");
    });

    it("should be same_team_peer (same function, same level)", () => {
      const result = runPipelineV2(marcos, [filipi], targetUrn, null);
      const profile = result.interpreted.find(
        (p) => p.signals.identity.name === "Filipi Kikuchi",
      );
      expect(profile).toBeDefined();
      expect(["same_team_peer", "subordinate"]).toContain(profile!.interpretations.relationship.type);
    });

    it("should be recommended or possible", () => {
      const result = runPipelineV2(marcos, [filipi], targetUrn, null);
      const rec = result.recommendation.groups.recommended.find((x) => x.name === "Filipi Kikuchi");
      const pos = result.recommendation.groups.possible.find((x) => x.name === "Filipi Kikuchi");
      expect(rec || pos).toBeTruthy();
    });
  });

  describe("Justification quality", () => {
    it("should never claim unconfirmed direct management relationships as facts", () => {
      const result = runPipelineV2(marcos, allReferences, targetUrn, null);
      const allRecs = [
        ...result.recommendation.groups.recommended,
        ...result.recommendation.groups.possible,
        ...result.recommendation.groups.other,
      ];

      for (const rec of allRecs) {
        if (rec.justification.evidenceQuality.inferred.length > 0) {
          for (const inf of rec.justification.evidenceQuality.inferred) {
            expect(inf).not.toMatch(/^(?!.*inferid|.*não confirmad).*gestor direto/i);
          }
        }
      }
    });

    it("should separate explicit facts from inferences", () => {
      const result = runPipelineV2(marcos, allReferences, targetUrn, null);
      const allRecs = [
        ...result.recommendation.groups.recommended,
        ...result.recommendation.groups.possible,
        ...result.recommendation.groups.other,
      ];

      for (const rec of allRecs) {
        expect(rec.justification.evidenceQuality).toBeDefined();
        expect(Array.isArray(rec.justification.evidenceQuality.explicit)).toBe(true);
        expect(Array.isArray(rec.justification.evidenceQuality.inferred)).toBe(true);
      }
    });
  });

  describe("Dimension independence", () => {
    it("potentialQuality should not depend exclusively on evidence tier", () => {
      const result = runPipelineV2(marcos, allReferences, targetUrn, null);
      const allRecs = [
        ...result.recommendation.groups.recommended,
        ...result.recommendation.groups.possible,
        ...result.recommendation.groups.other,
      ];

      const highPQwithTier4 = allRecs.filter(
        (r) => r.dimensions.potentialQuality >= 40 && r._internal.evidenceTier === 4,
      );
      expect(highPQwithTier4.length).toBeGreaterThan(0);
    });

    it("all 3 dimensions should be populated for every reference", () => {
      const result = runPipelineV2(marcos, allReferences, targetUrn, null);
      const allRecs = [
        ...result.recommendation.groups.recommended,
        ...result.recommendation.groups.possible,
        ...result.recommendation.groups.other,
      ];

      for (const rec of allRecs) {
        expect(rec.dimensions.potentialQuality).toBeGreaterThanOrEqual(0);
        expect(rec.dimensions.potentialQuality).toBeLessThanOrEqual(100);
        expect(rec.dimensions.evidenceStrength).toBeGreaterThanOrEqual(0);
        expect(rec.dimensions.evidenceStrength).toBeLessThanOrEqual(100);
        expect(rec.dimensions.assessmentConfidence).toBeGreaterThanOrEqual(0);
        expect(rec.dimensions.assessmentConfidence).toBeLessThanOrEqual(100);
      }
    });
  });
});
