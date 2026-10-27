"use client";

import type { ReferenceType } from "@/lib/types";

const options: { value: ReferenceType; label: string; description: string }[] =
  [
    {
      value: "ex-leaders",
      label: "Ex-lideranças",
      description: "Gestores e líderes diretos anteriores",
    },
    {
      value: "peers",
      label: "Pares e colegas",
      description: "Pessoas que trabalharam no mesmo nível",
    },
    {
      value: "all",
      label: "Todas as relações",
      description: "Lideranças, pares e subordinados",
    },
  ];

interface Props {
  value: ReferenceType;
  onChange: (value: ReferenceType) => void;
}

export function ReferenceTypeSelector({ value, onChange }: Props) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium text-stone-700">
        Tipo de referência
      </legend>
      <div className="grid gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const selected = value === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`rounded-xl border px-4 py-3 text-left transition-all ${
                selected
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
              }`}
            >
              <span className="block text-sm font-medium">{option.label}</span>
              <span
                className={`block text-xs mt-0.5 ${
                  selected ? "text-stone-300" : "text-stone-400"
                }`}
              >
                {option.description}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
