import type { CollectedSignals } from "../signals/signal-types";
import type {
  InterpretedProfile,
  Interpretations,
  OverlapInterpretation,
  FunctionalFitInterpretation,
  CollaborationInterpretation,
  RelationshipInterpretation,
  HierarchyInterpretation,
  IntensityInterpretation,
  DensityInterpretation,
  RecencyInterpretation,
  ReliabilityInterpretation,
  EligibilityInterpretation,
  OverlapClassification,
  FunctionalFitClassification,
  CollaborationClassification,
  HierarchyClassification,
  IntensityClassification,
  DensityEffect,
  RecencyClassification,
  ReliabilityClassification,
} from "./interpretation-types";
import type { RelationshipType, SeniorityLevel } from "../relationship";
import type { RelationshipTypeForScoring, RoleCompatibility } from "../scoring";
import { calculateDensityModifier } from "../density";

function interpretOverlap(signals: CollectedSignals): OverlapInterpretation {
  const months = signals.history.totalMonthsAtTarget;
  let classification: OverlapClassification;
  if (months < 3) classification = "insufficient";
  else if (months <= 6) classification = "minimal";
  else if (months <= 12) classification = "moderate";
  else if (months <= 24) classification = "substantial";
  else classification = "extensive";

  const isEliminatory = months < 3 && !signals.orgStructure.isNonOperational;

  const labels: Record<OverlapClassification, string> = {
    insufficient: "Menos de 3 meses de sobreposicao",
    minimal: `${months} meses de sobreposicao (minima)`,
    moderate: `${months} meses de sobreposicao (moderada)`,
    substantial: `${months} meses de sobreposicao (substancial)`,
    extensive: `${months} meses de sobreposicao (extensa)`,
  };

  return { overlapMonths: months, classification, isEliminatory, reasoning: labels[classification] };
}

function interpretFunctionalFit(signals: CollectedSignals): FunctionalFitInterpretation {
  const { matrixScore, matchLevel, roleCompatibility } = signals.functionalFit;

  let classification: FunctionalFitClassification;
  if (matrixScore === null) {
    classification = "insufficient_data";
  } else if (roleCompatibility === "direct_leadership") {
    classification = "high";
  } else if (matrixScore >= 80) {
    classification = "high";
  } else if (matrixScore >= 60) {
    classification = "good";
  } else if (matrixScore >= 40) {
    classification = "partial";
  } else {
    classification = "low";
  }

  const labels: Record<FunctionalFitClassification, string> = {
    high: "Alta compatibilidade funcional: pode avaliar o trabalho do candidato com propriedade",
    good: "Boa compatibilidade: contexto proximo, visibilidade do trabalho",
    partial: "Compatibilidade parcial: perspectiva complementar de area relacionada",
    low: "Baixa compatibilidade funcional: perspectiva limitada ao comportamental",
    unknown: "Compatibilidade funcional nao determinada",
    insufficient_data: "Informacao insuficiente para avaliar compatibilidade funcional",
  };

  return { classification, matrixScore, matchLevel, reasoning: labels[classification] };
}

function interpretCollaboration(signals: CollectedSignals): CollaborationInterpretation {
  const ev = signals.relationEvidence;
  let classification: CollaborationClassification;

  if (ev.tier === 1 && ev.hasBidirectional) classification = "confirmed";
  else if (ev.tier === 1) classification = "strong";
  else if (ev.tier === 2) classification = "probable";
  else if (ev.tier === 3) classification = "possible";
  else classification = "not_found";

  const labels: Record<CollaborationClassification, string> = {
    confirmed: "Colaboracao confirmada: ambos descrevem trabalho conjunto",
    strong: "Evidencia forte: um confirma trabalho direto com identidade verificada",
    probable: "Evidencia provavel: indicios fortes com identificacao parcial",
    possible: "Evidencia possivel: indicios indiretos encontrados",
    not_found: "Sem evidencia textual de colaboracao direta",
  };

  return {
    classification,
    evidenceTier: ev.tier,
    evidenceScore: ev.score,
    hasBidirectional: ev.hasBidirectional,
    independentSources: ev.independentSources,
    reasoning: labels[classification],
  };
}

