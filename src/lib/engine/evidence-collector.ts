import type { EvidenceCollector, DataProvider } from "./interfaces";
import type { InteractionEvidence, CollectionConfig } from "./types";
import { BudgetController } from "./budget";

export class DefaultEvidenceCollector implements EvidenceCollector {
  constructor(
    private provider: DataProvider,
    private budget: BudgetController
  ) {}

  async collectInteractions(
    profileId: string,
    profileUrn: string,
    config: CollectionConfig
  ): Promise<InteractionEvidence[]> {
    const all: InteractionEvidence[] = [];
    const seen = new Set<string>();

    for (const source of config.sources) {
      if (!this.budget.canSpend(1)) break;

      let evidences: InteractionEvidence[] = [];

      switch (source) {
        case "endorsements": {
          const params = { urn: profileUrn, count: 20 };
          if (this.budget.isDuplicate("/linkedin/user/endorsers", params))
            continue;

          evidences = await this.provider.fetchEndorsers(profileUrn, 20);
          this.budget.record({
            endpoint: "/linkedin/user/endorsers",
            params,
            credits: 1,
            resultCount: evidences.length,
          });
          break;
        }

        case "posts": {
          const params = { urn: profileUrn, count: 10 };
          if (this.budget.isDuplicate("/linkedin/user/posts", params))
            continue;

          evidences = await this.provider.fetchPostInteractions(
            profileUrn,
            10
          );
          this.budget.record({
            endpoint: "/linkedin/user/posts",
            params,
            credits: 1,
            resultCount: evidences.length,
          });
          break;
        }

        case "comments":
        case "reactions":
          break;
      }

      for (const ev of evidences) {
        const key = `${ev.type}:${ev.targetId}`;
        if (!seen.has(key)) {
          seen.add(key);
          all.push(ev);
        }
      }
    }

    return all;
  }
}
