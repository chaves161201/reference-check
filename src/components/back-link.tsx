import Link from "next/link";

/** Caminho de volta padrão das páginas internas. */
export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="mb-4 inline-block text-sm text-[var(--tw-body)] hover:text-[var(--tw-ink)]">
      ← {children}
    </Link>
  );
}
