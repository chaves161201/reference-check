"use client";

import { useState } from "react";
import type {
  RecommendedReference,
  ReferenceSearchResponse,
  CompanyGroupV2,
  RecommendationGroup,
} from "@/lib/types";

interface Props {
  results: CompanyGroupV2[];
  meta?: ReferenceSearchResponse["meta"];
}

const GROUP_CONFIG: Record<
  RecommendationGroup,
  { label: string; description: string; borderColor: string; bgColor: string; textColor: string }
> = {
  recommended: {
    label: "Referências recomendadas",
    description: "Evidência forte de relação profissional direta",
    borderColor: "border-emerald-200",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-700",
  },
  possible: {
    label: "Referências possíveis",
    description: "Sinais contextuais relevantes encontrados",
    borderColor: "border-amber-200",
    bgColor: "bg-amber-50",
    textColor: "text-amber-700",
  },
  other: {
    label: "Outras possíveis referências",
    description: "Critérios básicos atendidos, sem sinais fortes",
    borderColor: "border-stone-200",
    bgColor: "bg-stone-50",
    textColor: "text-stone-600",
  },
};

const relationshipColors: Record<string, string> = {
  direct_manager: "bg-emerald-100 text-emerald-700",
  indirect_manager: "bg-teal-100 text-teal-700",
  subordinate: "bg-sky-100 text-sky-700",
  same_team_peer: "bg-blue-100 text-blue-700",
  other_area_peer: "bg-violet-100 text-violet-700",
  founder_executive: "bg-amber-100 text-amber-700",
  non_operational: "bg-stone-100 text-stone-500",
};

const collaborationLabels: Record<string, { text: string; color: string }> = {
  confirmed: { text: "Confirmada", color: "bg-emerald-100 text-emerald-700" },
  strong: { text: "Forte", color: "bg-emerald-100 text-emerald-700" },
  probable: { text: "Provável", color: "bg-blue-100 text-blue-700" },
  possible: { text: "Possível", color: "bg-amber-100 text-amber-700" },
  not_found: { text: "Não encontrada", color: "bg-stone-100 text-stone-500" },
};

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
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      className="inline-block ml-1 shrink-0 opacity-60"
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

