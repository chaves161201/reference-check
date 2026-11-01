import type { ExperienceEntry } from "./linkedin-types";
import { findSharedCompanyOverlaps, calculateTotalOverlapAtCompany } from "./overlap";
import {
  classifyRoleCompatibility,
  type RoleCompatibility,
  type RelationshipTypeForScoring,
} from "./scoring";
import type { EvidenceResult } from "./evidence";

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
  /\bpartner\b/i,
  /\bs[oó]cio\b/i,
];

const SENIOR_PATTERNS = [
  /\bhead\b/i,
  /\blead\b/i,
  /\bmanager\b/i,
  /\bgerente\b/i,
];

const MID_LEADERSHIP_PATTERNS = [
  /\bcoordenador[a]?\b/i,
  /\bcoordinator\b/i,
  /\bsupervisor[a]?\b/i,
  /\bespecialista\b/i,
  /\bs[eê]nior\b/i,
  /\bsr\.?\b/i,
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

export function isCoordinationLevel(position: string): boolean {
  return MID_LEADERSHIP_PATTERNS.some((p) => p.test(position));
}

function determineRelationshipType(
  _candidateRole: string,
  referenceRole: string,
  candSeniority: SeniorityLevel,
  refSeniority: SeniorityLevel,
  roleCompat: RoleCompatibility,
  hasEvidence: boolean,
  isFounderOrExec: boolean,
): { type: RelationshipType; scoringType: RelationshipTypeForScoring } {
  if (isNonOperationalRole(referenceRole)) {
    return { type: "non_operational", scoringType: "non_operational" };
  }

  if (isFounderOrExec && refSeniority === "executive") {
    const isActualFounder =
      /\b(co-?)?found(er|ador)\b|\bsocio[- ]?fundador\b/i.test(referenceRole);

    if (isActualFounder) {
      if (hasEvidence) {
        return { type: "direct_manager", scoringType: "direct_manager" };
      }
      return { type: "founder_executive", scoringType: "founder_executive" };
    }

    if (hasEvidence || roleCompat === "direct_leadership") {
      return { type: "direct_manager", scoringType: "direct_manager" };
    }
  }

  const isSenior =
    (refSeniority === "executive" || refSeniority === "senior") &&
    (candSeniority === "mid" ||
      candSeniority === "junior" ||
      candSeniority === "unknown");

  if (isSenior) {
    if (roleCompat === "direct_leadership") {
      return { type: "direct_manager", scoringType: "direct_manager" };
    }

    if (
      hasEvidence &&
      (roleCompat === "same_function" || roleCompat === "area_leadership")
    ) {
      return { type: "direct_manager", scoringType: "direct_manager" };
    }

    if (roleCompat === "area_leadership") {
      return { type: "indirect_manager", scoringType: "indirect_manager" };
    }

    if (roleCompat === "same_function") {
      return { type: "indirect_manager", scoringType: "indirect_manager" };
    }

    if (roleCompat === "related_area") {
      return { type: "other_area_peer", scoringType: "other_area_peer" };
    }

    if (roleCompat === "unrelated_area" || roleCompat === "unknown") {
      return { type: "other_area_peer", scoringType: "other_area_peer" };
    }

    return { type: "indirect_manager", scoringType: "indirect_manager" };
  }

  const isJunior =
    (candSeniority === "executive" || candSeniority === "senior") &&
    (refSeniority === "mid" ||
      refSeniority === "junior" ||
      refSeniority === "unknown");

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
  evidence: EvidenceResult | null,
  roleCompat: RoleCompatibility,
): string {
  const parts: string[] = [];

  const typeLabels: Record<RelationshipType, string> = {
    direct_manager: "Gestor direto",
    indirect_manager: "Gestor indireto",
    subordinate: "Subordinado",
    same_team_peer: "Par da mesma equipe",
    other_area_peer: "Colega de outra área",
    founder_executive: "Founder/Executivo",
    non_operational: "Vínculo não operacional",
    no_overlap: "Sem sobreposição temporal",
    insufficient_data: "Dados insuficientes",
  };

  parts.push(`${typeLabels[type]}: "${referenceRole}".`);

  if (overlapMonths > 0) {
    parts.push(`Sobreposição de ${overlapMonths} meses.`);
  }

  if (roleCompat !== "unknown" && roleCompat !== "unrelated_area") {
    const compatLabels: Record<RoleCompatibility, string> = {
      same_function: "Mesma função",
      direct_leadership: "Liderança direta da função",
      area_leadership: "Liderança da área",
      related_area: "Área correlata",
      unrelated_area: "Área sem relação clara",
      unknown: "",
    };
    parts.push(`Compatibilidade: ${compatLabels[roleCompat]}.`);
  }

  if (evidence && evidence.tier <= 2) {
    parts.push(`Evidência (Tier ${evidence.tier}): ${evidence.reasoning}`);
  } else if (
    type !== "non_operational" &&
    type !== "no_overlap" &&
    type !== "insufficient_data"
  ) {
    parts.push("Relação inferida, não confirmada por evidência direta.");
  }

  return parts.join(" ");
}

export function assessRelationship(
  candidateExperience: ExperienceEntry[],
  referenceExperience: ExperienceEntry[],
  targetCompanyUrn: string,
  evidence?: EvidenceResult,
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
      reasoning:
        "Referência não tem experiência registrada na empresa-alvo.",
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

  const hasEvidence = evidence ? evidence.tier <= 2 : false;
  const evidenceSource =
    evidence && evidence.items.length > 0
      ? evidence.items[0].source
      : null;

  if (operationalOverlaps.length > 0) {
    const best = operationalOverlaps[0];
    const refSeniority = classifySeniority(best.referenceRole);
    const candSeniority = classifySeniority(best.candidateRole);
    const roleCompat = classifyRoleCompatibility(
      best.candidateRole,
      best.referenceRole,
    );

    const isFounderOrExec = EXECUTIVE_PATTERNS.some((p) =>
      p.test(best.referenceRole),
    );

    const { type, scoringType } = determineRelationshipType(
      best.candidateRole,
      best.referenceRole,
      candSeniority,
      refSeniority,
      roleCompat,
      hasEvidence,
      isFounderOrExec,
    );

    const latestEnd =
      refAtCompany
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
      confirmed: hasEvidence,
      evidenceSource,
      reasoning: buildReasoning(
        type,
        best.referenceRole,
        totalOverlap,
        evidence ?? null,
        roleCompat,
      ),
    };
  }

  const hasNonOperational = refAtCompany.some((e) =>
    isNonOperationalRole(e.position),
  );

  if (hasNonOperational) {
    const nonOpRole = refAtCompany.find((e) =>
      isNonOperationalRole(e.position),
    )!;
    const candAtCompany = candidateExperience.filter(
      (e) => e.company.urn === targetCompanyUrn,
    );
    const candRole = candAtCompany[0]?.position ?? null;
    const candSeniority = candRole
      ? classifySeniority(candRole)
      : ("unknown" as SeniorityLevel);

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
      reasoning: `Vínculo não operacional: "${nonOpRole.position}" (investidor/advisor/mentor).`,
    };
  }

  const refRole = refAtCompany[0].position;
  const candAtCompany = candidateExperience.filter(
    (e) => e.company.urn === targetCompanyUrn,
  );
  const candRole = candAtCompany[0]?.position ?? null;
  const candSeniority = candRole
    ? classifySeniority(candRole)
    : ("unknown" as SeniorityLevel);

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
    reasoning:
      "Trabalharam na mesma empresa mas em períodos diferentes. Sem evidência de convivência.",
  };
}
