import type {
  CandidateInvestigation,
  DiscoveredPerson,
  EvaluatedReference,
  ReferenceEvaluation,
  DimensionDetail,
  ConvergenceBoost,
  ConvergenceLevel,
} from "./v3-types";
import type { ReferenceCandidate, CompanyIdentifier } from "./linkedin-types";
import { collectSignals } from "./signals/collector";
import { interpretSignals } from "./interpretation/interpreter";
import { fetchProfile } from "./hdw-client";
import { apiResponseToReferenceCandidate } from "./discovery";
import { isSameCompany, isSameCompanyRelaxed } from "./company-match";
import type { InterpretedProfile } from "./interpretation/interpretation-types";

const CONVERGENCE_POINTS: Record<ConvergenceLevel, number> = {
  none: 0,
  low: 5,
  partial: 15,
  high: 25,
  total: 30,
};

function convergenceBoost(person: DiscoveredPerson): ConvergenceBoost {
  const points = CONVERGENCE_POINTS[person.convergenceLevel];
  const reasonParts: string[] = [];

  if (person.convergenceLevel === "total") {
    reasonParts.push("Descoberta em caminhos totalmente independentes (empresas diferentes)");
  } else if (person.convergenceLevel === "high") {
    reasonParts.push("Sinal social forte + múltiplos sinais organizacionais");
  } else if (person.convergenceLevel === "partial") {
    reasonParts.push("Sinal social forte + contexto organizacional na mesma empresa");
  } else if (person.convergenceLevel === "low") {
    reasonParts.push("Sinais sociais fracos + contexto organizacional");
  }

  return {
    level: person.convergenceLevel,
    points,
    reasoning: reasonParts.join("; ") || "Sem convergência de caminhos",
  };
}

function levelFromValue(value: number): "high" | "good" | "moderate" | "low" {
  if (value >= 70) return "high";
  if (value >= 50) return "good";
  if (value >= 30) return "moderate";
  return "low";
}

