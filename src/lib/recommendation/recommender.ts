import type { InterpretedProfile } from "../interpretation/interpretation-types";
import type {
  RecommendationGroup,
  RecommendedReference,
  DimensionScores,
  Justification,
  SupportingSignal,
} from "./recommendation-types";
import type { RelationshipType } from "../relationship";

const RELATIONSHIP_LABELS: Record<RelationshipType, string> = {
  direct_manager: "Gestor direto",
  indirect_manager: "Gestor indireto",
  subordinate: "Subordinado",
  same_team_peer: "Par da mesma equipe",
  other_area_peer: "Colega de outra área",
  founder_executive: "Founder/Executivo",
  non_operational: "Vínculo não operacional",
  no_overlap: "Sem sobreposição",
  insufficient_data: "Dados insuficientes",
};

function classifyGroup(profile: InterpretedProfile): RecommendationGroup {
  const { collaboration, relationship, functionalFit, overlap, hierarchy } = profile.interpretations;

  if (collaboration.classification === "confirmed" || collaboration.classification === "strong") {
    return "recommended";
  }

  if (collaboration.classification === "probable" && relationship.isDirectRelationship) {
    return "recommended";
  }

  if (collaboration.classification === "probable" &&
    (functionalFit.classification === "high" || functionalFit.classification === "good")) {
    return "recommended";
  }

  if (collaboration.classification === "probable") {
    return "possible";
  }

  if (collaboration.classification === "possible" &&
    (functionalFit.classification === "high" || functionalFit.classification === "good")) {
    return "possible";
  }

  if ((hierarchy.classification === "direct" || hierarchy.classification === "close") &&
    (overlap.classification === "moderate" || overlap.classification === "substantial" || overlap.classification === "extensive")) {
    return "possible";
  }

  if (profile.signals.orgStructure.isFounder &&
    profile.signals.companyContext.companySize !== null &&
    profile.signals.companyContext.companySize <= 30 &&
    (overlap.classification === "moderate" || overlap.classification === "substantial" || overlap.classification === "extensive")) {
    return "possible";
  }

  return "other";
}

function calculateSortKey(profile: InterpretedProfile): number {
  const { collaboration, relationship, functionalFit, overlap } = profile.interpretations;

  let key = 0;

  if (collaboration.evidenceTier <= 2) key += 50;
  else if (collaboration.evidenceTier === 3) key += 20;

  if (relationship.isDirectRelationship) key += 20;

  if (functionalFit.classification === "high") key += 15;
  else if (functionalFit.classification === "good") key += 10;
  else if (functionalFit.classification === "partial") key += 5;

  const overlapCapped = Math.min(overlap.overlapMonths / 24, 1);
  key += Math.round(overlapCapped * 15);

  return key;
}

