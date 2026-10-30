import { describe, it, expect } from "vitest";
import type { HdwProfileResponse } from "../discovery";
import {
  hdwProfileToCandidateProfile,
  apiResponseToReferenceCandidate,
} from "../discovery";
import { runPipeline } from "../pipeline";

const PUSH_MATCHA_URN = "company:69919019";
const CONTA_SIMPLES_URN = "company:12999304";

const arthurHdw: HdwProfileResponse = {
  name: "Arthur Chaves",
  headline: "Especialista de novos negócios na Conta Simples",
  url: "https://www.linkedin.com/in/arthur-chaves-",
  alias: "arthur-chaves-",
  urn: { type: "fsd_profile", value: "ACoAACv0r6QBVIINSiXmXWvE3HxL2GGNbqvBaeg" },
  experience: [
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Especialista de novos negócios",
      start_date: "2026-06", end_date: null, interval: "Jun 2026 - Present", period: null,
    },
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Coordenador de Pré-Vendas Inbound",
      start_date: "2026-03", end_date: "2026-06", interval: "Mar 2026 - Jun 2026", period: "4 mos",
    },
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Coordenador de Pré-Vendas Inbound e Outbound",
      start_date: "2025-10", end_date: "2026-03", interval: "Oct 2025 - Mar 2026", period: "6 mos",
    },
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "Supervisor de Pré-Vendas Inbound e Outbound",
      start_date: "2024-12", end_date: "2025-09", interval: "Dec 2024 - Sep 2025", period: "10 mos",
    },
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "SDR Pleno",
      start_date: "2024-10", end_date: "2024-12", interval: "Oct 2024 - Dec 2024", period: "3 mos",
    },
    {
      company: { name: "Conta Simples", urn: { type: "company", value: "12999304" }, url: null, alias: "contasimples" },
      position: "SDR JR",
      start_date: "2024-01", end_date: "2024-09", interval: "Jan 2024 - Sep 2024", period: "9 mos",
    },
    {
      company: { name: "Push Matcha", urn: { type: "company", value: "69919019" }, url: null, alias: "pushmatcha" },
      position: "Sales",
      start_date: "2022-05", end_date: "2023-07", interval: "May 2022 - Jul 2023", period: "1 yr 3 mos",
    },
    {
      company: { name: "Simplificando a Jornada", urn: { type: "company", value: "100679664" }, url: null, alias: null },
      position: "Co-Founder",
      start_date: "2021-04", end_date: "2022-06", interval: "Apr 2021 - Jun 2022", period: "1 yr 3 mos",
    },
  ],
};

const brunoHdw: HdwProfileResponse = {
  name: "Bruno Rohlfs",
  headline: "Founder & Rainmaker @Push Matcha",
  url: "https://www.linkedin.com/in/brohlfs",
  alias: "brohlfs",
  urn: { type: "fsd_profile", value: "ACoAAC_bruno_placeholder" },
  experience: [
    {
      company: { name: "Push Matcha", urn: { type: "company", value: "69919019" }, url: null, alias: "pushmatcha" },
      position: "Founder & Rainmaker",
      start_date: "2021-02", end_date: null, interval: "Feb 2021 - Present", period: null,
    },
    {
      company: { name: "XP Inc.", urn: { type: "company", value: "11794476" }, url: null, alias: null },
      position: "Investment Banking",
      start_date: "2019-12", end_date: "2020-11", interval: "Dec 2019 - Nov 2020", period: "1 yr",
    },
    {
      company: { name: "Bradesco BBI", urn: { type: "company", value: "26200712" }, url: null, alias: null },
      position: "Equity Research & Sales",
      start_date: "2019-01", end_date: "2019-12", interval: "Jan 2019 - Dec 2019", period: "1 yr",
    },
  ],
};

const aliceHdw: HdwProfileResponse = {
  name: "Alice Machado",
  headline: "Analista de marketing sênior na Guday",
  url: "https://www.linkedin.com/in/alice-machado",
  alias: "alice-machado",
  urn: { type: "fsd_profile", value: "ACoAAC_alice_placeholder" },
  experience: [
    {
      company: { name: "Guday", urn: { type: "company", value: "101953644" }, url: null, alias: null },
      position: "Analista de marketing sênior",
      start_date: "2025-10", end_date: null, interval: "Oct 2025 - Present", period: null,
    },
    {
      company: { name: "Push Matcha", urn: { type: "company", value: "69919019" }, url: null, alias: "pushmatcha" },
      position: "Influencer Marketing Manager",
      start_date: "2023-07", end_date: "2023-09", interval: "Jul 2023 - Sep 2023", period: "3 mos",
    },
    {
      company: { name: "Push Matcha", urn: { type: "company", value: "69919019" }, url: null, alias: "pushmatcha" },
      position: "Intern",
      start_date: "2022-05", end_date: "2023-07", interval: "May 2022 - Jul 2023", period: "1 yr 3 mos",
    },
  ],
};

