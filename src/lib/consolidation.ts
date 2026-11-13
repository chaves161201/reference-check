import type {
  CandidateInvestigation,
  DiscoveryAResult,
  DiscoveryBResult,
  DiscoveredPerson,
  DiscoverySource,
  ConsolidatedPool,
  ConsolidationStats,
  ConvergenceLevel,
  VolumetryResult,
  VolumetryClassification,
  SocialSignal,
  OrgDiscovery,
  PreviousCompany,
} from "./v3-types";
import type { CompanyIdentifier, ExperienceEntry, ReferenceCandidate } from "./linkedin-types";
import { excludeCurrentCoworkers, excludeSelf } from "./filters";

function classifyConvergence(
  socialSignals: SocialSignal[],
  orgContext: OrgDiscovery[],
): ConvergenceLevel {
  const hasSocial = socialSignals.length > 0;
  const hasOrg = orgContext.length > 0;

  if (!hasSocial || !hasOrg) return "none";

  const socialCompanies = new Set(
    socialSignals.map(s => s.companyContext?.urn).filter(Boolean),
  );
  const orgCompanies = new Set(
    orgContext.map(o => o.company.urn).filter(Boolean),
  );

  const socialStrong = socialSignals.some(s => s.strength === "strong");
  const orgMultiple = orgContext.length > 1;

  // Truly independent: social from one company, org from different company
  const differentCompanies = [...socialCompanies].some(sc => ![...orgCompanies].includes(sc!));
  if (differentCompanies && socialStrong) return "total";

  // Strong social + multiple org signals at same company
  if (socialStrong && orgMultiple) return "high";

  // Strong social + at least one org signal
  if (socialStrong) return "partial";

  // Weak social + org context
  return "low";
}

function convergenceLevelToBoost(level: ConvergenceLevel): number {
  const boosts: Record<ConvergenceLevel, number> = {
    none: 0,
    low: 5,
    partial: 15,
    high: 25,
    total: 30,
  };
  return boosts[level];
}

export function hasTemporalOverlap(
  person: DiscoveredPerson,
  previousCompanies: PreviousCompany[],
): boolean {
  for (const org of person.orgContext) {
    const prevCompany = previousCompanies.find(c => c.urn === org.company.urn);
    if (!prevCompany?.candidateStartDate || !prevCompany?.candidateEndDate) continue;

    for (const exp of org.experience) {
      if (exp.company.urn !== org.company.urn) continue;
      if (!exp.startDate) continue;

      const personEnd = exp.endDate || "2099-12";
      if (exp.startDate <= prevCompany.candidateEndDate && personEnd >= prevCompany.candidateStartDate) {
        return true;
      }
    }
  }
  return false;
}

