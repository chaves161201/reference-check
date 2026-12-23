"use client";

import { useState } from "react";

type Row = { kind: string; url: string };

const EXAMPLES: Record<string, string> = {
  portfolio: "seusite.com/portfolio",
  github: "github.com/seu-usuario",
  gitlab: "gitlab.com/seu-usuario",
  site: "seusite.com.br",
  blog: "medium.com/@seu-usuario",
  behance: "behance.net/seu-usuario",
  dribbble: "dribbble.com/seu-usuario",
  kaggle: "kaggle.com/seu-usuario",
  stackoverflow: "stackoverflow.com/users/123/seu-nome",
  youtube: "youtube.com/@seu-canal",
  cv: "drive.google.com/seu-curriculo",
  other: "endereco-do-link.com",
};

/** Começa com uma linha (ou os links salvos) e cresce com "Adicionar outro link". */
export function LinksForm({
  initial,
  kinds,
  max,
  action,
}: {
  initial: Row[];
  kinds: readonly (readonly [string, string])[];
  max: number;
  action: (formData: FormData) => Promise<void>;
}) {
  const [rows, setRows] = useState<Row[]>(initial.length ? initial : [{ kind: "portfolio", url: "" }]);
  const set = (i: number, patch: Partial<Row>) => setRows((r) => r.map((x, j) => (j === i ? { ...x, ...patch } : x)));
  return (
    <form action={action} className="mt-4 space-y-2">
      {rows.map((r, i) => (
        <div key={i} className="flex gap-2">
          <select name="kind" value={r.kind} onChange={(e) => set(i, { kind: e.target.value })} className="h-11 rounded-[10px] border border-[var(--tw-rule)] bg-white px-2">
            {kinds.map(([k, label]) => (
              <option key={k} value={k}>{label}</option>
            ))}
          </select>
          <input name="url" value={r.url} onChange={(e) => set(i, { url: e.target.value })} placeholder={EXAMPLES[r.kind] ?? "endereco-do-link.com"} className="h-11 min-w-0 flex-1 rounded-[10px] border border-[var(--tw-rule)] px-3" />
          {rows.length > 1 && (
            <button type="button" aria-label="Remover link" onClick={() => setRows((x) => x.filter((_, j) => j !== i))} className="h-11 w-11 rounded-[10px] border border-[var(--tw-rule)] text-[var(--tw-mute)]">
              ×
            </button>
          )}
        </div>
      ))}
      <div className="flex items-center gap-3 pt-1">
        {rows.length < max && (
          <button type="button" onClick={() => setRows((x) => [...x, { kind: "other", url: "" }])} className="h-11 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm">
            + Adicionar outro link
          </button>
        )}
        <button className="h-11 rounded-[10px] bg-[var(--tw-or)] px-5 text-white hover:bg-[var(--tw-or2)]">Salvar links</button>
      </div>
      <p className="text-xs text-[var(--tw-mute)]">Até {max} links. Linhas em branco são ignoradas.</p>
    </form>
  );
}
