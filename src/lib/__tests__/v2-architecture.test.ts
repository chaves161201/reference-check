import { describe, it, expect } from "vitest";
import { collectSignals } from "../signals/collector";
import { interpretSignals } from "../interpretation/interpreter";
import { buildRecommendation } from "../recommendation/recommender";
import { runPipelineV2 } from "../pipeline-v2";
import type { CandidateProfile, ReferenceCandidate, ExperienceEntry } from "../linkedin-types";
import type { InterpretedProfile } from "../interpretation/interpretation-types";

function exp(overrides: Partial<ExperienceEntry> & Pick<ExperienceEntry, "company" | "position" | "startDate" | "endDate">): ExperienceEntry {
  return { interval: "", period: "", ...overrides };
}

function makeCandidate(overrides?: Partial<CandidateProfile>): CandidateProfile {
  return {
    urn: "candidate-urn",
    name: "Candidato Teste",
    headline: "Sales Manager",
    url: "https://linkedin.com/in/candidato",
    currentCompany: { urn: "company:CURRENT", name: "Empresa Atual", alias: undefined },
    experience: [
      exp({
        company: { urn: "company:CURRENT", name: "Empresa Atual", alias: undefined },
        position: "Sales Manager",
        startDate: "2024-01",
        endDate: null,
      }),
      exp({
        company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
        position: "Sales Lead",
        startDate: "2021-01",
        endDate: "2023-12",
        description: "Trabalhei diretamente com Referencia Direta na area de vendas",
      }),
    ],
    ...overrides,
  };
}

function makeReference(overrides?: Partial<ReferenceCandidate>): ReferenceCandidate {
  return {
    urn: "ref-urn-1",
    name: "Referencia Direta",
    headline: "Head of Sales",
    url: "https://linkedin.com/in/ref1",
    currentCompany: null,
    experience: [
      exp({
        company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
        position: "Head of Sales",
        startDate: "2020-01",
        endDate: "2024-06",
        description: "Worked directly with Candidato Teste managing the sales team",
      }),
    ],
    ...overrides,
  };
}

