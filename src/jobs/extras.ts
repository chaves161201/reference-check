/**
 * Pedidos extras da empresa, um por linha. Prefixo "*" marca como obrigatório.
 * Ex.: "*GitHub" ou "Portfólio".
 */
export function parseExtras(text: string): { label: string; required: boolean; kind: string }[] {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 8)
    .map((l) => {
      const required = l.startsWith("*");
      const label = l.replace(/^\*+\s*/, "").slice(0, 120);
      const low = label.toLowerCase();
      const kind = low.includes("github") ? "github" : low.includes("portf") ? "portfolio" : low.includes("?") ? "question" : "text";
      return { label, required, kind };
    })
    .filter((e) => e.label);
}
