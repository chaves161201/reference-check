"use client";

import { useRouter } from "next/navigation";

/**
 * Volta pra tela anterior (a de onde a pessoa veio). Se ela abriu a página direto,
 * usa `href` como destino de segurança.
 */
export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  const router = useRouter();
  return (
    <a
      href={href}
      onClick={(e) => {
        let cameFromHere = false;
        try {
          cameFromHere = !!document.referrer && new URL(document.referrer).origin === window.location.origin;
        } catch {}
        if (cameFromHere && window.history.length > 1) {
          e.preventDefault();
          router.back();
        }
      }}
      className="mb-4 inline-block text-sm text-[var(--tw-body)] hover:text-[var(--tw-ink)]"
    >
      ← {children}
    </a>
  );
}
