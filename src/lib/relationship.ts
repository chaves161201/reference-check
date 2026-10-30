import type { ExperienceEntry } from "./linkedin-types";
import { findSharedCompanyOverlaps, calculateTotalOverlapAtCompany } from "./overlap";
import {
  classifyRoleCompatibility,
  type RoleCompatibility,
  type RelationshipTypeForScoring,
  type EvidenceLevel,
} from "./scoring";

export interface DirectEvidenceResult {
  found: boolean;
  source: "candidate_description" | "reference_description" | null;
  excerpt: string | null;
}

const DIRECT_WORK_PATTERNS = [
  /trabalh(?:ei|ou|amos)\s+(?:diretamente|junto)\s+(?:com|ao)/i,
  /report(?:ed|ing)\s+(?:to|directly)/i,
  /worked\s+(?:directly|closely)\s+with/i,
  /under\s+(?:the\s+)?(?:leadership|supervision|direction)\s+of/i,
  /subordinado\s+(?:a|ao|à)/i,
  /liderado\s+por/i,
  /gestor\s+direto/i,
  /meu\s+(?:gestor|líder|chefe|supervisor)/i,
];

export function findDirectWorkEvidence(
  candidateExperience: ExperienceEntry[],
  _referenceExperience: ExperienceEntry[],
  targetCompanyUrn: string,
  referenceName: string,
  referenceRole: string,
): DirectEvidenceResult {
  const candAtCompany = candidateExperience.filter(
    (e) => e.company.urn === targetCompanyUrn,
  );

  for (const exp of candAtCompany) {
    if (!exp.description) continue;
    const desc = exp.description;

    const nameWords = referenceName.split(/\s+/).filter((w) => w.length > 2);
    const mentionsName = nameWords.some((w) =>
      desc.toLowerCase().includes(w.toLowerCase()),
    );

    const roleLower = referenceRole.toLowerCase();
    const mentionsRole =
      (roleLower.includes("founder") && /fundador|founder/i.test(desc)) ||
      (roleLower.includes("ceo") && /\bceo\b/i.test(desc)) ||
      (roleLower.includes("cto") && /\bcto\b/i.test(desc)) ||
      (roleLower.includes("director") && /\b(diretor|director)\b/i.test(desc)) ||
      (roleLower.includes("head") && /\bhead\b/i.test(desc)) ||
      (roleLower.includes("manager") && /\b(gerente|manager)\b/i.test(desc));

    const hasDirectPattern = DIRECT_WORK_PATTERNS.some((p) => p.test(desc));

    if (hasDirectPattern && (mentionsName || mentionsRole)) {
      const excerpt = desc.length > 120 ? desc.slice(0, 120) + "..." : desc;
      return { found: true, source: "candidate_description", excerpt };
    }
  }

  return { found: false, source: null, excerpt: null };
}

export type RelationshipType =
  | "direct_manager"
  | "indirect_manager"
  | "subordinate"
  | "same_team_peer"
  | "other_area_peer"
  | "founder_executive"
  | "non_operational"
  | "no_overlap"
  | "insufficient_data";

export type SeniorityLevel =
  | "executive"
  | "senior"
  | "mid"
  | "junior"
  | "unknown";

export interface RelationshipAssessment {
  type: RelationshipType;
  scoringType: RelationshipTypeForScoring;
  seniorityLevel: SeniorityLevel;
  candidateSeniority: SeniorityLevel;
  overlapMonths: number;
  sharedCompany: string | null;
  candidateRole: string | null;
  referenceRole: string | null;
  referenceEndDate: string | null;
  roleCompatibility: RoleCompatibility;
  confirmed: boolean;
  evidenceSource: "candidate_description" | "reference_description" | null;
  reasoning: string;
}

const NON_OPERATIONAL_PATTERNS = [
  /\binvest(or|idor[ea]?)\b/i,
  /\bangel\b/i,
  /\badvisor[y]?\b/i,
  /\bconselheiro\b/i,
  /\bboard\s*(member|of\s*directors)?\b/i,
  /\bmentor[a]?\b/i,
  /\bconsultant\b/i,
  /\bconsultor[a]?\b/i,
];

const EXECUTIVE_PATTERNS = [
  /\b(ceo|cto|cfo|coo|cmo|cpo|cro)\b/i,
  /\bchief\b/i,
  /\bfounder\b/i,
  /\bco-?founder\b/i,
  /\bpresident[e]?\b/i,
  /\bvice[- ]president[e]?\b/i,
  /\b(vp|svp|evp)\b/i,
  /\bdiretor[a]?\b/i,
  /\bdirector\b/i,
  /\bsocio[- ]?fundador[a]?\b/i,
];

const SENIOR_PATTERNS = [
  /\bhead\b/i,
  /\blead\b/i,
  /\bmanager\b/i,
  /\bgerente\b/i,
  /\bcoordenador[a]?\b/i,
  /\bcoordinator\b/i,
  /\bsupervisor[a]?\b/i,
  /\bs[eê]nior\b/i,
  /\bsr\.?\b/i,
  /\bespecialista\b/i,
];

