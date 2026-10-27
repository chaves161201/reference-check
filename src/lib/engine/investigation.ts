import type { DataProvider } from "./interfaces";
import type {
  InvestigationResult,
  ReferenceCandidate,
  CompanyContext,
  CandidateProfile,
  InteractionEvidence,
} from "./types";
import { BudgetController } from "./budget";
import { DefaultProfileAnalyzer } from "./profile-analyzer";
import { DefaultEvidenceCollector } from "./evidence-collector";
import { DefaultClueResolver } from "./clue-resolver";
import { DefaultCandidateValidator } from "./candidate-validator";
import { DefaultAdaptiveExpander } from "./adaptive-expander";

const LIMITATIONS = [
  "A busca identifica pessoas com vínculo na mesma empresa, mas não confirma relação direta de liderança sem evidências específicas.",
  "Cargo de liderança na headline não prova gestão direta do candidato.",
  "Sobreposição de período requer datas completas (mês + ano). Datas só com ano não são tratadas como sobreposição confirmada.",
  "O mínimo de 3 meses de sobreposição é exigido para considerar relação relevante.",
  "Interações em posts e endorsements indicam proximidade, mas não provam hierarquia.",
  "Valide as informações diretamente antes de usar como referência profissional.",
];

export class InvestigationEngine {
  private provider: DataProvider;
  private budget: BudgetController;

  constructor(provider: DataProvider, maxBudget: number = 36) {
    this.provider = provider;
    this.budget = new BudgetController(maxBudget);
  }

  async investigate(linkedinUrl: string): Promise<InvestigationResult> {
    const analyzer = new DefaultProfileAnalyzer(this.provider, this.budget);
    const analysis = await analyzer.analyze(linkedinUrl);

    const collector = new DefaultEvidenceCollector(this.provider, this.budget);
    const allInteractions: InteractionEvidence[] = [];

    if (analysis.profile.urn) {
      const interactions = await collector.collectInteractions(
        analysis.profile.id,
        analysis.profile.urn,
        {
          maxCredits: 4,
          sources: ["endorsements", "posts"],
        }
      );
      allInteractions.push(...interactions);
    }

    const resolver = new DefaultClueResolver(this.provider, this.budget);
    const resolvedClues = await resolver.resolve(
      analysis.clues,
      analysis.companies
    );

    const clueNames = new Set<string>();
    for (const rc of resolvedClues) {
      if (rc.resolvedPerson) {
        clueNames.add(rc.resolvedPerson.name.toLowerCase());
      }
    }

    const validator = new DefaultCandidateValidator(
      allInteractions,
      clueNames
    );

    const candidates: ReferenceCandidate[] = [];
    const seenIds = new Set<string>();
    const expander = new DefaultAdaptiveExpander();

    for (const priority of analysis.priorities) {
      const company = analysis.companies.find(
        (c) => c.company.name === priority.companyName
      );
      if (!company) continue;

      const results = await this.searchForCompany(company, analysis.profile);

      for (const candidate of results) {
        if (seenIds.has(candidate.id)) continue;
        if (candidate.id === analysis.profile.id) continue;
        if (candidate.name.toLowerCase() === analysis.profile.name.toLowerCase()) continue;
        seenIds.add(candidate.id);

        const validation = validator.validate(
          candidate,
          analysis.profile,
          company
        );

        if (validation.classification !== "insufficient-data") {
          candidates.push({
            profile: candidate,
            company: company.company.name,
            evidences: validation.evidences,
            scores: validation.scores,
            classification: validation.classification,
            overlap: validation.overlap,
          });
        }
      }

      if (!expander.shouldExpand(candidates, this.budget.getState())) {
        break;
      }

      const strategy = expander.getStrategy(
        company,
        candidates,
        this.budget.getState()
      );

      if (strategy.type === "stop") break;
    }

    for (const rc of resolvedClues) {
      if (!rc.resolvedPerson) continue;
      if (seenIds.has(rc.resolvedPerson.id)) continue;
      seenIds.add(rc.resolvedPerson.id);

      const matchCompany = analysis.companies[0];
      if (!matchCompany) continue;

      const validation = validator.validate(
        rc.resolvedPerson,
        analysis.profile,
        matchCompany
      );

      if (validation.classification !== "insufficient-data") {
        candidates.push({
          profile: rc.resolvedPerson,
          company: matchCompany.company.name,
          evidences: [
            ...validation.evidences,
            {
              fact: `Identificado via pista: "${rc.originalClue.text}"`,
              category: "explicit-clue",
              source: rc.method,
            },
          ],
          scores: validation.scores,
          classification: validation.classification,
          overlap: validation.overlap,
        });
      }
    }

    candidates.sort((a, b) => b.scores.total - a.scores.total);

    const budgetState = this.budget.getState();

    return {
      targetProfile: analysis.profile,
      candidates,
      budget: budgetState,
      limitations: LIMITATIONS,
      stoppedReason: this.getStopReason(candidates, budgetState),
    };
  }

  private async searchForCompany(
    company: CompanyContext,
    target: CandidateProfile
  ): Promise<CandidateProfile[]> {
    if (!this.budget.canSpend(1)) return [];

    const params = {
      company: company.company.name,
      count: 10,
    };

    if (this.budget.isDuplicate("/linkedin/search/users", params)) return [];

    const results = await this.provider.searchUsers(params);
    this.budget.record({
      endpoint: "/linkedin/search/users",
      params,
      credits: 1,
      resultCount: results.length,
    });

    return results.filter(
      (r) => r.name.toLowerCase() !== target.name.toLowerCase()
    );
  }

  private getStopReason(
    candidates: ReferenceCandidate[],
    budget: { remaining: number; spent: number }
  ): string {
    if (budget.remaining <= 0)
      return `Orçamento esgotado (${budget.spent} créditos usados).`;

    const quality = candidates.filter(
      (c) =>
        c.classification !== "insufficient-data" &&
        c.classification !== "same-company"
    );

    if (quality.length >= 3)
      return `Critério de qualidade atingido: ${quality.length} candidatos qualificados.`;

    return `Investigação concluída com ${candidates.length} candidatos encontrados, ${budget.spent} créditos usados.`;
  }
}