function calculateDimensionsV3(
  profile: InterpretedProfile | null,
  person: DiscoveredPerson,
): { potentialQuality: DimensionDetail; evidenceStrength: DimensionDetail; assessmentConfidence: DimensionDetail } {
  if (!profile) {
    return socialOnlyDimensions(person);
  }

  const i = profile.interpretations;
  const s = profile.signals;
  const evCategory = i.collaboration.evidenceTier;
  const boost = convergenceBoost(person);

  // potentialQuality: overlap + functionalFit + hierarchy + density
  let pq = 0;
  const pqFactors: string[] = [];

  const overlapMap: Record<string, number> = { extensive: 30, substantial: 25, moderate: 18, minimal: 8, insufficient: 0 };
  const overlapPts = overlapMap[i.overlap.classification] ?? 0;
  pq += overlapPts;
  if (overlapPts > 0) pqFactors.push(`Overlap ${i.overlap.classification}: +${overlapPts}`);

  const fitMap: Record<string, number> = { high: 30, good: 22, partial: 12, low: 5, unknown: 0, insufficient_data: 0 };
  const fitPts = fitMap[i.functionalFit.classification] ?? 0;
  pq += fitPts;
  if (fitPts > 0) pqFactors.push(`Fit funcional ${i.functionalFit.classification}: +${fitPts}`);

  const hierMap: Record<string, number> = { direct: 25, close: 18, peer: 12, distant: 5 };
  const hierPts = hierMap[i.hierarchy.classification] ?? 0;
  pq += hierPts;
  if (hierPts > 0) pqFactors.push(`Hierarquia ${i.hierarchy.classification}: +${hierPts}`);

  if (i.density.applied && i.density.modifier > 1.0) {
    const densityPts = Math.round((i.density.modifier - 1.0) * 60);
    pq += densityPts;
    if (densityPts > 0) pqFactors.push(`Densidade empresa pequena: +${densityPts}`);
  }

  const recMap: Record<string, number> = { recent: 15, moderate: 10, distant: 3, very_distant: 0, unknown: 0 };
  const recPts = recMap[i.recency.classification] ?? 0;
  pq += recPts;
  if (recPts > 0) pqFactors.push(`Recência ${i.recency.classification}: +${recPts}`);

  pq = Math.min(pq, 100);

  // evidenceStrength: social signals + textual evidence + structural + convergence
  let es = 0;
  const esFactors: string[] = [];

  // Social signals contribution (NEW)
  const socialPts = calculateSocialEvidencePoints(person);
  es += socialPts;
  if (socialPts > 0) esFactors.push(`Sinais sociais: +${socialPts}`);

  // Convergence boost (NEW)
  es += boost.points;
  if (boost.points > 0) esFactors.push(`Convergência ${person.convergenceLevel}: +${boost.points}`);

  // Textual evidence from descriptions
  const tierMap: Record<number, number> = { 1: 25, 2: 20, 3: 10, 4: 0 };
  const tierPts = tierMap[i.collaboration.evidenceTier] ?? 0;
  es += tierPts;
  if (tierPts > 0) esFactors.push(`Evidência textual tier ${i.collaboration.evidenceTier}: +${tierPts}`);

  if (i.collaboration.hasBidirectional) {
    es += 10;
    esFactors.push("Evidência bidirecional: +10");
  }

  // Structural evidence category
  const catMap: Record<string, number> = { A: 20, B: 25, C: 15, D: 8, E: 3, F: 0 };
  const catPts = catMap[evCategory] ?? 0;
  es += catPts;
  if (catPts > 0) esFactors.push(`Categoria estrutural ${evCategory}: +${catPts}`);

  es = Math.min(es, 100);

  // assessmentConfidence: reliability + data completeness
  let ac = 0;
  const acFactors: string[] = [];

  const relMap: Record<string, number> = { high: 30, good: 22, moderate: 15, low: 5 };
  const relPts = relMap[i.reliability.classification] ?? 0;
  ac += relPts;
  if (relPts > 0) acFactors.push(`Confiabilidade ${i.reliability.classification}: +${relPts}`);

  if (s.dataQuality.hasCompleteDates) { ac += 15; acFactors.push("Datas completas: +15"); }
  if (s.dataQuality.hasDescriptions) { ac += 10; acFactors.push("Descrições presentes: +10"); }
  if (s.companyContext.companySize !== null) { ac += 8; acFactors.push("Tamanho empresa conhecido: +8"); }
  if (i.overlap.overlapMonths > 0) { ac += 10; acFactors.push("Overlap confirmado: +10"); }
  if (i.functionalFit.classification !== "insufficient_data" && i.functionalFit.classification !== "unknown") {
    ac += 8; acFactors.push("Função reconhecida: +8");
  }

  // Social signals boost confidence
  if (person.socialSignals.length > 0) {
    const socialConfidence = Math.min(person.socialSignals.length * 5, 15);
    ac += socialConfidence;
    acFactors.push(`Sinais sociais (confiança): +${socialConfidence}`);
  }

  ac = Math.min(ac, 100);

  return {
    potentialQuality: { value: pq, level: levelFromValue(pq), factors: pqFactors },
    evidenceStrength: { value: es, level: levelFromValue(es), factors: esFactors },
    assessmentConfidence: { value: ac, level: levelFromValue(ac), factors: acFactors },
  };
}

function calculateSocialEvidencePoints(person: DiscoveredPerson): number {
  let points = 0;

  const hasMention = person.socialSignals.some(s => s.source === "post_mention");
  if (hasMention) points += 25;

  const strongComments = person.socialSignals.filter(
    s => (s.source === "farewell_comment" || s.source === "post_comment") && s.strength === "strong",
  );
  points += Math.min(strongComments.length * 10, 20);

  // Company-matched comments: the person is from a known company AND commented
  const companyMatchedComments = person.socialSignals.filter(
    s => (s.source === "farewell_comment" || s.source === "post_comment") && s.companyContext !== null,
  );
  if (companyMatchedComments.length > 0) points += 15;

  const hasEndorsement = person.socialSignals.some(s => s.source === "endorser");
  if (hasEndorsement) points += 5;

  return Math.min(points, 50);
}

