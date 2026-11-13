import type {
  PipelineConfig,
  PipelineV3Result,
  PipelineMeta,
  DEFAULT_PIPELINE_CONFIG,
  DiscoveredPerson,
  OrgDiscovery,
} from "./v3-types";
import { investigateCandidate } from "./candidate-investigation";
import { runDiscoveryA } from "./discovery-a";
import { runDiscoveryB, runAlumniSearch } from "./discovery-b";
import { consolidate, classifyVolumetry } from "./consolidation";
import { runExpansion } from "./expansion";
import { evaluatePool } from "./evaluation";
import { excludeCurrentCoworkers } from "./filters";

const DEFAULTS: PipelineConfig = {
  maxCompaniesFullDiscovery: 3,
  volumetryThreshold: 5,
  maxOrgEnrichment: 10,
  expansion: {
    maxPersonsToExpand: 5,
    maxCreditsPerPerson: 3,
    maxTotalCredits: 15,
    maxNewDiscoveriesPerPerson: 10,
  },
  maxTotalCredits: 50,
};

export async function runPipelineV3(
  linkedinUrl: string,
  config: Partial<PipelineConfig> = {},
): Promise<PipelineV3Result> {
  const cfg = { ...DEFAULTS, ...config };
  const startTime = Date.now();

  // Stage 1: Candidate Investigation
  const { investigation, credits: investigationCredits } = await investigateCandidate(linkedinUrl);

  if (investigation.previousCompanies.length === 0) {
    throw new Error("Nenhuma empresa anterior encontrada no perfil.");
  }

  // Stage 2A + 2B: Discovery (parallel)
  const [discoveryA, discoveryB] = await Promise.all([
    runDiscoveryA(investigation),
    runDiscoveryB(investigation, cfg.maxCompaniesFullDiscovery),
  ]);

  // Stage 3: Consolidation (initial)
  let pool = consolidate(investigation, discoveryA, discoveryB);

  // Volumetry check: if low, trigger alumni search
  const volumetry = classifyVolumetry(pool.eligible.length, cfg.volumetryThreshold);
  let alumniCredits = 0;
  let alumniSearchTriggered = false;

  if (volumetry.classification === "low") {
    alumniSearchTriggered = true;
    const alumniResult = await runAlumniSearch(
      investigation,
      investigation.previousCompanies,
    );
    alumniCredits = alumniResult.credits;

    // Re-consolidate with alumni data
    pool = consolidate(investigation, discoveryA, discoveryB, alumniResult.discoveries);
  }

  // Stage 4: Expansion
  const seenUrns = new Set([
    ...pool.eligible.map(p => p.urn),
    ...pool.excluded.map(p => p.urn),
    ...pool.pendingVerification.map(p => p.urn),
    investigation.profile.urn,
  ]);

  const expansionResult = await runExpansion(
    investigation,
    pool.eligible,
    seenUrns,
    cfg.expansion,
  );

  // Apply RN-001 to expansion discoveries
  let expansionEligible: DiscoveredPerson[] = [];
  if (expansionResult.newDiscoveries.length > 0) {
    const expansionRefs = expansionResult.newDiscoveries.map(p => ({
      urn: p.urn,
      name: p.name,
      url: p.url || "",
      headline: p.headline || undefined,
      currentCompany: null,
      experience: [],
    }));

    const filterResult = excludeCurrentCoworkers(
      investigation.currentCompany,
      expansionRefs,
    );

    const excludedUrns = new Set(filterResult.excluded.map(e => e.candidate.urn));
    expansionEligible = expansionResult.newDiscoveries.filter(p => !excludedUrns.has(p.urn));

    for (const excl of expansionResult.newDiscoveries.filter(p => excludedUrns.has(p.urn))) {
      excl.verificationStatus = "confirmed_excluded";
      excl.securityExclusionReason = "current_coworker";
      pool.excluded.push(excl);
    }
  }

  // Merge expansion eligible into pool
  const fullEligible = [...pool.eligible, ...expansionEligible];

  // Stage 5: Evaluation
  const { results, credits: evaluationCredits } = await evaluatePool(
    investigation,
    fullEligible,
    cfg.maxOrgEnrichment,
  );

  const totalCredits = investigationCredits + discoveryA.queryCredits + discoveryB.queryCredits + alumniCredits + expansionResult.queryCredits + evaluationCredits;

  const meta: PipelineMeta = {
    candidateName: investigation.profile.name,
    currentCompany: investigation.currentCompany?.name ?? null,
    previousCompanies: investigation.previousCompanies.map(c => ({
      name: c.name,
      urn: c.urn,
      candidatePeriod: c.candidatePeriod,
      candidateRoles: c.candidateRoles,
    })),
    companiesSearched: discoveryB.companiesSearched,
    stageCredits: {
      investigation: investigationCredits,
      discoveryA: discoveryA.queryCredits,
      discoveryB: discoveryB.queryCredits + alumniCredits,
      enrichment: evaluationCredits,
      expansion: expansionResult.queryCredits,
    },
    totalCredits,
    volumetry: classifyVolumetry(pool.eligible.length, cfg.volumetryThreshold),
    alumniSearchTriggered,
    stats: pool.stats,
    timing: {
      totalMs: Date.now() - startTime,
    },
  };

  return {
    eligible: results,
    excluded: pool.excluded,
    pendingVerification: pool.pendingVerification,
    meta,
  };
}
