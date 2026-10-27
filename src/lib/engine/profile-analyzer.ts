import type { ProfileAnalyzer } from "./interfaces";
import type {
  ProfileAnalysis,
  CompanyContext,
  CompanyInfo,
  CompanySize,
  ProfileClue,
  InvestigationPriority,
  WorkExperience,
} from "./types";
import type { DataProvider } from "./interfaces";
import { BudgetController } from "./budget";
import { parseDateInfo } from "./date-utils";

const NAME_PATTERN = /\b[A-Z][a-záàâãéèêíïóôõöúçñ]+(?:\s+[A-Z][a-záàâãéèêíïóôõöúçñ]+)+\b/g;
const RELATIONSHIP_HINTS = [
  /report(?:s|ed|ing)?\s+to/i,
  /managed\s+by/i,
  /under\s+(?:the\s+)?(?:leadership|supervision|direction)\s+of/i,
  /lider(?:ado|ada)\s+por/i,
  /coordenado\s+por/i,
  /equipe\s+d[eoa]/i,
  /team\s+(?:lead|leader|manager)/i,
  /minha?\s+(?:gestor|gestora|líder|chefe|supervisor)/i,
];
const TEAM_HINTS = [
  /squad\s+\w+/i,
  /time\s+de\s+\w+/i,
  /equipe\s+de\s+\w+/i,
  /team\s+\w+/i,
  /departamento\s+de\s+\w+/i,
];

function classifyCompanySize(employeeCount?: number): CompanySize {
  if (employeeCount === undefined) return "unknown";
  if (employeeCount < 200) return "small";
  if (employeeCount <= 5000) return "medium";
  return "large";
}

function extractCluesFromText(
  text: string,
  source: ProfileClue["source"]
): ProfileClue[] {
  const clues: ProfileClue[] = [];

  const names = text.match(NAME_PATTERN);
  if (names) {
    for (const name of names) {
      clues.push({
        type: "name-mention",
        text: name,
        source,
        confidence: 0.4,
      });
    }
  }

  for (const pattern of RELATIONSHIP_HINTS) {
    const match = text.match(pattern);
    if (match) {
      clues.push({
        type: "relationship-hint",
        text: match[0],
        source,
        confidence: 0.7,
      });
    }
  }

  for (const pattern of TEAM_HINTS) {
    const match = text.match(pattern);
    if (match) {
      clues.push({
        type: "team-reference",
        text: match[0],
        source,
        confidence: 0.5,
      });
    }
  }

  return clues;
}

function buildExperience(raw: {
  company: string;
  position: string;
  start_date?: string;
  end_date?: string;
  period?: string;
  description?: string;
  location?: string;
}): WorkExperience {
  return {
    company: raw.company,
    position: raw.position,
    startDate: parseDateInfo(raw.start_date),
    endDate: parseDateInfo(raw.end_date),
    isCurrent: !raw.end_date,
    period: raw.period,
    description: raw.description,
    location: raw.location,
  };
}

function prioritizeCompanies(
  companies: CompanyContext[]
): InvestigationPriority[] {
  return companies
    .map((ctx) => {
      let priority = 0;
      let strategy: InvestigationPriority["strategy"] = "search-first";
      const reasons: string[] = [];

      if (ctx.experience.isCurrent) {
        priority += 3;
        reasons.push("empresa atual");
      }

      if (ctx.experience.startDate) {
        const years =
          new Date().getFullYear() - ctx.experience.startDate.year;
        if (years <= 5) {
          priority += 2;
          reasons.push("experiência recente");
        }
      }

      if (ctx.company.size === "small") {
        strategy = "search-first";
        priority += 2;
        reasons.push("empresa pequena (mais fácil identificar líderes)");
      } else if (ctx.company.size === "large") {
        strategy = "interaction-first";
        priority += 1;
        reasons.push(
          "empresa grande (interações mais valiosas que busca genérica)"
        );
      } else {
        strategy = "search-first";
        priority += 1;
      }

      return {
        companyName: ctx.company.name,
        companyId: ctx.company.id,
        priority,
        reason: reasons.join("; "),
        strategy,
      };
    })
    .sort((a, b) => b.priority - a.priority);
}

export class DefaultProfileAnalyzer implements ProfileAnalyzer {
  constructor(
    private provider: DataProvider,
    private budget: BudgetController
  ) {}

  async analyze(url: string): Promise<ProfileAnalysis> {
    const aliasMatch = url.match(/linkedin\.com\/in\/([\w-]+)/i);
    if (!aliasMatch) {
      throw new Error("URL do LinkedIn inválida.");
    }
    const alias = aliasMatch[1];

    if (!this.budget.canSpend(1)) {
      throw new Error("Orçamento esgotado antes de buscar o perfil.");
    }

    const profile = await this.provider.fetchProfile(alias);
    this.budget.record({
      endpoint: "/linkedin/user",
      params: { user: alias },
      credits: 1,
      resultCount: 1,
    });

    const clues: ProfileClue[] = [];

    if (profile.description) {
      clues.push(
        ...extractCluesFromText(profile.description, "description")
      );
    }

    if (profile.headline) {
      clues.push(...extractCluesFromText(profile.headline, "headline"));
    }

    for (const exp of profile.experiences) {
      if (exp.description) {
        clues.push(
          ...extractCluesFromText(exp.description, "experience-description")
        );
      }
    }

    const companies: CompanyContext[] = [];
    const maxCompanies = 3;
    const sorted = [...profile.experiences].sort((a, b) => {
      const yA = a.startDate?.year ?? 0;
      const yB = b.startDate?.year ?? 0;
      return yB - yA;
    });

    const seen = new Set<string>();
    for (const exp of sorted) {
      if (!exp.company || seen.has(exp.company.toLowerCase())) continue;
      if (companies.length >= maxCompanies) break;
      seen.add(exp.company.toLowerCase());

      let companyInfo: CompanyInfo;
      const companyKey = exp.company.toLowerCase();

      if (this.budget.canSpend(1) && !this.budget.isDuplicate("/linkedin/company", { company: companyKey })) {
        const companyData = await this.provider.fetchCompany(exp.company);
        this.budget.record({
          endpoint: "/linkedin/company",
          params: { company: companyKey },
          credits: 1,
          resultCount: companyData ? 1 : 0,
        });

        companyInfo = {
          id: companyKey,
          name: exp.company,
          employeeCount: companyData?.employeeCount,
          industry: companyData?.industry,
          size: classifyCompanySize(companyData?.employeeCount),
        };
      } else {
        companyInfo = {
          id: companyKey,
          name: exp.company,
          size: "unknown",
        };
      }

      const recency = exp.isCurrent
        ? "high"
        : (exp.startDate?.year ?? 0) >= new Date().getFullYear() - 3
          ? "medium"
          : "low";

      companies.push({
        company: companyInfo,
        experience: exp,
        overlapRelevance: recency,
      });
    }

    const priorities = prioritizeCompanies(companies);

    return { profile, companies, clues, priorities };
  }
}

export { buildExperience, classifyCompanySize, extractCluesFromText };