const stephanieHdw: HdwProfileResponse = {
  name: "Stephanie Garcia",
  headline: "Social Media Intern at Bubup",
  url: "https://www.linkedin.com/in/stephanie-garcia",
  alias: "stephanie-garcia",
  urn: { type: "fsd_profile", value: "ACoAAC_steph_placeholder" },
  experience: [
    {
      company: { name: "Push Matcha", urn: { type: "company", value: "69919019" }, url: null, alias: "pushmatcha" },
      position: "Community Manager",
      start_date: "2023-08", end_date: "2024-01", interval: "Aug 2023 - Jan 2024", period: "6 mos",
    },
  ],
};

const fredericoHdw: HdwProfileResponse = {
  name: "Frederico Starling",
  headline: "CEO at Revolution",
  url: "https://www.linkedin.com/in/frederico-starling",
  alias: "frederico-starling",
  urn: { type: "fsd_profile", value: "ACoAAC_fred_placeholder" },
  experience: [
    {
      company: { name: "Revolution", urn: { type: "company", value: "101656863" }, url: null, alias: null },
      position: "CEO",
      start_date: "2023-08", end_date: null, interval: "Aug 2023 - Present", period: null,
    },
    {
      company: { name: "Push Matcha", urn: { type: "company", value: "69919019" }, url: null, alias: "pushmatcha" },
      position: "Growth Analyst",
      start_date: "2021-02", end_date: "2022-07", interval: "Feb 2021 - Jul 2022", period: "1 yr 6 mos",
    },
  ],
};

const gabrielHdw: HdwProfileResponse = {
  name: "Gabriel Wanderley",
  headline: "Co-Founder & Creative Art Director at Push Matcha",
  url: "https://www.linkedin.com/in/gabriel-wanderley",
  alias: "gabriel-wanderley",
  urn: { type: "fsd_profile", value: "ACoAAC_gab_placeholder" },
  experience: [
    {
      company: { name: "Push Matcha", urn: { type: "company", value: "69919019" }, url: null, alias: "pushmatcha" },
      position: "Co-Founder & Creative Art Director",
      start_date: "2020-10", end_date: null, interval: "Oct 2020 - Present", period: null,
    },
  ],
};

