import { describe, it, expect } from "vitest";
import { investigateCandidate } from "../candidate-investigation";
import { runDiscoveryA } from "../discovery-a";
import { runDiscoveryB } from "../discovery-b";
import { consolidate, classifyVolumetry } from "../consolidation";

const MARCOS_URL = "https://www.linkedin.com/in/marcosviniciusnogueiralopes/";
const MARCOS_URN = "fsd_profile:ACoAACh7Vc4BX9VV_9h-RHCxzTXvNY_kcDUorb4";
const CONTA_SIMPLES_URN = "company:12999304";

const GOLDEN_NAMES = [
  "Ricardo Gottschalk",
  "Guilherme Leonardi",
  "Felipe Sartori",
  "Filipi Kikuchi",
  "Brunna Theobaldo",
];

const HAS_HDW_API = Boolean(process.env.ANYSITE_API_KEY);

describe.skipIf(!HAS_HDW_API)("V3 Pipeline HDW Integration - Marcos Vinicius", () => {
  it("Stage 1: investigates candidate correctly", async () => {
    const { investigation, credits } = await investigateCandidate(MARCOS_URL);

    expect(investigation.profile.name).toContain("Marcos");
    expect(investigation.profile.urn).toBe(MARCOS_URN);

    // Conta Simples must be in previous companies (Marcos recently left)
    const cs = investigation.previousCompanies.find(c => c.urn === CONTA_SIMPLES_URN);
    expect(cs).toBeDefined();
    expect(cs!.name).toContain("Conta Simples");

    // Must detect functional area
    expect(investigation.functionalArea).toBeTruthy();

    // Credits: 1 (profile) + 1 (posts) = 2
    expect(credits).toBe(2);

    // Posts should exist
    expect(investigation.posts.length).toBeGreaterThan(0);

    // Farewell post should be detected (has "novo desafio" + 35 comments)
    expect(investigation.farewellPost).toBeTruthy();

    console.log(`Stage 1: currentCompany=${investigation.currentCompany?.name ?? "null"}`);
    console.log(`Stage 1: ${investigation.previousCompanies.length} empresas anteriores`);
    console.log(`Stage 1: ${investigation.posts.length} posts, farewell: ${investigation.farewellPost ? "sim" : "não"}`);
    console.log(`Stage 1: Área funcional: ${investigation.functionalArea}, HDW functions: ${investigation.hdwFunctions.join(", ")}`);
  }, 30_000);

  it("Stage 2A: discovers social signals", async () => {
    const { investigation } = await investigateCandidate(MARCOS_URL);
    const result = await runDiscoveryA(investigation);

    expect(result.signals.length).toBeGreaterThan(0);

    // Check for golden references in social signals
    const foundNames = new Set(result.signals.map(s => s.personName));
    const goldenFound = GOLDEN_NAMES.filter(name =>
      [...foundNames].some(fn => fn.includes(name.split(" ")[0])),
    );

    console.log(`Stage 2A: ${result.signals.length} sinais sociais, ${result.uniquePersonUrns.size} pessoas únicas`);
    console.log(`Stage 2A: Golden found: ${goldenFound.join(", ")}`);
    console.log(`Stage 2A: Credits: ${result.queryCredits}`);

    // At least some golden references should come from social
    expect(goldenFound.length).toBeGreaterThan(0);
  }, 60_000);

  it("Stage 2B: discovers org context", async () => {
    const { investigation } = await investigateCandidate(MARCOS_URL);
    const result = await runDiscoveryB(investigation, 3);

    expect(result.discoveries.length).toBeGreaterThan(0);

    const foundNames = new Set(result.discoveries.map(d => d.personName));
    const goldenFound = GOLDEN_NAMES.filter(name =>
      [...foundNames].some(fn => fn.includes(name.split(" ")[0])),
    );

    console.log(`Stage 2B: ${result.discoveries.length} descobertas, ${result.uniquePersonUrns.size} pessoas únicas`);
    console.log(`Stage 2B: Empresas pesquisadas: ${result.companiesSearched.join(", ")}`);
    console.log(`Stage 2B: Golden found: ${goldenFound.join(", ")}`);
    console.log(`Stage 2B: Credits: ${result.queryCredits}`);

    expect(result.companiesSearched.length).toBeGreaterThan(0);
  }, 60_000);

  it("Stage 3: consolidates pool", async () => {
    const { investigation } = await investigateCandidate(MARCOS_URL);
    const [discoveryA, discoveryB] = await Promise.all([
      runDiscoveryA(investigation),
      runDiscoveryB(investigation, 3),
    ]);

    const pool = consolidate(investigation, discoveryA, discoveryB);

    // Check golden references in eligible pool
    const eligibleNames = pool.eligible.map(p => p.name);
    const goldenInPool = GOLDEN_NAMES.filter(name =>
      eligibleNames.some(en => en.includes(name.split(" ")[0])),
    );

    // Cross-validation check
    const crossValidated = pool.eligible.filter(p => p.crossValidated);

    console.log(`Stage 3 Stats:`, JSON.stringify(pool.stats, null, 2));
    console.log(`Stage 3: Golden in eligible: ${goldenInPool.join(", ")}`);
    console.log(`Stage 3: Cross-validated: ${crossValidated.map(p => p.name).join(", ")}`);
    console.log(`Stage 3: Excluded: ${pool.excluded.map(p => `${p.name} (${p.securityExclusionReason})`).join(", ")}`);
    console.log(`Stage 3: Pending: ${pool.pendingVerification.map(p => p.name).join(", ")}`);

    // At least 2 golden references must be in eligible pool
    expect(goldenInPool.length).toBeGreaterThanOrEqual(2);

    // Volumetry check
    const volumetry = classifyVolumetry(pool.eligible.length);
    console.log(`Stage 3: Volumetry: ${volumetry.classification} (${volumetry.eligibleCount}/${volumetry.threshold})`);
  }, 90_000);
});
