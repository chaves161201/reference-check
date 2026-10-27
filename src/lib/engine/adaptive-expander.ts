import type { AdaptiveExpander } from "./interfaces";
import type {
  ReferenceCandidate,
  BudgetState,
  CompanyContext,
  ExpansionStrategy,
} from "./types";

const MIN_QUALITY_RESULTS = 3;
const MIN_REMAINING_BUDGET = 3;

export class DefaultAdaptiveExpander implements AdaptiveExpander {
  shouldExpand(
    currentResults: ReferenceCandidate[],
    budget: BudgetState
  ): boolean {
    if (budget.remaining < MIN_REMAINING_BUDGET) return false;

    const quality = currentResults.filter(
      (r) =>
        r.classification !== "insufficient-data" &&
        r.classification !== "same-company"
    );

    return quality.length < MIN_QUALITY_RESULTS;
  }

  getStrategy(
    company: CompanyContext,
    currentResults: ReferenceCandidate[],
    budget: BudgetState
  ): ExpansionStrategy {
    if (budget.remaining < MIN_REMAINING_BUDGET) {
      return {
        type: "stop",
        params: {},
        estimatedCredits: 0,
        reason: `Orçamento restante (${budget.remaining}) abaixo do mínimo (${MIN_REMAINING_BUDGET}).`,
      };
    }

    const hasInteractions = currentResults.some(
      (r) =>
        r.classification === "likely-leader" ||
        r.classification === "same-team"
    );

    if (company.company.size === "large" && !hasInteractions) {
      return {
        type: "deeper-interaction",
        params: {
          sources: ["posts", "comments"],
          count: 5,
        },
        estimatedCredits: 2,
        reason:
          "Empresa grande sem interações encontradas. Expandir busca por interações.",
      };
    }

    const companyResults = currentResults.filter(
      (r) => r.company.toLowerCase() === company.company.name.toLowerCase()
    );

    if (companyResults.length === 0) {
      return {
        type: "broaden-search",
        params: {
          company: company.company.name,
          removeTitleFilter: true,
          count: 10,
        },
        estimatedCredits: 1,
        reason: "Nenhum resultado para esta empresa. Ampliar filtros de busca.",
      };
    }

    const quality = currentResults.filter(
      (r) =>
        r.classification !== "insufficient-data" &&
        r.classification !== "same-company"
    );

    if (quality.length < MIN_QUALITY_RESULTS) {
      return {
        type: "adjacent-company",
        params: {},
        estimatedCredits: 2,
        reason: `Apenas ${quality.length} resultados qualificados. Investigar próxima empresa.`,
      };
    }

    return {
      type: "stop",
      params: {},
      estimatedCredits: 0,
      reason: `${quality.length} resultados qualificados encontrados. Critério de parada atingido.`,
    };
  }
}