function socialOnlyDimensions(
  person: DiscoveredPerson,
): { potentialQuality: DimensionDetail; evidenceStrength: DimensionDetail; assessmentConfidence: DimensionDetail } {
  const socialPts = calculateSocialEvidencePoints(person);
  const boost = convergenceBoost(person);

  return {
    potentialQuality: {
      value: 20,
      level: "low",
      factors: ["Sem perfil enriquecido: avaliação limitada"],
    },
    evidenceStrength: {
      value: Math.min(socialPts + boost.points, 100),
      level: levelFromValue(socialPts + boost.points),
      factors: [
        socialPts > 0 ? `Sinais sociais: +${socialPts}` : "Sem sinais sociais",
        boost.points > 0 ? `Convergência: +${boost.points}` : "",
      ].filter(Boolean),
    },
    assessmentConfidence: {
      value: 15,
      level: "low",
      factors: ["Sem dados de experiência para análise"],
    },
  };
}

function classifyGroupV3(
  profile: InterpretedProfile | null,
  person: DiscoveredPerson,
  dimensions: { potentialQuality: DimensionDetail; evidenceStrength: DimensionDetail; assessmentConfidence: DimensionDetail },
): "recommended" | "possible" | "other" {
  const pq = dimensions.potentialQuality.value;
  const es = dimensions.evidenceStrength.value;
  const ac = dimensions.assessmentConfidence.value;

  // Pathway 1: Strong social evidence (mention + cross-validated)
  if (person.crossValidated && person.socialSignals.some(s => s.source === "post_mention" || (s.source === "farewell_comment" && s.strength === "strong"))) {
    return "recommended";
  }

  // Pathway 2: Social signal + functional fit + overlap = strong recommendation
  if (profile && person.socialSignals.length > 0) {
    const { functionalFit, overlap } = profile.interpretations;
    const funcGood = functionalFit.classification === "high" || functionalFit.classification === "good";
    const overlapSubstantial = overlap.classification === "substantial" || overlap.classification === "extensive";
    const overlapModerate = overlap.classification === "moderate" || overlapSubstantial;

    if (funcGood && overlapSubstantial) return "recommended";
    if (funcGood && overlapModerate && person.socialSignals.some(s => s.companyContext !== null)) return "recommended";
  }

  // Pathway 3: High evidence + good quality
  if (es >= 60 && pq >= 50) return "recommended";

  // Pathway 4: Profile-based classification (use existing logic)
  if (profile) {
    const { collaboration, relationship, functionalFit, overlap, hierarchy } = profile.interpretations;
    const org = profile.signals.orgStructure;
    const companySize = profile.signals.companyContext.companySize;
    const overlapModerate = overlap.classification === "moderate" || overlap.classification === "substantial" || overlap.classification === "extensive";
    const overlapSubstantial = overlap.classification === "substantial" || overlap.classification === "extensive";
    const funcGood = functionalFit.classification === "high" || functionalFit.classification === "good";

    if (collaboration.classification === "confirmed" || collaboration.classification === "strong") return "recommended";
    if (hierarchy.classification === "direct" && overlapSubstantial && funcGood) return "recommended";
    if (relationship.type === "indirect_manager" && overlapSubstantial && funcGood) return "recommended";
    if (funcGood && overlapSubstantial && (hierarchy.classification === "direct" || hierarchy.classification === "close")) return "recommended";
    if (org.isFounder && companySize !== null && companySize <= 50 && overlapModerate) return "recommended";
    if (collaboration.classification === "probable" && (relationship.isDirectRelationship || funcGood)) return "recommended";

    if (collaboration.classification === "probable") return "possible";
    if ((hierarchy.classification === "direct" || hierarchy.classification === "close") && overlapModerate && funcGood) return "possible";
    if (relationship.type === "indirect_manager" && overlapModerate) return "possible";
    if (funcGood && overlapModerate) return "possible";
    if (org.isFounder && companySize !== null && companySize <= 500 && overlapModerate) return "possible";
    if (relationship.type === "same_team_peer" && overlapModerate) return "possible";
  }

  // Pathway 5: Social signal + functional fit + moderate overlap = possible
  if (profile && person.socialSignals.length > 0) {
    const funcGood = profile.interpretations.functionalFit.classification === "high" || profile.interpretations.functionalFit.classification === "good";
    const overlapAny = profile.interpretations.overlap.overlapMonths > 0;
    if (funcGood && overlapAny) return "possible";
  }

  // Pathway 6: Social-only possible (strong signal but no profile data)
  if (es >= 40 && person.socialSignals.some(s => s.strength === "strong")) return "possible";

  // Pathway 7: Strong comment + confirmed overlap = worked together
  const hasStrongComment = person.socialSignals.some(
    s => (s.source === "farewell_comment" || s.source === "post_comment") && s.strength === "strong",
  );
  if (hasStrongComment && pq >= 50) return "possible";

  // Pathway 8: Moderate evidence
  if (es >= 30 && pq >= 30) return "possible";

  return "other";
}

