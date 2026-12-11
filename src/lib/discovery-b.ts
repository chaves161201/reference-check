import type {
  CandidateInvestigation,
  DiscoveryBResult,
  OrgDiscovery,
  OrgDiscoverySource,
  PreviousCompany,
} from "./v3-types";
import type { CompanyIdentifier, ExperienceEntry } from "./linkedin-types";
import { extractCurrentCompany } from "./linkedin-types";
import {
  searchCurrentColleagues,
  searchCurrentLeadership,
  searchAlumniByFunction,
  searchAlumniLeadership,
  searchByCompany,
} from "./hdw-client";
import type { HdwProfileResponse } from "./discovery";

function profileToOrgDiscovery(
  item: HdwProfileResponse,
  source: OrgDiscoverySource,
  company: CompanyIdentifier,
): OrgDiscovery {
  const urn = item.urn ? `${item.urn.type}:${item.urn.value}` : "";
  const experience: ExperienceEntry[] = (item.experience || []).map((e: { company: { urn: { type: string; value: string } | null; name: string; alias: string | null }; position: string; start_date: string | null; end_date: string | null; interval: string; period: string | null; location?: string; description?: string }) => ({
    company: {
      urn: e.company.urn ? `${e.company.urn.type}:${e.company.urn.value}` : "",
      name: e.company.name || "",
      alias: e.company.alias || undefined,
    },
    position: e.position || "",
    startDate: e.start_date ?? null,
    endDate: e.end_date ?? null,
    interval: e.interval || "",
    period: e.period || "",
    location: e.location,
    description: e.description,
  }));

  return {
    personUrn: urn,
    personName: item.name || "",
    personHeadline: item.headline || null,
    personUrl: item.url || null,
    source,
    company,
    experience,
  };
}

function rankCompaniesByRelevance(
  companies: PreviousCompany[],
  maxFull: number,
): { fullDiscovery: PreviousCompany[]; lightDiscovery: PreviousCompany[] } {
  const sorted = [...companies].sort((a, b) => {
    if (b.totalMonths !== a.totalMonths) return b.totalMonths - a.totalMonths;
    const aDate = a.candidatePeriod.split(" a ")[1] ?? "";
    const bDate = b.candidatePeriod.split(" a ")[1] ?? "";
    return bDate.localeCompare(aDate);
  });

  return {
    fullDiscovery: sorted.slice(0, maxFull),
    lightDiscovery: sorted.slice(maxFull),
  };
}

export async function runDiscoveryB(
  investigation: CandidateInvestigation,
  maxCompaniesFullDiscovery = 3,
): Promise<DiscoveryBResult> {
  const discoveries: OrgDiscovery[] = [];
  const uniquePersonUrns = new Set<string>();
  let queryCredits = 0;
  const companiesSearched: string[] = [];
  const candidateUrn = investigation.profile.urn;

  const { fullDiscovery, lightDiscovery } = rankCompaniesByRelevance(
    investigation.previousCompanies,
    maxCompaniesFullDiscovery,
  );

  // Full discovery: current colleagues + leadership by function
  for (const company of fullDiscovery) {
    const companyId = company.urn.replace("company:", "");
    const companyIdentifier: CompanyIdentifier = {
      urn: company.urn,
      name: company.name,
      alias: company.alias,
    };
    companiesSearched.push(company.name);

    // 1. Current colleagues in same function
    if (investigation.hdwFunctions.length > 0) {
      try {
        const results = await searchCurrentColleagues(
          companyId,
          investigation.hdwFunctions,
        );
        queryCredits++;

        for (const item of results) {
          const disc = profileToOrgDiscovery(item, "current_function_match", companyIdentifier);
          if (disc.personUrn === candidateUrn) continue;
          discoveries.push(disc);
          if (disc.personUrn) uniquePersonUrns.add(disc.personUrn);
        }
      } catch {
        // Non-fatal
      }
    }

    // 2. Current leadership in relevant functions
    if (investigation.hdwFunctions.length > 0) {
      try {
        const results = await searchCurrentLeadership(
          companyId,
          investigation.hdwFunctions,
        );
        queryCredits++;

        for (const item of results) {
          const disc = profileToOrgDiscovery(item, "current_leadership", companyIdentifier);
          if (disc.personUrn === candidateUrn) continue;
          discoveries.push(disc);
          if (disc.personUrn) uniquePersonUrns.add(disc.personUrn);
        }
      } catch {
        // Non-fatal
      }
    }
  }

  // Light discovery: broader search without function filter
  for (const company of lightDiscovery) {
    const companyId = company.urn.replace("company:", "");
    const companyIdentifier: CompanyIdentifier = {
      urn: company.urn,
      name: company.name,
      alias: company.alias,
    };
    companiesSearched.push(company.name);

    try {
      const results = await searchByCompany(companyId, 50);
      queryCredits++;

      for (const item of results) {
        const disc = profileToOrgDiscovery(item, "any_company_function", companyIdentifier);
        if (disc.personUrn === candidateUrn) continue;
        discoveries.push(disc);
        if (disc.personUrn) uniquePersonUrns.add(disc.personUrn);
      }
    } catch {
      // Non-fatal
    }
  }

  return { discoveries, uniquePersonUrns, queryCredits, companiesSearched };
}

export async function runAlumniSearch(
  investigation: CandidateInvestigation,
  targetCompanies: PreviousCompany[],
): Promise<{ discoveries: OrgDiscovery[]; credits: number }> {
  const discoveries: OrgDiscovery[] = [];
  let credits = 0;
  const candidateUrn = investigation.profile.urn;

  for (const company of targetCompanies.slice(0, 2)) {
    const companyId = company.urn.replace("company:", "");
    const companyIdentifier: CompanyIdentifier = {
      urn: company.urn,
      name: company.name,
      alias: company.alias,
    };

    // Alumni by function
    if (investigation.hdwFunctions.length > 0) {
      try {
        const results = await searchAlumniByFunction(companyId, investigation.hdwFunctions);
        credits++;

        for (const item of results) {
          const disc = profileToOrgDiscovery(item, "alumni_function", companyIdentifier);
          if (disc.personUrn === candidateUrn) continue;
          discoveries.push(disc);
        }
      } catch {
        // Non-fatal
      }
    }

    // Alumni leadership
    try {
      const results = await searchAlumniLeadership(companyId);
      credits++;

      for (const item of results) {
        const disc = profileToOrgDiscovery(item, "alumni_leadership", companyIdentifier);
        if (disc.personUrn === candidateUrn) continue;
        discoveries.push(disc);
      }
    } catch {
      // Non-fatal
    }
  }

  return { discoveries, credits };
}
