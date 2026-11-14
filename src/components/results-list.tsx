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
  };
  excluded?: Array<{ name: string; reason: string }>;
  pendingVerification?: Array<{ name: string; headline: string | null }>;
  meta?: ReferenceSearchResponseV3["meta"];
}

interface CompanyGroup {
  company: PreviousCompanyMeta | null;
  recommended: V3Reference[];
  possible: V3Reference[];
  total: number;
}

const INITIALS_COLORS = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-violet-100 text-violet-700",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-cyan-100 text-cyan-700",
  "bg-orange-100 text-orange-700",
  "bg-teal-100 text-teal-700",
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return (parts[0]?.[0] || "?").toUpperCase();
}

function getInitialsColor(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return INITIALS_COLORS[Math.abs(hash) % INITIALS_COLORS.length];
}

function groupByCompany(
  refs: V3Reference[],
  previousCompanies: PreviousCompanyMeta[],
): CompanyGroup[] {
  const companyMap = new Map<string, CompanyGroup>();

  for (const company of previousCompanies) {
    companyMap.set(company.urn, {
      company,
      recommended: [],
      possible: [],
      total: 0,
    });
  }

  const ungrouped: CompanyGroup = {
    company: null,
    recommended: [],
    possible: [],
    total: 0,
  };

  for (const ref of refs) {
    const group = ref.companyUrn ? companyMap.get(ref.companyUrn) : undefined;
    const target = group || ungrouped;

    if (ref.group === "recommended") target.recommended.push(ref);
    else target.possible.push(ref);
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
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" className="inline-block ml-0.5 shrink-0 opacity-40">
      <path d="M4.5 2H2.5C1.95 2 1.5 2.45 1.5 3V9.5C1.5 10.05 1.95 10.5 2.5 10.5H9C9.55 10.5 10 10.05 10 9.5V7.5M7 2H10V5M10 2L5.5 6.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}>
      <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ConfidenceDots({ group }: { group: "recommended" | "possible" }) {
  const filled = group === "recommended" ? 3 : 2;
  return (
    <div className="flex items-center gap-0.5" title={group === "recommended" ? "Confianca alta" : "Confianca media"}>
      {[1, 2, 3].map(i => (
        <div
          key={i}
          className={`w-1.5 h-1.5 rounded-full ${
            i <= filled
              ? group === "recommended" ? "bg-emerald-500" : "bg-amber-400"
              : "bg-stone-200"
          }`}
        />
      ))}
    </div>
  );
}

function PersonCard({ reference }: { reference: V3Reference }) {
  return (
    <div className="flex items-start gap-3 py-3.5 group">
      <div className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold ${getInitialsColor(reference.name)}`}>
        {getInitials(reference.name)}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-2">
          {reference.url ? (
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-stone-900 hover:text-blue-700 transition-colors"
            >
              {reference.name}
              <ExternalLinkIcon />
            </a>
          ) : (
            <span className="text-sm font-semibold text-stone-900">{reference.name}</span>
          )}
          <ConfidenceDots group={reference.group as "recommended" | "possible"} />
        </div>

        {reference.headline && (
          <p className="text-xs text-stone-400 line-clamp-1">{reference.headline}</p>
        )}

        <p className="text-[13px] text-stone-600 leading-relaxed">
          {reference.justification}
          {reference.discoveryLinks && reference.discoveryLinks.length > 0 && (
            <>
              {" "}
              {reference.discoveryLinks.map((link, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <span className="text-stone-300"> · </span>}
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-700 text-xs"
                  >
                    Ver post{reference.discoveryLinks.length > 1 ? ` ${i + 1}` : ""}
                  </a>
                </React.Fragment>
              ))}
            </>
          )}
        </p>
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

  const recCount = group.recommended.length;
  const posCount = group.possible.length;

  return (
    <section className="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-sm">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-3 px-5 py-4 hover:bg-stone-50/50 transition-colors"
      >
        <div className="text-left min-w-0">
          <h2 className="text-sm font-semibold text-stone-800">
            {group.company?.name || "Outras conexoes"}
          </h2>
          {group.company && (
            <p className="text-xs text-stone-400 mt-0.5">
              {group.company.candidateRoles[0]}
              {group.company.candidatePeriod ? ` · ${group.company.candidatePeriod}` : ""}
            </p>
          )}
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5">
            {recCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700">
                {recCount}
              </span>
            )}
            {posCount > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700">
                {posCount}
              </span>
            )}
          </div>
          <ChevronIcon open={open} />
        </div>
      </button>

      {open && (
        <div className="px-5 pb-4">
          {group.recommended.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-1 pt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-600">
                  Fale com essas pessoas
                </span>
              </div>
              <div className="divide-y divide-stone-100">
                {group.recommended.map(ref => (
                  <PersonCard key={ref.id} reference={ref} />
                ))}
              </div>
            </div>
          )}

          {group.possible.length > 0 && (
            <div className={group.recommended.length > 0 ? "mt-4" : ""}>
              <div className="flex items-center gap-2 mb-1 pt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-600">
                  Tambem podem ser uteis
                </span>
              </div>
              <div className="divide-y divide-stone-100">
                {group.possible.map(ref => (
                  <PersonCard key={ref.id} reference={ref} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function SummaryCard({ meta, total }: { meta: NonNullable<Props["meta"]>; total: number }) {
  return (
    <div className="rounded-2xl bg-white border border-stone-200 shadow-sm p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-lg font-semibold text-stone-900">{meta.candidateName}</h2>
          {meta.currentCompany && (
            <p className="text-sm text-stone-400 mt-0.5">Empresa atual: {meta.currentCompany}</p>
          )}
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-stone-900">{total}</p>
          <p className="text-xs text-stone-400">
            {total === 1 ? "referencia" : "referencias"}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4 mt-4 pt-3 border-t border-stone-100">
        <div className="flex items-center gap-1.5 text-xs text-stone-400">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-stone-300">
            <rect x="1" y="3" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
            <path d="M5 1V4M11 1V4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          {meta.companiesSearched.length} empresa{meta.companiesSearched.length !== 1 ? "s" : ""}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-stone-400">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-stone-300">
            <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8 4.5V8L10.5 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          {(meta.timingMs / 1000).toFixed(1)}s
        </div>
        <div className="flex items-center gap-1.5 text-xs text-stone-400">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="text-stone-300">
            <path d="M2 13L5.5 6L8.5 9L14 3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {meta.totalCredits} creditos
        </div>
      </div>
    </div>
  );
}

export function ResultsList({
  results,
  meta,
}: Props) {
  const total = results.recommended.length + results.possible.length;

  if (total === 0) {
    return (
      <div className="mt-16 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-stone-100 mb-4">
          <svg width="20" height="20" viewBox="0 0 16 16" fill="none" className="text-stone-400">
            <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M11 11L14 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
        <p className="text-sm font-medium text-stone-700">Nenhuma referencia encontrada</p>
        <p className="mt-1 text-sm text-stone-400">Tente com outro perfil.</p>
      </div>
    );
  }

  const previousCompanies: PreviousCompanyMeta[] = meta?.previousCompanies ?? [];
  const allRefs = [...results.recommended, ...results.possible];
  const companyGroups = groupByCompany(allRefs, previousCompanies);

  return (
    <div className="mt-8 space-y-4">
      {meta && <SummaryCard meta={meta} total={total} />}

      <div className="space-y-3">
        {companyGroups.map((group, idx) => (
          <CompanySection
            key={group.company?.urn || "ungrouped"}
            group={group}
            defaultOpen={idx < 2}
          />
        ))}
      </div>
    </div>
  );
}