function calculateSortKeyV3(
  profile: InterpretedProfile | null,
  person: DiscoveredPerson,
  dimensions: { potentialQuality: DimensionDetail; evidenceStrength: DimensionDetail; assessmentConfidence: DimensionDetail },
  investigation: CandidateInvestigation,
): number {
  let key = 0;

  key += dimensions.evidenceStrength.value * 0.45;
  key += dimensions.potentialQuality.value * 0.35;
  key += dimensions.assessmentConfidence.value * 0.20;

  if (person.crossValidated) key += 10;

  const hasStrongSocial = person.socialSignals.some(s => s.strength === "strong");
  if (hasStrongSocial) key += 12;

  if (profile?.interpretations.recency.classification === "recent") key += 8;
  else if (profile?.interpretations.recency.classification === "moderate") key += 4;

  // Recency bias: boost persons from more recent companies
  key += companyRecencyBoost(person, investigation);

  // Company-matched comment boost
  const companyMatchedComments = person.socialSignals.filter(s => s.companyContext !== null);
  if (companyMatchedComments.length > 0) key += 8;

  // Social + functional area combo: strong signal when someone from same area commented
  if (profile && person.socialSignals.length > 0) {
    const fit = profile.interpretations.functionalFit.classification;
    if (fit === "high") key += 20;
    else if (fit === "good") key += 12;
  }

  return Math.round(key);
}

function companyRecencyBoost(person: DiscoveredPerson, investigation: CandidateInvestigation): number {
  const companyUrns = new Set<string>();

  for (const signal of person.socialSignals) {
    if (signal.companyContext?.urn) companyUrns.add(signal.companyContext.urn);
  }
  for (const org of person.orgContext) {
    if (org.company.urn) companyUrns.add(org.company.urn);
  }

  if (companyUrns.size === 0) return 0;

  // previousCompanies is sorted by totalMonths desc, but we want recency order
  // Sort by candidateEndDate desc to find most recent
  const sorted = [...investigation.previousCompanies]
    .filter(c => c.candidateEndDate)
    .sort((a, b) => (b.candidateEndDate || "").localeCompare(a.candidateEndDate || ""));

  for (let i = 0; i < sorted.length; i++) {
    if (companyUrns.has(sorted[i].urn)) {
      if (i === 0) return 15; // most recent company
      if (i === 1) return 8;  // second most recent
      return 3;
    }
  }

  // Current company match (farewell scenario): most recent
  if (investigation.currentCompany && companyUrns.has(investigation.currentCompany.urn)) {
    return 15;
  }

  return 0;
}

