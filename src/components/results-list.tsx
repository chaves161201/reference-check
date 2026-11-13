"use client";

import React, { useState } from "react";
import type { V3Reference, ReferenceSearchResponseV3 } from "@/lib/types";

interface PreviousCompanyMeta {
  name: string;
  urn: string;
  candidatePeriod: string;
  candidateRoles: string[];
}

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

interface CompanyGroup {
  company: PreviousCompanyMeta | null;
  label: string;
  recommended: V3Reference[];
  possible: V3Reference[];
  other: V3Reference[];
  total: number;
}

const SOURCE_LABELS: Record<string, string> = {
  post_mention: "Mencionado em post",
  farewell_comment: "Comentário de despedida",
  post_comment: "Comentário em post",
  endorser: "Endossador",
  current_function_match: "Colega (mesma função)",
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

function groupByCompany(
  refs: V3Reference[],
  previousCompanies: PreviousCompanyMeta[],
): CompanyGroup[] {
  const companyMap = new Map<string, CompanyGroup>();

  for (const company of previousCompanies) {
    companyMap.set(company.urn, {
      company,
      label: `${company.name} · ${company.candidateRoles[0] || ""} · ${company.candidatePeriod}`,
      recommended: [],
      possible: [],
      other: [],
      total: 0,
    });
  }

  const ungrouped: CompanyGroup = {
    company: null,
    label: "Outras referências",
    recommended: [],
    possible: [],
    other: [],
    total: 0,
  };

  for (const ref of refs) {
    const group = ref.companyUrn ? companyMap.get(ref.companyUrn) : undefined;
    const target = group || ungrouped;

    if (ref.group === "recommended") target.recommended.push(ref);
    else if (ref.group === "possible") target.possible.push(ref);
    else target.other.push(ref);
    target.total++;
  }

  const groups: CompanyGroup[] = [];
  for (const company of previousCompanies) {
    const group = companyMap.get(company.urn);
    if (group && group.total > 0) groups.push(group);
  }
  if (ungrouped.total > 0) groups.push(ungrouped);

  return groups;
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

function GroupLabel({ group }: { group: "recommended" | "possible" | "other" }) {
  const labels = {
    recommended: "Recomendadas",
    possible: "Possíveis",
    other: "Outras",
  };
  const colors = {
    recommended: "text-emerald-600",
    possible: "text-amber-600",
    other: "text-stone-400",
  };
  return (
    <span className={`text-[10px] font-semibold uppercase tracking-wider ${colors[group]}`}>
      {labels[group]}
    </span>
  );
}

function PersonCard({ reference }: { reference: V3Reference }) {
  const uniqueSources = Array.from(
    new Map(reference.discoveryPaths.map(p => [p.source, p])).values(),
  );

  return (
    <div className="py-3 first:pt-0 last:pb-0">
      <div className="min-w-0 space-y-1.5">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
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
            <p className="mt-0.5 text-xs text-stone-500 line-clamp-1">
              {reference.headline}
            </p>
          )}
        </div>

        <p className="text-[13px] text-stone-600 leading-relaxed">
          {reference.justification}
          {reference.discoveryLinks && reference.discoveryLinks.length > 0 && (
            <>
              {" "}
              {reference.discoveryLinks.map((link, i) => (
                <a
                  key={i}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-xs underline"
                >
                  Ver post{reference.discoveryLinks.length > 1 ? ` ${i + 1}` : ""}
                </a>
              )).reduce<React.ReactNode[]>((acc, el, i) => i === 0 ? [el] : [...acc, " · ", el], [])}
            </>
          )}
        </p>

        <div className="flex flex-wrap gap-1">
          {uniqueSources.map((path, idx) => (
            <span
              key={idx}
              className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] bg-stone-50 text-stone-500 border border-stone-100"
            >
              {SOURCE_LABELS[path.source] || path.source}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReferenceSubgroup({
  group,
  references,
}: {
  group: "recommended" | "possible" | "other";
  references: V3Reference[];
}) {
  if (references.length === 0) return null;

  return (
    <div>
      <div className="mb-1">
        <GroupLabel group={group} />
      </div>
      <div className="divide-y divide-stone-50">
        {references.map((ref) => (
          <PersonCard key={ref.id} reference={ref} />
        ))}
      </div>
    </div>
  );
}

function CompanySection({
  group,
  defaultOpen,
}: {
  group: CompanyGroup;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <section className="border border-stone-150 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-stone-50 hover:bg-stone-100 transition-colors"
      >
        <div className="text-left min-w-0">
          <h2 className="text-sm font-semibold text-stone-800 truncate">
            {group.company?.name || "Outras referências"}
          </h2>
          {group.company && (
            <p className="text-xs text-stone-400 mt-0.5 truncate">
              {group.company.candidateRoles[0]}
              {group.company.candidatePeriod ? ` · ${group.company.candidatePeriod}` : ""}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-stone-400">
            {group.total} {group.total === 1 ? "pessoa" : "pessoas"}
          </span>
          <ChevronIcon open={open} />
        </div>
      </button>

      {open && (
        <div className="px-4 py-3 space-y-4">
          <ReferenceSubgroup group="recommended" references={group.recommended} />
          <ReferenceSubgroup group="possible" references={group.possible} />
          <ReferenceSubgroup group="other" references={group.other} />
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

  const previousCompanies: PreviousCompanyMeta[] = meta?.previousCompanies ?? [];

  const allRefs = [...results.recommended, ...results.possible, ...results.other];
  const interactionRefs = allRefs.filter(r => r.discoveryTier === "interaction");
  const orgRefs = allRefs.filter(r => r.discoveryTier === "org");

  const interactionGroups = groupByCompany(interactionRefs, previousCompanies);
  const orgGroups = groupByCompany(orgRefs, previousCompanies);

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

      {interactionRefs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <h2 className="text-sm font-semibold text-stone-800">
              Conhecidos por interações
            </h2>
            <span className="text-xs text-stone-400">
              {interactionRefs.length} pessoa{interactionRefs.length !== 1 ? "s" : ""}
            </span>
          </div>
          <p className="text-xs text-stone-400 -mt-1">
            Garantia de relação: encontrados via comentários, menções ou endorsements
          </p>
          <div className="space-y-3">
            {interactionGroups.map((group, idx) => (
              <CompanySection
                key={`int-${group.company?.urn || "ungrouped"}`}
                group={group}
                defaultOpen={idx === 0}
              />
            ))}
          </div>
        </div>
      )}

      {orgRefs.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            <h2 className="text-sm font-semibold text-stone-800">
              Conhecidos por organograma
            </h2>
            <span className="text-xs text-stone-400">
              {orgRefs.length} pessoa{orgRefs.length !== 1 ? "s" : ""}
            </span>
          </div>
          <p className="text-xs text-stone-400 -mt-1">
            Encontrados via busca na empresa, com sobreposição temporal confirmada
          </p>
          <div className="space-y-3">
            {orgGroups.map((group, idx) => (
              <CompanySection
                key={`org-${group.company?.urn || "ungrouped"}`}
                group={group}
                defaultOpen={interactionRefs.length === 0 && idx === 0}
              />
            ))}
          </div>
        </div>
      )}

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
