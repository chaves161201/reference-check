"use client";

import { useState } from "react";
import type {
  ReferenceResult,
  ReferenceSearchResponse,
  CompanyGroup,
} from "@/lib/types";

interface Props {
  results: CompanyGroup[];
  meta?: ReferenceSearchResponse["meta"];
}

const TOP_COUNT = 5;

const confidenceLevelLabels: Record<string, string> = {
  candidate_declared: "Declarado pelo candidato",
  profile_inferred: "Inferido do perfil",
  corroborated: "Corroborado",
  not_confirmed: "Não confirmado",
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

function ScoreBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-24 shrink-0 text-stone-400">{label}</span>
      <div className="flex-1 h-1.5 rounded-full bg-stone-100 overflow-hidden">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
      <span className="w-6 text-right tabular-nums text-stone-500">
        {value}
      </span>
    </div>
  );
}

function ScoreBadge({ score }: { score: number }) {
  let color = "text-stone-400 bg-stone-50 border-stone-200";
  if (score >= 75)
    color = "text-emerald-700 bg-emerald-50 border-emerald-200";
  else if (score >= 55)
    color = "text-amber-700 bg-amber-50 border-amber-200";
  else if (score >= 35)
    color = "text-stone-600 bg-stone-50 border-stone-200";

  return (
    <div
      className={`flex flex-col items-center rounded-lg border px-3 py-1.5 ${color}`}
    >
      <span className="text-lg font-bold tabular-nums">{score}</span>
      <span className="text-[9px] uppercase tracking-wider opacity-70">
        aderência
      </span>
    </div>
  );
}

function ConfidencePill({
  level,
  score,
}: {
  level: string;
  score: number;
}) {
  let bg = "bg-stone-100 text-stone-500";
  if (score >= 60) bg = "bg-emerald-100 text-emerald-700";
  else if (score >= 35) bg = "bg-amber-100 text-amber-700";

  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${bg}`}
    >
      {confidenceLevelLabels[level] ?? level} ({score}%)
    </span>
  );
}

function ReferenceCard({ result }: { result: ReferenceResult }) {
  const relColor =
    relationshipColors[result.relationship] ??
    "bg-stone-100 text-stone-600";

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
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${relColor}`}
            >
              {result.relationshipLabel}
            </span>
          </div>

          <p className="mt-1 text-sm text-stone-600">
            {result.role}
            {result.period ? ` · ${result.period}` : ""}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            <ConfidencePill
              level={result.confidenceLevel}
              score={result.confidence}
            />
          </div>

          <div className="mt-3 space-y-1">
            <ScoreBar
              label="Func. Compat."
              value={result.scoreDimensions.functionalCompatibility}
              color="bg-violet-400"
            />
            <ScoreBar
              label="Evidência"
              value={result.scoreDimensions.evidenceScore}
              color="bg-blue-400"
            />
            <ScoreBar
              label="Sobreposição"
              value={result.scoreDimensions.temporalOverlap}
              color="bg-emerald-400"
            />
            <ScoreBar
              label="Hierarquia"
              value={result.scoreDimensions.hierarchicalProximity}
              color="bg-amber-400"
            />
          </div>

          {(result.evidenceTier <= 2 || result.floorApplied || result.densityModifier !== 1) && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-medium text-indigo-600">
                Tier {result.evidenceTier}
              </span>
              {result.floorApplied && (
                <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-600">
                  Floor aplicado
                </span>
              )}
              {result.densityModifier !== 1 && (
                <span className="inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-600">
                  Densidade {result.densityModifier.toFixed(2)}x
                </span>
              )}
            </div>
          )}

          {result.reasoning && (
            <p className="mt-3 text-xs text-stone-500 leading-relaxed">
              {result.reasoning}
            </p>
          )}

          {result.confidenceFactors.length > 0 && (
            <ul className="mt-2 space-y-0.5">
              {result.confidenceFactors.map((f, i) => (
                <li
                  key={i}
                  className="text-[11px] text-stone-400 before:content-['·'] before:mr-1.5"
                >
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>

        <ScoreBadge score={result.score} />
      </div>
    </div>
  );
}

function CompanySection({ group }: { group: CompanyGroup }) {
  const [expanded, setExpanded] = useState(true);
  const [showAll, setShowAll] = useState(false);

  const topRefs = group.references.slice(0, TOP_COUNT);
  const extraRefs = group.references.slice(TOP_COUNT);
  const hasExtra = extraRefs.length > 0;
  const visibleRefs = showAll ? group.references : topRefs;

  const bestScore =
    group.references.length > 0
      ? Math.max(...group.references.map((r) => r.score))
      : 0;

  let bestScoreColor = "text-stone-400";
  if (bestScore >= 75) bestScoreColor = "text-emerald-600";
  else if (bestScore >= 55) bestScoreColor = "text-amber-600";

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
              {group.references.length} referência
              {group.references.length !== 1 ? "s" : ""}
            </span>
            <span
              className={`text-xs font-medium tabular-nums ${bestScoreColor}`}
            >
              até {bestScore} pts
            </span>
          </div>
          <p className="mt-0.5 text-xs text-stone-400">
            {group.candidateRole}
            {group.candidatePeriod ? ` · ${group.candidatePeriod}` : ""}
          </p>
        </div>
        <ChevronIcon open={expanded} />
      </button>

      {expanded && (
        <div className="px-4 sm:px-5 pb-4 space-y-3">
          {visibleRefs.map((result) => (
            <ReferenceCard key={result.id} result={result} />
          ))}

          {hasExtra && !showAll && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="w-full rounded-xl border border-dashed border-stone-200 py-2.5 text-xs font-medium text-stone-500 hover:border-stone-300 hover:text-stone-700 hover:bg-stone-50 transition-colors"
            >
              Outras possíveis referências ({extraRefs.length})
            </button>
          )}

          {hasExtra && showAll && (
            <button
              type="button"
              onClick={() => setShowAll(false)}
              className="w-full rounded-xl border border-dashed border-stone-200 py-2.5 text-xs font-medium text-stone-500 hover:border-stone-300 hover:text-stone-700 hover:bg-stone-50 transition-colors"
            >
              Mostrar apenas as 5 principais
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function ResultsList({ results, meta }: Props) {
  const totalRefs = results.reduce(
    (sum, g) => sum + g.references.length,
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

  return (
    <div className="mt-10 space-y-4">
      {meta && (
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-xs text-stone-400 mb-2">
          <span className="text-sm font-medium text-stone-700">
            {totalRefs} referência{totalRefs !== 1 ? "s" : ""} para{" "}
            <span className="text-stone-900">{meta.candidateName}</span>
          </span>
          <span>
            {meta.companiesSearched} empresa
            {meta.companiesSearched !== 1 ? "s" : ""} pesquisada
            {meta.companiesSearched !== 1 ? "s" : ""}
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
