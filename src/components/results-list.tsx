"use client";

import { useState } from "react";
import type { V3Reference, ReferenceSearchResponseV3 } from "@/lib/types";

interface Props {
  results: {
    recommended: V3Reference[];
    possible: V3Reference[];
    other: V3Reference[];
  };
  excluded?: Array<{ name: string; reason: string }>;
  pendingVerification?: Array<{ name: string; headline: string | null }>;
  meta?: ReferenceSearchResponseV3["meta"];
}

const DIMENSION_LABELS: Record<string, string> = {
  potentialQuality: "Potencial",
  evidenceStrength: "Evidência",
  assessmentConfidence: "Confiança",
};

const LEVEL_LABELS: Record<string, string> = {
  high: "Alto",
  good: "Bom",
  moderate: "Moderado",
  low: "Baixo",
};

const CONVERGENCE_LABELS: Record<string, string> = {
  none: "Nenhuma",
  low: "Baixa",
  partial: "Parcial",
  high: "Alta",
  total: "Total",
};

const SOURCE_LABELS: Record<string, string> = {
  post_mention: "Menção em post",
  farewell_comment: "Comentário de despedida",
  post_comment: "Comentário",
  endorser: "Endossador",
  current_function_match: "Colega (função)",
  current_leadership: "Liderança",
  alumni_function: "Ex-colega (função)",
  alumni_leadership: "Ex-liderança",
  expansion_mention: "Expansão",
  expansion_coworker: "Expansão (colega)",
  any_company_function: "Busca por empresa",
};

const EXCLUSION_LABELS: Record<string, string> = {
  current_coworker: "Colega atual",
  ambiguous_current_company: "Vínculo ambíguo",
};

function ExternalLinkIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 12 12"
      fill="none"
      className="inline-block ml-0.5 shrink-0 opacity-50"
    >
      <path
        d="M4.5 2H2.5C1.95 2 1.5 2.45 1.5 3V9.5C1.5 10.05 1.95 10.5 2.5 10.5H9C9.55 10.5 10 10.05 10 9.5V7.5M7 2H10V5M10 2L5.5 6.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M4 6L8 10L12 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DimensionBar({
  label,
  value,
  level,
}: {
  label: string;
  value: number;
  level: string;
}) {
  const levelLabel = LEVEL_LABELS[level] || level;
  const barColor =
    value >= 70
      ? "bg-stone-800"
      : value >= 50
        ? "bg-stone-500"
        : value >= 30
          ? "bg-stone-400"
          : "bg-stone-300";

  return (
    <div className="flex items-center gap-2">
      <span className="text-[11px] text-stone-400 w-16 shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-stone-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-[11px] text-stone-400 w-20 text-right shrink-0">
        {value} · {levelLabel}
      </span>
    </div>
  );
}