describe("Layer 1: Signal Collection", () => {
  it("collects all 7 signal categories", () => {
    const candidate = makeCandidate();
    const reference = makeReference();
    const signals = collectSignals(candidate, reference, "company:TARGET", null);

    expect(signals.identity).toBeDefined();
    expect(signals.identity.name).toBe("Referencia Direta");
    expect(signals.history).toBeDefined();
    expect(signals.history.experiencesAtTarget.length).toBeGreaterThan(0);
    expect(signals.functionalFit).toBeDefined();
    expect(signals.functionalFit.candidateArea).toBe("sales");
    expect(signals.functionalFit.referenceArea).toBe("sales");
    expect(signals.relationEvidence).toBeDefined();
    expect(signals.orgStructure).toBeDefined();
    expect(signals.companyContext).toBeDefined();
    expect(signals.companyContext.companyUrn).toBe("company:TARGET");
    expect(signals.dataQuality).toBeDefined();
  });

  it("detects founder via role pattern", () => {
    const candidate = makeCandidate();
    const reference = makeReference({
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Startup", alias: undefined },
          position: "Co-Founder & CEO",
          startDate: "2019-01",
          endDate: "2024-01",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    expect(signals.orgStructure.isFounder).toBe(true);
  });

  it("detects non-operational roles", () => {
    const candidate = makeCandidate();
    const reference = makeReference({
      name: "Conselheiro",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Corp", alias: undefined },
          position: "Board Member",
          startDate: "2019-01",
          endDate: "2024-01",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    expect(signals.orgStructure.isNonOperational).toBe(true);
  });

  it("calculates overlap months correctly", () => {
    const candidate = makeCandidate();
    const reference = makeReference();
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    expect(signals.history.totalMonthsAtTarget).toBeGreaterThanOrEqual(35);
  });

  it("detects bidirectional evidence", () => {
    const candidate = makeCandidate();
    const reference = makeReference();
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    expect(signals.relationEvidence.hasBidirectional).toBe(true);
    expect(signals.relationEvidence.tier).toBeLessThanOrEqual(2);
  });
});

describe("Layer 2: Signal Interpretation", () => {
  it("interprets all 10 dimensions", () => {
    const candidate = makeCandidate();
    const reference = makeReference();
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(profile.interpretations.overlap).toBeDefined();
    expect(profile.interpretations.functionalFit).toBeDefined();
    expect(profile.interpretations.collaboration).toBeDefined();
    expect(profile.interpretations.relationship).toBeDefined();
    expect(profile.interpretations.hierarchy).toBeDefined();
    expect(profile.interpretations.intensity).toBeDefined();
    expect(profile.interpretations.density).toBeDefined();
    expect(profile.interpretations.recency).toBeDefined();
    expect(profile.interpretations.reliability).toBeDefined();
    expect(profile.interpretations.eligibility).toBeDefined();
  });

  it("classifies strong overlap correctly", () => {
    const candidate = makeCandidate();
    const reference = makeReference();
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(profile.interpretations.overlap.overlapMonths).toBeGreaterThanOrEqual(35);
    expect(profile.interpretations.overlap.classification).toBe("extensive");
  });

  it("classifies insufficient overlap (<3 months)", () => {
    const candidate = makeCandidate({
      experience: [
        ...makeCandidate().experience,
        exp({
          company: { urn: "company:SHORT", name: "Short Co", alias: undefined },
          position: "Sales",
          startDate: "2023-01",
          endDate: "2023-02",
        }),
      ],
    });
    const reference = makeReference({
      experience: [
        exp({
          company: { urn: "company:SHORT", name: "Short Co", alias: undefined },
          position: "PM",
          startDate: "2023-01",
          endDate: "2023-02",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:SHORT", null);
    const profile = interpretSignals(signals);

    expect(profile.interpretations.overlap.classification).toBe("insufficient");
    expect(profile.interpretations.eligibility.eligible).toBe(false);
  });

  it("marks non-operational roles as eligible even with low overlap", () => {
    const candidate = makeCandidate({
      experience: [
        ...makeCandidate().experience,
        exp({
          company: { urn: "company:SHORT2", name: "Corp", alias: undefined },
          position: "Sales",
          startDate: "2023-01",
          endDate: "2023-02",
        }),
      ],
    });
    const reference = makeReference({
      name: "Advisor",
      experience: [
        exp({
          company: { urn: "company:SHORT2", name: "Corp", alias: undefined },
          position: "Board Advisor",
          startDate: "2023-01",
          endDate: "2023-02",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:SHORT2", null);
    const profile = interpretSignals(signals);

    expect(signals.orgStructure.isNonOperational).toBe(true);
    expect(profile.interpretations.eligibility.eligible).toBe(true);
  });

  it("interprets confirmed collaboration (bidirectional evidence)", () => {
    const candidate = makeCandidate();
    const reference = makeReference();
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(profile.interpretations.collaboration.classification).toBe("confirmed");
  });

  it("interprets functional fit correctly for same-area roles", () => {
    const candidate = makeCandidate();
    const reference = makeReference();
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(["high", "good"]).toContain(profile.interpretations.functionalFit.classification);
  });

  it("classifies relationship type for senior sales with evidence", () => {
    const candidate = makeCandidate();
    const reference = makeReference();
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(profile.interpretations.relationship.type).toBeDefined();
    expect(["direct_manager", "indirect_manager", "same_team_peer"]).toContain(
      profile.interpretations.relationship.type,
    );
  });

  it("P15: founder with evidence -> direct_manager", () => {
    const candidate = makeCandidate();
    const reference = makeReference({
      name: "Founder Test",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Founder & CEO",
          startDate: "2019-01",
          endDate: "2024-01",
          description: "Worked directly with Candidato Teste on sales strategy",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(signals.orgStructure.isFounder).toBe(true);
    expect(profile.interpretations.relationship.type).toBe("direct_manager");
    expect(profile.interpretations.relationship.isDirectRelationship).toBe(true);
  });

  it("P15: founder without evidence -> founder_executive", () => {
    const candidate = makeCandidate({
      experience: [
        ...makeCandidate().experience.slice(0, 1),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Lead",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const reference = makeReference({
      name: "Founder NoEvidence",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Founder & CEO",
          startDate: "2019-01",
          endDate: "2024-01",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(signals.orgStructure.isFounder).toBe(true);
    expect(profile.interpretations.relationship.type).toBe("founder_executive");
  });

  it("P19: senior in unrelated area -> other_area_peer", () => {
    const candidate = makeCandidate();
    const reference = makeReference({
      name: "CTO Alheio",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "CTO",
          startDate: "2020-01",
          endDate: "2024-01",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(profile.interpretations.relationship.type).toBe("other_area_peer");
  });

  it("density amplifies intensity for small companies", () => {
    const candidate = makeCandidate();
    const reference = makeReference({
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Rep",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", 15);
    const profile = interpretSignals(signals);

    expect(profile.interpretations.intensity.densityEffect).toBe("amplifies");
  });

  it("recency: classifies recent departure", () => {
    const candidate = makeCandidate();
    const reference = makeReference({
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Corp", alias: undefined },
          position: "PM",
          startDate: "2021-01",
          endDate: "2026-06",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(profile.interpretations.recency.classification).toBe("recent");
  });

  it("recency: classifies distant departure", () => {
    const candidate = makeCandidate();
    const reference = makeReference({
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Corp", alias: undefined },
          position: "PM",
          startDate: "2015-01",
          endDate: "2018-01",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);

    expect(["very_distant", "distant"]).toContain(profile.interpretations.recency.classification);
  });
});

describe("Layer 3: Recommendation & Justification", () => {
  function buildProfileForGroup(
    overrides: Partial<{
      evidenceTier: 1 | 2 | 3 | 4;
      hasBidirectional: boolean;
      roleCompat: string;
      overlapMonths: number;
      isFounder: boolean;
      companySize: number | null;
      refPosition: string;
      candidatePosition: string;
    }>,
  ): InterpretedProfile {
    const candidate = makeCandidate({
      experience: [
        ...makeCandidate().experience.slice(0, 1),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: overrides.candidatePosition ?? "Sales Lead",
          startDate: "2021-01",
          endDate: "2023-12",
          description: overrides.evidenceTier === 1 ? "Trabalhei diretamente com Referencia Direta na area de vendas" : undefined,
        }),
      ],
    });
    const refDescription = overrides.evidenceTier === 1
      ? "Worked directly with Candidato Teste managing the sales team"
      : undefined;
    const reference = makeReference({
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: overrides.refPosition ?? "Head of Sales",
          startDate: "2020-01",
          endDate: "2024-06",
          description: refDescription,
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", overrides.companySize ?? null);
    return interpretSignals(signals);
  }

  it("Group A (recommended): strong evidence + direct relationship", () => {
    const profile = buildProfileForGroup({
      evidenceTier: 1,
      hasBidirectional: true,
      refPosition: "Head of Sales",
    });
    const results = buildRecommendation([profile]);

    expect(results.length).toBe(1);
    expect(results[0].group).toBe("recommended");
    expect(results[0].justification.whyFound).toBeTruthy();
    expect(results[0].justification.supportingSignals.length).toBeGreaterThan(0);
  });

  it("Group C (other): no evidence, unrelated area, minimal overlap", () => {
    const candidate = makeCandidate({
      experience: [
        ...makeCandidate().experience.slice(0, 1),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Lead",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const reference = makeReference({
      name: "Desconhecido",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Legal Counsel",
          startDate: "2023-09",
          endDate: "2023-12",
        }),
      ],
    });
    const signals = collectSignals(candidate, reference, "company:TARGET", null);
    const profile = interpretSignals(signals);
    const results = buildRecommendation([profile]);

    expect(results.length).toBe(1);
    expect(results[0].group).toBe("other");
  });

  it("justification includes PT-BR text", () => {
    const profile = buildProfileForGroup({ evidenceTier: 1, hasBidirectional: true });
    const results = buildRecommendation([profile]);

    expect(results[0].justification.whyFound).toMatch(/trabalhou|meses|periodo/i);
  });

  it("justification has evidence quality breakdown", () => {
    const profile = buildProfileForGroup({ evidenceTier: 1, hasBidirectional: true });
    const results = buildRecommendation([profile]);

    const j = results[0].justification;
    expect(j.evidenceQuality.explicit.length + j.evidenceQuality.inferred.length).toBeGreaterThan(0);
  });

  it("_internal.sortKey never exposed to group, only used for ordering", () => {
    const profile = buildProfileForGroup({ evidenceTier: 1, hasBidirectional: true });
    const results = buildRecommendation([profile]);

    expect(results[0]._internal.sortKey).toBeTypeOf("number");
    expect(results[0]._internal.sortKey).toBeGreaterThan(0);
    const json = JSON.stringify(results[0]);
    const parsed = JSON.parse(json);
    expect(parsed.group).toBeDefined();
    expect(parsed.justification).toBeDefined();
  });

  it("sorts by group first (recommended > possible > other), then sortKey", () => {
    const recommended = buildProfileForGroup({
      evidenceTier: 1,
      hasBidirectional: true,
      refPosition: "Head of Sales",
    });
    const candidate2 = makeCandidate({
      experience: [
        ...makeCandidate().experience.slice(0, 1),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Lead",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const ref2 = makeReference({
      name: "Colega Distante",
      urn: "ref-distante",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Backend Developer",
          startDate: "2022-01",
          endDate: "2023-06",
        }),
      ],
    });
    const signalsOther = collectSignals(candidate2, ref2, "company:TARGET", null);
    const otherProfile = interpretSignals(signalsOther);

    const results = buildRecommendation([otherProfile, recommended]);

    expect(results[0].group).toBe("recommended");
    expect(["possible", "other"]).toContain(results[results.length - 1].group);
  });
});

describe("Full Pipeline V2 (end-to-end)", () => {
  it("RN-001: excludes current coworkers before any processing", () => {
    const candidate = makeCandidate();
    const coworker: ReferenceCandidate = {
      urn: "coworker-urn",
      name: "Coworker Atual",
      headline: "Dev at Empresa Atual",
      url: "https://linkedin.com/in/coworker",
      currentCompany: { urn: "company:CURRENT", name: "Empresa Atual", alias: undefined },
      experience: [
        exp({
          company: { urn: "company:CURRENT", name: "Empresa Atual", alias: undefined },
          position: "Developer",
          startDate: "2023-01",
          endDate: null,
        }),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Intern",
          startDate: "2020-01",
          endDate: "2022-12",
        }),
      ],
    };

    const result = runPipelineV2(candidate, [coworker], "company:TARGET");

    const allNames = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
      ...result.recommendation.groups.other,
    ].map((r) => r.name);

    expect(allNames).not.toContain("Coworker Atual");
    expect(result.recommendation.excluded.length).toBe(1);
  });

  it("excludes self from results", () => {
    const candidate = makeCandidate();
    const selfRef: ReferenceCandidate = {
      ...candidate,
    };

    const result = runPipelineV2(candidate, [selfRef], "company:TARGET");

    const allNames = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
      ...result.recommendation.groups.other,
    ].map((r) => r.name);

    expect(allNames).not.toContain("Candidato Teste");
  });

  it("filters out references with <3 months overlap", () => {
    const candidate = makeCandidate({
      experience: [
        ...makeCandidate().experience,
        exp({
          company: { urn: "company:SHORT3", name: "Short", alias: undefined },
          position: "Sales",
          startDate: "2023-01",
          endDate: "2023-02",
        }),
      ],
    });
    const shortRef: ReferenceCandidate = {
      urn: "short-ref",
      name: "Short Overlap",
      headline: "PM",
      url: "https://linkedin.com/in/shortref",
      currentCompany: null,
      experience: [
        exp({
          company: { urn: "company:SHORT3", name: "Short", alias: undefined },
          position: "PM",
          startDate: "2023-01",
          endDate: "2023-02",
        }),
      ],
    };

    const result = runPipelineV2(candidate, [shortRef], "company:SHORT3");

    expect(result.recommendation.filteredByOverlap.length).toBe(1);
    expect(result.recommendation.groups.recommended.length).toBe(0);
    expect(result.recommendation.groups.possible.length).toBe(0);
    expect(result.recommendation.groups.other.length).toBe(0);
  });

  it("complete pipeline: signals -> interpretation -> recommendation", () => {
    const candidate = makeCandidate();
    const reference = makeReference();

    const result = runPipelineV2(candidate, [reference], "company:TARGET");

    expect(result.interpreted.length).toBe(1);
    expect(result.recommendation.groups.recommended.length + result.recommendation.groups.possible.length + result.recommendation.groups.other.length).toBe(1);

    const ref = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
      ...result.recommendation.groups.other,
    ][0];
    expect(ref.justification.whyFound).toBeTruthy();
    expect(ref.summary.overlapClassification).toBeTruthy();
    expect(ref.summary.collaborationClassification).toBeTruthy();
    expect(ref._internal.sortKey).toBeTypeOf("number");
  });

  it("pipeline returns meta with correct counts", () => {
    const candidate = makeCandidate();
    const reference = makeReference();

    const result = runPipelineV2(candidate, [reference], "company:TARGET");

    expect(result.recommendation.meta.candidateName).toBe("Candidato Teste");
    expect(result.recommendation.meta.totalAnalyzed).toBe(1);
    expect(result.recommendation.meta.totalExcluded).toBe(0);
  });

  it("preserves traceability: signals -> interpretation -> justification", () => {
    const candidate = makeCandidate();
    const reference = makeReference();

    const result = runPipelineV2(candidate, [reference], "company:TARGET");

    const interpreted = result.interpreted[0];
    expect(interpreted.signals.identity.name).toBe("Referencia Direta");
    expect(interpreted.signals.relationEvidence.tier).toBeLessThanOrEqual(2);
    expect(interpreted.interpretations.collaboration.classification).toBeTruthy();

    const rec = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
      ...result.recommendation.groups.other,
    ][0];
    expect(rec.justification.supportingSignals.length).toBeGreaterThan(0);
    expect(rec.justification.evidenceQuality.explicit.length + rec.justification.evidenceQuality.inferred.length).toBeGreaterThan(0);
  });

  it("R4: filters out weak references (no evidence + unknown role + minimal overlap)", () => {
    const candidate = makeCandidate();
    const weakRef: ReferenceCandidate = {
      urn: "ref-weak",
      name: "Enrico Scarpelli",
      headline: "Vendite",
      url: "https://linkedin.com/in/enrico",
      currentCompany: null,
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Vendite",
          startDate: "2022-01",
          endDate: "2022-04",
        }),
      ],
    };

    const result = runPipelineV2(candidate, [weakRef], "company:TARGET");

    const allRecs = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
      ...result.recommendation.groups.other,
    ];
    expect(allRecs).toHaveLength(0);
    expect(result.recommendation.filteredByOverlap.some(
      (f) => f.name === "Enrico Scarpelli",
    )).toBe(true);
  });

  it("R4: keeps weak evidence ref if overlap is moderate (7+ months)", () => {
    const candidate = makeCandidate();
    const ref: ReferenceCandidate = {
      urn: "ref-moderate",
      name: "Unknown Person",
      headline: "Vendite",
      url: "https://linkedin.com/in/unknown",
      currentCompany: null,
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Vendite",
          startDate: "2021-06",
          endDate: "2022-06",
        }),
      ],
    };

    const result = runPipelineV2(candidate, [ref], "company:TARGET");

    const allRecs = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
      ...result.recommendation.groups.other,
    ];
    expect(allRecs.length).toBeGreaterThan(0);
  });
});

describe("Independent Dimensions (potentialQuality, evidenceStrength, assessmentConfidence)", () => {
  function getFirstRef(candidate: CandidateProfile, reference: ReferenceCandidate, companyUrn: string, companySize: number | null = null) {
    const result = runPipelineV2(candidate, [reference], companyUrn, companySize);
    const all = [
      ...result.recommendation.groups.recommended,
      ...result.recommendation.groups.possible,
      ...result.recommendation.groups.other,
    ];
    return all[0];
  }

  it("dimensions object exists with 3 scores", () => {
    const ref = getFirstRef(makeCandidate(), makeReference(), "company:TARGET");
    expect(ref.dimensions).toBeDefined();
    expect(ref.dimensions.potentialQuality).toBeTypeOf("number");
    expect(ref.dimensions.evidenceStrength).toBeTypeOf("number");
    expect(ref.dimensions.assessmentConfidence).toBeTypeOf("number");
  });

  it("all scores are between 0 and 100", () => {
    const ref = getFirstRef(makeCandidate(), makeReference(), "company:TARGET");
    for (const key of ["potentialQuality", "evidenceStrength", "assessmentConfidence"] as const) {
      expect(ref.dimensions[key]).toBeGreaterThanOrEqual(0);
      expect(ref.dimensions[key]).toBeLessThanOrEqual(100);
    }
  });

  it("strong evidence profile has high evidenceStrength", () => {
    const ref = getFirstRef(makeCandidate(), makeReference(), "company:TARGET");
    expect(ref.dimensions.evidenceStrength).toBeGreaterThanOrEqual(50);
  });

  it("weak evidence profile has low evidenceStrength", () => {
    const candidate = makeCandidate({
      experience: [
        ...makeCandidate().experience.slice(0, 1),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Lead",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const reference = makeReference({
      name: "Sem Evidencia",
      urn: "ref-no-ev",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Backend Developer",
          startDate: "2021-06",
          endDate: "2023-06",
        }),
      ],
    });
    const ref = getFirstRef(candidate, reference, "company:TARGET");
    expect(ref.dimensions.evidenceStrength).toBeLessThan(30);
  });

  it("high functional fit increases potentialQuality", () => {
    const sameFn = getFirstRef(makeCandidate(), makeReference(), "company:TARGET");
    const diffFnCandidate = makeCandidate({
      experience: [
        ...makeCandidate().experience.slice(0, 1),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Lead",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const diffFnRef = makeReference({
      name: "Diff Area",
      urn: "ref-diff",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Legal Counsel",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const diffFn = getFirstRef(diffFnCandidate, diffFnRef, "company:TARGET");
    expect(sameFn.dimensions.potentialQuality).toBeGreaterThan(diffFn.dimensions.potentialQuality);
  });

  it("complete data increases assessmentConfidence", () => {
    const withDescriptions = getFirstRef(makeCandidate(), makeReference(), "company:TARGET");
    const noDescCandidate = makeCandidate({
      experience: [
        ...makeCandidate().experience.slice(0, 1),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Lead",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const noDescRef = makeReference({
      name: "No Desc",
      urn: "ref-nodesc",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Manager",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const withoutDescriptions = getFirstRef(noDescCandidate, noDescRef, "company:TARGET");
    expect(withDescriptions.dimensions.assessmentConfidence).toBeGreaterThan(withoutDescriptions.dimensions.assessmentConfidence);
  });

  it("dimensions are independent from group assignment", () => {
    const ref = getFirstRef(makeCandidate(), makeReference(), "company:TARGET");
    expect(ref.group).toBeDefined();
    expect(ref.dimensions.potentialQuality).not.toBe(ref.dimensions.evidenceStrength);
  });

  it("density modifier affects potentialQuality", () => {
    const candidate = makeCandidate({
      experience: [
        ...makeCandidate().experience.slice(0, 1),
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Lead",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const reference = makeReference({
      name: "Dense Ref",
      urn: "ref-dense",
      experience: [
        exp({
          company: { urn: "company:TARGET", name: "Empresa Alvo", alias: undefined },
          position: "Sales Manager",
          startDate: "2021-01",
          endDate: "2023-12",
        }),
      ],
    });
    const withSize = getFirstRef(candidate, reference, "company:TARGET", 15);
    const noSize = getFirstRef(candidate, reference, "company:TARGET", null);
    expect(withSize.dimensions.potentialQuality).toBeGreaterThanOrEqual(noSize.dimensions.potentialQuality);
  });
});
