"use client";

import { useState } from "react";

/** Pesquisa do topo. O seletor discreto troca entre vagas e empresas (empresas buscam as páginas do LinkedIn). */
export function SearchBox({ q, mode: initial }: { q?: string; mode: "vagas" | "emp" }) {
  const [mode, setMode] = useState(initial);
  return (
    <form action="/busca" className="flex h-10 w-full max-w-lg items-center rounded-[10px] bg-[var(--tw-wash)] pl-1">
      {mode === "emp" && (
        <>
          <input type="hidden" name="t" value="emp" />
          <input type="hidden" name="li" value="1" />
        </>
      )}
      <div className="flex shrink-0 gap-0.5 rounded-lg bg-white/70 p-0.5 text-xs" role="group" aria-label="O que pesquisar">
        {([["vagas", "Vagas"], ["emp", "Empresas"]] as const).map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setMode(k)}
            aria-pressed={mode === k}
            className={`h-8 rounded-md px-3 ${mode === k ? "bg-[var(--tw-dk)] text-white" : "text-[var(--tw-body)]"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <input
        name="q"
        defaultValue={q}
        placeholder={mode === "emp" ? "Pesquisar empresas" : "Pesquisar vagas"}
        className="h-10 min-w-0 flex-1 bg-transparent px-3 outline-none"
      />
    </form>
  );
}
