import { HdwError } from "./hdw-client";

/** Traduz falha do HDW em mensagem útil (e registra a causa no log do servidor). */
export function hdwErrorMessage(e: unknown): string {
  console.error("[hdw]", e instanceof Error ? e.message : e);
  if (!process.env.ANYSITE_API_KEY) return "A chave do HDW não está configurada neste ambiente (ANYSITE_API_KEY).";
  if (e instanceof HdwError) {
    if (e.status === 401 || e.status === 403) return "O HDW recusou a chave (erro " + e.status + "). Confira a ANYSITE_API_KEY.";
    if (e.status === 402 || e.status === 429) return "O HDW está sem créditos ou no limite (erro " + e.status + ").";
    if (e.status === 404) return "Não encontramos esse perfil no LinkedIn. Confira o link.";
    return "O HDW respondeu com erro " + e.status + ". Tente de novo em instantes.";
  }
  return "Não conseguimos falar com o HDW agora. Tente de novo em instantes.";
}
