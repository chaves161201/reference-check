import type { ExperienceEntry } from "./linkedin-types";

export const DIRECT_WORK_PATTERNS_PT = [
  /trabalh(?:ei|ou|amos)\s+(?:diretamente|junto[s]?)\s+(?:com|ao\s+lado\s+de)/i,
  /report(?:ei|ava)\s+(?:para|a|diretamente)/i,
  /respondi(?:a)?\s+(?:para|a|diretamente)/i,
  /subordinado[a]?\s+(?:a|ao|à)/i,
  /liderado[a]?\s+por/i,
  /(?:meu|minha)\s+(?:gestor|líder|lider|chefe|supervisor|gerente|head|diretor)[a]?/i,
  /gestor\s+direto/i,
  /fiz\s+parte\s+(?:do\s+time|da\s+equipe)\s+(?:de|do|da)/i,
  /em\s+parceria\s+com/i,
  /ao\s+lado\s+de/i,
  /(?:fui|era|sendo)\s+mentorado[a]?\s+por/i,
  /contratado[a]?\s+por/i,
  /recrutado[a]?\s+por/i,
  /(?:no\s+meu\s+time|na\s+minha\s+equipe)\s+(?:incluía|tinha|inclui)/i,
];

export const DIRECT_WORK_PATTERNS_EN = [
  /worked\s+(?:directly|closely)\s+with/i,
  /report(?:ed|ing)\s+(?:to|directly\s+to)/i,
  /under\s+(?:the\s+)?(?:leadership|supervision|direction|management)\s+of/i,
  /my\s+(?:manager|lead|director|supervisor|boss|head)/i,
  /direct\s+(?:manager|report|supervisor)/i,
  /managed\s+by/i,
  /supervised\s+by/i,
  /hired\s+by/i,
  /recruited\s+by/i,
  /collaborated\s+(?:closely\s+)?with/i,
  /partnered\s+with/i,
  /(?:mentored\s+by|was\s+mentored\s+by)/i,
  /(?:my|our)\s+team\s+(?:included|had)/i,
  /part\s+of\s+(?:the\s+)?team\s+(?:of|led\s+by|managed\s+by)/i,
];

export const JOINT_PARTICIPATION_PATTERNS_PT = [
  /participei\s+(?:do|da|de)\s+(?:projeto|iniciativa|lançamento|lancamento)/i,
  /colaboramos\s+(?:em|no|na|para)/i,
  /junto[s]?\s+com\s+(?:a\s+equipe|o\s+time)/i,
];

export const JOINT_PARTICIPATION_PATTERNS_EN = [
  /participated\s+in\s+(?:the\s+)?(?:project|initiative|launch)/i,
  /(?:we|our\s+team)\s+(?:launched|built|shipped|developed|created)/i,
  /(?:worked|collaborated)\s+on\s+(?:the\s+)?(?:project|initiative)/i,
  /(?:cross-functional|joint)\s+(?:project|team|initiative)/i,
];

export const ALL_DIRECT_PATTERNS = [
  ...DIRECT_WORK_PATTERNS_PT,
  ...DIRECT_WORK_PATTERNS_EN,
];

export const ALL_PARTICIPATION_PATTERNS = [
  ...JOINT_PARTICIPATION_PATTERNS_PT,
  ...JOINT_PARTICIPATION_PATTERNS_EN,
];

export function hasDirectWorkPattern(text: string): boolean {
  return ALL_DIRECT_PATTERNS.some((p) => p.test(text));
}

export function hasParticipationPattern(text: string): boolean {
  return ALL_PARTICIPATION_PATTERNS.some((p) => p.test(text));
}

export function mentionsName(text: string, fullName: string): boolean {
  const words = fullName.split(/\s+/).filter((w) => w.length > 2);
  if (words.length === 0) return false;
  const lower = text.toLowerCase();
  return words.some((w) => {
    const wLower = w.toLowerCase();
    const re = new RegExp(`\\b${wLower.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
    return re.test(lower);
  });
}

export function mentionsRole(text: string, role: string): boolean {
  const roleLower = role.toLowerCase();
  const desc = text.toLowerCase();

  const roleChecks: [string, RegExp][] = [
    ["founder", /fundador|founder/i],
    ["co-founder", /co-?fundador|co-?founder/i],
    ["ceo", /\bceo\b/i],
    ["cto", /\bcto\b/i],
    ["cfo", /\bcfo\b/i],
    ["coo", /\bcoo\b/i],
    ["cmo", /\bcmo\b/i],
    ["director", /\b(?:diretor|director)\b/i],
    ["head", /\bhead\b/i],
    ["manager", /\b(?:gerente|manager)\b/i],
    ["lead", /\blead\b/i],
    ["supervisor", /\bsupervisor\b/i],
    ["coordinator", /\b(?:coordenador|coordinator)\b/i],
  ];

  for (const [keyword, pattern] of roleChecks) {
    if (roleLower.includes(keyword) && pattern.test(desc)) return true;
  }

  return false;
}

export interface TextEvidence {
  text: string;
  hasDirectPattern: boolean;
  hasParticipationPattern: boolean;
  mentionsName: boolean;
  mentionsRole: boolean;
  source: "candidate_description" | "reference_description";
  position: string;
}

export function scanDescriptions(
  candidateExperience: ExperienceEntry[],
  referenceExperience: ExperienceEntry[],
  targetCompanyUrn: string,
  referenceName: string,
  referenceRole: string,
  candidateName: string,
  candidateRole: string,
): TextEvidence[] {
  const results: TextEvidence[] = [];

  const candAtCompany = candidateExperience.filter(
    (e) => e.company.urn === targetCompanyUrn,
  );
  for (const exp of candAtCompany) {
    if (!exp.description) continue;
    results.push({
      text: exp.description,
      hasDirectPattern: hasDirectWorkPattern(exp.description),
      hasParticipationPattern: hasParticipationPattern(exp.description),
      mentionsName: mentionsName(exp.description, referenceName),
      mentionsRole: mentionsRole(exp.description, referenceRole),
      source: "candidate_description",
      position: exp.position,
    });
  }

  const refAtCompany = referenceExperience.filter(
    (e) => e.company.urn === targetCompanyUrn,
  );
  for (const exp of refAtCompany) {
    if (!exp.description) continue;
    results.push({
      text: exp.description,
      hasDirectPattern: hasDirectWorkPattern(exp.description),
      hasParticipationPattern: hasParticipationPattern(exp.description),
      mentionsName: mentionsName(exp.description, candidateName),
      mentionsRole: mentionsRole(exp.description, candidateRole),
      source: "reference_description",
      position: exp.position,
    });
  }

  return results;
}
