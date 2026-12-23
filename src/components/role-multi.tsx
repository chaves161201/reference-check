"use client";

import { useRef, useState } from "react";
import { RoleCombobox } from "./role-combobox";

/** Vários cargos: cada escolha vira uma etiqueta com ✕. Envia um `name` por cargo. */
export function RoleMulti({
  name,
  defaultValues = [],
  placeholder,
  className,
  submitOnChange,
}: {
  name: string;
  defaultValues?: string[];
  placeholder?: string;
  className?: string;
  submitOnChange?: boolean;
}) {
  const [roles, setRoles] = useState<string[]>(defaultValues);
  const box = useRef<HTMLDivElement>(null);
  const change = () => {
    if (submitOnChange) setTimeout(() => box.current?.closest("form")?.requestSubmit(), 0);
  };
  return (
    <div ref={box}>
      {roles.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {roles.map((r) => (
            <span key={r} className="flex items-center gap-2 rounded-full bg-[var(--tw-dk)] py-1 pl-3 pr-2 text-sm text-white">
              {r}
              <input type="hidden" name={name} value={r} />
              <button
                type="button"
                aria-label={`Tirar ${r}`}
                onClick={() => {
                  setRoles((x) => x.filter((y) => y !== r));
                  change();
                }}
                className="grid h-5 w-5 place-items-center rounded-full bg-white/20 text-xs"
              >
                ✕
              </button>
            </span>
          ))}
        </div>
      )}
      <RoleCombobox
        name={`${name}_novo`}
        placeholder={roles.length ? "Adicionar outro cargo" : placeholder}
        className={className}
        onPick={(r) => {
          if (roles.includes(r)) return;
          setRoles((x) => [...x, r]);
          change();
        }}
      />
    </div>
  );
}