function buildJustification(profile: InterpretedProfile): Justification {
  const s = profile.signals;
  const i = profile.interpretations;

  const name = s.identity.name;
  const role = s.history.experiencesAtTarget[0]?.position ?? "cargo desconhecido";
  const company = s.companyContext.companyName;
  const months = i.overlap.overlapMonths;

  let whyFound: string;
  if (i.collaboration.classification === "confirmed") {
    whyFound = `${name} trabalhou como ${role} na ${company} durante ${months} meses no mesmo período que o candidato. Ambos descrevem trabalho conjunto em suas experiências no LinkedIn.`;
  } else if (i.collaboration.classification === "strong") {
    whyFound = `${name} trabalhou como ${role} na ${company} durante ${months} meses no mesmo período que o candidato. Há evidência direta de trabalho conjunto.`;
  } else if (s.orgStructure.isFounder) {
    const sizeNote = s.companyContext.companySize
      ? ` Em uma empresa de ~${s.companyContext.companySize} pessoas, é altamente provável que tenham interagido.`
      : "";
    whyFound = `${name} é fundador(a) da ${company}, empresa onde o candidato trabalhou por ${months} meses.${sizeNote}`;
  } else if (i.relationship.type === "direct_manager") {
    whyFound = `${name} atuou como ${role} na ${company}, cargo de liderança da função do candidato, com ${months} meses de sobreposição.`;
  } else {
    whyFound = `${name} trabalhou como ${role} na ${company} durante o mesmo período que o candidato (${months} meses de sobreposição).`;
  }

  const supportingSignals: SupportingSignal[] = [];

  if (i.collaboration.evidenceTier <= 2) {
    if (i.collaboration.hasBidirectional) {
      supportingSignals.push({
        category: "evidencia_textual",
        description: "Evidência bidirecional: candidato e referência mencionam trabalho conjunto",
        strength: "strong",
        source: "explicit",
      });
    } else {
      const ev = s.relationEvidence;
      const direction = ev.items.find((item) => item.source === "candidate_description")
        ? "candidato menciona a referência"
        : "referência menciona o candidato";
      supportingSignals.push({
        category: "evidencia_textual",
        description: `Evidência direta: ${direction}`,
        strength: "strong",
        source: "explicit",
      });
    }
  } else if (i.collaboration.evidenceTier === 3) {
    supportingSignals.push({
      category: "evidencia_textual",
      description: "Indícios indiretos de trabalho conjunto encontrados nas descrições",
      strength: "moderate",
      source: "inferred",
    });
  }

  if (i.functionalFit.classification === "high" || i.functionalFit.classification === "good") {
    supportingSignals.push({
      category: "compatibilidade_funcional",
      description: `${role} tem ${i.functionalFit.classification === "high" ? "alta" : "boa"} compatibilidade com a função do candidato`,
      strength: i.functionalFit.classification === "high" ? "strong" : "moderate",
      source: "inferred",
    });
  }

  if (i.overlap.classification !== "insufficient" && i.overlap.classification !== "minimal") {
    const labels: Record<string, string> = {
      moderate: "moderado",
      substantial: "substancial",
      extensive: "extenso",
    };
    supportingSignals.push({
      category: "tempo_de_convivencia",
      description: `${months} meses de sobreposição (período ${labels[i.overlap.classification] ?? i.overlap.classification})`,
      strength: i.overlap.classification === "extensive" || i.overlap.classification === "substantial" ? "strong" : "moderate",
      source: "explicit",
    });
  }

  if (i.intensity.densityEffect === "amplifies") {
    supportingSignals.push({
      category: "contexto_empresa",
      description: `Empresa de ~${s.companyContext.companySize} pessoas: alta probabilidade de convivência direta`,
      strength: "moderate",
      source: "explicit",
    });
  }

  if (s.orgStructure.isFounder) {
    supportingSignals.push({
      category: "estrutura_organizacional",
      description: "Fundador(a) da empresa",
      strength: "strong",
      source: "explicit",
    });
  }

  const explicit: string[] = [];
  const inferred: string[] = [];

  if (i.collaboration.evidenceTier <= 2) {
    if (i.collaboration.hasBidirectional) {
      explicit.push("Ambos mencionam trabalho conjunto em suas descrições");
    } else {
      explicit.push("Evidência textual de trabalho conjunto encontrada");
    }
  }
  if (s.dataQuality.hasCompleteDates) {
    explicit.push("Período de sobreposição confirmado pelas datas de experiência");
  }
  if (s.orgStructure.isFounder) {
    explicit.push("Identificado(a) como fundador(a) pelo título no LinkedIn");
  }

  if (i.relationship.type === "direct_manager" && !s.orgStructure.isFounder) {
    inferred.push("Classificação como gestor direto baseada nos títulos dos cargos");
  }
  if (i.functionalFit.classification === "high" || i.functionalFit.classification === "good") {
    inferred.push("Compatibilidade funcional inferida da classificação dos cargos");
  }

  const limitations: string[] = [];

  if (i.collaboration.classification === "not_found") {
    limitations.push("Nenhuma evidência textual de trabalho conjunto encontrada");
  }
  if (i.functionalFit.classification === "low") {
    limitations.push(`${s.functionalFit.candidateArea ?? "?"} e ${s.functionalFit.referenceArea ?? "?"} são áreas sem relação funcional direta`);
  }
  if (i.functionalFit.classification === "insufficient_data") {
    limitations.push("Cargos não reconhecidos: compatibilidade funcional não pode ser avaliada");
  }
  if (s.companyContext.companySize === null) {
    limitations.push("Tamanho da empresa desconhecido");
  }
  if (!s.dataQuality.hasDescriptions) {
    limitations.push("Sem descrições de experiência para análise");
  }
  if (i.relationship.type !== "non_operational" && !i.relationship.isDirectRelationship) {
    limitations.push("Estrutura hierárquica exata não confirmada além dos títulos");
  }

  return { whyFound, supportingSignals, evidenceQuality: { explicit, inferred }, limitations };
}