const JUNIOR_PATTERNS = [
  /\bintern\b/i,
  /\bestagi[aá]ri[oa]\b/i,
  /\bjunior\b/i,
  /\bj[uú]nior\b/i,
  /\bjr\.?\b/i,
  /\btrainee\b/i,
  /\baprendiz\b/i,
  /\bassistente\b/i,
];

export function isNonOperationalRole(position: string): boolean {
  return NON_OPERATIONAL_PATTERNS.some((p) => p.test(position));
}

export function classifySeniority(position: string): SeniorityLevel {
  if (!position) return "unknown";
  if (EXECUTIVE_PATTERNS.some((p) => p.test(position))) return "executive";
  if (SENIOR_PATTERNS.some((p) => p.test(position))) return "senior";
  if (JUNIOR_PATTERNS.some((p) => p.test(position))) return "junior";
  return "mid";
}

function determineRelationshipType(
  candidateRole: string,
  referenceRole: string,
  candSeniority: SeniorityLevel,
  refSeniority: SeniorityLevel,
  roleCompat: RoleCompatibility,
  evidence: DirectEvidenceResult,
  isFounderOrExec: boolean,
): { type: RelationshipType; scoringType: RelationshipTypeForScoring } {
  if (isNonOperationalRole(referenceRole)) {
    return { type: "non_operational", scoringType: "non_operational" };
  }

  if (isFounderOrExec && (refSeniority === "executive")) {
    if (evidence.found || roleCompat === "direct_leadership") {
      return { type: "direct_manager", scoringType: "direct_manager" };
    }
    return { type: "founder_executive", scoringType: "founder_executive" };
  }

  const isSenior =
    (refSeniority === "executive" || refSeniority === "senior") &&
    (candSeniority === "mid" || candSeniority === "junior" || candSeniority === "unknown");

  if (isSenior) {
    if (evidence.found && roleCompat === "direct_leadership") {
      return { type: "direct_manager", scoringType: "direct_manager" };
    }
    if (evidence.found || roleCompat === "direct_leadership") {
      return { type: "direct_manager", scoringType: "direct_manager" };
    }
    if (roleCompat === "area_leadership") {
      return { type: "indirect_manager", scoringType: "indirect_manager" };
    }
    if (roleCompat === "same_function" || roleCompat === "related_area") {
      return { type: "indirect_manager", scoringType: "indirect_manager" };
    }
    return { type: "indirect_manager", scoringType: "indirect_manager" };
  }

  const isJunior =
    (candSeniority === "executive" || candSeniority === "senior") &&
    (refSeniority === "mid" || refSeniority === "junior" || refSeniority === "unknown");

  if (isJunior) {
    return { type: "subordinate", scoringType: "subordinate" };
  }

  if (roleCompat === "same_function" || roleCompat === "direct_leadership") {
    return { type: "same_team_peer", scoringType: "same_team_peer" };
  }

  return { type: "other_area_peer", scoringType: "other_area_peer" };
}

function buildReasoning(
  type: RelationshipType,
  referenceRole: string,
  overlapMonths: number,
  confirmed: boolean,
  evidence: DirectEvidenceResult,
  roleCompat: RoleCompatibility,
): string {
  const parts: string[] = [];

  const typeLabels: Record<RelationshipType, string> = {
    direct_manager: "Gestor direto",
    indirect_manager: "Gestor indireto",
    subordinate: "Subordinado",
    same_team_peer: "Par da mesma equipe",
    other_area_peer: "Colega de outra area",
    founder_executive: "Founder/Executivo",
    non_operational: "Vinculo nao operacional",
    no_overlap: "Sem sobreposicao temporal",
    insufficient_data: "Dados insuficientes",
  };

  parts.push(`${typeLabels[type]}: "${referenceRole}".`);

  if (overlapMonths > 0) {
    parts.push(`Sobreposicao de ${overlapMonths} meses.`);
  }

  if (roleCompat !== "unknown" && roleCompat !== "unrelated_area") {
    const compatLabels: Record<RoleCompatibility, string> = {
      same_function: "Mesma funcao",
      direct_leadership: "Lideranca direta da funcao",
      area_leadership: "Lideranca da area",
      related_area: "Area correlata",
      unrelated_area: "Area sem relacao clara",
      unknown: "",
    };
    parts.push(`Compatibilidade: ${compatLabels[roleCompat]}.`);
  }

  if (confirmed && evidence.found) {
    parts.push(`Evidencia declarada pelo candidato: "${evidence.excerpt}"`);
  } else if (!confirmed && type !== "non_operational" && type !== "no_overlap" && type !== "insufficient_data") {
    parts.push("Relacao inferida, nao confirmada por evidencia direta.");
  }

  return parts.join(" ");
}