const AREA_LABELS: Record<string, string> = {
  sales: "Vendas",
  cs: "Customer Success",
  marketing: "Marketing",
  product: "Produto",
  engineering: "Engenharia",
  data: "Dados",
  design: "Design",
  finance: "Finanças",
  hr: "RH",
  legal: "Jurídico",
  operations: "Operações",
};

function buildJustificationV3(
  profile: InterpretedProfile | null,
  person: DiscoveredPerson,
  candidateName?: string,
): string {
  const parts: string[] = [];
  const companyName = profile?.signals.companyContext.companyName || null;

  // Core story: overlap + company
  if (profile) {
    const months = profile.interpretations.overlap.overlapMonths;
    if (months > 0 && companyName) {
      parts.push(`${months} meses na mesma empresa (${companyName})`);
    } else if (months > 0) {
      parts.push(`${months} meses na mesma empresa`);
    }
  }

  // Functional fit
  if (profile) {
    const fit = profile.interpretations.functionalFit;
    const candArea = profile.signals.functionalFit.candidateArea;
    const refArea = profile.signals.functionalFit.referenceArea;
    if (fit.classification === "high" && candArea && refArea) {
      if (candArea === refArea) {
        parts.push(`Mesma área (${AREA_LABELS[candArea] || candArea})`);
      } else {
        parts.push(`Áreas próximas (${AREA_LABELS[refArea] || refArea})`);
      }
    } else if (fit.classification === "good" && refArea) {
      parts.push(`Área relacionada (${AREA_LABELS[refArea] || refArea})`);
    }
  }

  // Founder/C-level
  if (profile?.signals.orgStructure.isFounder) {
    parts.push(`Fundador(a) da ${companyName || "empresa"}`);
  }

  // Social evidence
  const mentions = person.socialSignals.filter(s => s.source === "post_mention");
  const expansionMentions = person.socialSignals.filter(s => s.source === "expansion_mention");
  const comments = person.socialSignals.filter(
    s => s.source === "farewell_comment" || s.source === "post_comment",
  );
  const name = candidateName?.split(" ")[0] || "candidato";

  if (mentions.length > 0 && comments.length > 0) {
    parts.push(`Mencionado em ${mentions.length} post${mentions.length > 1 ? "s" : ""} e ${comments.length} comentário${comments.length > 1 ? "s" : ""}`);
  } else if (mentions.length > 0) {
    parts.push(`Mencionado em ${mentions.length} post${mentions.length > 1 ? "s" : ""} de ${name}`);
  } else if (comments.length > 0) {
    parts.push(`${comments.length} comentário${comments.length > 1 ? "s" : ""} em posts`);
  }

  if (expansionMentions.length > 0 && mentions.length === 0 && comments.length === 0) {
    parts.push("Descoberto via rede de contatos");
  }

  // Cross-validation
  if (person.crossValidated && companyName) {
    parts.push(`Interagiram no LinkedIn e trabalharam juntos na ${companyName}`);
  }

  // Leadership from org
  const orgSources = person.orgContext.map(o => o.source);
  if (orgSources.includes("current_leadership")) {
    parts.push(`Liderança na ${companyName || "empresa"}`);
  }

  if (parts.length === 0) return "Referência identificada pelo pipeline.";
  return parts.join(". ") + ".";
}

function classifyGroupV3WithRecency(
  profile: InterpretedProfile | null,
  person: DiscoveredPerson,
  dimensions: { potentialQuality: DimensionDetail; evidenceStrength: DimensionDetail; assessmentConfidence: DimensionDetail },
  investigation: CandidateInvestigation,
): "recommended" | "possible" | "other" {
  const base = classifyGroupV3(profile, person, dimensions);

  // Upgrade "other" to "possible" if person has company-matched social signal
  if (base === "other" && person.socialSignals.some(s => s.companyContext !== null)) {
    return "possible";
  }

  return base;
}

