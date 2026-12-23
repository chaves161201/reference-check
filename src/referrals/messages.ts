import type { CreateReferralResult } from "./create";

type Reason = Extract<CreateReferralResult, { ok: false }>["reason"];

export const REFERRAL_ERRORS: Record<Reason, string> = {
  self: "Você não pode indicar a si mesmo.",
  text_too_short: "Conte um pouco mais. O texto precisa ter pelo menos 140 caracteres.",
  duplicate: "Você já indicou essa pessoa. Dá pra editar a indicação no seu perfil.",
  current_coworker:
    "Vocês trabalham hoje na mesma empresa. A indicação não vale pra vagas dessa empresa, só pras demais.",
  ambiguous_company:
    "Não conseguimos confirmar onde um de vocês trabalha hoje.",
  not_found: "Não encontramos essa pessoa.",
};
