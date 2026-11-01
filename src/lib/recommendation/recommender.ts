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
  const { collaboration, relationship, functionalFit, overlap, hierarchy, intensity } = profile.interpretations;
  const org = profile.signals.orgStructure;
  const companySize = profile.signals.companyContext.companySize;
  const evCategory = collaboration.evidenceCategory;
  const overlapModerateOrMore = overlap.classification === "moderate" || overlap.classification === "substantial" || overlap.classification === "extensive";
  const overlapSubstantialOrMore = overlap.classification === "substantial" || overlap.classification === "extensive";
  const funcHighOrGood = functionalFit.classification === "high" || functionalFit.classification === "good";

  // Pathway 1: Explicit textual evidence (confirmed/strong)
  if (collaboration.classification === "confirmed" || collaboration.classification === "strong") {
    return "recommended";
  }

  // Pathway 2: Hierarchical correlation
  // Senior+ in same area with substantial overlap = recommended
  if (hierarchy.classification === "direct" && overlapSubstantialOrMore && funcHighOrGood) {
    return "recommended";
  }
  if (relationship.type === "indirect_manager" && overlapSubstantialOrMore && funcHighOrGood) {
    return "recommended";
  }

  // Pathway 3: Functional/temporal correlation
  // High functional fit + substantial overlap + hierarchy above or direct
  if (funcHighOrGood && overlapSubstantialOrMore &&
    (hierarchy.classification === "direct" || hierarchy.classification === "close")) {
    return "recommended";
  }

  // Pathway 4: Organizational context (founder in small company)
  if (org.isFounder && companySize !== null && companySize <= 50 && overlapModerateOrMore) {
    return "recommended";
  }

  // Probable textual evidence + supporting structural signals = recommended
  if (collaboration.classification === "probable" && (relationship.isDirectRelationship || funcHighOrGood)) {
    return "recommended";
  }

  // --- Possible tier ---

  // Textual probable without strong structural = possible
  if (collaboration.classification === "probable") {
    return "possible";
  }

  // Hierarchical correlation: above + same area + moderate overlap
  if ((hierarchy.classification === "direct" || hierarchy.classification === "close") && overlapModerateOrMore && funcHighOrGood) {
    return "possible";
  }

  // Indirect manager with moderate overlap
  if (relationship.type === "indirect_manager" && overlapModerateOrMore) {
    return "possible";
  }

  // Good functional fit + moderate overlap
  if (funcHighOrGood && overlapModerateOrMore) {
    return "possible";
  }

  // Founder in mid-size company
  if (org.isFounder && companySize !== null && companySize <= 500 && overlapModerateOrMore) {
    return "possible";
  }

  // Same team peer with moderate overlap
  if (relationship.type === "same_team_peer" && overlapModerateOrMore) {
    return "possible";
  }

  // Evidence category A or C (structural hierarchical or professional relationship)
  if ((evCategory === "A" || evCategory === "C") && overlapModerateOrMore) {
    return "possible";
  }

  // Small company context with any overlap
  if (companySize !== null && companySize <= 30 && overlapModerateOrMore) {
    return "possible";
  }

  // Textual possible with good fit
  if (collaboration.classification === "possible" && funcHighOrGood) {
    return "possible";
  }

  return "other";
}

function calculateSortKey(profile: InterpretedProfile): number {
  const { collaboration, relationship, functionalFit, overlap, hierarchy } = profile.interpretations;
  const evCategory = collaboration.evidenceCategory;

  let key = 0;

  // Textual evidence still gets a bonus
  if (collaboration.evidenceTier <= 2) key += 30;
  else if (collaboration.evidenceTier === 3) key += 15;

  // Evidence category contribution (structural pathways)
  const catBonus: Record<string, number> = { A: 25, B: 30, C: 20, D: 10, E: 5, F: 0 };
  key += catBonus[evCategory] ?? 0;

  // Relationship type
  if (relationship.isDirectRelationship) key += 15;
  else if (relationship.type === "indirect_manager") key += 12;
  else if (relationship.type === "founder_executive") key += 10;

  // Functional fit
  if (functionalFit.classification === "high") key += 15;
  else if (functionalFit.classification === "good") key += 10;
  else if (functionalFit.classification === "partial") key += 5;

  // Overlap (up to 15 points)
  const overlapCapped = Math.min(overlap.overlapMonths / 24, 1);
  key += Math.round(overlapCapped * 15);

  return key;
}

