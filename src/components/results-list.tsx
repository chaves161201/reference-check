"use client";

import { useState } from "react";
import type {
  RecommendedReference,
  ReferenceSearchResponse,
  CompanyGroupV2,
} from "@/lib/types";

interface Props {
  results: CompanyGroupV2[];
  meta?: ReferenceSearchResponse["meta"];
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

function DimensionBar({ label, value }: { label: string; value: number }) {
  const clamped = Math.max(0, Math.min(100, value));
  const color = clamped >= 70 ? "bg-stone-700" : clamped >= 40 ? "bg-stone-400" : "bg-stone-300";
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-stone-400 w-[72px] shrink-0 text-right">{label}</span>
      <div className="flex-1 h-1 bg-stone-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${clamped}%` }} />
      </div>
      <span className="text-[10px] text-stone-400 w-6 text-right">{clamped}</span>
    </div>
  );
}

function DimensionScores({ ref: r }: { ref: RecommendedReference }) {
  if (!r.dimensions) return null;
  return (
    <div className="mt-2.5 space-y-1">
      <DimensionBar label="Qualidade" value={r.dimensions.potentialQuality} />
      <DimensionBar label="Evidência" value={r.dimensions.evidenceStrength} />
      <DimensionBar label="Confiança" value={r.dimensions.assessmentConfidence} />
    </div>
  );
}

