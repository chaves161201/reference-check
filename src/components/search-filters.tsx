"use client";

import Link from "next/link";
import { RoleMulti } from "./role-multi";

const MODELS = [["remote", "Remoto"], ["hybrid", "Híbrido"], ["onsite", "Presencial"]] as const;
const SALARIES = [["", "Qualquer salário"], ["3000", "A partir de R$ 3 mil"], ["5000", "A partir de R$ 5 mil"], ["8000", "A partir de R$ 8 mil"], ["12000", "A partir de R$ 12 mil"], ["20000", "A partir de R$ 20 mil"]] as const;

const group = "border-t border-[var(--tw-rule)] py-4";
const label = "mb-2 block font-medium";

/** Filtros da página de pesquisa. Aplicam sozinhos a cada mudança. */
export function SearchFilters({
  hidden,
  models,
  roles,
  city,
  salary,
  exclusive,
  followed,
  followedRoles,
  clearHref,
  active,
}: {
  hidden: Record<string, string>;
  models: string[];
  roles: string[];
  city: string;
  salary: string;
  exclusive: boolean;
  followed: boolean;
  followedRoles: boolean;
  clearHref: string;
  active: number;
}) {
  return (
    <form action="/busca" onChange={(e) => e.currentTarget.requestSubmit()} className="rounded-xl bg-white px-5 pb-5 pt-3 md:sticky md:top-24">
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <div className="flex items-center justify-between py-2">
        <b className="text-lg font-medium">Filtros{active > 0 ? ` (${active})` : ""}</b>
        {active > 0 && <Link href={clearHref} className="text-sm text-[var(--tw-or)]">Limpar tudo</Link>}
      </div>
      <div className={group}>
        <span className={label}>Modelo de trabalho</span>
        {MODELS.map(([k, l]) => (
          <label key={k} className="flex items-center gap-3 py-1.5 text-[15px]">
            <input type="checkbox" name="modelo" value={k} defaultChecked={models.includes(k)} className="h-[18px] w-[18px] accent-[var(--tw-or)]" /> {l}
          </label>
        ))}
      </div>
      <div className={group}>
        <span className={label}>Cargos</span>
        <RoleMulti name="cargo" defaultValues={roles} placeholder="Digite o cargo" submitOnChange className="h-10 w-full rounded-lg border border-[var(--tw-rule)] px-3 text-[15px]" />
      </div>
      <div className={group}>
        <span className={label}>Cidade</span>
        <input name="cidade" defaultValue={city} placeholder="Ex.: São Paulo" className="h-10 w-full rounded-lg border border-[var(--tw-rule)] px-3 text-[15px]" />
      </div>
      <div className={group}>
        <span className={label}>Salário mínimo</span>
        <select name="sal" defaultValue={salary} className="h-10 w-full rounded-lg border border-[var(--tw-rule)] bg-white px-3 text-[15px]">
          {SALARIES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </div>
      <div className={group}>
        <label className="flex items-center gap-3 py-1.5 text-[15px]"><input type="checkbox" name="exc" value="1" defaultChecked={exclusive} className="h-[18px] w-[18px] accent-[var(--tw-or)]" /> Só vagas exclusivas</label>
        <label className="flex items-center gap-3 py-1.5 text-[15px]"><input type="checkbox" name="seg" value="1" defaultChecked={followed} className="h-[18px] w-[18px] accent-[var(--tw-or)]" /> Só empresas que eu sigo</label>
        <label className="flex items-center gap-3 py-1.5 text-[15px]"><input type="checkbox" name="segc" value="1" defaultChecked={followedRoles} className="h-[18px] w-[18px] accent-[var(--tw-or)]" /> Só cargos que eu sigo</label>
      </div>
    </form>
  );
}
