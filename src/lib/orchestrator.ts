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

  // Merge expansion into pool — RN-001 is applied in Stage 5 after enrichment
  // when real profile data is available (enrichAndEvaluate defense-in-depth)
  const fullEligible = [...pool.eligible, ...expansionResult.newDiscoveries];

  // Stage 5: Evaluation
  const { results, credits: evaluationCredits } = await evaluatePool(
    investigation,
    fullEligible,
    cfg.maxOrgEnrichment,
  );

  const totalCredits = investigationCredits + discoveryA.queryCredits + discoveryB.queryCredits + alumniCredits + expansionResult.queryCredits + evaluationCredits;

  // Sort companies by end date descending (most recent first)
  const sortedCompanies = [...investigation.previousCompanies].sort((a, b) => {
    const endA = parseEndDate(a.candidatePeriod);
    const endB = parseEndDate(b.candidatePeriod);
    return endB - endA;
  });

  const stage5Excluded = results.filter(r => r.person.verificationStatus === "confirmed_excluded" || r.person.verificationStatus === "pending_verification");
  const finalEligible = results.filter(r => r.person.verificationStatus === "confirmed_eligible");

  const s5ExCount = stage5Excluded.filter(r => r.person.verificationStatus === "confirmed_excluded").length;
  const s5PendCount = stage5Excluded.filter(r => r.person.verificationStatus === "pending_verification").length;
  const stats: typeof pool.stats = {
    ...pool.stats,
    excluded: pool.stats.excluded + s5ExCount,
    pending: pool.stats.pending + s5PendCount,
    eligible: finalEligible.length,
  };

  const meta: PipelineMeta = {
    candidateName: investigation.profile.name,
    currentCompany: investigation.currentCompany?.name ?? null,
    previousCompanies: sortedCompanies.map(c => ({
      name: c.name,
      urn: c.urn,
      alias: c.alias,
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
    stats,
    timing: {
      totalMs: Date.now() - startTime,
    },
  };

  return {
    eligible: finalEligible,
    excluded: [...pool.excluded, ...stage5Excluded.filter(r => r.person.verificationStatus === "confirmed_excluded").map(r => r.person)],
    pendingVerification: [...pool.pendingVerification, ...stage5Excluded.filter(r => r.person.verificationStatus === "pending_verification").map(r => r.person)],
    meta,
  };
}

function parseEndDate(period: string): number {
  const match = period.match(/a\s+(\d{4}-\d{2})/);
  if (match) {
    const [year, month] = match[1].split("-").map(Number);
    return year * 12 + month;
  }
  if (/presente/i.test(period)) return 9999;
  return 0;
}
