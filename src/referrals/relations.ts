/**
 * Relações entre quem indica e quem é indicado. O texto gravado na indicação é o rótulo
 * do indicador; indicações antigas guardam os rótulos de antes, por isso o mapa de legado.
 */
export const RELATION_OPTIONS = [
  { key: "manager", asIndicator: "Fui gestor(a) da pessoa", asRecipient: "Foi seu gestor(a)", legacy: ["Fui gestor(a) dele(a)"] },
  { key: "report", asIndicator: "Fui liderado(a) pela pessoa", asRecipient: "Foi seu liderado(a)", legacy: ["Ele(a) foi meu gestor(a)"] },
  { key: "same_team", asIndicator: "Colegas no mesmo time", asRecipient: "Colegas no mesmo time", legacy: [] },
  { key: "other_area", asIndicator: "Colegas de áreas diferentes, na mesma empresa", asRecipient: "Colegas de áreas diferentes", legacy: ["Colegas de outra área, na mesma empresa"] },
  { key: "mentoring", asIndicator: "Mentoria entre nós", asRecipient: "Mentoria", legacy: ["Mentoria"] },
  { key: "cofounders", asIndicator: "Sócios ou cofundadores", asRecipient: "Sócios ou cofundadores", legacy: [] },
  { key: "client_vendor", asIndicator: "Cliente e fornecedor", asRecipient: "Cliente e fornecedor", legacy: ["Cliente ou fornecedor"] },
] as const;

export const RELATIONS = RELATION_OPTIONS.map((o) => o.asIndicator);

/** Chave da relação a partir do texto gravado ("Rótulo · Empresa · ..."). Nulo se não reconhecer. */
export function relationKey(relation: string): string | null {
  const label = relation.split(" · ")[0].trim();
  const o = RELATION_OPTIONS.find((x) => x.asIndicator === label || x.asRecipient === label || (x.legacy as readonly string[]).includes(label));
  return o?.key ?? null;
}
