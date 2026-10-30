import type { CandidateProfile, ReferenceCandidate, ExperienceEntry } from "../linkedin-types";
import type { CollectedSignals } from "./signal-types";
import { collectEvidence, noEvidence } from "../evidence";
import { classifyRoleCompatibility, scoreFunctionalCompatibility, type RoleCompatibility } from "../scoring";
import { classifySeniority, isNonOperationalRole } from "../relationship";
import { calculateTotalOverlapAtCompany } from "../overlap";

function detectFunctionFamily(position: string): string | null {
  const lower = position.toLowerCase();
  const families: Record<string, string[]> = {
    sales: ["sales", "vendas", "sdr", "bdr", "closer", "account executive", "ae", "comercial", "business development", "inside sales", "pre-sales", "pre-vendas", "customer success", "cs"],
    marketing: ["marketing", "growth", "content", "social media", "brand", "comunicacao", "publicidade", "community", "pr", "demand gen", "performance", "seo"],
    finance: ["finance", "financeiro", "contabilidade", "accounting", "controller", "tesouraria", "fp&a", "fiscal"],
    operations: ["operations", "operacoes", "supply chain", "logistica", "procurement", "qualidade"],
    engineering: ["engineering", "engenharia", "developer", "dev", "software", "backend", "frontend", "fullstack", "sre", "devops", "infra", "platform", "mobile", "qa", "security"],
    product: ["product", "produto", "product manager", "pm", "product owner", "po"],
    design: ["design", "ux", "ui", "creative", "art director", "visual"],
    hr: ["hr", "rh", "people", "talent", "recruiting", "recrutamento", "gente", "dho"],
    legal: ["legal", "juridico", "compliance", "regulatorio"],
    data: ["data", "dados", "analytics", "bi", "data science", "machine learning", "ai"],
    support: ["support", "suporte", "atendimento", "helpdesk", "service desk", "customer service"],
  };
  for (const [family, keywords] of Object.entries(families)) {
    if (keywords.some((kw) => lower.includes(kw))) return family;
  }
  return null;
}

function classifyMatchLevel(compat: RoleCompatibility): CollectedSignals["functionalFit"]["matchLevel"] {
  switch (compat) {
    case "same_function": return "same_area";
    case "direct_leadership": return "leadership";
    case "area_leadership": return "same_area";
    case "related_area": return "related";
    case "unrelated_area": return "unrelated";
    default: return "unknown";
  }
}

const FOUNDER_RE = /\b(co-?)?found(er|ador)\b|\bsocio[- ]?fundador\b/i;

export function collectSignals(
  candidate: CandidateProfile,
  reference: ReferenceCandidate,
  targetCompanyUrn: string,
  companySize: number | null,
): CollectedSignals {
  const refAtTarget = reference.experience.filter((e) => e.company.urn === targetCompanyUrn);
  const candAtTarget = candidate.experience.filter((e) => e.company.urn === targetCompanyUrn);

  const totalMonths = calculateTotalOverlapAtCompany(
    candidate.experience,
    reference.experience,
    targetCompanyUrn,
  );

  const candidateRole = candAtTarget[0]?.position ?? "";
  const referenceRole = refAtTarget[0]?.position ?? "";

  const evidence = reference.name
    ? collectEvidence(
        candidate.experience,
        reference.experience,
        targetCompanyUrn,
        reference.name,
        referenceRole,
        candidate.name,
        candidateRole,
      )
    : noEvidence();

  const roleCompat = classifyRoleCompatibility(candidateRole, referenceRole);
  const candSeniority = classifySeniority(candidateRole);
  const refSeniority = classifySeniority(referenceRole);

  const seniorityLevels: Record<string, number> = { executive: 4, senior: 3, mid: 2, junior: 1, unknown: 2 };
  const diff = Math.abs(seniorityLevels[candSeniority] - seniorityLevels[refSeniority]);
  const refLevel = seniorityLevels[refSeniority];
  const candLevel = seniorityLevels[candSeniority];

  const descriptionCount = [...candAtTarget, ...refAtTarget].filter((e) => e.description).length;

  return {
    identity: {
      urn: reference.urn,
      name: reference.name,
      url: reference.url,
      headline: reference.headline ?? null,
    },
    history: {
      experiencesAtTarget: refAtTarget,
      allExperiences: reference.experience,
      currentCompany: reference.currentCompany,
      totalMonthsAtTarget: totalMonths,
      roleProgression: refAtTarget.map((e) => e.position),
    },
    functionalFit: {
      candidateArea: detectFunctionFamily(candidateRole),
      referenceArea: detectFunctionFamily(referenceRole),
      matrixScore: scoreFunctionalCompatibility(roleCompat),
      matchLevel: classifyMatchLevel(roleCompat),
      roleCompatibility: roleCompat,
    },
    relationEvidence: {
      tier: evidence.tier,
      score: evidence.score,
      items: evidence.items,
      hasBidirectional: evidence.hasBidirectional,
      independentSources: evidence.independentSources,
      corroborationBonus: evidence.corroborationBonus,
      floorEligible: evidence.floorEligible,
      reasoning: evidence.reasoning,
    },
    orgStructure: {
      candidateSeniority: candSeniority,
      referenceSeniority: refSeniority,
      isFounder: FOUNDER_RE.test(referenceRole),
      isNonOperational: isNonOperationalRole(referenceRole),
      hierarchyDiff: diff,
      hierarchyDirection: refLevel > candLevel ? "above" : refLevel < candLevel ? "below" : "same",
    },
    companyContext: {
      companyUrn: targetCompanyUrn,
      companyName: refAtTarget[0]?.company.name ?? candAtTarget[0]?.company.name ?? "",
      companyAlias: refAtTarget[0]?.company.alias ?? null,
      companySize,
    },
    dataQuality: {
      hasDescriptions: descriptionCount > 0,
      descriptionCount,
      hasCompleteDates: refAtTarget.every((e) => e.startDate !== null),
      isEnriched: false,
      experienceCountAtTarget: refAtTarget.length,
    },
  };
}