export function assessRelationship(
  candidateExperience: ExperienceEntry[],
  referenceExperience: ExperienceEntry[],
  targetCompanyUrn: string,
  referenceName?: string,
): RelationshipAssessment {
  const refAtCompany = referenceExperience.filter(
    (e) => e.company.urn === targetCompanyUrn,
  );

  if (refAtCompany.length === 0) {
    return {
      type: "insufficient_data",
      scoringType: "unidentified",
      seniorityLevel: "unknown",
      candidateSeniority: "unknown",
      overlapMonths: 0,
      sharedCompany: null,
      candidateRole: null,
      referenceRole: null,
      referenceEndDate: null,
      roleCompatibility: "unknown",
      confirmed: false,
      evidenceSource: null,
      reasoning: "Referencia nao tem experiencia registrada na empresa-alvo.",
    };
  }

  const totalOverlap = calculateTotalOverlapAtCompany(
    candidateExperience,
    referenceExperience,
    targetCompanyUrn,
  );

  const allOverlaps = findSharedCompanyOverlaps(
    candidateExperience,
    referenceExperience,
  ).filter((o) => o.companyId === targetCompanyUrn);

  const operationalOverlaps = allOverlaps.filter(
    (o) => !isNonOperationalRole(o.referenceRole),
  );

  if (operationalOverlaps.length > 0) {
    const best = operationalOverlaps[0];
    const refSeniority = classifySeniority(best.referenceRole);
    const candSeniority = classifySeniority(best.candidateRole);
    const roleCompat = classifyRoleCompatibility(best.candidateRole, best.referenceRole);

    const isFounderOrExec = EXECUTIVE_PATTERNS.some((p) => p.test(best.referenceRole));

    const evidence = referenceName
      ? findDirectWorkEvidence(
          candidateExperience,
          referenceExperience,
          targetCompanyUrn,
          referenceName,
          best.referenceRole,
        )
      : ({ found: false, source: null, excerpt: null } as DirectEvidenceResult);

    const { type, scoringType } = determineRelationshipType(
      best.candidateRole,
      best.referenceRole,
      candSeniority,
      refSeniority,
      roleCompat,
      evidence,
      isFounderOrExec,
    );

    const latestEnd = refAtCompany
      .map((e) => e.endDate)
      .filter((d): d is string => d !== null)
      .sort()
      .reverse()[0] ?? null;

    return {
      type,
      scoringType,
      seniorityLevel: refSeniority,
      candidateSeniority: candSeniority,
      overlapMonths: totalOverlap,
      sharedCompany: best.companyName,
      candidateRole: best.candidateRole,
      referenceRole: best.referenceRole,
      referenceEndDate: latestEnd,
      roleCompatibility: roleCompat,
      confirmed: evidence.found,
      evidenceSource: evidence.found ? evidence.source : null,
      reasoning: buildReasoning(type, best.referenceRole, totalOverlap, evidence.found, evidence, roleCompat),
    };
  }

  const hasNonOperational = refAtCompany.some((e) => isNonOperationalRole(e.position));

  if (hasNonOperational) {
    const nonOpRole = refAtCompany.find((e) => isNonOperationalRole(e.position))!;
    const candAtCompany = candidateExperience.filter((e) => e.company.urn === targetCompanyUrn);
    const candRole = candAtCompany[0]?.position ?? null;
    const candSeniority = candRole ? classifySeniority(candRole) : "unknown" as SeniorityLevel;

    return {
      type: "non_operational",
      scoringType: "non_operational",
      seniorityLevel: classifySeniority(nonOpRole.position),
      candidateSeniority: candSeniority,
      overlapMonths: totalOverlap,
      sharedCompany: nonOpRole.company.name,
      candidateRole: candRole,
      referenceRole: nonOpRole.position,
      referenceEndDate: nonOpRole.endDate,
      roleCompatibility: "unknown",
      confirmed: true,
      evidenceSource: null,
      reasoning: `Vinculo nao operacional: "${nonOpRole.position}" (investidor/advisor/mentor).`,
    };
  }

  const refRole = refAtCompany[0].position;
  const candAtCompany = candidateExperience.filter((e) => e.company.urn === targetCompanyUrn);
  const candRole = candAtCompany[0]?.position ?? null;
  const candSeniority = candRole ? classifySeniority(candRole) : "unknown" as SeniorityLevel;

  return {
    type: "no_overlap",
    scoringType: "unidentified",
    seniorityLevel: classifySeniority(refRole),
    candidateSeniority: candSeniority,
    overlapMonths: 0,
    sharedCompany: refAtCompany[0].company.name,
    candidateRole: candRole,
    referenceRole: refRole,
    referenceEndDate: refAtCompany[0].endDate,
    roleCompatibility: "unknown",
    confirmed: false,
    evidenceSource: null,
    reasoning: "Trabalharam na mesma empresa mas em periodos diferentes. Sem evidencia de convivencia.",
  };
}