describe("Pipeline with real API data", () => {
  const candidate = hdwProfileToCandidateProfile(arthurHdw);
  const searchResults = [
    arthurHdw,
    brunoHdw,
    aliceHdw,
    stephanieHdw,
    fredericoHdw,
    gabrielHdw,
  ];
  const references = searchResults.map(apiResponseToReferenceCandidate);

  it("extracts Arthur's current company as Conta Simples", () => {
    expect(candidate.currentCompany).not.toBeNull();
    expect(candidate.currentCompany!.urn).toBe(CONTA_SIMPLES_URN);
    expect(candidate.currentCompany!.name).toBe("Conta Simples");
  });

  it("identifies Push Matcha as target company", () => {
    const currentUrn = candidate.currentCompany?.urn ?? null;
    const previous = candidate.experience.find(
      (e) =>
        e.endDate !== null &&
        e.company.urn !== "" &&
        e.company.urn !== currentUrn,
    );
    expect(previous?.company.urn).toBe(PUSH_MATCHA_URN);
  });

  describe("full pipeline", () => {
    const result = runPipeline(candidate, references, PUSH_MATCHA_URN);

    it("self-excludes Arthur", () => {
      const selfExcluded = result.excluded.filter((e) => e.reason === "self_excluded");
      expect(selfExcluded).toHaveLength(1);
      expect(selfExcluded[0].candidate.name).toBe("Arthur Chaves");
    });

    it("does NOT exclude anyone as current coworker", () => {
      const coworkerExcluded = result.excluded.filter((e) => e.reason === "current_coworker");
      expect(coworkerExcluded).toHaveLength(0);
    });

    it("Bruno Rohlfs is founder_executive (Founder vs Sales)", () => {
      const bruno = result.scored.find((s) => s.candidate.name === "Bruno Rohlfs");
      expect(bruno).toBeDefined();
      expect(bruno!.relationship.type).toBe("founder_executive");
      expect(bruno!.relationship.seniorityLevel).toBe("executive");
      expect(bruno!.relationship.overlapMonths).toBe(15);
    });

    it("Gabriel Wanderley is founder_executive (Co-Founder vs Sales)", () => {
      const gab = result.scored.find((s) => s.candidate.name === "Gabriel Wanderley");
      expect(gab).toBeDefined();
      expect(gab!.relationship.type).toBe("founder_executive");
      expect(gab!.relationship.seniorityLevel).toBe("executive");
      expect(gab!.relationship.overlapMonths).toBe(15);
    });

    it("Alice Machado is a peer (Intern/Marketing overlaps Sales)", () => {
      const alice = result.scored.find((s) => s.candidate.name === "Alice Machado");
      expect(alice).toBeDefined();
      expect(["same_team_peer", "other_area_peer", "subordinate"]).toContain(alice!.relationship.type);
      expect(alice!.relationship.overlapMonths).toBeGreaterThanOrEqual(3);
    });

    it("Frederico Starling is a peer (Growth Analyst, 3mo overlap)", () => {
      const fred = result.scored.find((s) => s.candidate.name === "Frederico Starling");
      expect(fred).toBeDefined();
      expect(["same_team_peer", "other_area_peer"]).toContain(fred!.relationship.type);
      expect(fred!.relationship.overlapMonths).toBe(3);
    });

    it("Stephanie Garcia is filtered (no overlap)", () => {
      const steph = result.scored.find((s) => s.candidate.name === "Stephanie Garcia");
      const filtered = result.filteredByOverlap.find((r) => r.name === "Stephanie Garcia");
      if (steph) {
        expect(steph.relationship.type).toBe("no_overlap");
      } else {
        expect(filtered).toBeDefined();
      }
    });

    it("all scores are between 0 and 100", () => {
      for (const s of result.scored) {
        expect(s.score).toBeGreaterThanOrEqual(0);
        expect(s.score).toBeLessThanOrEqual(100);
      }
    });

    it("scores Bruno higher than Frederico", () => {
      const bruno = result.scored.find((s) => s.candidate.name === "Bruno Rohlfs");
      const fred = result.scored.find((s) => s.candidate.name === "Frederico Starling");
      expect(bruno).toBeDefined();
      expect(fred).toBeDefined();
      expect(bruno!.score).toBeGreaterThan(fred!.score);
    });

    it("results are sorted by score descending", () => {
      for (let i = 1; i < result.scored.length; i++) {
        expect(result.scored[i - 1].score).toBeGreaterThanOrEqual(result.scored[i].score);
      }
    });

    it("total excluded + scored + filteredByOverlap = total input", () => {
      const total = result.excluded.length + result.scored.length + result.filteredByOverlap.length;
      expect(total).toBe(references.length);
    });

    it("each scored reference has a confidence breakdown", () => {
      for (const s of result.scored) {
        expect(s.confidence).toBeDefined();
        expect(s.confidence.score).toBeGreaterThanOrEqual(0);
        expect(s.confidence.score).toBeLessThanOrEqual(100);
        expect(s.confidence.factors.length).toBeGreaterThan(0);
      }
    });

    it("each scored reference has score dimensions", () => {
      for (const s of result.scored) {
        expect(s.scoreBreakdown).toBeDefined();
        expect(s.scoreBreakdown.dimensions.functionalCompatibility).toBeGreaterThanOrEqual(0);
        expect(s.scoreBreakdown.dimensions.temporalOverlap).toBeGreaterThanOrEqual(0);
      }
    });
  });

  describe("referenceType filtering", () => {
    const result = runPipeline(candidate, references, PUSH_MATCHA_URN);

    it("ex-leaders filter returns leadership types", () => {
      const leaders = result.scored.filter(
        (s) =>
          s.relationship.type === "direct_manager" ||
          s.relationship.type === "indirect_manager" ||
          s.relationship.type === "founder_executive",
      );
      expect(leaders.length).toBeGreaterThanOrEqual(2);
      const names = leaders.map((l) => l.candidate.name);
      expect(names).toContain("Bruno Rohlfs");
      expect(names).toContain("Gabriel Wanderley");
    });

    it("peers filter returns peer types", () => {
      const peers = result.scored.filter(
        (s) =>
          s.relationship.type === "same_team_peer" ||
          s.relationship.type === "other_area_peer",
      );
      expect(peers.length).toBeGreaterThanOrEqual(1);
    });
  });
});
