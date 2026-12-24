"use client";

import { useEffect, useRef, useState } from "react";

export type FollowItem = { key: string; label: string; sub?: string; kind: string; ref: string };

/** Lista de seguidos: mostra 3 e um "Ver todas" que abre a lista completa, como os seguidores do Instagram. */
export function FollowList({ title, items, action, empty, unfollow = "Deixar de seguir", children }: {
  title: string;
  items: FollowItem[];
  action: (form: FormData) => void | Promise<void>;
  empty?: string;
  unfollow?: string;
  children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const row = (it: FollowItem) => (
    <form key={it.key} action={action} className="flex items-center justify-between gap-3 py-2 text-sm">
      <span className="min-w-0">
        <span className="block truncate">{it.label}</span>
        {it.sub && <small className="block text-[var(--tw-mute)]">{it.sub}</small>}
      </span>
      <input type="hidden" name="kind" value={it.kind} />
      <input type="hidden" name="ref" value={it.ref} />
      <button className="shrink-0 text-[var(--tw-mute)] hover:text-[var(--tw-ink)]">{unfollow}</button>
    </form>
  );

  return (
    <section className="rounded-xl bg-white p-4">
      <h2 className="font-mono text-xs uppercase text-[var(--tw-mute)]">{title}</h2>
      {items.length === 0 && empty && <p className="mt-2 text-sm text-[var(--tw-body)]">{empty}</p>}
      <div className="mt-1 divide-y divide-[var(--tw-rule)]">{items.slice(0, 3).map(row)}</div>
      {items.length > 3 && (
        <button type="button" onClick={() => setOpen(true)} className="mt-2 h-9 w-full rounded-lg bg-[var(--tw-wash)] text-sm">
          Ver todas ({items.length})
        </button>
      )}
      {children}
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === ref.current) setOpen(false); }}
        className="m-auto w-[min(440px,92vw)] rounded-xl p-0 backdrop:bg-black/50"
      >
        <div className="flex items-center justify-between border-b border-[var(--tw-rule)] px-5 py-4">
          <b className="font-medium">{title.charAt(0) + title.slice(1).toLowerCase()} ({items.length})</b>
          <button type="button" onClick={() => setOpen(false)} aria-label="Fechar" className="text-xl leading-none text-[var(--tw-mute)]">×</button>
        </div>
        <div className="max-h-[60vh] divide-y divide-[var(--tw-rule)] overflow-y-auto px-5 py-1">{items.map(row)}</div>
      </dialog>
    </section>
  );
}
