"use client";

import Link from "next/link";
import { useState } from "react";
import { RoleMulti } from "./role-multi";

type Tab = { href: string; label: string; active: boolean };

const MODELS = [["remote", "Remoto"], ["hybrid", "Híbrido"], ["onsite", "Presencial"]] as const;

/** Abas do feed e o botão de filtros na mesma linha. O painel abre embaixo. */
export function FeedBar({
  tabs,
  showFilters,
  hidden,
  models,
  roles,
  onlyCompanies,
  onlyRoles,
  clearHref,
  action,
}: {
  tabs: Tab[];
  showFilters: boolean;
  hidden: Record<string, string>;
  models: string[];
  roles: string[];
  onlyCompanies: boolean;
  onlyRoles: boolean;
  clearHref: string;
  action: string;
}) {
  const count = models.length + roles.length + (onlyCompanies ? 1 : 0) + (onlyRoles ? 1 : 0);
  const [open, setOpen] = useState(count > 0);
  return (
    <>
      <nav className="mt-6 flex flex-wrap items-center gap-2" aria-label="Abas do feed">
        {tabs.map((t) => (
          <Link key={t.label} href={t.href} className={`h-10 rounded-full px-5 leading-10 text-sm ${t.active ? "bg-[var(--tw-dk)] text-white" : "bg-white"}`}>{t.label}</Link>
        ))}
        {showFilters && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="ml-auto flex h-10 items-center gap-2 rounded-full bg-[#3b4048] px-5 text-sm text-white hover:bg-[#2b3037]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 5h18l-7 8v6l-4 2v-8z" /></svg>
            Filtros
            {count > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-white px-1 text-xs text-[#3b4048]">{count}</span>}
          </button>
        )}
      </nav>
      {showFilters && open && (
        <form action={action} className="mt-3 grid gap-4 rounded-xl bg-white p-5 sm:grid-cols-2">
          {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
          <fieldset>
            <legend className="mb-2 font-mono text-xs uppercase text-[var(--tw-mute)]">Modelo de trabalho</legend>
            <div className="flex flex-wrap gap-2">
              {MODELS.map(([k, l]) => (
                <label key={k} className="cursor-pointer">
                  <input type="checkbox" name="modelo" value={k} defaultChecked={models.includes(k)} className="peer sr-only" />
                  <span className="inline-block h-9 rounded-full border border-[var(--tw-rule)] px-4 leading-9 text-sm peer-checked:border-[var(--tw-dk)] peer-checked:bg-[var(--tw-dk)] peer-checked:text-white">{l}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-mono text-xs uppercase text-[var(--tw-mute)]">Cargos</legend>
            <RoleMulti name="cargo" defaultValues={roles} placeholder="Digite o cargo" className="h-10 w-full rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />
          </fieldset>
          <fieldset className="sm:col-span-2">
            <legend className="mb-2 font-mono text-xs uppercase text-[var(--tw-mute)]">Mostrar só</legend>
            <div className="flex flex-wrap gap-2">
              {([["seg", "Empresas que eu sigo", onlyCompanies], ["segc", "Cargos que eu sigo", onlyRoles]] as const).map(([n, l, on]) => (
                <label key={n} className="cursor-pointer">
                  <input type="checkbox" name={n} value="1" defaultChecked={on} className="peer sr-only" />
                  <span className="inline-block h-9 rounded-full border border-[var(--tw-rule)] px-4 leading-9 text-sm peer-checked:border-[var(--tw-dk)] peer-checked:bg-[var(--tw-dk)] peer-checked:text-white">{l}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex items-center gap-4 sm:col-span-2">
            <button className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-5 text-white">Aplicar</button>
            <Link href={clearHref} className="text-sm text-[var(--tw-body)] underline">Limpar filtros</Link>
          </div>
        </form>
      )}
    </>
  );
}
