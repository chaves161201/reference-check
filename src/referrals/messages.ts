import type { CreateReferralResult } from "./create";

type Reason = Extract<CreateReferralResult, { ok: false }>["reason"];

export const REFERRAL_ERRORS: Record<Reason, string> = {
  self: "Você não pode indicar a si mesmo.",
  text_too_short: "Conte um pouco mais. O texto precisa ter pelo menos 140 caracteres.",
  duplicate: "Você já indicou essa pessoa. Dá pra editar a indicação no seu perfil.",
  current_coworker:
    "Vocês trabalham hoje na mesma empresa. Pra proteger a confiança, quem trabalha junto não indica. Quando um dos dois sair, dá pra indicar.",
  ambiguous_company:
    "Não conseguimos confirmar onde um de vocês trabalha hoje. Confira se você informou onde trabalha hoje no seu perfil, e se a pessoa foi informada no formulário.",
  not_found: "Não encontramos essa pessoa.",
};
