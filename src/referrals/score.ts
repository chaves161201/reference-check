/**
 * Score da indicação (decisão fechada: 70% credibilidade de quem indicou, 30% texto).
 * Pesos da credibilidade: relação 40, taxa de aceite 25, resultado 25, consistência 10.
 * Sem histórico, vale só a relação, com teto. Valores a calibrar com dados reais.
 */
export const WEIGHTS = { credibility: 0.7, text: 0.3 } as const;
export const CRED = { relation: 40, acceptance: 25, outcome: 25, consistency: 10 } as const;
export const NO_HISTORY_CAP = 75;
export const MIN_SAMPLE = 5;

export interface ReferrerStats {
  /** 0 a 100, vem do motor de relação (função, evidência, tempo juntos, hierarquia) */
  relationStrength: number;
  invitesSent: number;
  invitesAccepted: number;
  /** indicados que chegaram a entrevista ou além */
  reachedInterview: number;
  /** 0 a 1, penaliza indicação em massa e texto repetido */
  consistency: number;
}

const clamp = (n: number, lo = 0, hi = 100) => Math.max(lo, Math.min(hi, n));

export function credibilityScore(s: ReferrerStats): number {
  const relation = clamp(s.relationStrength);
  if (s.invitesAccepted < MIN_SAMPLE) {
    return Math.round(Math.min(relation, NO_HISTORY_CAP));
  }
  const acceptance = s.invitesSent ? (s.invitesAccepted / s.invitesSent) * 100 : 0;
  const outcome = (s.reachedInterview / s.invitesAccepted) * 100;
  const consistency = clamp(s.consistency * 100);
  const total =
    (relation * CRED.relation +
      clamp(acceptance) * CRED.acceptance +
      clamp(outcome) * CRED.outcome +
      consistency * CRED.consistency) /
    100;
  return Math.round(clamp(total));
}

export function referralScore(credibility: number, text: number): number {
  return Math.round(clamp(credibility) * WEIGHTS.credibility + clamp(text) * WEIGHTS.text);
}

/** Força do candidato: média ponderada das 3 melhores indicações aceitas (pesos 3, 2, 1). */
export function strength(scores: number[]): number | null {
  const top = [...scores].sort((a, b) => b - a).slice(0, 3);
  if (!top.length) return null;
  const w = [3, 2, 1];
  const sum = top.reduce((acc, v, i) => acc + v * w[i], 0);
  const den = top.reduce((acc, _, i) => acc + w[i], 0);
  return Math.round(sum / den);
}
