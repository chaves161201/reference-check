import type { ReferenceResult, ReferenceSearchResponse } from "@/lib/types";

interface Props {
  results: ReferenceResult[];
  meta?: ReferenceSearchResponse["meta"];
}

const relationshipLabels: Record<string, string> = {
  possible_leadership: "Possivel lideranca",
  operational_overlap: "Colega de trabalho",
  non_operational: "Relacao nao operacional",
  no_overlap: "Sem sobreposicao",
  insufficient_data: "Dados insuficientes",
};

const seniorityLabels: Record<string, string> = {
  executive: "Executivo",
  senior: "Senior",
  mid: "Pleno",
  junior: "Junior",
  unknown: "",
};

function RelationshipBadge({ type }: { type: string }) {
  const isLeadership = type === "possible_leadership";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isLeadership
          ? "bg-violet-100 text-violet-700"
          : "bg-stone-100 text-stone-600"
      }`}
    >
      {relationshipLabels[type] ?? type}
    </span>
  );
}

function ScoreBadge({ score }: { score: number }) {
  let color = "text-stone-400";
  if (score >= 120) color = "text-emerald-600";
  else if (score >= 90) color = "text-amber-600";
  else if (score >= 70) color = "text-stone-500";

  return <span className={`text-lg font-semibold tabular-nums ${color}`}>{score}</span>;
}

function ReferenceCard({ result }: { result: ReferenceResult }) {
  const seniority = result.seniorityLevel
    ? seniorityLabels[result.seniorityLevel] || result.seniorityLevel
    : null;

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-stone-300">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            {result.linkedinUrl ? (
              <a
                href={result.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-stone-900 hover:underline truncate"
              >
                {result.name}
              </a>
            ) : (
              <span className="text-sm font-semibold text-stone-900 truncate">
                {result.name}
              </span>
            )}
            <RelationshipBadge type={result.relationship} />
          </div>

          {result.role && (
            <p className="mt-1 text-sm text-stone-600">
              {result.role}
              {result.company ? ` na ${result.company}` : ""}
              {result.sourceCompany && result.sourceCompany !== result.company
                ? ` (via ${result.sourceCompany})`
                : ""}
            </p>
          )}

          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-stone-400">
            {result.period && <span>{result.period}</span>}
            {seniority && <span>Nivel: {seniority}</span>}
          </div>

          {result.reasoning && (
            <p className="mt-2 text-xs text-stone-500 leading-relaxed">
              {result.reasoning}
            </p>
          )}
        </div>

        {result.score != null && (
          <div className="flex flex-col items-center shrink-0">
            <ScoreBadge score={result.score} />
            <span className="text-[10px] text-stone-400 mt-0.5">score</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function ResultsList({ results, meta }: Props) {
  if (results.length === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-stone-200 bg-stone-50 p-6 text-center">
        <p className="text-sm font-medium text-stone-700">
          Nenhuma referencia encontrada
        </p>
        <p className="mt-1 text-sm text-stone-400">
          {meta
            ? `${meta.totalFound} perfis analisados, ${meta.excluded} excluidos, ${meta.filteredByOverlap} sem sobreposicao suficiente.`
            : "Tente com outro perfil ou tipo de referencia."}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-4">
      {meta && (
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-stone-400">
          <span className="text-sm font-medium text-stone-700">
            {results.length} referencia{results.length !== 1 ? "s" : ""} para{" "}
            <span className="text-stone-900">{meta.candidateName}</span>
          </span>
          <span>Empresa{meta.targetCompanies.length > 1 ? "s" : ""}: {meta.targetCompanies.join(", ")}</span>
          <span>{meta.totalFound} perfis analisados</span>
          <span>{meta.excluded} excluidos</span>
        </div>
      )}

      <div className="space-y-3">
        {results.map((result) => (
          <ReferenceCard key={result.id} result={result} />
        ))}
      </div>
    </div>
  );
}