async function enrichAndEvaluate(
  person: DiscoveredPerson,
  investigation: CandidateInvestigation,
): Promise<{ evaluated: EvaluatedReference; creditsUsed: number }> {
  let profile: InterpretedProfile | null = null;
  let refCandidate: ReferenceCandidate | null = null;
  let creditsUsed = 0;

  let matchedCompanyUrn: string | null = null;

  if (person.url) {
    try {
      const hdwProfile = await fetchProfile(person.url);
      creditsUsed = 1;
      refCandidate = apiResponseToReferenceCandidate(hdwProfile);

      // RN-001 re-check after enrichment (defense in depth)
      // match === true -> confirmed coworker; match === null -> ambiguous (also excluded per RN-001)
      if (investigation.currentCompany && refCandidate.currentCompany) {
        const match = isSameCompany(investigation.currentCompany, refCandidate.currentCompany);
        if (match === true || match === null) {
          person.verificationStatus = match === true ? "confirmed_excluded" : "pending_verification";
          person.securityExclusionReason = match === true ? "current_coworker" : "ambiguous_current_company";
          return {
            evaluated: {
              person,
              profile: refCandidate,
              matchedCompanyUrn: null,
              evaluation: {
                group: "other",
                dimensions: calculateDimensionsV3(null, person),
                convergenceBoost: convergenceBoost(person),
                sortKey: -1,
                justification: match === true
                  ? "Excluído: colega atual (RN-001)"
                  : "Excluído: vínculo ambíguo com empresa atual (RN-001)",
              },
            },
            creditsUsed,
          };
        }
      }

      const companyUrn = findBestTargetCompany(refCandidate, investigation);
      if (companyUrn && companyUrn !== "") {
        const prevUrns = new Set(investigation.previousCompanies.map(c => c.urn));
        if (prevUrns.has(companyUrn)) {
          matchedCompanyUrn = companyUrn;
        } else {
          for (const prev of investigation.previousCompanies) {
            for (const exp of refCandidate.experience) {
              if (isSameCompanyRelaxed(exp.company, { urn: prev.urn, name: prev.name, alias: prev.alias })) {
                matchedCompanyUrn = prev.urn;
                break;
              }
            }
            if (matchedCompanyUrn) break;
          }
        }
      }

      const signals = collectSignals(investigation.profile, refCandidate, companyUrn, null);
      profile = interpretSignals(signals);
    } catch {
      // Enrichment failure is non-fatal
    }
  }

  if (!matchedCompanyUrn) {
    matchedCompanyUrn = findCompanyFromDiscoveryData(person, investigation);
  }

  const dimensions = calculateDimensionsV3(profile, person);
  const group = classifyGroupV3WithRecency(profile, person, dimensions, investigation);
  const sortKey = calculateSortKeyV3(profile, person, dimensions, investigation);
  const justification = buildJustificationV3(profile, person, investigation.profile.name);
  const boost = convergenceBoost(person);

  return {
    evaluated: {
      person,
      profile: refCandidate,
      matchedCompanyUrn,
      evaluation: { group, dimensions, convergenceBoost: boost, sortKey, justification },
    },
    creditsUsed,
  };
}

function findCompanyFromDiscoveryData(
  person: DiscoveredPerson,
  investigation: CandidateInvestigation,
): string | null {
  const prevCompanies = investigation.previousCompanies;

  for (const org of person.orgContext) {
    const exact = prevCompanies.find(c => c.urn === org.company.urn);
    if (exact) return exact.urn;
  }
  for (const org of person.orgContext) {
    const relaxed = prevCompanies.find(c =>
      isSameCompanyRelaxed({ urn: c.urn, name: c.name, alias: c.alias }, org.company));
    if (relaxed) return relaxed.urn;
  }
  for (const signal of person.socialSignals) {
    if (!signal.companyContext) continue;
    const exact = prevCompanies.find(c => c.urn === signal.companyContext!.urn);
    if (exact) return exact.urn;
  }
  for (const signal of person.socialSignals) {
    if (!signal.companyContext) continue;
    const relaxed = prevCompanies.find(c =>
      isSameCompanyRelaxed({ urn: c.urn, name: c.name, alias: c.alias }, signal.companyContext!));
    if (relaxed) return relaxed.urn;
  }
  return null;
}

