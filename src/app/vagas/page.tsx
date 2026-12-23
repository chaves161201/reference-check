import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/db";
import { FeedHeader } from "@/components/feed-header";
import { FeedBar } from "@/components/feed-bar";
import { RoleCombobox } from "@/components/role-combobox";
import { canonicalRole } from "@/jobs/roles";
import { feedFor, myFollows, toggleFollow, toggleSaved, type FeedTab } from "@/jobs/feed-user";

export const metadata = { title: "Seu feed | Trust Work" };

type SP = { aba?: string; modelo?: string | string[]; cargo?: string | string[]; seg?: string; segc?: string; erro?: string };
const arr = (v?: string | string[]) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const MODEL_LABEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
const REL: Record<string, string> = { pending_acceptance: "Aguardando aceite", accepted: "Aceita", declined: "Recusada", expired: "Expirou", blocked: "Bloqueada" };

async function Inner({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar?next=/vagas");
  const tab: FeedTab = sp.aba === "salvas" ? "salvas" : sp.aba === "ind" ? "ind" : "tudo";
  const cargos = [...new Set(arr(sp.cargo).filter(Boolean).map((c) => canonicalRole(c) ?? c))];
  const filters = {
    workModel: arr(sp.modelo),
    roles: cargos,
    onlyCompanies: sp.seg === "1",
    onlyRoles: sp.segc === "1",
  };
  const [feed, fol] = await Promise.all([feedFor(db(), userId, tab, filters), myFollows(db(), userId)]);

  async function salvar(form: FormData) {
    "use server";
    await toggleSaved(db(), userId!, String(form.get("id")));
    revalidatePath("/vagas");
  }
  async function seguir(form: FormData) {
    "use server";
    await toggleFollow(db(), userId!, String(form.get("kind")) === "role" ? "role" : "company", String(form.get("ref")));
    revalidatePath("/vagas");
  }
  async function seguirCargo(form: FormData) {
    "use server";
    const role = canonicalRole(String(form.get("ref") ?? ""));
    if (!role) redirect("/vagas?erro=cargo");
    await toggleFollow(db(), userId!, "role", role);
    revalidatePath("/vagas");
    redirect("/vagas");
  }

  const nActive = filters.workModel.length + filters.roles.length + (filters.onlyCompanies ? 1 : 0) + (filters.onlyRoles ? 1 : 0);
  const qs = (o: Record<string, string>) => (Object.keys(o).length ? `/vagas?${new URLSearchParams(o)}` : "/vagas");

  return (
    <div className="min-h-screen bg-[var(--tw-wash)] tracking-tight text-[var(--tw-ink)]">
      <FeedHeader />

      <div className="mx-auto grid max-w-5xl gap-6 px-6 py-8 md:grid-cols-[1fr_260px]">
        <main>
          <h1 className="text-4xl font-medium">Seu feed.</h1>
          <p className="mt-1 text-[var(--tw-body)]">Vagas das empresas e cargos que você segue, e o andamento das suas indicações.</p>

          <FeedBar
            tabs={([["tudo", "Tudo"], ["salvas", "Vagas salvas"], ["ind", "Indicações"]] as const).map(([k, l]) => ({ href: qs(k === "tudo" ? {} : { aba: k }), label: l, active: tab === k }))}
            showFilters={tab !== "ind"}
            hidden={tab === "tudo" ? {} : { aba: tab }}
            models={filters.workModel}
            roles={cargos}
            onlyCompanies={!!filters.onlyCompanies}
            onlyRoles={!!filters.onlyRoles}
            clearHref={tab === "tudo" ? "/vagas" : `/vagas?aba=${tab}`}
            action="/vagas"
          />
          {nActive > 0 && <p className="mt-3 text-sm text-[var(--tw-body)]">Filtrando a lista. Seu feed mostra empresas e cargos que você segue.</p>}

          <div className="mt-4 space-y-3">
            {feed.kind === "ind" ? (
              feed.items.length === 0 ? (
                <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Nenhuma indicação ainda. <Link className="underline" href="/indicar">Indicar alguém</Link> ou <Link className="underline" href="/pedir">pedir uma indicação</Link>.</p>
              ) : feed.items.map((r) => (
                <article key={r.id} className={`rounded-xl p-5 ${r.mine ? "bg-[var(--tw-dk)] text-white" : "bg-[#fff1ec]"}`}>
                  <div className="font-mono text-xs uppercase opacity-70">{r.mine ? "Sua indicação" : "Você foi indicado"}</div>
                  <div className="mt-1 text-lg font-medium">{r.mine ? `Você indicou ${r.other}` : `${r.other} te indicou`}</div>
                  <p className="mt-1 text-sm opacity-80">{r.relation} · {REL[r.status] ?? r.status}</p>
                </article>
              ))
            ) : feed.items.length === 0 ? (
              <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">{tab === "salvas" ? "Você ainda não salvou vagas." : "Nenhuma vaga por aqui ainda. Siga empresas e cargos ao lado pra montar seu feed."}</p>
            ) : feed.items.map((j) => (
              <article key={j.id} className="rounded-xl bg-white p-5">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/vagas/${j.id}`} className="min-w-0">
                    <div className="text-lg font-medium">{j.title}</div>
                    <div className="text-sm text-[var(--tw-body)]">{j.companyName} · {j.city ?? j.country} · {MODEL_LABEL[j.workModel] ?? j.workModel}</div>
                  </Link>
                  <div className="flex items-center gap-2">
                    {j.exclusive && <span className="rounded-full bg-[#fff1ec] px-3 py-1 text-[13px] text-[#c4290a]">Vaga exclusiva</span>}
                    <form action={salvar}><input type="hidden" name="id" value={j.id} /><button aria-label={j.saved ? "Remover dos salvos" : "Salvar vaga"} className="h-9 rounded-full border border-[var(--tw-rule)] px-3 text-sm">{j.saved ? "Salva" : "Salvar"}</button></form>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>

        <aside className="space-y-4">
          <section className="rounded-xl bg-white p-4">
            <h2 className="font-mono text-xs uppercase text-[var(--tw-mute)]">Empresas que você segue</h2>
            {fol.companies.length === 0 && fol.waiting.length === 0 && <p className="mt-2 text-sm text-[var(--tw-body)]">Pesquise uma empresa no topo e siga.</p>}
            {fol.companies.map((c) => (
              <form key={c.id} action={seguir} className="mt-2 flex items-center justify-between text-sm">
                <span>{c.name}</span><input type="hidden" name="kind" value="company" /><input type="hidden" name="ref" value={c.id} /><button className="text-[var(--tw-mute)]">Deixar de seguir</button>
              </form>
            ))}
            {fol.waiting.map((w) => (
              <form key={w.ref} action={seguir} className="mt-2 flex items-center justify-between gap-2 text-sm">
                <span>{w.name}<small className="block text-[var(--tw-mute)]">Avisamos quando entrar</small></span>
                <input type="hidden" name="kind" value="company_ext" /><input type="hidden" name="ref" value={w.ref} /><button className="text-[var(--tw-mute)]">Deixar de seguir</button>
              </form>
            ))}
          </section>
          <section className="rounded-xl bg-white p-4">
            <h2 className="font-mono text-xs uppercase text-[var(--tw-mute)]">Cargos que você segue</h2>
            {fol.roles.map((r) => (
              <form key={r} action={seguir} className="mt-2 flex items-center justify-between text-sm">
                <span>{r}</span><input type="hidden" name="kind" value="role" /><input type="hidden" name="ref" value={r} /><button className="text-[var(--tw-mute)]">Deixar</button>
              </form>
            ))}
            <form action={seguirCargo} className="mt-3 flex gap-2">
              <RoleCombobox name="ref" required placeholder="Adicionar cargo" className="h-10 w-full rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />
              <button className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-3 text-sm text-white">Seguir</button>
            </form>
            {sp.erro === "cargo" && <p className="mt-2 text-xs text-[#d92d20]">Escolha uma das opções que aparecem enquanto você digita.</p>}
          </section>
          <Link href="/indicar" className="block rounded-xl bg-[var(--tw-or)] p-4 text-center text-white">Indicar alguém</Link>
        </aside>
      </div>
    </div>
  );
}

export default function Vagas(props: { searchParams: Promise<SP> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
