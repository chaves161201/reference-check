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
  EvidenceCategory,
} from "./interpretation-types";
import type { RelationshipType, SeniorityLevel } from "../relationship";
import { isCoordinationLevel } from "../relationship";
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
    insufficient: "Menos de 3 meses de sobreposição",
    minimal: `${months} meses de sobreposição (mínima)`,
    moderate: `${months} meses de sobreposição (moderada)`,
    substantial: `${months} meses de sobreposição (substancial)`,
    extensive: `${months} meses de sobreposição (extensa)`,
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
    good: "Boa compatibilidade: contexto próximo, visibilidade do trabalho",
    partial: "Compatibilidade parcial: perspectiva complementar de área relacionada",
    low: "Baixa compatibilidade funcional: perspectiva limitada ao comportamental",
    unknown: "Compatibilidade funcional não determinada",
    insufficient_data: "Informação insuficiente para avaliar compatibilidade funcional",
  };

  return { classification, matrixScore, matchLevel, reasoning: labels[classification] };
}

function classifyEvidenceCategory(signals: CollectedSignals): EvidenceCategory {
  const ev = signals.relationEvidence;
  const org = signals.orgStructure;
  const fit = signals.functionalFit;
  const months = signals.history.totalMonthsAtTarget;

  if (ev.tier <= 2) return "B";

  const hierarchyAbove = org.hierarchyDirection === "above";
  const sameOrRelatedArea = fit.roleCompatibility === "same_function" ||
    fit.roleCompatibility === "direct_leadership" ||
    fit.roleCompatibility === "area_leadership";
  const moderateOverlap = months >= 7;

  if (hierarchyAbove && sameOrRelatedArea && moderateOverlap) return "A";

  const highFit = fit.matrixScore !== null && fit.matrixScore >= 60;
  if (highFit && moderateOverlap) return "C";

  const smallCompany = signals.companyContext.companySize !== null && signals.companyContext.companySize <= 100;
  const relatedArea = fit.roleCompatibility === "related_area";
  if ((smallCompany || relatedArea) && months >= 3) return "D";

  if (months >= 3) return "E";

  return "F";
}

function interpretCollaboration(signals: CollectedSignals): CollaborationInterpretation {
  const ev = signals.relationEvidence;
  const org = signals.orgStructure;
  const fit = signals.functionalFit;
  const months = signals.history.totalMonthsAtTarget;
  const evidenceCategory = classifyEvidenceCategory(signals);

  let classification: CollaborationClassification;

  if (ev.tier === 1 && ev.hasBidirectional) {
    classification = "confirmed";
  } else if (ev.tier === 1) {
    classification = "strong";
  } else if (ev.tier === 2) {
    classification = "probable";
  } else if (ev.tier === 3) {
    classification = "possible";
  } else if (evidenceCategory === "A") {
    classification = "probable";
  } else if (evidenceCategory === "C") {
    classification = "possible";
  } else if (evidenceCategory === "D" && org.isFounder) {
    classification = "possible";
  } else {
    classification = "not_found";
  }

  const reasonParts: string[] = [];
  if (ev.tier <= 2) {
    const labels: Record<string, string> = {
      confirmed: "Colaboração confirmada: ambos descrevem trabalho conjunto",
      strong: "Evidência forte: um confirma trabalho direto com identidade verificada",
      probable: "Evidência provável: indícios fortes com identificação parcial",
    };
    reasonParts.push(labels[classification] ?? "Evidência textual encontrada");
  } else if (evidenceCategory === "A") {
    reasonParts.push("Relação hierárquica identificável: senioridade superior na mesma área com sobreposição significativa");
  } else if (evidenceCategory === "C") {
    reasonParts.push("Relação profissional: compatibilidade funcional e sobreposição temporal indicam trabalho próximo");
  } else if (evidenceCategory === "D") {
    reasonParts.push("Relação contextual: contexto organizacional sugere interação");
  } else if (months >= 3) {
    reasonParts.push("Sem evidência direta de colaboração. Avaliação baseada em contexto organizacional");
  } else {
    reasonParts.push("Sinais insuficientes de colaboração");
  }

  return {
    classification,
    evidenceTier: ev.tier,
    evidenceScore: ev.score,
    hasBidirectional: ev.hasBidirectional,
    independentSources: ev.independentSources,
    evidenceCategory,
    reasoning: reasonParts.join(". "),
  };
}