export function consolidate(
  investigation: CandidateInvestigation,
  discoveryA: DiscoveryAResult,
  discoveryB: DiscoveryBResult,
  alumniDiscoveries: OrgDiscovery[] = [],
): ConsolidatedPool {
  const candidateUrn = investigation.profile.urn;
  const candidateCurrentCompany = investigation.currentCompany;

  // 1. Build person map by URN
  const personMap = new Map<string, DiscoveredPerson>();

  // Add Discovery A persons
  for (const signal of discoveryA.signals) {
    if (!signal.personUrn) continue;
    if (signal.personUrn.startsWith("company:")) continue;

    const existing = personMap.get(signal.personUrn);
    if (existing) {
      existing.socialSignals.push(signal);
      existing.sources.push({
        stage: "2A",
        source: signal.source,
        company: signal.companyContext?.urn ?? null,
        strength: signal.strength,
      });
    } else {
      personMap.set(signal.personUrn, {
        urn: signal.personUrn,
        name: signal.personName,
        headline: signal.personHeadline,
        url: signal.personUrl,
        sources: [{
          stage: "2A",
          source: signal.source,
          company: signal.companyContext?.urn ?? null,
          strength: signal.strength,
        }],
        socialSignals: [signal],
        orgContext: [],
        crossValidated: false,
        convergenceLevel: "none",
        verificationStatus: "confirmed_eligible",
        securityExclusionReason: null,
      });
    }
  }

  // Add Discovery B persons
  const allOrgDiscoveries = [...discoveryB.discoveries, ...alumniDiscoveries];

  for (const disc of allOrgDiscoveries) {
    if (!disc.personUrn) continue;
    if (disc.personUrn.startsWith("company:")) continue;

    const existing = personMap.get(disc.personUrn);
    if (existing) {
      existing.orgContext.push(disc);
      existing.sources.push({
        stage: "2B",
        source: disc.source,
        company: disc.company.urn,
        strength: disc.source.includes("leadership") ? "strong" : "medium",
      });
      if (!existing.name && disc.personName) existing.name = disc.personName;
      if (!existing.headline && disc.personHeadline) existing.headline = disc.personHeadline;
      if (!existing.url && disc.personUrl) existing.url = disc.personUrl;
    } else {
      personMap.set(disc.personUrn, {
        urn: disc.personUrn,
        name: disc.personName,
        headline: disc.personHeadline,
        url: disc.personUrl,
        sources: [{
          stage: "2B",
          source: disc.source,
          company: disc.company.urn,
          strength: disc.source.includes("leadership") ? "strong" : "medium",
        }],
        socialSignals: [],
        orgContext: [disc],
        crossValidated: false,
        convergenceLevel: "none",
        verificationStatus: "confirmed_eligible",
        securityExclusionReason: null,
      });
    }
  }

  // 2. Calculate cross-validation and convergence
  for (const person of personMap.values()) {
    const hasA = person.socialSignals.length > 0;
    const hasB = person.orgContext.length > 0;
    person.crossValidated = hasA && hasB;

    // Backfill companyContext on social signals from org discovery
    if (hasA && hasB) {
      const orgCompany = person.orgContext[0]?.company;
      if (orgCompany) {
        for (const signal of person.socialSignals) {
          if (!signal.companyContext) {
            signal.companyContext = { urn: orgCompany.urn, name: orgCompany.name };
          }
        }
      }
    }

    person.convergenceLevel = classifyConvergence(person.socialSignals, person.orgContext);
  }

  // 3. Exclude self
  const personsArray = Array.from(personMap.values());
  const afterSelf = personsArray.filter(p => p.urn !== candidateUrn);

  // 4. Separate persons with and without experience data for RN-001
  const withData: DiscoveredPerson[] = [];
  const socialOnly: DiscoveredPerson[] = [];

  for (const person of afterSelf) {
    const hasExperience = person.orgContext.some(o => o.experience.length > 0);
    if (hasExperience) {
      withData.push(person);
    } else {
      socialOnly.push(person);
    }
  }

  // Apply RN-001 to persons with experience data
  const referenceCandidates: ReferenceCandidate[] = withData.map(p => ({
    urn: p.urn,
    name: p.name,
    url: p.url || "",
    headline: p.headline || undefined,
    currentCompany: inferCurrentCompany(p),
    experience: p.orgContext.flatMap(o => o.experience),
  }));

  const filterResult = excludeCurrentCoworkers(candidateCurrentCompany, referenceCandidates);

  const excludedUrns = new Set(filterResult.excluded.map(e => e.candidate.urn));
  const ambiguousUrns = new Set(
    filterResult.excluded
      .filter(e => e.reason === "ambiguous_current_company")
      .map(e => e.candidate.urn),
  );

  // 5. Classify results
  const eligible: DiscoveredPerson[] = [];
  const excluded: DiscoveredPerson[] = [];
  const pendingVerification: DiscoveredPerson[] = [];

  for (const person of withData) {
    if (ambiguousUrns.has(person.urn)) {
      person.verificationStatus = "pending_verification";
      person.securityExclusionReason = "ambiguous_current_company";
      pendingVerification.push(person);
    } else if (excludedUrns.has(person.urn)) {
      person.verificationStatus = "confirmed_excluded";
      person.securityExclusionReason = "current_coworker";
      excluded.push(person);
    } else {
      person.verificationStatus = "confirmed_eligible";
      eligible.push(person);
    }
  }

  // Social-only persons: eligible (strong signal, no overlap check needed).
  // RN-001 is reapplied after enrichment in Stage 5.
  for (const person of socialOnly) {
    person.verificationStatus = "confirmed_eligible";
    eligible.push(person);
  }

  // 6. Filter B-only persons without temporal overlap
  let filteredNoOverlap = 0;
  const afterOverlapFilter = eligible.filter(person => {
    const hasSocialSignals = person.socialSignals.length > 0;
    if (hasSocialSignals) return true;

    const previousCompanyUrns = new Set(investigation.previousCompanies.map(c => c.urn));
    const hasExpAtPrevCompany = person.orgContext.some(
      o => previousCompanyUrns.has(o.company.urn) &&
           o.experience.some(e => e.company.urn === o.company.urn),
    );
    if (!hasExpAtPrevCompany) return true;

    if (hasTemporalOverlap(person, investigation.previousCompanies)) return true;

    filteredNoOverlap++;
    return false;
  });

  // 7. Sort eligible: social signal holders first, then by preliminary score
  afterOverlapFilter.sort((a, b) => calculatePreliminaryScore(b) - calculatePreliminaryScore(a));

  const stats: ConsolidationStats = {
    totalDiscovered: discoveryA.signals.length + allOrgDiscoveries.length,
    uniquePersons: personMap.size,
    crossValidated: afterSelf.filter(p => p.crossValidated).length,
    excluded: excluded.length,
    pending: pendingVerification.length,
    eligible: afterOverlapFilter.length,
    filteredNoOverlap,
  };

  return { eligible: afterOverlapFilter, excluded, pendingVerification, stats };
}

function inferCurrentCompany(person: DiscoveredPerson): CompanyIdentifier | null {
  // Try org context for current company info
  for (const org of person.orgContext) {
    const current = org.experience.find(e => e.endDate === null);
    if (current) return current.company;
  }

  // If person has headline suggesting a company, we can't resolve reliably
  return null;
}

function calculatePreliminaryScore(person: DiscoveredPerson): number {
  let score = 0;

  if (person.crossValidated) score += 30;

  const hasMention = person.socialSignals.some(s => s.source === "post_mention");
  if (hasMention) score += 25;

  const strongComments = person.socialSignals.filter(
    s => (s.source === "farewell_comment" || s.source === "post_comment") && s.strength === "strong",
  );
  score += Math.min(strongComments.length * 15, 25);

  // Company-matched comments (even weak text): the person is from a known company
  const companyMatchedComments = person.socialSignals.filter(s => s.companyContext !== null);
  if (companyMatchedComments.length > 0) score += 15;

  const hasLeadership = person.orgContext.some(o => o.source === "current_leadership");
  if (hasLeadership) score += 15;

  const hasSameFunction = person.orgContext.some(o => o.source === "current_function_match");
  if (hasSameFunction) score += 10;

  score += convergenceLevelToBoost(person.convergenceLevel);

  return Math.min(score, 100);
}

export function classifyVolumetry(
  eligibleCount: number,
  threshold = 5,
): VolumetryResult {
  const classification: VolumetryClassification = eligibleCount >= threshold ? "high" : "low";
  return { classification, eligibleCount, threshold };
}