function buildJustification(profile: InterpretedProfile): Justification {
  const s = profile.signals;
  const i = profile.interpretations;
  const evCategory = i.collaboration.evidenceCategory;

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
      ? ` Em uma empresa de ~${s.companyContext.companySize} pessoas, é provável que tenham interagido.`
      : "";
    whyFound = `${name} é fundador(a)/sócio(a) da ${company}, empresa onde o candidato trabalhou por ${months} meses.${sizeNote}`;
  } else if (evCategory === "A") {
    whyFound = `${name} atuou como ${role} na ${company}, posição hierarquicamente superior na mesma área funcional do candidato, com ${months} meses de sobreposição. A combinação de senioridade, área e tempo sugere potencial relação de gestão.`;
  } else if (evCategory === "C") {
    whyFound = `${name} trabalhou como ${role} na ${company} durante ${months} meses no mesmo período que o candidato, em função com alta compatibilidade.`;
  } else {
    whyFound = `${name} trabalhou como ${role} na ${company} durante o mesmo período que o candidato (${months} meses de sobreposição).`;
  }

  const supportingSignals: SupportingSignal[] = [];

  // Textual evidence signals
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

  // Hierarchical signal (structural pathway)
  if (s.orgStructure.hierarchyDirection === "above" && s.functionalFit.roleCompatibility !== "unrelated_area") {
    const label = s.orgStructure.referenceSeniority === "executive"
      ? "Posição executiva"
      : "Posição de liderança";
    supportingSignals.push({
      category: "correlacao_hierarquica",
      description: `${label} na cadeia de comando da área do candidato`,
      strength: s.functionalFit.roleCompatibility === "direct_leadership" ? "strong" : "moderate",
      source: "inferred",
    });
  }

  // Functional compatibility signal
  if (i.functionalFit.classification === "high" || i.functionalFit.classification === "good") {
    supportingSignals.push({
      category: "compatibilidade_funcional",
      description: `${role} tem ${i.functionalFit.classification === "high" ? "alta" : "boa"} compatibilidade com a função do candidato`,
      strength: i.functionalFit.classification === "high" ? "strong" : "moderate",
      source: "inferred",
    });
  }

  // Temporal overlap signal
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

  // Company density signal
  if (i.intensity.densityEffect === "amplifies") {
    supportingSignals.push({
      category: "contexto_empresa",
      description: `Empresa de ~${s.companyContext.companySize} pessoas: alta probabilidade de convivência direta`,
      strength: "moderate",
      source: "explicit",
    });
  }

  // Founder signal
  if (s.orgStructure.isFounder) {
    supportingSignals.push({
      category: "estrutura_organizacional",
      description: "Fundador(a)/Sócio(a) da empresa",
      strength: "strong",
      source: "explicit",
    });
  }

  // Evidence quality: separate facts from inferences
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
    explicit.push("Identificado(a) como fundador(a)/sócio(a) pelo título no LinkedIn");
  }
  if (s.companyContext.companySize !== null) {
    explicit.push(`Tamanho da empresa: ~${s.companyContext.companySize} pessoas`);
  }

  // Inferred signals (clearly marked as inferences)
  if (i.relationship.type === "direct_manager" || i.relationship.type === "indirect_manager") {
    inferred.push("Possível relação de gestão inferida dos títulos dos cargos (não confirmada)");
  }
  if (i.functionalFit.classification === "high" || i.functionalFit.classification === "good") {
    inferred.push("Compatibilidade funcional inferida da classificação dos cargos");
  }
  if (evCategory === "A" && i.collaboration.evidenceTier > 2) {
    inferred.push("Correlação hierárquica sugere potencial relação de gestão, sem confirmação textual");
  }

  const limitations: string[] = [];

  if (i.collaboration.evidenceTier > 2) {
    limitations.push("Sem evidência textual de trabalho conjunto direto");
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

  return { whyFound, supportingSignals, evidenceQuality: { explicit, inferred }, limitations };
}

function calculateDimensions(profile: InterpretedProfile): DimensionScores {
  const i = profile.interpretations;
  const s = profile.signals;
  const evCategory = i.collaboration.evidenceCategory;

  // potentialQuality: overlap + functionalFit + hierarchy + density
  let pq = 0;
  const overlapMap: Record<string, number> = { extensive: 30, substantial: 25, moderate: 18, minimal: 8, insufficient: 0 };
  pq += overlapMap[i.overlap.classification] ?? 0;
  const fitMap: Record<string, number> = { high: 30, good: 22, partial: 12, low: 5, unknown: 0, insufficient_data: 0 };
  pq += fitMap[i.functionalFit.classification] ?? 0;
  const hierMap: Record<string, number> = { direct: 25, close: 18, peer: 12, distant: 5 };
  pq += hierMap[i.hierarchy.classification] ?? 0;
  if (i.density.applied && i.density.modifier > 1.0) pq += Math.round((i.density.modifier - 1.0) * 60);
  pq = Math.min(pq, 100);

  // evidenceStrength: textual evidence + structural evidence category + collaboration
  let es = 0;

  // Textual evidence contribution
  const tierMap: Record<number, number> = { 1: 35, 2: 28, 3: 15, 4: 0 };
  es += tierMap[i.collaboration.evidenceTier] ?? 0;
  if (i.collaboration.hasBidirectional) es += 15;
  es += Math.min(i.collaboration.independentSources * 8, 16);

  // Structural evidence category contribution
  const catMap: Record<string, number> = { A: 30, B: 35, C: 22, D: 12, E: 5, F: 0 };
  es += catMap[evCategory] ?? 0;

  // Collaboration classification bonus
  const collabMap: Record<string, number> = { confirmed: 10, strong: 8, probable: 5, possible: 3, not_found: 0 };
  es += collabMap[i.collaboration.classification] ?? 0;

  es = Math.min(es, 100);

  // assessmentConfidence: reliability + data completeness
  let ac = 0;
  const relMap: Record<string, number> = { high: 30, good: 22, moderate: 15, low: 5 };
  ac += relMap[i.reliability.classification] ?? 0;
  if (s.dataQuality.hasCompleteDates) ac += 20;
  if (s.dataQuality.hasDescriptions) ac += 12;
  if (s.companyContext.companySize !== null) ac += 10;
  if (i.overlap.overlapMonths > 0) ac += 10;
  if (i.functionalFit.classification !== "insufficient_data" && i.functionalFit.classification !== "unknown") ac += 10;
  if (evCategory <= "C") ac += 8;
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
