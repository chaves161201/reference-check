import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/db";
import { Bell } from "@/components/bell";
import { feedFor, myFollows, toggleFollow, toggleSaved, type FeedTab } from "@/jobs/feed-user";
import { searchCompanies } from "@/jobs/feed";

export const metadata = { title: "Seu feed | Trust Work" };

type SP = { aba?: string; q?: string; modelo?: string | string[]; pais?: string | string[]; cargo?: string | string[]; empresa?: string | string[] };
const arr = (v?: string | string[]) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const MODELS = [["remote", "Remoto"], ["hybrid", "Híbrido"], ["onsite", "Presencial"]] as const;
const MODEL_LABEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
const COUNTRIES = [["BR", "Brasil"], ["PT", "Portugal"], ["MX", "México"]] as const;
const REL: Record<string, string> = { pending_acceptance: "Aguardando aceite", accepted: "Aceita", declined: "Recusada", expired: "Expirou", blocked: "Bloqueada" };

const chip = (on: boolean) => `h-9 rounded-full px-4 leading-9 text-sm ${on ? "bg-[var(--tw-dk)] text-white" : "bg-white"}`;

async function Inner({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar?next=/vagas");
  const tab: FeedTab = sp.aba === "salvas" ? "salvas" : sp.aba === "ind" ? "ind" : "tudo";
  const filters = {
    q: sp.q,
    workModel: arr(sp.modelo),
    country: arr(sp.pais),
    roles: arr(sp.cargo),
    companyIds: arr(sp.empresa),
  };
  const [feed, fol] = await Promise.all([feedFor(db(), userId, tab, filters), myFollows(db(), userId)]);
  const found = sp.q ? await searchCompanies(db(), sp.q) : [];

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
  async function sugerir(form: FormData) {
    "use server";
    // registro da sugestão entra com a tabela de sugestões; por ora só confirma na tela
    redirect(`/vagas?q=${encodeURIComponent(String(form.get("name")))}&sugerido=1`);
  }

  const nActive = filters.workModel.length + filters.country.length + filters.roles.length + filters.companyIds.length;
  const qs = (o: Record<string, string>) => `/vagas?${new URLSearchParams(o)}`;

  return (
    <div className="min-h-screen bg-[var(--tw-wash)] tracking-tight text-[var(--tw-ink)]">
      <header className="flex h-16 items-center gap-4 bg-white px-6 shadow-[0_1px_0_rgba(66,87,138,.15)]">
        <Link href="/vagas" aria-label="Trust Work" className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</Link>
        <form action="/vagas" className="flex-1">
          <input name="q" defaultValue={sp.q} placeholder="Pesquisar empresas e vagas" className="h-10 w-full max-w-md rounded-[10px] bg-[var(--tw-wash)] px-4" />
        </form>
        <Bell />
        <Link href="/perfil" className="h-10 rounded-[10px] bg-[var(--tw-or)] px-4 leading-10 text-white">Meu perfil</Link>
      </header>

      <div className="mx-auto grid max-w-5xl gap-6 px-6 py-8 md:grid-cols-[1fr_260px]">
        <main>
          <h1 className="text-4xl font-medium">Seu feed.</h1>
          <p className="mt-1 text-[var(--tw-body)]">Vagas das empresas e cargos que você segue, e o andamento das suas indicações.</p>

          <nav className="mt-6 flex flex-wrap items-center gap-2" aria-label="Abas do feed">
            {([["tudo", "Tudo"], ["salvas", "Vagas salvas"], ["ind", "Indicações"]] as const).map(([k, l]) => (
              <Link key={k} href={qs({ ...(k === "tudo" ? {} : { aba: k }), ...(sp.q ? { q: sp.q } : {}) })} className={chip(tab === k)}>{l}</Link>
            ))}
          </nav>

          {tab !== "ind" && (
            <details className="mt-3 rounded-xl bg-white p-4" open={nActive > 0}>
              <summary className="cursor-pointer text-sm">Filtros{nActive > 0 ? ` (${nActive})` : ""}</summary>
              <form action="/vagas" className="mt-3 grid gap-4 sm:grid-cols-2">
                {tab !== "tudo" && <input type="hidden" name="aba" value={tab} />}
                {sp.q && <input type="hidden" name="q" value={sp.q} />}
                <fieldset><legend className="mb-1 font-mono text-xs uppercase text-[var(--tw-mute)]">Modelo</legend>
                  {MODELS.map(([k, l]) => <label key={k} className="mr-3 text-sm"><input type="checkbox" name="modelo" value={k} defaultChecked={filters.workModel.includes(k)} /> {l}</label>)}
                </fieldset>
                <fieldset><legend className="mb-1 font-mono text-xs uppercase text-[var(--tw-mute)]">País</legend>
                  {COUNTRIES.map(([k, l]) => <label key={k} className="mr-3 text-sm"><input type="checkbox" name="pais" value={k} defaultChecked={filters.country.includes(k)} /> {l}</label>)}
                </fieldset>
                <fieldset><legend className="mb-1 font-mono text-xs uppercase text-[var(--tw-mute)]">Cargo</legend>
                  <input name="cargo" defaultValue={filters.roles[0]} placeholder="Ex.: Backend Sênior" className="h-10 w-full rounded-[10px] border border-[var(--tw-rule)] px-3" />
                </fieldset>
                <div className="flex items-end gap-3">
                  <button className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-5 text-white">Aplicar</button>
                  <Link href={tab === "tudo" ? "/vagas" : `/vagas?aba=${tab}`} className="text-sm text-[var(--tw-body)] underline">Limpar filtros</Link>
                </div>
              </form>
            </details>
          )}

          {sp.q && found.length === 0 && (
            <section className="mt-4 rounded-xl bg-white p-5">
              <p><b className="font-medium">{sp.q}</b> ainda não usa a nossa plataforma.</p>
              <form action={sugerir} className="mt-3"><input type="hidden" name="name" value={sp.q} /><button className="h-10 rounded-[10px] bg-[var(--tw-or)] px-5 text-white">Sugerir para a empresa</button></form>
            </section>
          )}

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
              <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">{tab === "salvas" ? "Você ainda não salvou vagas." : "Nenhuma vaga com esses filtros. Siga empresas e cargos ao lado pra montar seu feed."}</p>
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
            {fol.companies.length === 0 && <p className="mt-2 text-sm text-[var(--tw-body)]">Pesquise uma empresa e siga.</p>}
            {fol.companies.map((c) => (
              <form key={c.id} action={seguir} className="mt-2 flex items-center justify-between text-sm">
                <span>{c.name}</span><input type="hidden" name="kind" value="company" /><input type="hidden" name="ref" value={c.id} /><button className="text-[var(--tw-mute)]">Deixar de seguir</button>
              </form>
            ))}
            {found.filter((c) => !fol.companies.some((f) => f.id === c.id)).map((c) => (
              <form key={c.id} action={seguir} className="mt-2 flex items-center justify-between text-sm">
                <span>{c.name}</span><input type="hidden" name="kind" value="company" /><input type="hidden" name="ref" value={c.id} /><button className="text-[var(--tw-or)]">Seguir</button>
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
            <form action={seguir} className="mt-3 flex gap-2">
              <input type="hidden" name="kind" value="role" />
              <input name="ref" placeholder="Adicionar cargo" className="h-10 min-w-0 flex-1 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />
              <button className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-3 text-sm text-white">Seguir</button>
            </form>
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
