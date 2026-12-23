export const LINK_KINDS = [
  ["portfolio", "Portfólio"],
  ["github", "GitHub"],
  ["gitlab", "GitLab"],
  ["site", "Site pessoal"],
  ["blog", "Blog ou artigos"],
  ["behance", "Behance"],
  ["dribbble", "Dribbble"],
  ["kaggle", "Kaggle"],
  ["stackoverflow", "Stack Overflow"],
  ["youtube", "YouTube"],
  ["cv", "Currículo (link)"],
  ["other", "Outro"],
] as const;

export type LinkKind = (typeof LINK_KINDS)[number][0];
export type ProfileLink = { kind: LinkKind; url: string };

export const MAX_LINKS = 6;
const KINDS = new Set<string>(LINK_KINDS.map(([k]) => k));

export function kindLabel(kind: string): string {
  return LINK_KINDS.find(([k]) => k === kind)?.[1] ?? "Link";
}

/** Aceita "github.com/fulano", devolve URL https válida ou null. Só http(s). */
export function normalizeLinkUrl(input: string): string | null {
  const t = input.trim();
  if (!t || /\s/.test(t)) return null;
  const withProto = /^https?:\/\//i.test(t) ? t : /^[a-z][a-z0-9+.-]*:/i.test(t) ? "" : `https://${t}`;
  if (!withProto) return null;
  try {
    const u = new URL(withProto);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".")) return null;
    return u.toString();
  } catch {
    return null;
  }
}

/** Limpa a lista enviada pelo formulário: tipos válidos, URLs válidas, sem repetidas, no máximo 6. */
export function cleanLinks(kinds: string[], urls: string[]): ProfileLink[] {
  const out: ProfileLink[] = [];
  const seen = new Set<string>();
  for (let i = 0; i < urls.length && out.length < MAX_LINKS; i++) {
    const url = normalizeLinkUrl(urls[i] ?? "");
    if (!url || seen.has(url)) continue;
    const kind = KINDS.has(kinds[i] ?? "") ? (kinds[i] as LinkKind) : "other";
    seen.add(url);
    out.push({ kind, url });
  }
  return out;
}
