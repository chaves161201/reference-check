"use client";

import { useRef } from "react";
import { useRouter } from "next/navigation";

/** Ícone de funil que abre a lista de relações. */
export function RelationFilter({ tab, value, options }: { tab: string; value: string; options: { key: string; label: string }[] }) {
  const router = useRouter();
  const ref = useRef<HTMLDetailsElement>(null);
  const go = (k: string) => {
    if (ref.current) ref.current.open = false;
    router.push(k ? `/perfil?aba=${tab}&rel=${k}` : `/perfil?aba=${tab}`);
  };
  const item = (k: string, label: string) => (
    <button key={k} type="button" onClick={() => go(k)} className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-[var(--tw-wash)] ${value === k ? "font-medium" : ""}`}>
      {label}
      {value === k && <span aria-hidden>✓</span>}
    </button>
  );
  return (
    <details ref={ref} className="relative">
      <summary aria-label="Filtrar por relação" title="Filtrar por relação" className="relative grid h-10 w-10 cursor-pointer list-none place-items-center rounded-full border border-[var(--tw-rule)] bg-white hover:bg-[var(--tw-wash)]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M3 5h18l-7 8v6l-4-2v-4z" /></svg>
        {value && <span className="absolute right-0 top-0 h-2.5 w-2.5 rounded-full bg-[var(--tw-or)]" />}
      </summary>
      <div className="absolute right-0 z-10 mt-2 w-72 rounded-xl bg-white p-2 shadow-[0_8px_30px_rgba(0,7,16,.15)]">
        {item("", "Todas as relações")}
        {options.map((o) => item(o.key, o.label))}
      </div>
    </details>
  );
}
