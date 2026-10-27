import type { ClueResolver, DataProvider } from "./interfaces";
import type { ProfileClue, CompanyContext, ResolvedClue } from "./types";
import { BudgetController } from "./budget";

export class DefaultClueResolver implements ClueResolver {
  constructor(
    private provider: DataProvider,
    private budget: BudgetController
  ) {}

  async resolve(
    clues: ProfileClue[],
    companies: CompanyContext[]
  ): Promise<ResolvedClue[]> {
    const results: ResolvedClue[] = [];
    const resolvedNames = new Set<string>();

    const nameClues = clues
      .filter((c) => c.type === "name-mention")
      .sort((a, b) => b.confidence - a.confidence);

    for (const clue of nameClues) {
      const nameLower = clue.text.toLowerCase();
      if (resolvedNames.has(nameLower)) continue;
      if (!this.budget.canSpend(1)) break;

      const parts = clue.text.split(/\s+/);
      if (parts.length < 2) continue;

      const searchParams = {
        keywords: clue.text,
        company: companies[0]?.company.name,
        count: 3,
      };

      if (this.budget.isDuplicate("/linkedin/search/users", searchParams))
        continue;

      const matches = await this.provider.searchUsers({
        keywords: clue.text,
        company: companies[0]?.company.name,
        count: 3,
      });

      this.budget.record({
        endpoint: "/linkedin/search/users",
        params: searchParams,
        credits: 1,
        resultCount: matches.length,
      });

      resolvedNames.add(nameLower);

      if (matches.length > 0) {
        const best = matches[0];
        results.push({
          originalClue: clue,
          resolvedPerson: best,
          confidence: clue.confidence * 0.8,
          method: `Busca por nome "${clue.text}" na empresa ${companies[0]?.company.name ?? "N/A"}`,
        });
      } else {
        results.push({
          originalClue: clue,
          confidence: 0,
          method: `Busca por "${clue.text}" não retornou resultados.`,
        });
      }
    }

    return results;
  }
}
