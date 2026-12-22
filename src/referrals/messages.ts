import type { CreateReferralResult } from "./create";

type Reason = Extract<CreateReferralResult, { ok: false }>["reason"];

export const REFERRAL_ERRORS: Record<Reason, string> = {
  self: "Você não pode indicar a si mesmo.",
  text_too_short: "Conte um pouco mais. O texto precisa ter pelo menos 140 caracteres.",
  duplicate: "Você já indicou essa pessoa. Dá pra editar a indicação no seu perfil.",
  current_coworker:
    "Vocês trabalham hoje na mesma empresa. Pra proteger a confiança, quem trabalha junto não indica. Quando um dos dois sair, dá pra indicar.",
  ambiguous_company:
    "Não conseguimos confirmar onde um de vocês trabalha hoje. Sincronize seu perfil com o LinkedIn e tente de novo.",
  not_found: "Não encontramos essa pessoa.",
};
