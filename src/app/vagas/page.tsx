import { Suspense } from "react";
import Link from "next/link";
import { auth } from "@/auth";
import { db } from "@/db";
import { Bell } from "@/components/bell";
import { listFeed } from "@/jobs/feed";

export const metadata = { title: "Vagas | Trust Work" };

const MODELS = [["", "Todos"], ["remote", "Remoto"], ["hybrid", "Híbrido"], ["onsite", "Presencial"]] as const;
const MODEL_LABEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };

async function Inner({ searchParams }: { searchParams: Promise<{ q?: string; modelo?: string; exclusivas?: string }> }) {
  const sp = await searchParams;
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id ?? null;
  const jobs = await listFeed(db(), userId, {
    q: sp.q,
    workModel: sp.modelo ? [sp.modelo] : undefined,
    exclusiveOnly: sp.exclusivas === "1",
  });
  return (
    <div className="min-h-screen bg-[var(--tw-wash)] tracking-tight">
      <header className="flex h-16 items-center gap-4 bg-white px-6 shadow-[0_1px_0_rgba(66,87,138,.15)]">
        <Link href="/vagas" aria-label="Trust Work" className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</Link>
        <form action="/vagas" className="flex-1">
          <input name="q" defaultValue={sp.q} placeholder="Buscar empresas e vagas" className="h-10 w-full max-w-md rounded-[10px] bg-[var(--tw-wash)] px-4" />
        </form>
        <Bell />
        <Link href="/perfil" className="h-10 rounded-[10px] bg-[var(--tw-or)] px-4 leading-10 text-white">Meu perfil</Link>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-8">
        <nav className="mb-4 flex flex-wrap gap-2" aria-label="Filtros">
          {MODELS.map(([k, l]) => (
            <Link key={k} href={`/vagas?${new URLSearchParams({ ...(sp.q ? { q: sp.q } : {}), ...(k ? { modelo: k } : {}) })}`} className={`h-9 rounded-full px-4 leading-9 text-sm ${(sp.modelo ?? "") === k ? "bg-[var(--tw-dk)] text-white" : "bg-white"}`}>{l}</Link>
          ))}
          <Link href={`/vagas?${new URLSearchParams({ ...(sp.q ? { q: sp.q } : {}), exclusivas: "1" })}`} className={`h-9 rounded-full px-4 leading-9 text-sm ${sp.exclusivas === "1" ? "bg-[var(--tw-dk)] text-white" : "bg-white"}`}>Vaga exclusiva</Link>
        </nav>
        {jobs.length === 0 ? (
          <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">
            {sp.q ? `${sp.q} ainda não usa a nossa plataforma, ou não tem vagas abertas agora.` : "Nenhuma vaga aberta por enquanto."}
          </p>
        ) : (
          <ul className="space-y-3">
            {jobs.map((j) => (
              <li key={j.id}>
                <Link href={`/vagas/${j.id}`} className="block rounded-xl bg-white p-5 hover:bg-[#fafafc]">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-lg font-medium">{j.title}</div>
                      <div className="text-sm text-[var(--tw-body)]">{j.companyName} · {j.city ?? j.country} · {MODEL_LABEL[j.workModel] ?? j.workModel}</div>
                    </div>
                    {j.exclusive && <span className="rounded-full bg-[#fff1ec] px-3 py-1 text-[13px] text-[#c4290a]">Vaga exclusiva</span>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default function Vagas(props: { searchParams: Promise<{ q?: string; modelo?: string; exclusivas?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
