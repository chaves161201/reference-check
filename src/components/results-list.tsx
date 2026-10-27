import type { ReferenceResult } from "@/lib/types";
import { ReferenceCard } from "./reference-card";

interface Props {
  profileName: string;
  results: ReferenceResult[];
  message: string;
  limitations: string[];
}

export function ResultsList({
  profileName,
  results,
  message,
  limitations,
}: Props) {
  if (results.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-6 text-center">
        <p className="text-sm font-medium text-stone-700">
          Nenhuma referência encontrada para {profileName}
        </p>
        <p className="mt-1 text-sm text-stone-400">{message}</p>
      </div>
    );
  }

  return (
    <div className="mt-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-stone-900">
          Resultados para {profileName}
        </h2>
        <span className="text-xs text-stone-400">
          {results.length} pessoa{results.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="mb-4 rounded-xl border border-stone-200 bg-stone-50 p-4">
        <p className="text-xs font-medium text-stone-600 mb-2">
          Sobre estes resultados
        </p>
        <ul className="space-y-1">
          {limitations.map((lim, i) => (
            <li key={i} className="flex items-start gap-1.5 text-xs text-stone-500">
              <span className="mt-0.5 shrink-0">&#8226;</span>
              <span>{lim}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-3 text-xs text-stone-500">
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Fato verificado
          </span>
          <span className="flex items-center gap-1">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400" />
            Inferência (não confirmado)
          </span>
        </div>
      </div>

      <div className="space-y-3">
        {results.map((ref) => (
          <ReferenceCard
            key={ref.id}
            reference={ref}
            targetName={profileName}
          />
        ))}
      </div>

      <p className="mt-4 text-center text-xs text-stone-400">
        Estas pessoas foram encontradas por terem trabalhado na mesma empresa.
        Nenhuma relação hierárquica foi confirmada automaticamente.
      </p>
    </div>
  );
}