function PersonCard({ ref: r }: { ref: RecommendedReference }) {
  const [showDetail, setShowDetail] = useState(false);

  const periodText = r.overlapMonths > 0 ? `${r.overlapMonths} meses juntos` : null;

  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            {r.linkedinUrl ? (
              <a
                href={r.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[13px] font-semibold text-stone-900 hover:text-blue-700 transition-colors"
              >
                {r.name}
                <ExternalLinkIcon />
              </a>
            ) : (
              <span className="text-[13px] font-semibold text-stone-900">
                {r.name}
              </span>
            )}
            <span className="text-xs text-stone-400">
              {r.relationshipLabel}
            </span>
          </div>

          <p className="mt-0.5 text-xs text-stone-500">
            {r.role}
            {periodText ? ` · ${periodText}` : ""}
          </p>

          <p className="mt-2 text-[13px] text-stone-600 leading-relaxed">
            {r.justification.whyFound}
          </p>

          <DimensionScores ref={r} />

          {hasExpandedContent(r) && (
            <>
              <button
                type="button"
                onClick={() => setShowDetail(!showDetail)}
                className="mt-1.5 text-xs text-stone-400 hover:text-stone-600 transition-colors"
              >
                {showDetail ? "Ocultar detalhes" : "Ver justificativa completa"}
              </button>

              {showDetail && <ExpandedDetail ref={r} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function hasExpandedContent(r: RecommendedReference): boolean {
  return (
    r.justification.supportingSignals.length > 0 ||
    r.justification.evidenceQuality.explicit.length > 0 ||
    r.justification.evidenceQuality.inferred.length > 0 ||
    r.justification.limitations.length > 0
  );
}

function ExpandedDetail({ ref: r }: { ref: RecommendedReference }) {
  return (
    <div className="mt-3 space-y-3 border-t border-stone-100 pt-3">
      {r.justification.supportingSignals.length > 0 && (
        <div>
          <h4 className="text-[11px] font-medium text-stone-400 uppercase tracking-wide mb-1.5">
            Sinais de suporte
          </h4>
          <ul className="space-y-1">
            {r.justification.supportingSignals.map((signal, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-stone-500">
                <span className={`mt-1 w-1 h-1 rounded-full shrink-0 ${
                  signal.strength === "strong" ? "bg-stone-800" :
                  signal.strength === "moderate" ? "bg-stone-400" : "bg-stone-300"
                }`} />
                <span>{signal.description}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {(r.justification.evidenceQuality.explicit.length > 0 ||
        r.justification.evidenceQuality.inferred.length > 0) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {r.justification.evidenceQuality.explicit.length > 0 && (
            <div>
              <h4 className="text-[11px] font-medium text-stone-400 uppercase tracking-wide mb-1.5">
                Evidências diretas
              </h4>
              <ul className="space-y-0.5">
                {r.justification.evidenceQuality.explicit.map((item, idx) => (
                  <li key={idx} className="text-[11px] text-stone-500 before:content-['·'] before:mr-1.5 before:text-stone-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {r.justification.evidenceQuality.inferred.length > 0 && (
            <div>
              <h4 className="text-[11px] font-medium text-stone-400 uppercase tracking-wide mb-1.5">
                Inferido
              </h4>
              <ul className="space-y-0.5">
                {r.justification.evidenceQuality.inferred.map((item, idx) => (
                  <li key={idx} className="text-[11px] text-stone-500 before:content-['·'] before:mr-1.5 before:text-stone-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {r.justification.limitations.length > 0 && (
        <div>
          <h4 className="text-[11px] font-medium text-stone-400 uppercase tracking-wide mb-1.5">
            Limitações
          </h4>
          <ul className="space-y-0.5">
            {r.justification.limitations.map((item, idx) => (
              <li key={idx} className="text-[11px] text-stone-400 before:content-['·'] before:mr-1.5">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function CompanyAccordion({ group, defaultOpen }: { group: CompanyGroupV2; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);

  const allRefs = [...group.recommended, ...group.possible, ...group.other];

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 py-3 text-left group"
      >
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-stone-800 group-hover:text-stone-900 transition-colors">
            {group.companyName}
          </h3>
          <p className="text-xs text-stone-400">
            {group.candidateRole}
            {group.candidatePeriod ? ` · ${group.candidatePeriod}` : ""}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-stone-400">
            {allRefs.length} {allRefs.length === 1 ? "pessoa" : "pessoas"}
          </span>
          <ChevronIcon open={open} />
        </div>
      </button>

      {open && (
        <div className="divide-y divide-stone-100 pb-2">
          {allRefs.map((ref) => (
            <PersonCard key={ref.id} ref={ref} />
          ))}
        </div>
      )}
    </div>
  );
}

export function ResultsList({ results, meta }: Props) {
  const [othersOpen, setOthersOpen] = useState(false);

  const recommendedGroups: CompanyGroupV2[] = [];
  const possibleGroups: CompanyGroupV2[] = [];
  const others: RecommendedReference[] = [];

  for (const group of results) {
    if (group.recommended.length > 0) {
      recommendedGroups.push({
        ...group,
        recommended: group.recommended,
        possible: [],
        other: [],
      });
    }
    if (group.possible.length > 0) {
      possibleGroups.push({
        ...group,
        recommended: group.possible,
        possible: [],
        other: [],
      });
    }
    others.push(...group.other);
  }

  const totalRecommended = recommendedGroups.reduce((sum, g) => sum + g.recommended.length, 0);
  const totalPossible = possibleGroups.reduce((sum, g) => sum + g.recommended.length, 0);
  const hasOthers = others.length > 0;
  const hasResults = totalRecommended > 0 || totalPossible > 0 || hasOthers;

  if (!hasResults) {
    return (
      <div className="mt-12 text-center">
        <p className="text-sm font-medium text-stone-700">
          Nenhuma referência encontrada
        </p>
        <p className="mt-1 text-sm text-stone-400">
          Tente com outro perfil ou tipo de referência.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-10 space-y-8">
      {meta && (
        <p className="text-sm text-stone-700">
          {(totalRecommended + totalPossible) > 0
            ? `${totalRecommended + totalPossible} referência${(totalRecommended + totalPossible) !== 1 ? "s" : ""} encontrada${(totalRecommended + totalPossible) !== 1 ? "s" : ""} para `
            : "Resultados para "}
          <span className="font-semibold text-stone-900">{meta.candidateName}</span>
        </p>
      )}

      {totalRecommended > 0 && (
        <section>
          <h2 className="text-xs font-medium text-stone-400 uppercase tracking-wide mb-4">
            Referências recomendadas
          </h2>
          <div className="divide-y divide-stone-200">
            {recommendedGroups.map((group) => (
              <CompanyAccordion key={group.companyUrn} group={group} defaultOpen={false} />
            ))}
          </div>
        </section>
      )}

      {totalPossible > 0 && (
        <section>
          <h2 className="text-xs font-medium text-stone-400 uppercase tracking-wide mb-4">
            Possíveis referências
          </h2>
          <div className="divide-y divide-stone-200">
            {possibleGroups.map((group) => (
              <CompanyAccordion key={`possible-${group.companyUrn}`} group={group} defaultOpen={false} />
            ))}
          </div>
        </section>
      )}

      {hasOthers && (
        <section>
          <button
            type="button"
            onClick={() => setOthersOpen(!othersOpen)}
            className="w-full flex items-center justify-between gap-3 py-1 group"
          >
            <h2 className="text-xs font-medium text-stone-400 uppercase tracking-wide group-hover:text-stone-500 transition-colors">
              Outras possíveis referências
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-stone-400">
                {others.length} {others.length === 1 ? "pessoa" : "pessoas"}
              </span>
              <ChevronIcon open={othersOpen} />
            </div>
          </button>

          {othersOpen && (
            <div className="divide-y divide-stone-100 mt-2">
              {others.map((ref) => (
                <PersonCard key={ref.id} ref={ref} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
