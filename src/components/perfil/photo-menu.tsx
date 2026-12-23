"use client";

import { useRef, useState } from "react";

/** Foto clicável: abre um menu com "Enviar nova foto" e "Remover foto". */
export function PhotoMenu({
  url,
  initials,
  size = 72,
  action,
}: {
  url: string | null;
  initials: string;
  size?: number;
  action: (formData: FormData) => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const style = { width: size, height: size };
  return (
    <div className="relative shrink-0">
      <button type="button" onClick={() => setOpen((o) => !o)} aria-label="Alterar foto" aria-expanded={open} style={style} className="block overflow-hidden rounded-full">
        {url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="" referrerPolicy="no-referrer" style={style} className="object-cover" />
        ) : (
          <span style={style} className="grid place-items-center bg-[var(--tw-wash)] text-xl">{initials}</span>
        )}
      </button>
      {open && (
        <div className="absolute left-0 top-full z-10 mt-2 w-44 rounded-xl border border-[var(--tw-rule)] bg-white p-1 text-sm shadow-lg">
          <form ref={form} action={action}>
            <input
              ref={file}
              type="file"
              name="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                if (f.size > 300_000) {
                  alert("A foto precisa ter até 300 KB.");
                  e.target.value = "";
                  return;
                }
                form.current?.requestSubmit();
                setOpen(false);
              }}
            />
            <button type="button" onClick={() => file.current?.click()} className="block w-full rounded-lg px-3 py-2 text-left hover:bg-[var(--tw-wash)]">
              Enviar nova foto
            </button>
            {url && (
              <button name="op" value="remove" className="block w-full rounded-lg px-3 py-2 text-left hover:bg-[var(--tw-wash)]" onClick={() => setOpen(false)}>
                Remover foto
              </button>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
