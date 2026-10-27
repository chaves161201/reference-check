import type { ReferenceResult } from "@/lib/types";
import { ReferenceCard } from "./reference-card";

interface Props {
  profileName: string;
  results: ReferenceResult[];
  message: string;
}

export function ResultsList({ profileName, results, message }: Props) {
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
          Referências para {profileName}
        </h2>
        <span className="text-xs text-stone-400">
          {results.length} resultado{results.length !== 1 ? "s" : ""}
        </span>
      </div>
      <div className="space-y-3">
        {results.map((ref) => (
          <ReferenceCard key={ref.id} reference={ref} />
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-stone-400">
        Resultados baseados em evidências públicas. Confirme as relações
        profissionais antes de usar como referência.
      </p>
    </div>
  );
}
