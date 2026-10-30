import type { InterpretedProfile } from "../interpretation/interpretation-types";
import type {
  RecommendationGroup,
  RecommendedReference,
  Justification,
  SupportingSignal,
} from "./recommendation-types";
import type { RelationshipType } from "../relationship";

const RELATIONSHIP_LABELS: Record<RelationshipType, string> = {
  direct_manager: "Gestor direto",
  indirect_manager: "Gestor indireto",
  subordinate: "Subordinado",
  same_team_peer: "Par da mesma equipe",
  other_area_peer: "Colega de outra area",
  founder_executive: "Founder/Executivo",
  non_operational: "Vinculo nao operacional",
  no_overlap: "Sem sobreposicao",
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
    whyFound = `${name} trabalhou como ${role} na ${company} durante ${months} meses no mesmo periodo que o candidato. Ambos descrevem trabalho conjunto em suas experiencias no LinkedIn.`;
  } else if (i.collaboration.classification === "strong") {
    whyFound = `${name} trabalhou como ${role} na ${company} durante ${months} meses no mesmo periodo que o candidato. Ha evidencia direta de trabalho conjunto.`;
  } else if (s.orgStructure.isFounder) {
    const sizeNote = s.companyContext.companySize
      ? ` Em uma empresa de ~${s.companyContext.companySize} pessoas, e altamente provavel que tenham interagido.`
      : "";
    whyFound = `${name} e fundador(a) da ${company}, empresa onde o candidato trabalhou por ${months} meses.${sizeNote}`;
  } else if (i.relationship.type === "direct_manager") {
    whyFound = `${name} atuou como ${role} na ${company}, cargo de lideranca da funcao do candidato, com ${months} meses de sobreposicao.`;
  } else {
    whyFound = `${name} trabalhou como ${role} na ${company} durante o mesmo periodo que o candidato (${months} meses de sobreposicao).`;
  }

  const supportingSignals: SupportingSignal[] = [];

  if (i.collaboration.evidenceTier <= 2) {
    if (i.collaboration.hasBidirectional) {
      supportingSignals.push({
        category: "evidencia_textual",
        description: "Evidencia bidirecional: candidato e referencia mencionam trabalho conjunto",
        strength: "strong",
        source: "explicit",
      });
    } else {
      const ev = s.relationEvidence;
      const direction = ev.items.find((item) => item.source === "candidate_description")
        ? "candidato menciona a referencia"
        : "referencia menciona o candidato";
      supportingSignals.push({
        category: "evidencia_textual",
        description: `Evidencia direta: ${direction}`,
        strength: "strong",
        source: "explicit",
      });
    }
  } else if (i.collaboration.evidenceTier === 3) {
    supportingSignals.push({
      category: "evidencia_textual",
      description: "Indicios indiretos de trabalho conjunto encontrados nas descricoes",
      strength: "moderate",
      source: "inferred",
    });
  }

  if (i.functionalFit.classification === "high" || i.functionalFit.classification === "good") {
    supportingSignals.push({
      category: "compatibilidade_funcional",
      description: `${role} tem ${i.functionalFit.classification === "high" ? "alta" : "boa"} compatibilidade com a funcao do candidato`,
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
      description: `${months} meses de sobreposicao (periodo ${labels[i.overlap.classification] ?? i.overlap.classification})`,
      strength: i.overlap.classification === "extensive" || i.overlap.classification === "substantial" ? "strong" : "moderate",
      source: "explicit",
    });
  }

  if (i.intensity.densityEffect === "amplifies") {
    supportingSignals.push({
      category: "contexto_empresa",
      description: `Empresa de ~${s.companyContext.companySize} pessoas: alta probabilidade de convivencia direta`,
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
      explicit.push("Ambos mencionam trabalho conjunto em suas descricoes");
    } else {
      explicit.push("Evidencia textual de trabalho conjunto encontrada");
    }
  }
  if (s.dataQuality.hasCompleteDates) {
    explicit.push("Periodo de sobreposicao confirmado pelas datas de experiencia");
  }
  if (s.orgStructure.isFounder) {
    explicit.push("Identificado(a) como fundador(a) pelo titulo no LinkedIn");
  }

  if (i.relationship.type === "direct_manager" && !s.orgStructure.isFounder) {
    inferred.push("Classificacao como gestor direto baseada nos titulos dos cargos");
  }
  if (i.functionalFit.classification === "high" || i.functionalFit.classification === "good") {
    inferred.push("Compatibilidade funcional inferida da classificacao dos cargos");
  }

  const limitations: string[] = [];

  if (i.collaboration.classification === "not_found") {
    limitations.push("Nenhuma evidencia textual de trabalho conjunto encontrada");
  }
  if (i.functionalFit.classification === "low") {
    limitations.push(`${s.functionalFit.candidateArea ?? "?"} e ${s.functionalFit.referenceArea ?? "?"} sao areas sem relacao funcional direta`);
  }
  if (i.functionalFit.classification === "insufficient_data") {
    limitations.push("Cargos nao reconhecidos: compatibilidade funcional nao pode ser avaliada");
  }
  if (s.companyContext.companySize === null) {
    limitations.push("Tamanho da empresa desconhecido");
  }
  if (!s.dataQuality.hasDescriptions) {
    limitations.push("Sem descricoes de experiencia para analise");
  }
  if (i.relationship.type !== "non_operational" && !i.relationship.isDirectRelationship) {
    limitations.push("Estrutura hierarquica exata nao confirmada alem dos titulos");
  }

  return { whyFound, supportingSignals, evidenceQuality: { explicit, inferred }, limitations };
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
      period: months > 0 ? `${months} meses de sobreposicao` : "",
      justification,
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
