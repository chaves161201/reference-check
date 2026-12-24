"use client";

import { useState } from "react";

export type PickerRef = { id: string; name: string; relation: string; score: number | null; body: string };

/** Aba "Indicações": abre, desce a lista e escolhe de 1 a 3. */
export function ReferralPicker({ items, max = 3 }: { items: PickerRef[]; max?: number }) {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length < max ? [...p, id] : p));
  return (
    <div className="rounded-xl border border-[var(--tw-rule)]">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <span>
          <span className="block text-sm font-medium">Indicações em destaque</span>
          <span className="block text-xs text-[var(--tw-body)]">
            {picked.length === 0 ? `Escolha de 1 a ${max}` : `${picked.length} de ${max} escolhida${picked.length > 1 ? "s" : ""}`}
          </span>
        </span>
        <span className={`text-[var(--tw-mute)] transition-transform ${open ? "rotate-180" : ""}`} aria-hidden>▾</span>
      </button>
      {open && (
        <ul className="max-h-80 divide-y divide-[var(--tw-rule)] overflow-y-auto border-t border-[var(--tw-rule)]">
          {items.map((r) => {
            const on = picked.includes(r.id);
            const blocked = !on && picked.length >= max;
            return (
              <li key={r.id}>
                <label className={`flex cursor-pointer gap-3 px-4 py-3 ${on ? "bg-[#f3f3f7]" : ""} ${blocked ? "opacity-50" : ""}`}>
                  <input type="checkbox" name="ref" value={r.id} checked={on} disabled={blocked} onChange={() => toggle(r.id)} className="mt-1 accent-[#000710]" />
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-baseline gap-x-2">
                      <b className="text-sm font-medium">{r.name}</b>
                      {r.score != null && <span className="font-mono text-xs text-[var(--tw-mute)]">NOTA {r.score}</span>}
                    </span>
                    <span className="block text-xs text-[var(--tw-body)]">{r.relation}</span>
                    <span className="mt-1 block text-sm text-[#30343a]">{r.body.slice(0, 140)}{r.body.length > 140 ? "…" : ""}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