function interpretRelationship(signals: CollectedSignals): RelationshipInterpretation {
  const org = signals.orgStructure;
  const compat = signals.functionalFit.roleCompatibility;
  const hasTextualEvidence = signals.relationEvidence.tier <= 2;
  const refRole = signals.history.experiencesAtTarget[0]?.position ?? "";
  const candRole = signals.history.experiencesAtTarget.length > 0
    ? (signals.functionalFit.candidateArea ? "" : "")
    : "";

  if (org.isNonOperational) {
    return {
      type: "non_operational",
      scoringType: "non_operational",
      candidateSeniority: org.candidateSeniority,
      referenceSeniority: org.referenceSeniority,
      roleCompatibility: compat,
      isDirectRelationship: false,
      reasoning: `Vínculo não operacional: "${refRole}"`,
    };
  }

  let type: RelationshipType;
  let scoringType: RelationshipTypeForScoring;
  let isDirectRelationship = false;

  const isExecutive = org.referenceSeniority === "executive";
  const isRefSenior = org.referenceSeniority === "senior";
  const isCandMidOrBelow = org.candidateSeniority === "mid" || org.candidateSeniority === "junior" || org.candidateSeniority === "unknown";
  const sameOrRelatedFunction = compat === "same_function" || compat === "area_leadership" || compat === "direct_leadership";

  if (isExecutive && org.isFounder) {
    if (hasTextualEvidence) {
      type = "direct_manager";
      scoringType = "direct_manager";
      isDirectRelationship = true;
    } else {
      type = "founder_executive";
      scoringType = "founder_executive";
    }
  } else if (isExecutive && (hasTextualEvidence || compat === "direct_leadership")) {
    type = "direct_manager";
    scoringType = "direct_manager";
    isDirectRelationship = true;
  } else if (isExecutive && sameOrRelatedFunction) {
    type = "indirect_manager";
    scoringType = "indirect_manager";
  } else if ((isExecutive || isRefSenior) && isCandMidOrBelow) {
    if (compat === "direct_leadership") {
      type = "direct_manager";
      scoringType = "direct_manager";
      isDirectRelationship = true;
    } else if (hasTextualEvidence && sameOrRelatedFunction) {
      type = "direct_manager";
      scoringType = "direct_manager";
      isDirectRelationship = true;
    } else if (compat === "area_leadership" || compat === "same_function") {
      type = "indirect_manager";
      scoringType = "indirect_manager";
    } else if (compat === "related_area") {
      type = "other_area_peer";
      scoringType = "other_area_peer";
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
    } else if (compat === "area_leadership") {
      type = "same_team_peer";
      scoringType = "same_team_peer";
    } else {
      type = "other_area_peer";
      scoringType = "other_area_peer";
    }
  }

  const typeLabels: Record<RelationshipType, string> = {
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
    direct: "Relação hierárquica direta (gestor/subordinado)",
    close: "Proximidade hierárquica (1 nível de diferença)",
    peer: "Mesmo nível hierárquico",
    distant: "Distância hierárquica significativa (2+ níveis)",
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
  const densityInfo = calculateDensityModifier(signals.companyContext.companySize);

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
  const info = calculateDensityModifier(signals.companyContext.companySize);

  let reasoning: string;
  if (!info.applied) {
    reasoning = info.companySize === null
      ? "Tamanho da empresa desconhecido, modificador não aplicado"
      : "Tamanho da empresa inválido";
  } else if (info.modifier > 1.0) {
    reasoning = `Empresa pequena (~${info.companySize} pessoas): maior probabilidade de convivência`;
  } else if (info.modifier < 1.0) {
    reasoning = `Empresa grande (~${info.companySize} pessoas): menor probabilidade de convivência`;
  } else {
    reasoning = "Tamanho médio: probabilidade neutra";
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
    return { yearsSinceDeparture: null, classification: "unknown", reasoning: "Data de saída desconhecida" };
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
    recent: `Saiu há menos de 1 ano (${rounded} anos)`,
    moderate: `Saiu há ${rounded} anos (memórias razoáveis)`,
    distant: `Saiu há ${rounded} anos (memórias menos confiáveis)`,
    very_distant: `Saiu há ${rounded} anos (valor reduzido como referência)`,
    unknown: "Data de saída desconhecida",
  };

  return { yearsSinceDeparture: rounded, classification, reasoning: labels[classification] };
}

function interpretReliability(signals: CollectedSignals, collabInterp: CollaborationInterpretation): ReliabilityInterpretation {
  const factors: string[] = [];
  let classification: ReliabilityClassification;

  if (collabInterp.hasBidirectional && signals.dataQuality.hasDescriptions) {
    classification = "high";
    factors.push("Evidência bidirecional confirmada");
    factors.push("Descrições de experiência disponíveis");
  } else if (collabInterp.evidenceTier <= 2 && signals.dataQuality.hasCompleteDates) {
    classification = "good";
    factors.push(`Evidência Tier ${collabInterp.evidenceTier}`);
    factors.push("Datas de experiência completas");
  } else if (collabInterp.evidenceCategory === "A" || collabInterp.evidenceCategory === "B") {
    classification = "good";
    factors.push(`Categoria de evidência ${collabInterp.evidenceCategory}`);
    if (signals.dataQuality.hasCompleteDates) factors.push("Datas de experiência completas");
  } else if (collabInterp.evidenceCategory === "C") {
    classification = "moderate";
    factors.push("Relação profissional identificada por compatibilidade funcional e temporal");
    if (signals.dataQuality.hasCompleteDates) factors.push("Datas completas");
  } else if (collabInterp.evidenceCategory === "D") {
    classification = "moderate";
    factors.push("Relação contextual: contexto organizacional");
    if (!signals.dataQuality.hasDescriptions) factors.push("Sem descrições de experiência");
  } else if (collabInterp.evidenceTier === 3) {
    classification = "moderate";
    factors.push("Evidência indireta (Tier 3)");
    if (!signals.dataQuality.hasDescriptions) factors.push("Sem descrições de experiência");
  } else {
    classification = "low";
    factors.push("Sinais limitados de relacionamento profissional");
    if (!signals.dataQuality.hasDescriptions) factors.push("Sem descrições de experiência");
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
  functionalFitInterp: FunctionalFitInterpretation,
  collaborationInterp: CollaborationInterpretation,
  signals: CollectedSignals,
): EligibilityInterpretation {
  if (overlapInterp.isEliminatory) {
    return {
      eligible: false,
      exclusionReason: `Sobreposição insuficiente: ${overlapInterp.overlapMonths} meses (mínimo 3)`,
      exclusionRule: "R2",
    };
  }

  if (signals.history.totalMonthsAtTarget === 0 && !signals.orgStructure.isNonOperational) {
    return {
      eligible: false,
      exclusionReason: "Sem sobreposição temporal na empresa-alvo",
      exclusionRule: "R2",
    };
  }

  if (signals.history.experiencesAtTarget.length === 0) {
    return {
      eligible: false,
      exclusionReason: "Referência sem experiência registrada na empresa-alvo",
      exclusionRule: "R3",
    };
  }

  const weakEvidence = collaborationInterp.evidenceTier >= 3;
  const unknownFunction = functionalFitInterp.classification === "insufficient_data";
  const minimalOverlap = overlapInterp.classification === "minimal";
  const notFounder = !signals.orgStructure.isFounder;

  if (weakEvidence && unknownFunction && minimalOverlap && notFounder) {
    return {
      eligible: false,
      exclusionReason: "Qualidade insuficiente: sem evidência forte, função não reconhecida e sobreposição mínima",
      exclusionRule: "R4",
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
  const eligibility = interpretEligibility(overlap, functionalFit, collaboration, signals);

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