function interpretRelationship(signals: CollectedSignals): RelationshipInterpretation {
  const org = signals.orgStructure;
  const compat = signals.functionalFit.roleCompatibility;
  const hasEvidence = signals.relationEvidence.tier <= 2;
  const refRole = signals.history.experiencesAtTarget[0]?.position ?? "";

  if (org.isNonOperational) {
    return {
      type: "non_operational",
      scoringType: "non_operational",
      candidateSeniority: org.candidateSeniority,
      referenceSeniority: org.referenceSeniority,
      roleCompatibility: compat,
      isDirectRelationship: false,
      reasoning: `Vinculo nao operacional: "${refRole}"`,
    };
  }

  let type: RelationshipType;
  let scoringType: RelationshipTypeForScoring;
  let isDirectRelationship = false;

  const isExecutive = org.referenceSeniority === "executive";

  if (isExecutive && org.isFounder) {
    if (hasEvidence) {
      type = "direct_manager";
      scoringType = "direct_manager";
      isDirectRelationship = true;
    } else {
      type = "founder_executive";
      scoringType = "founder_executive";
    }
  } else if (isExecutive && (hasEvidence || compat === "direct_leadership")) {
    type = "direct_manager";
    scoringType = "direct_manager";
    isDirectRelationship = true;
  } else {
    const isSenior = (org.referenceSeniority === "executive" || org.referenceSeniority === "senior") &&
      (org.candidateSeniority === "mid" || org.candidateSeniority === "junior" || org.candidateSeniority === "unknown");

    if (isSenior) {
      if (compat === "direct_leadership") {
        type = "direct_manager";
        scoringType = "direct_manager";
        isDirectRelationship = true;
      } else if (hasEvidence && (compat === "same_function" || compat === "area_leadership")) {
        type = "direct_manager";
        scoringType = "direct_manager";
        isDirectRelationship = true;
      } else if (compat === "area_leadership" || compat === "same_function") {
        type = "indirect_manager";
        scoringType = "indirect_manager";
      } else {
        type = "other_area_peer";
        scoringType = "other_area_peer";
      }
    } else {
      const isJunior = (org.candidateSeniority === "executive" || org.candidateSeniority === "senior") &&
        (org.referenceSeniority === "mid" || org.referenceSeniority === "junior" || org.referenceSeniority === "unknown");

      if (isJunior) {
        type = "subordinate";
        scoringType = "subordinate";
        isDirectRelationship = true;
      } else if (compat === "same_function" || compat === "direct_leadership") {
        type = "same_team_peer";
        scoringType = "same_team_peer";
      } else {
        type = "other_area_peer";
        scoringType = "other_area_peer";
      }
    }
  }

  const typeLabels: Record<RelationshipType, string> = {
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

  return {
    type,
    scoringType,
    candidateSeniority: org.candidateSeniority,
    referenceSeniority: org.referenceSeniority,
    roleCompatibility: compat,
    isDirectRelationship,
    reasoning: `${typeLabels[type]}: "${refRole}"`,
  };
}

function interpretHierarchy(signals: CollectedSignals, relInterp: RelationshipInterpretation): HierarchyInterpretation {
  let classification: HierarchyClassification;

  if (relInterp.isDirectRelationship) {
    classification = "direct";
  } else if (signals.orgStructure.hierarchyDiff <= 1) {
    classification = signals.orgStructure.hierarchyDiff === 0 ? "peer" : "close";
  } else {
    classification = "distant";
  }

  const labels: Record<HierarchyClassification, string> = {
    direct: "Relacao hierarquica direta (gestor/subordinado)",
    close: "Proximidade hierarquica (1 nivel de diferenca)",
    peer: "Mesmo nivel hierarquico",
    distant: "Distancia hierarquica significativa (2+ niveis)",
  };

  return {
    classification,
    hierarchyDiff: signals.orgStructure.hierarchyDiff,
    direction: signals.orgStructure.hierarchyDirection,
    reasoning: labels[classification],
  };
}

function interpretIntensity(
  signals: CollectedSignals,
  overlapInterp: OverlapInterpretation,
  functionalInterp: FunctionalFitInterpretation,
): IntensityInterpretation {
  const densityInfo = calculateDensityModifier(signals.companyContext.companySize, signals.relationEvidence.tier);

  let densityEffect: DensityEffect = "neutral";
  if (densityInfo.applied) {
    densityEffect = densityInfo.modifier > 1.0 ? "amplifies" : densityInfo.modifier < 1.0 ? "diminishes" : "neutral";
  }

  const funcHigh = functionalInterp.classification === "high" || functionalInterp.classification === "good";
  const overlapLong = overlapInterp.classification === "substantial" || overlapInterp.classification === "extensive";
  const overlapMod = overlapInterp.classification === "moderate";

  let classification: IntensityClassification;
  if (overlapLong && funcHigh) classification = "intense";
  else if ((overlapMod || overlapLong) && funcHigh) classification = "regular";
  else if (overlapLong && !funcHigh) classification = "occasional";
  else if (overlapMod) classification = "occasional";
  else classification = "sporadic";

  if (densityEffect === "amplifies" && classification !== "intense") {
    const levels: IntensityClassification[] = ["sporadic", "occasional", "regular", "intense"];
    const idx = levels.indexOf(classification);
    if (idx < levels.length - 1) classification = levels[idx + 1];
  } else if (densityEffect === "diminishes" && classification !== "sporadic") {
    const levels: IntensityClassification[] = ["sporadic", "occasional", "regular", "intense"];
    const idx = levels.indexOf(classification);
    if (idx > 0) classification = levels[idx - 1];
  }

  return {
    classification,
    overlapMonths: signals.history.totalMonthsAtTarget,
    companySize: signals.companyContext.companySize,
    densityEffect,
    densityModifier: densityInfo.modifier,
    reasoning: `Intensidade ${classification}${densityEffect !== "neutral" ? ` (densidade ${densityEffect === "amplifies" ? "amplifica" : "reduz"})` : ""}`,
  };
}

function interpretDensity(signals: CollectedSignals): DensityInterpretation {
  const info = calculateDensityModifier(signals.companyContext.companySize, signals.relationEvidence.tier);

  let reasoning: string;
  if (!info.applied) {
    reasoning = info.companySize === null
      ? "Tamanho da empresa desconhecido, modificador nao aplicado"
      : info.companySize <= 0
        ? "Tamanho da empresa invalido"
        : "Tier 4 (sem evidencia): modificador de densidade nao aplicado";
  } else if (info.modifier > 1.0) {
    reasoning = `Empresa pequena (~${info.companySize} pessoas): maior probabilidade de convivencia`;
  } else if (info.modifier < 1.0) {
    reasoning = `Empresa grande (~${info.companySize} pessoas): menor probabilidade de convivencia`;
  } else {
    reasoning = "Tamanho medio: probabilidade neutra";
  }

  return { companySize: info.companySize, modifier: info.modifier, applied: info.applied, reasoning };
}

function interpretRecency(signals: CollectedSignals): RecencyInterpretation {
  const exps = signals.history.experiencesAtTarget;
  const endDates = exps.map((e) => e.endDate).filter((d): d is string => d !== null);

  if (endDates.length === 0) {
    const hasCurrentAtTarget = exps.some((e) => e.endDate === null);
    if (hasCurrentAtTarget) {
      return { yearsSinceDeparture: 0, classification: "recent", reasoning: "Ainda na empresa" };
    }
    return { yearsSinceDeparture: null, classification: "unknown", reasoning: "Data de saida desconhecida" };
  }

  const latest = endDates.sort().reverse()[0];
  const [yearStr, monthStr] = latest.split("-");
  const endDate = new Date(parseInt(yearStr), parseInt(monthStr) - 1);
  const now = new Date();
  const years = (now.getTime() - endDate.getTime()) / (365.25 * 24 * 60 * 60 * 1000);
  const rounded = Math.round(years * 10) / 10;

  let classification: RecencyClassification;
  if (years < 1) classification = "recent";
  else if (years < 3) classification = "moderate";
  else if (years < 5) classification = "distant";
  else classification = "very_distant";

  const labels: Record<RecencyClassification, string> = {
    recent: `Saiu ha menos de 1 ano (${rounded} anos)`,
    moderate: `Saiu ha ${rounded} anos (memorias razoaveis)`,
    distant: `Saiu ha ${rounded} anos (memorias menos confiaveis)`,
    very_distant: `Saiu ha ${rounded} anos (valor reduzido como referencia)`,
    unknown: "Data de saida desconhecida",
  };

  return { yearsSinceDeparture: rounded, classification, reasoning: labels[classification] };
}

function interpretReliability(signals: CollectedSignals, collabInterp: CollaborationInterpretation): ReliabilityInterpretation {
  const factors: string[] = [];
  let classification: ReliabilityClassification;

  if (collabInterp.hasBidirectional && signals.dataQuality.hasDescriptions) {
    classification = "high";
    factors.push("Evidencia bidirecional confirmada");
    factors.push("Descricoes de experiencia disponiveis");
  } else if (collabInterp.evidenceTier <= 2 && signals.dataQuality.hasCompleteDates) {
    classification = "good";
    factors.push(`Evidencia Tier ${collabInterp.evidenceTier}`);
    factors.push("Datas de experiencia completas");
  } else if (collabInterp.evidenceTier === 3) {
    classification = "moderate";
    factors.push("Evidencia indireta (Tier 3)");
    if (!signals.dataQuality.hasDescriptions) factors.push("Sem descricoes de experiencia");
  } else {
    classification = "low";
    factors.push("Sem evidencia textual (Tier 4)");
    if (!signals.dataQuality.hasDescriptions) factors.push("Sem descricoes de experiencia");
    if (!signals.dataQuality.hasCompleteDates) factors.push("Datas incompletas");
  }

  return {
    classification,
    factors,
    reasoning: `Confiabilidade ${classification}: ${factors.join("; ")}`,
  };
}

function interpretEligibility(
  overlapInterp: OverlapInterpretation,
  signals: CollectedSignals,
): EligibilityInterpretation {
  if (overlapInterp.isEliminatory) {
    return {
      eligible: false,
      exclusionReason: `Sobreposicao insuficiente: ${overlapInterp.overlapMonths} meses (minimo 3)`,
      exclusionRule: "R2",
    };
  }

  if (signals.history.totalMonthsAtTarget === 0 && !signals.orgStructure.isNonOperational) {
    return {
      eligible: false,
      exclusionReason: "Sem sobreposicao temporal na empresa-alvo",
      exclusionRule: "R2",
    };
  }

  return { eligible: true, exclusionReason: null, exclusionRule: null };
}

export function interpretSignals(signals: CollectedSignals): InterpretedProfile {
  const overlap = interpretOverlap(signals);
  const functionalFit = interpretFunctionalFit(signals);
  const collaboration = interpretCollaboration(signals);
  const relationship = interpretRelationship(signals);
  const hierarchy = interpretHierarchy(signals, relationship);
  const intensity = interpretIntensity(signals, overlap, functionalFit);
  const density = interpretDensity(signals);
  const recency = interpretRecency(signals);
  const reliability = interpretReliability(signals, collaboration);
  const eligibility = interpretEligibility(overlap, signals);

  return {
    signals,
    interpretations: {
      overlap,
      functionalFit,
      collaboration,
      relationship,
      hierarchy,
      intensity,
      density,
      recency,
      reliability,
      eligibility,
    },
  };
}
