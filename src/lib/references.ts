import type {
  ReferenceType,
  ReferenceResult,
  RelationshipClassification,
  Evidence,
} from "./types";
import {
  fetchLinkedInProfile,
  searchLinkedInUsers,
  type LinkedInExperience,
  type LinkedInSearchResult,
} from "./anysite";

const LEADERSHIP_TITLES =
  "Director|VP|Vice President|Head|Manager|CEO|CTO|CFO|COO|CMO|CRO|CIO|CISO|CPO|CLO|CDO|Partner|Principal|Lead|Founder|President|Superintendent|General Manager";

const MAX_COMPANIES = 3;
const RESULTS_PER_COMPANY = 10;

export function extractAlias(linkedinUrl: string): string {
  const match = linkedinUrl.match(/linkedin\.com\/in\/([\w-]+)/i);
  if (!match) {
    throw new Error("URL do LinkedIn inválida.");
  }
  return match[1];
}

function parseYear(dateStr?: string): number | null {
  if (!dateStr) return null;
  const match = dateStr.match(/(\d{4})/);
  return match ? parseInt(match[1], 10) : null;
}

function getRelevantExperiences(
  experiences: LinkedInExperience[]
): LinkedInExperience[] {
  const sorted = [...experiences].sort((a, b) => {
    const yearA = parseYear(a.start_date) ?? 0;
    const yearB = parseYear(b.start_date) ?? 0;
    return yearB - yearA;
  });

  return sorted.slice(0, MAX_COMPANIES);
}

function buildJobTitleFilter(referenceType: ReferenceType): string | undefined {
  if (referenceType === "ex-leaders") {
    return LEADERSHIP_TITLES;
  }
  return undefined;
}

const leadershipPattern = new RegExp(
  LEADERSHIP_TITLES.split("|").join("|"),
  "i"
);

function classifyRelationship(headline: string): {
  classification: RelationshipClassification;
  label: string;
} {
  if (leadershipPattern.test(headline)) {
    return {
      classification: "leadership-title",
      label: "Cargo de liderança na mesma empresa",
    };
  }
  return {
    classification: "same-company",
    label: "Trabalhou na mesma empresa",
  };
}

function buildEvidences(
  candidate: LinkedInSearchResult,
  company: string,
  classification: RelationshipClassification
): Evidence[] {
  const evidences: Evidence[] = [
    {
      fact: `Registro de experiência na empresa ${company}`,
      type: "verified",
    },
  ];

  if (candidate.headline) {
    evidences.push({
      fact: `Headline atual: ${candidate.headline}`,
      type: "verified",
    });
  }

  if (classification === "leadership-title") {
    evidences.push({
      fact: "Título sugere cargo de liderança, mas relação direta com o candidato não foi confirmada",
      type: "inferred",
    });
  }

  evidences.push({
    fact: "Sobreposição de período na mesma empresa não verificada",
    type: "inferred",
  });

  return evidences;
}

function buildTargetPeriodLabel(exp: LinkedInExperience): string {
  const parts: string[] = [];
  if (exp.interval) {
    parts.push(exp.interval);
  } else {
    const start = exp.start_date ?? "?";
    const end = exp.end_date ?? "Atual";
    parts.push(`${start} - ${end}`);
  }
  if (exp.period) {
    parts.push(`(${exp.period})`);
  }
  return parts.join(" ");
}

function deduplicateResults(results: ReferenceResult[]): ReferenceResult[] {
  const seen = new Set<string>();
  return results.filter((r) => {
    const key = r.name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function filterOutTarget(
  results: LinkedInSearchResult[],
  targetAlias: string
): LinkedInSearchResult[] {
  return results.filter(
    (r) => r.alias.toLowerCase() !== targetAlias.toLowerCase()
  );
}

const LIMITATIONS = [
  "A busca identifica pessoas que trabalharam na mesma empresa, mas não confirma relação direta de liderança.",
  "O período exibido é do perfil pesquisado. O período da pessoa encontrada não está disponível nesta busca.",
  "Sobreposição de períodos na mesma empresa não foi verificada.",
  "Valide as informações diretamente antes de usar como referência profissional.",
];

export async function findReferences(
  linkedinUrl: string,
  referenceType: ReferenceType
): Promise<{
  profileName: string;
  results: ReferenceResult[];
  limitations: string[];
}> {
  const alias = extractAlias(linkedinUrl);
  const profile = await fetchLinkedInProfile(alias);

  if (!profile.experience || profile.experience.length === 0) {
    return {
      profileName: profile.name,
      results: [],
      limitations: LIMITATIONS,
    };
  }

  const relevantExperiences = getRelevantExperiences(profile.experience);
  const jobTitleFilter = buildJobTitleFilter(referenceType);
  const allResults: ReferenceResult[] = [];

  for (const exp of relevantExperiences) {
    if (!exp.company) continue;

    const candidates = await searchLinkedInUsers({
      pastCompany: exp.company,
      jobTitle: jobTitleFilter,
      count: RESULTS_PER_COMPANY,
    });

    const filtered = filterOutTarget(candidates, alias);

    for (const candidate of filtered) {
      const { classification, label } = classifyRelationship(
        candidate.headline ?? ""
      );

      allResults.push({
        id: candidate.internal_id ?? candidate.urn ?? candidate.alias,
        name: candidate.name,
        headline: candidate.headline ?? "Cargo não informado",
        company: exp.company,
        classification,
        classificationLabel: label,
        targetPeriod: buildTargetPeriodLabel(exp),
        evidences: buildEvidences(candidate, exp.company, classification),
        linkedinUrl: candidate.url,
      });
    }
  }

  return {
    profileName: profile.name,
    results: deduplicateResults(allResults),
    limitations: LIMITATIONS,
  };
}
