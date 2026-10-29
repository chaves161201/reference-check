import type { ExperienceEntry } from "./linkedin-types";
import { findSharedCompanyOverlaps } from "./overlap";

interface DirectEvidenceResult {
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

function findDirectWorkEvidence(
  candidateExperience: ExperienceEntry[],
  referenceExperience: ExperienceEntry[],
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
      const excerpt =
        desc.length > 120 ? desc.slice(0, 120) + "..." : desc;
      return { found: true, source: "candidate_description", excerpt };
    }
  }

  return { found: false, source: null, excerpt: null };
}

export type RelationshipType =
  | "operational_overlap"
  | "possible_leadership"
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
  seniorityLevel: SeniorityLevel;
  overlapMonths: number;
  sharedCompany: string | null;
  candidateRole: string | null;
  referenceRole: string | null;
  confirmed: boolean;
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
      seniorityLevel: "unknown",
      overlapMonths: 0,
      sharedCompany: null,
      candidateRole: null,
      referenceRole: null,
      confirmed: false,
      reasoning: "Referencia nao tem experiencia registrada na empresa-alvo.",
    };
  }

  const allOverlaps = findSharedCompanyOverlaps(
    candidateExperience,
    referenceExperience,
  ).filter((o) => o.companyId === targetCompanyUrn);

  const operationalOverlaps = allOverlaps.filter(
    (o) => !isNonOperationalRole(o.referenceRole),
  );

  if (operationalOverlaps.length > 0) {
    const best = operationalOverlaps[0];
    const seniority = classifySeniority(best.referenceRole);
    const candidateSeniority = classifySeniority(best.candidateRole);

    const isSeniorToCandidate =
      (seniority === "executive" || seniority === "senior") &&
      (candidateSeniority === "mid" ||
        candidateSeniority === "junior" ||
        candidateSeniority === "unknown");

    const evidence = referenceName
      ? findDirectWorkEvidence(
          candidateExperience,
          referenceExperience,
          targetCompanyUrn,
          referenceName,
          best.referenceRole,
        )
      : { found: false, source: null, excerpt: null } as DirectEvidenceResult;

    if (isSeniorToCandidate) {
      if (evidence.found) {
        return {
          type: "possible_leadership",
          seniorityLevel: seniority,
          overlapMonths: best.overlapMonths,
          sharedCompany: best.companyName,
          candidateRole: best.candidateRole,
          referenceRole: best.referenceRole,
          confirmed: true,
          reasoning: `Relacao direta confirmada por declaracao do candidato. Cargo "${best.referenceRole}" com sobreposicao de ${best.overlapMonths} meses. Evidencia: "${evidence.excerpt}"`,
        };
      }

      return {
        type: "possible_leadership",
        seniorityLevel: seniority,
        overlapMonths: best.overlapMonths,
        sharedCompany: best.companyName,
        candidateRole: best.candidateRole,
        referenceRole: best.referenceRole,
        confirmed: false,
        reasoning: `Cargo senior ("${best.referenceRole}") com sobreposicao de ${best.overlapMonths} meses. Possivel lideranca, nao confirmada.`,
      };
    }

    return {
      type: "operational_overlap",
      seniorityLevel: seniority,
      overlapMonths: best.overlapMonths,
      sharedCompany: best.companyName,
      candidateRole: best.candidateRole,
      referenceRole: best.referenceRole,
      confirmed: evidence.found,
      reasoning: evidence.found
        ? `Relacao direta confirmada por declaracao do candidato. Sobreposicao de ${best.overlapMonths} meses. Evidencia: "${evidence.excerpt}"`
        : `Sobreposicao de ${best.overlapMonths} meses na mesma empresa. Relacao profissional inferida, nao confirmada.`,
    };
  }

  const hasNonOperational = refAtCompany.some((e) =>
    isNonOperationalRole(e.position),
  );

  if (hasNonOperational) {
    const nonOpRole = refAtCompany.find((e) =>
      isNonOperationalRole(e.position),
    )!;
    const nonOpOverlaps = allOverlaps.filter((o) =>
      isNonOperationalRole(o.referenceRole),
    );
    const bestNonOp = nonOpOverlaps[0] ?? null;

    return {
      type: "non_operational",
      seniorityLevel: classifySeniority(nonOpRole.position),
      overlapMonths: bestNonOp?.overlapMonths ?? 0,
      sharedCompany: nonOpRole.company.name,
      candidateRole: bestNonOp?.candidateRole ?? null,
      referenceRole: nonOpRole.position,
      confirmed: true,
      reasoning: `Cargo "${nonOpRole.position}" indica vinculo nao operacional (investidor/advisor/mentor).`,
    };
  }

  const refRole = refAtCompany[0].position;
  return {
    type: "no_overlap",
    seniorityLevel: classifySeniority(refRole),
    overlapMonths: 0,
    sharedCompany: refAtCompany[0].company.name,
    candidateRole: null,
    referenceRole: refRole,
    confirmed: false,
    reasoning:
      "Trabalharam na mesma empresa mas em periodos diferentes. Sem evidencia de convivencia.",
  };
}