function evaluateWithoutEnrichment(person: DiscoveredPerson, investigation: CandidateInvestigation): EvaluatedReference {
  const dimensions = calculateDimensionsV3(null, person);
  const group = classifyGroupV3WithRecency(null, person, dimensions, investigation);
  const sortKey = calculateSortKeyV3(null, person, dimensions, investigation);
  const justification = buildJustificationV3(null, person, investigation.profile.name);
  const boost = convergenceBoost(person);
  const matchedCompanyUrn = findCompanyFromDiscoveryData(person, investigation);

  return {
    person,
    profile: null,
    matchedCompanyUrn,
    evaluation: { group, dimensions, convergenceBoost: boost, sortKey, justification },
  };
}

export async function evaluatePool(
  investigation: CandidateInvestigation,
  eligible: DiscoveredPerson[],
  maxOrgEnrichment = 10,
): Promise<{ results: EvaluatedReference[]; credits: number }> {
  const results: EvaluatedReference[] = [];
  let credits = 0;

  // Split eligible into two tiers:
  // Tier 1 "Interações": has social signals (comments, mentions, endorsements)
  // Tier 2 "Organograma": org-discovered only (already overlap-confirmed by consolidation)
  const socialHolders: DiscoveredPerson[] = [];
  const orgOnly: DiscoveredPerson[] = [];

  for (const person of eligible) {
    if (person.socialSignals.length > 0) {
      socialHolders.push(person);
    } else {
      orgOnly.push(person);
    }
  }

  // Tier 1: Enrich ALL social signal holders (garantia de relação)
  for (const person of socialHolders) {
    const { evaluated, creditsUsed } = await enrichAndEvaluate(person, investigation);
    credits += creditsUsed;
    results.push(evaluated);
  }

  // Tier 2: Enrich org-only up to budget (overlap already confirmed)
  const orgToEnrich = orgOnly.slice(0, maxOrgEnrichment);
  const orgRemaining = orgOnly.slice(maxOrgEnrichment);

  for (const person of orgToEnrich) {
    const { evaluated, creditsUsed } = await enrichAndEvaluate(person, investigation);
    credits += creditsUsed;
    results.push(evaluated);
  }

  // Evaluate remaining org-only without enrichment
  for (const person of orgRemaining) {
    results.push(evaluateWithoutEnrichment(person, investigation));
  }

  // Sort: recommended first, then possible, then other; within each group by sortKey
  const groupOrder = { recommended: 0, possible: 1, other: 2 };
  results.sort((a, b) => {
    if (a.evaluation.group !== b.evaluation.group) {
      return groupOrder[a.evaluation.group] - groupOrder[b.evaluation.group];
    }
    return b.evaluation.sortKey - a.evaluation.sortKey;
  });

  return { results, credits };
}

function findBestTargetCompany(
  ref: ReferenceCandidate,
  investigation: CandidateInvestigation,
): string {
  const companyUrns = new Set(investigation.previousCompanies.map(c => c.urn));

  // 1. Exact URN match (fast path)
  for (const exp of ref.experience) {
    if (companyUrns.has(exp.company.urn)) {
      return exp.company.urn;
    }
  }

  // 2. Name-based fallback (API can return different URNs for the same company)
  for (const exp of ref.experience) {
    for (const prev of investigation.previousCompanies) {
      if (isSameCompanyRelaxed(exp.company, { urn: prev.urn, name: prev.name, alias: prev.alias })) {
        return exp.company.urn || prev.urn;
      }
    }
  }

  return investigation.previousCompanies[0]?.urn ?? "";
}