function calculateDimensions(profile: InterpretedProfile): DimensionScores {
  const i = profile.interpretations;
  const s = profile.signals;

  // potentialQuality: overlap + functionalFit + hierarchy + density
  let pq = 0;
  const overlapMap: Record<string, number> = { extensive: 30, substantial: 25, moderate: 18, minimal: 8, insufficient: 0 };
  pq += overlapMap[i.overlap.classification] ?? 0;
  const fitMap: Record<string, number> = { high: 30, good: 22, partial: 12, low: 5, unknown: 0, insufficient_data: 0 };
  pq += fitMap[i.functionalFit.classification] ?? 0;
  const hierMap: Record<string, number> = { direct: 25, close: 18, peer: 12, distant: 5 };
  pq += hierMap[i.hierarchy.classification] ?? 0;
  if (i.density.modifier > 0) pq += Math.min(Math.round(i.density.modifier * 15), 15);
  pq = Math.min(pq, 100);

  // evidenceStrength: tier + bidirectional + sources + collaboration
  let es = 0;
  const tierMap: Record<number, number> = { 1: 45, 2: 35, 3: 18, 4: 5 };
  es += tierMap[i.collaboration.evidenceTier] ?? 0;
  if (i.collaboration.hasBidirectional) es += 20;
  es += Math.min(i.collaboration.independentSources * 10, 20);
  const collabMap: Record<string, number> = { confirmed: 15, strong: 12, probable: 8, possible: 4, not_found: 0 };
  es += collabMap[i.collaboration.classification] ?? 0;
  es = Math.min(es, 100);

  // assessmentConfidence: reliability + data completeness
  let ac = 0;
  const relMap: Record<string, number> = { high: 35, good: 25, moderate: 15, low: 5 };
  ac += relMap[i.reliability.classification] ?? 0;
  if (s.dataQuality.hasCompleteDates) ac += 20;
  if (s.dataQuality.hasDescriptions) ac += 15;
  if (s.companyContext.companySize !== null) ac += 10;
  if (i.overlap.overlapMonths > 0) ac += 10;
  if (i.functionalFit.classification !== "insufficient_data" && i.functionalFit.classification !== "unknown") ac += 10;
  ac = Math.min(ac, 100);

  return { potentialQuality: pq, evidenceStrength: es, assessmentConfidence: ac };
}

export function buildRecommendation(
  profiles: InterpretedProfile[],
): RecommendedReference[] {
  const results: RecommendedReference[] = [];

  for (const profile of profiles) {
    if (!profile.interpretations.eligibility.eligible) continue;

    const group = classifyGroup(profile);
    const sortKey = calculateSortKey(profile);
    const justification = buildJustification(profile);
    const dimensions = calculateDimensions(profile);
    const s = profile.signals;
    const i = profile.interpretations;

    const months = i.overlap.overlapMonths;

    results.push({
      id: s.identity.urn || s.identity.url,
      name: s.identity.name,
      url: s.identity.url,
      role: s.history.experiencesAtTarget[0]?.position ?? "",
      company: s.companyContext.companyName,
      linkedinUrl: s.identity.url || undefined,
      group,
      relationshipType: i.relationship.type,
      relationshipLabel: RELATIONSHIP_LABELS[i.relationship.type] ?? i.relationship.type,
      overlapMonths: months,
      period: months > 0 ? `${months} meses de sobreposição` : "",
      justification,
      dimensions,
      summary: {
        overlapClassification: i.overlap.classification,
        functionalFitClassification: i.functionalFit.classification,
        collaborationClassification: i.collaboration.classification,
        hierarchyClassification: i.hierarchy.classification,
        intensityClassification: i.intensity.classification,
        recencyClassification: i.recency.classification,
        reliabilityClassification: i.reliability.classification,
      },
      _internal: {
        sortKey,
        evidenceTier: i.collaboration.evidenceTier,
        evidenceScore: s.relationEvidence.score,
        overlapMonths: months,
        densityModifier: i.density.modifier,
        functionalCompatibility: s.functionalFit.matrixScore,
        isDirectRelationship: i.relationship.isDirectRelationship,
      },
    });
  }

  results.sort((a, b) => {
    if (a.group !== b.group) {
      const order: Record<RecommendationGroup, number> = { recommended: 0, possible: 1, other: 2 };
      return order[a.group] - order[b.group];
    }
    return b._internal.sortKey - a._internal.sortKey;
  });

  return results;
}
