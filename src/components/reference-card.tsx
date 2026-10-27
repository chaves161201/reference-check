import type { ReferenceResult } from "@/lib/types";

interface Props {
  reference: ReferenceResult;
}

export function ReferenceCard({ reference }: Props) {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-5 transition-colors hover:border-stone-300">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-stone-900 truncate">
            {reference.name}
          </h3>
          <p className="mt-0.5 text-sm text-stone-500 truncate">
            {reference.role}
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
        <span className="inline-flex items-center rounded-lg bg-stone-100 px-2.5 py-1 text-xs text-stone-600">
          {reference.period}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span className="text-xs text-stone-500">{reference.relationship}</span>
      </div>
    </div>
  );
}