function ConvergenceBadge({ level }: { level: string }) {
  if (level === "none") return null;

  const colors: Record<string, string> = {
    low: "bg-stone-100 text-stone-500",
    partial: "bg-amber-50 text-amber-600",
    high: "bg-emerald-50 text-emerald-600",
    total: "bg-blue-50 text-blue-600",
  };

  return (
    <span
      className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium ${colors[level] || "bg-stone-100 text-stone-500"}`}
    >
      Convergência {CONVERGENCE_LABELS[level] || level}
    </span>
  );
}

function PersonCard({ reference }: { reference: V3Reference }) {
  const [expanded, setExpanded] = useState(false);

  const hasDimensionFactors = Object.values(reference.dimensions).some(
    (d) => d.factors.length > 0,
  );
  const hasDetails = hasDimensionFactors || reference.convergence.reasoning;

  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="min-w-0 space-y-2.5">
        <div>
          <div className="flex items-baseline gap-2 flex-wrap">
            {reference.url ? (
              <a
                href={reference.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-semibold text-stone-900 hover:text-blue-700 transition-colors"
              >
                {reference.name}
                <ExternalLinkIcon />
              </a>
            ) : (
              <span className="text-[13px] font-semibold text-stone-900">
                {reference.name}
              </span>
            )}
            {reference.crossValidated && (
              <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                Verificado
              </span>
            )}
          </div>
          {reference.headline && (
            <p className="mt-0.5 text-xs text-stone-500">
              {reference.headline}
            </p>
          )}
        </div>

        <div className="space-y-1">
          <DimensionBar
            label={DIMENSION_LABELS.potentialQuality}
            value={reference.dimensions.potentialQuality.value}
            level={reference.dimensions.potentialQuality.level}
          />
          <DimensionBar
            label={DIMENSION_LABELS.evidenceStrength}
            value={reference.dimensions.evidenceStrength.value}
            level={reference.dimensions.evidenceStrength.level}
          />
          <DimensionBar
            label={DIMENSION_LABELS.assessmentConfidence}
            value={reference.dimensions.assessmentConfidence.value}
            level={reference.dimensions.assessmentConfidence.level}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <ConvergenceBadge level={reference.convergence.level} />
          {reference.discoveryPaths.map((path, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] bg-stone-50 text-stone-500"
            >
              {SOURCE_LABELS[path.source] || path.source}
            </span>
          ))}
        </div>

        <p className="text-[13px] text-stone-600 leading-relaxed">
          {reference.justification}
        </p>

        {hasDetails && (
          <>
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-stone-400 hover:text-stone-600 transition-colors"
            >
              {expanded ? "Ocultar detalhes" : "Ver detalhes"}
            </button>

            {expanded && (
              <div className="space-y-2 border-t border-stone-100 pt-2">
                {Object.entries(reference.dimensions).map(
                  ([key, dim]) =>
                    dim.factors.length > 0 && (
                      <div key={key}>
                        <h4 className="text-[11px] font-medium text-stone-400 uppercase tracking-wide mb-1">
                          {DIMENSION_LABELS[key] || key}
                        </h4>
                        <ul className="space-y-0.5">
                          {dim.factors.map((f, i) => (
                            <li
                              key={i}
                              className="text-[11px] text-stone-500 before:content-['·'] before:mr-1.5 before:text-stone-300"
                            >
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ),
                )}
                {reference.convergence.reasoning && (
                  <div>
                    <h4 className="text-[11px] font-medium text-stone-400 uppercase tracking-wide mb-1">
                      Convergência
                    </h4>
                    <p className="text-[11px] text-stone-500">
                      {reference.convergence.reasoning}
                    </p>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function ReferenceSection({
  title,
  references,
  defaultOpen,
}: {
  title: string;
  references: V3Reference[];
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  if (references.length === 0) return null;

  return (
    <section>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 py-1 group"
      >
        <h2 className="text-xs font-medium text-stone-400 uppercase tracking-wide group-hover:text-stone-500 transition-colors">
          {title}
        </h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-stone-400">
            {references.length}{" "}
            {references.length === 1 ? "pessoa" : "pessoas"}
          </span>
          <ChevronIcon open={open} />
        </div>
      </button>

      {open && (
        <div className="divide-y divide-stone-100 mt-1">
          {references.map((ref) => (
            <PersonCard key={ref.id} reference={ref} />
          ))}
        </div>
      )}
    </section>
  );
}

export function ResultsList({
  results,
  excluded,
  pendingVerification,
  meta,
}: Props) {
  const total =
    results.recommended.length +
    results.possible.length +
    results.other.length;

  if (total === 0) {
    return (
      <div className="mt-12 text-center">
        <p className="text-sm font-medium text-stone-700">
          Nenhuma referência encontrada
        </p>
        <p className="mt-1 text-sm text-stone-400">Tente com outro perfil.</p>
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-8">
      {meta && (
        <div className="space-y-1">
          <p className="text-sm text-stone-700">
            {total} referência{total !== 1 ? "s" : ""} encontrada
            {total !== 1 ? "s" : ""} para{" "}
            <span className="font-semibold text-stone-900">
              {meta.candidateName}
            </span>
          </p>
          {meta.currentCompany && (
            <p className="text-xs text-stone-400">
              Empresa atual: {meta.currentCompany}
            </p>
          )}
          <p className="text-xs text-stone-400">
            {meta.companiesSearched.length} empresa
            {meta.companiesSearched.length !== 1 ? "s" : ""} analisada
            {meta.companiesSearched.length !== 1 ? "s" : ""} ·{" "}
            {meta.totalCredits} créditos ·{" "}
            {(meta.timingMs / 1000).toFixed(1)}s
          </p>
        </div>
      )}

      <ReferenceSection
        title="Referências recomendadas"
        references={results.recommended}
        defaultOpen={true}
      />
      <ReferenceSection
        title="Possíveis referências"
        references={results.possible}
        defaultOpen={true}
      />
      <ReferenceSection
        title="Outras referências"
        references={results.other}
        defaultOpen={false}
      />

      {excluded && excluded.length > 0 && (
        <section className="border-t border-stone-200 pt-4">
          <h2 className="text-xs font-medium text-stone-400 uppercase tracking-wide mb-2">
            Excluídos (RN-001)
          </h2>
          <ul className="space-y-1">
            {excluded.map((e, i) => (
              <li key={i} className="text-xs text-stone-400">
                {e.name} — {EXCLUSION_LABELS[e.reason] || e.reason}
              </li>
            ))}
          </ul>
        </section>
      )}

      {pendingVerification && pendingVerification.length > 0 && (
        <section className="border-t border-stone-200 pt-4">
          <h2 className="text-xs font-medium text-stone-400 uppercase tracking-wide mb-2">
            Verificação pendente
          </h2>
          <ul className="space-y-1">
            {pendingVerification.map((p, i) => (
              <li key={i} className="text-xs text-stone-400">
                {p.name}
                {p.headline ? ` — ${p.headline}` : ""}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
