import Link from "next/link";
import type { ReactNode } from "react";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <header className="border-b border-[var(--tw-rule)] bg-white">
        <div className="mx-auto flex h-14 max-w-3xl items-center gap-2 px-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--tw-or)] text-sm font-semibold text-white">T</span>
            <span className="font-medium">Trust Work</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-10 tracking-tight text-[var(--tw-ink)]">
        <p className="font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Atualizado em {updated}</p>
        <h1 className="mt-2 text-4xl font-medium">{title}</h1>
        <div className="mt-8 space-y-6 text-[var(--tw-body)] [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-medium [&_h2]:text-[var(--tw-ink)] [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1">{children}</div>
      </main>
    </>
  );
}
