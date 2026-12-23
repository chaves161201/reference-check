"use client";

import { useEffect, useRef, useState } from "react";

interface Role {
  id: string;
  title: string;
  period: string;
  description: string | null;
}

/** Lápis por empresa: com vários cargos, primeiro escolhe qual editar. Fecha ao clicar fora e ao salvar. */
export function RoleEditor({ company, roles, action }: { company: string; roles: Role[]; action: (f: FormData) => Promise<void> }) {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<string | null>(roles.length === 1 ? roles[0].id : null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const role = roles.find((r) => r.id === pick);
  const input = "w-full rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm text-[var(--tw-ink)]";

  return (
    <div ref={box} className="relative shrink-0 text-right">
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o);
          if (roles.length > 1) setPick(null);
        }}
        className="px-2 py-1 text-xl text-[var(--tw-mute)] hover:text-[var(--tw-ink)]"
        aria-label={`Editar cargos em ${company}`}
        title="Editar"
      >
        ✎
      </button>
      {open && (
        <div className="absolute right-0 z-10 mt-2 max-h-[70vh] w-[min(32rem,90vw)] overflow-y-auto rounded-xl border border-[var(--tw-rule)] bg-white p-4 text-left shadow-lg">
          {!role ? (
            <div className="space-y-2">
              <div className="font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Qual experiência editar?</div>
              {roles.map((r) => (
                <button key={r.id} type="button" onClick={() => setPick(r.id)} className="block w-full rounded-[10px] border border-[var(--tw-rule)] px-3 py-2 text-left hover:bg-[var(--tw-wash)]">
                  <div className="text-sm text-[var(--tw-ink)]">{r.title}</div>
                  <div className="text-xs text-[var(--tw-mute)]">{r.period}</div>
                </button>
              ))}
            </div>
          ) : (
            <form action={action} onSubmit={() => setTimeout(() => setOpen(false), 0)} className="space-y-2">
              <div className="text-xs text-[var(--tw-mute)]">{company} · {role.period}</div>
              <input type="hidden" name="id" value={role.id} />
              <input name="title" aria-label="Cargo" defaultValue={role.title === "Declarado manualmente" ? "" : role.title} maxLength={120} className={`${input} h-10`} />
              <textarea name="description" aria-label="Texto da experiência" defaultValue={role.description ?? ""} rows={5} maxLength={2000} placeholder="Texto da experiência" className={`${input} py-2`} />
              <button className="h-10 w-full rounded-[10px] bg-[var(--tw-or)] text-white">Salvar</button>
              {roles.length > 1 && (
                <button type="button" onClick={() => setPick(null)} className="w-full text-sm text-[var(--tw-body)]">← Escolher outra experiência</button>
              )}
            </form>
          )}
        </div>
      )}
    </div>
  );
}