function SignalPill({ label, color }: { label: string; color: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${color}`}>
      {label}
    </span>
  );
}

function ReferenceCard({ result }: { result: RecommendedReference }) {
  const [expanded, setExpanded] = useState(false);
  const relColor = relationshipColors[result.relationshipType] ?? "bg-stone-100 text-stone-600";
  const collab = collaborationLabels[result.summary.collaborationClassification] ?? { text: "?", color: "bg-stone-100 text-stone-500" };

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5 transition-colors hover:border-stone-300">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            {result.linkedinUrl ? (
              <a
                href={result.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline truncate"
              >
                {result.name}
                <ExternalLinkIcon />
              </a>
            ) : (
              <span className="text-sm font-semibold text-stone-900 truncate">
                {result.name}
              </span>
            )}
            <SignalPill label={result.relationshipLabel} color={relColor} />
          </div>

          <p className="mt-1 text-sm text-stone-600">
            {result.role}
            {result.period ? ` · ${result.period}` : ""}
          </p>

          <div className="mt-2 flex flex-wrap gap-1.5">
            <SignalPill label={`Evidência: ${collab.text}`} color={collab.color} />
            {result.summary.intensityClassification !== "sporadic" && (
              <SignalPill
                label={`Convivência: ${result.summary.intensityClassification}`}
                color="bg-blue-50 text-blue-600"
              />
            )}
            {result.summary.functionalFitClassification !== "low" &&
              result.summary.functionalFitClassification !== "unknown" && (
              <SignalPill
                label={`Função: ${result.summary.functionalFitClassification}`}
                color="bg-violet-50 text-violet-600"
              />
            )}
            {result.summary.reliabilityClassification === "high" && (
              <SignalPill label="Alta confiabilidade" color="bg-emerald-50 text-emerald-600" />
            )}
          </div>

          <p className="mt-3 text-xs text-stone-500 leading-relaxed">
            {result.justification.whyFound}
          </p>

          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-2 text-[11px] font-medium text-blue-600 hover:text-blue-800"
          >
            {expanded ? "Menos detalhes" : "Mais detalhes"}
          </button>

          {expanded && (
            <div className="mt-3 space-y-3 border-t border-stone-100 pt-3">
              {result.justification.supportingSignals.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-semibold text-stone-700 uppercase tracking-wide mb-1">
                    Sinais de suporte
                  </h4>
                  <ul className="space-y-1">
                    {result.justification.supportingSignals.map((signal, idx) => (
                      <li key={idx} className="flex items-start gap-1.5 text-xs text-stone-600">
                        <span className={`mt-0.5 w-1.5 h-1.5 rounded-full shrink-0 ${
                          signal.strength === "strong" ? "bg-emerald-400" :
                          signal.strength === "moderate" ? "bg-amber-400" : "bg-stone-300"
                        }`} />
                        <span>
                          {signal.description}
                          <span className="ml-1 text-stone-400">
                            ({signal.source === "explicit" ? "explícito" : "inferido"})
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {(result.justification.evidenceQuality.explicit.length > 0 ||
                result.justification.evidenceQuality.inferred.length > 0) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {result.justification.evidenceQuality.explicit.length > 0 && (
                    <div>
                      <h4 className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wide mb-1">
                        Explícito
                      </h4>
                      <ul className="space-y-0.5">
                        {result.justification.evidenceQuality.explicit.map((item, idx) => (
                          <li key={idx} className="text-[11px] text-stone-500 before:content-['·'] before:mr-1.5 before:text-emerald-400">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {result.justification.evidenceQuality.inferred.length > 0 && (
                    <div>
                      <h4 className="text-[11px] font-semibold text-amber-700 uppercase tracking-wide mb-1">
                        Inferido
                      </h4>
                      <ul className="space-y-0.5">
                        {result.justification.evidenceQuality.inferred.map((item, idx) => (
                          <li key={idx} className="text-[11px] text-stone-500 before:content-['·'] before:mr-1.5 before:text-amber-400">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {result.justification.limitations.length > 0 && (
                <div>
                  <h4 className="text-[11px] font-semibold text-stone-400 uppercase tracking-wide mb-1">
                    Limitações
                  </h4>
                  <ul className="space-y-0.5">
                    {result.justification.limitations.map((item, idx) => (
                      <li key={idx} className="text-[11px] text-stone-400 before:content-['·'] before:mr-1.5">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GroupSection({
  groupType,
  refs,
}: {
  groupType: RecommendationGroup;
  refs: RecommendedReference[];
}) {
  const [showAll, setShowAll] = useState(false);
  const config = GROUP_CONFIG[groupType];

  if (refs.length === 0) return null;

  const visible = showAll ? refs : refs.slice(0, 5);
  const hasMore = refs.length > 5;

  return (
    <div className="space-y-2">
      <div className={`flex items-center gap-2 rounded-lg px-3 py-2 ${config.bgColor} border ${config.borderColor}`}>
        <span className={`text-xs font-semibold ${config.textColor}`}>
          {config.label}
        </span>
        <span className={`text-[10px] ${config.textColor} opacity-70`}>
          {refs.length} referência{refs.length !== 1 ? "s" : ""}
        </span>
        <span className="text-[10px] text-stone-400 ml-auto">
          {config.description}
        </span>
      </div>

      <div className="space-y-2 ml-1">
        {visible.map((ref) => (
          <ReferenceCard key={ref.id} result={ref} />
        ))}
      </div>

      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          className="w-full rounded-xl border border-dashed border-stone-200 py-2 text-xs font-medium text-stone-500 hover:border-stone-300 hover:text-stone-700 hover:bg-stone-50 transition-colors"
        >
          {showAll ? "Mostrar menos" : `Mais ${refs.length - 5} referência(s)`}
        </button>
      )}
    </div>
  );
}

function CompanySection({ group }: { group: CompanyGroupV2 }) {
  const [expanded, setExpanded] = useState(true);

  const totalRefs = group.recommended.length + group.possible.length + group.other.length;

  return (
    <div className="rounded-2xl border border-stone-200 bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 px-4 sm:px-5 py-4 text-left hover:bg-stone-50 transition-colors"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-sm font-semibold text-stone-800">
              {group.companyName}
            </h3>
            <span className="text-xs text-stone-400">
              {totalRefs} referência{totalRefs !== 1 ? "s" : ""}
            </span>
            {group.recommended.length > 0 && (
              <span className="text-xs font-medium text-emerald-600">
                {group.recommended.length} recomendada{group.recommended.length !== 1 ? "s" : ""}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-stone-400">
            {group.candidateRole}
            {group.candidatePeriod ? ` · ${group.candidatePeriod}` : ""}
          </p>
        </div>
        <ChevronIcon open={expanded} />
      </button>

      {expanded && (
        <div className="px-4 sm:px-5 pb-4 space-y-4">
          <GroupSection groupType="recommended" refs={group.recommended} />
          <GroupSection groupType="possible" refs={group.possible} />
          <GroupSection groupType="other" refs={group.other} />
        </div>
      )}
    </div>
  );
}

export function ResultsList({ results, meta }: Props) {
  const totalRefs = results.reduce(
    (sum, g) => sum + g.recommended.length + g.possible.length + g.other.length,
    0,
  );

  if (totalRefs === 0) {
    return (
      <div className="mt-10 rounded-2xl border border-stone-200 bg-stone-50 p-6 text-center">
        <p className="text-sm font-medium text-stone-700">
          Nenhuma referência encontrada
        </p>
        <p className="mt-1 text-sm text-stone-400">
          {meta
            ? `${meta.totalFound} perfis analisados, ${meta.excluded} excluídos, ${meta.filteredByOverlap} sem sobreposição suficiente.`
            : "Tente com outro perfil ou tipo de referência."}
        </p>
      </div>
    );
  }

  const totalRecommended = results.reduce((sum, g) => sum + g.recommended.length, 0);
  const totalPossible = results.reduce((sum, g) => sum + g.possible.length, 0);

  return (
    <div className="mt-10 space-y-4">
      {meta && (
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-stone-400 mb-2">
          <span className="text-sm font-medium text-stone-700">
            {totalRefs} referência{totalRefs !== 1 ? "s" : ""} para{" "}
            <span className="text-stone-900">{meta.candidateName}</span>
          </span>
          {totalRecommended > 0 && (
            <span className="text-emerald-600 font-medium">
              {totalRecommended} recomendada{totalRecommended !== 1 ? "s" : ""}
            </span>
          )}
          {totalPossible > 0 && (
            <span className="text-amber-600">
              {totalPossible} possíve{totalPossible !== 1 ? "is" : "l"}
            </span>
          )}
          <span>
            {meta.companiesSearched} empresa{meta.companiesSearched !== 1 ? "s" : ""} pesquisada{meta.companiesSearched !== 1 ? "s" : ""}
          </span>
          <span>{meta.totalFound} perfis analisados</span>
          <span>{meta.excluded} excluídos</span>
        </div>
      )}

      {results.map((group) => (
        <CompanySection key={group.companyUrn} group={group} />
      ))}
    </div>
  );
}
