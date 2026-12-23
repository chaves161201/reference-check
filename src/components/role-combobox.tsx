"use client";

import { useRef, useState } from "react";
import { ROLE_CATALOG, normRole } from "@/jobs/roles";

/**
 * Campo de cargo: nada aparece até a pessoa começar a escrever.
 * Aí mostra até 8 opções da base de cargos. Clicar numa opção preenche o campo.
 */
export function RoleCombobox({
  name,
  defaultValue = "",
  placeholder,
  required,
  className,
  submitOnPick,
  onPick,
}: {
  name: string;
  defaultValue?: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
  submitOnPick?: boolean;
  /** Se informado, o campo só serve pra escolher: chama onPick e limpa (não envia valor no formulário). */
  onPick?: (role: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const q = normRole(value);
  const options = q ? ROLE_CATALOG.filter((r) => normRole(r).includes(q)).slice(0, 8) : [];

  const pick = (r: string) => {
    if (onPick) {
      setValue("");
      setOpen(false);
      onPick(r);
      return;
    }
    setValue(r);
    setOpen(false);
    if (ref.current) {
      ref.current.value = r;
      if (submitOnPick) setTimeout(() => ref.current?.form?.requestSubmit(), 0);
    }
  };

  return (
    <div className="relative min-w-0 flex-1">
      <input
        ref={ref}
        name={onPick ? undefined : name}
        data-nosubmit={onPick ? "1" : undefined}
        value={value}
        required={required}
        autoComplete="off"
        placeholder={placeholder}
        onChange={(e) => {
          setValue(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && open && options.length && normRole(value) !== normRole(options[0])) {
            e.preventDefault();
            pick(options[0]);
          }
          if (e.key === "Escape") setOpen(false);
        }}
        className={className}
      />
      {open && options.length > 0 && (
        <ul role="listbox" className="absolute left-0 right-0 z-20 mt-1 max-h-64 overflow-auto rounded-xl border border-[var(--tw-rule)] bg-white p-1 shadow-lg">
          {options.map((r) => (
            <li key={r}>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(r)} className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-[var(--tw-wash)]">
                {r}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
