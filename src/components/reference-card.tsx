import type { ReferenceResult } from "@/lib/types";

interface Props {
  reference: ReferenceResult;
  targetName: string;
}

export function ReferenceCard({ reference, targetName }: Props) {
  const isLeadership = reference.classification === "leadership-title";

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-stone-300">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-stone-900 truncate">
            {reference.name}
          </h3>
          <p className="mt-0.5 text-sm text-stone-500 truncate">
            {reference.headline}
          </p>
        </div>
        {reference.linkedinUrl && (
          <a
            href={reference.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-medium text-stone-600 transition-colors hover:bg-stone-50"
          >
            LinkedIn
          </a>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center rounded-lg bg-stone-100 px-2.5 py-1 text-xs text-stone-600">
          {reference.company}
        </span>
        <span
          className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs ${
            isLeadership
              ? "bg-amber-50 text-amber-700 border border-amber-200"
              : "bg-stone-100 text-stone-600"
          }`}
        >
          {reference.classificationLabel}
        </span>
      </div>

      <div className="mt-3 space-y-1.5 text-xs">
        <div className="flex items-start gap-2 text-stone-500">
          <span className="shrink-0 font-medium text-stone-600">
            Período de {targetName}:
          </span>
          <span>{reference.targetPeriod}</span>
        </div>
        <div className="flex items-start gap-2 text-stone-400">
          <span className="shrink-0 font-medium text-stone-500">
            Período desta pessoa:
          </span>
          <span>não disponível na busca</span>
        </div>
      </div>

      <div className="mt-3 space-y-1">
        {reference.evidences.map((ev, i) => (
          <div key={i} className="flex items-start gap-1.5 text-xs">
            {ev.type === "verified" ? (
              <span
                className="mt-0.5 shrink-0 h-1.5 w-1.5 rounded-full bg-emerald-400"
                title="Fato verificado"
              />
            ) : (
              <span
                className="mt-0.5 shrink-0 h-1.5 w-1.5 rounded-full bg-amber-400"
                title="Inferência"
              />
            )}
            <span
              className={
                ev.type === "verified" ? "text-stone-500" : "text-amber-600"
              }
            >
              {ev.type === "verified" ? "Verificado" : "Inferência"}:{" "}
              {ev.fact}
            </span>
          </div>
        ))}
      </div>

      {isLeadership && (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700 border border-amber-100">
          A relação de liderança direta não pode ser confirmada apenas com dados
          públicos. Confirme diretamente com as partes envolvidas.
        </p>
      )}
    </div>
  );
}
