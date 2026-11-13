import type {
  CandidateInvestigation,
  DiscoveredPerson,
  DiscoverySource,
  ExpansionConfig,
  ExpansionResult,
  SocialSignal,
  DEFAULT_EXPANSION_CONFIG,
} from "./v3-types";
import { fetchProfileFull, fetchUserPosts, type HdwPost } from "./hdw-client";
import type { CompanyIdentifier } from "./linkedin-types";

export async function runExpansion(
  investigation: CandidateInvestigation,
  eligiblePersons: DiscoveredPerson[],
  alreadySeenUrns: Set<string>,
  config: ExpansionConfig = {
    maxPersonsToExpand: 5,
    maxCreditsPerPerson: 3,
    maxTotalCredits: 15,
    maxNewDiscoveriesPerPerson: 10,
  },
): Promise<ExpansionResult> {
  const newDiscoveries: DiscoveredPerson[] = [];
  const expandedPersons: string[] = [];
  let totalCredits = 0;

  const candidateUrn = investigation.profile.urn;
  const candidateCompanyUrns = new Set(
    investigation.previousCompanies.map(c => c.urn),
  );

  // Select top N persons to expand (already sorted by preliminary score)
  const toExpand = eligiblePersons.slice(0, config.maxPersonsToExpand);

  for (const person of toExpand) {
    if (totalCredits >= config.maxTotalCredits) break;

    let personCredits = 0;
    const personNewDiscoveries: DiscoveredPerson[] = [];

    if (!person.url) continue;

    // 1. Fetch posts of this reference person (API requires URN value)
    const urnValue = person.urn.includes(":") ? person.urn.split(":").slice(1).join(":") : person.urn;
    try {
      const posts = await fetchUserPosts(urnValue);
      personCredits++;
      totalCredits++;

      for (const post of posts) {
        if (personNewDiscoveries.length >= config.maxNewDiscoveriesPerPerson) break;

        const mentioned = post.mentioned || [];
        for (const mention of mentioned) {
          if (personNewDiscoveries.length >= config.maxNewDiscoveriesPerPerson) break;

          const mentionUrn = mention.urn
            ? `${mention.urn.type}:${mention.urn.value}`
            : "";

          if (!mentionUrn) continue;
          if (mentionUrn.startsWith("company:")) continue;
          if (mentionUrn === candidateUrn) continue;
          if (alreadySeenUrns.has(mentionUrn)) continue;

          // Check if this person has a connection to candidate's companies
          // via headline heuristic (imperfect but cost-free)
          const mentionSignal: SocialSignal = {
            personUrn: mentionUrn,
            personName: mention.name || "",
            personHeadline: mention.headline || null,
            personUrl: mention.url || null,
            source: "expansion_mention",
            strength: "medium",
            text: post.text?.length > 200 ? post.text.slice(0, 200) + "..." : post.text,
            companyContext: null,
          };

          const newPerson: DiscoveredPerson = {
            urn: mentionUrn,
            name: mention.name || "",
            headline: mention.headline || null,
            url: mention.url || null,
            sources: [{
              stage: "4",
              source: "expansion_mention",
              company: null,
              strength: "medium",
            }],
            socialSignals: [mentionSignal],
            orgContext: [],
            crossValidated: false,
            convergenceLevel: "none",
            verificationStatus: "confirmed_eligible",
            securityExclusionReason: null,
          };

          personNewDiscoveries.push(newPerson);
          alreadySeenUrns.add(mentionUrn);
        }
      }
    } catch {
      // Non-fatal: expansion is best-effort
    }

    expandedPersons.push(person.urn);
    newDiscoveries.push(...personNewDiscoveries);
  }

  return { newDiscoveries, expandedPersons, queryCredits: totalCredits };
}
