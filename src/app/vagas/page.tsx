import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { welcomeGate } from "@/components/welcome-gate";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/db";
import { FollowList } from "@/components/follow-list";
import { FeedHeader } from "@/components/feed-header";
import { FeedBar } from "@/components/feed-bar";
import { RoleCombobox } from "@/components/role-combobox";
import { canonicalRole } from "@/jobs/roles";
import { cardExtras } from "@/jobs/card-extras";
import { CompanyLogo } from "@/components/company-logo";
import { referralRequests, users } from "@/db/schema";
import { and, desc, eq } from "drizzle-orm";
import { feedFor, myFollows, toggleFollow, toggleSaved, type FeedTab } from "@/jobs/feed-user";

export const metadata = { title: "Vagas para você | Trust Work" };

type SP = { aba?: string; modelo?: string | string[]; cargo?: string | string[]; seg?: string; segc?: string; erro?: string };
const arr = (v?: string | string[]) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const MODEL_LABEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
const REL: Record<string, string> = { pending_acceptance: "Aguardando aceite", accepted: "Aceita", declined: "Recusada", expired: "Expirou", blocked: "Bloqueada" };

async function Inner({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar?next=/vagas");
  await welcomeGate(userId, "/vagas");
  const tab: FeedTab = sp.aba === "salvas" ? "salvas" : sp.aba === "ind" ? "ind" : "tudo";
  const cargos = [...new Set(arr(sp.cargo).filter(Boolean).map((c) => canonicalRole(c) ?? c))];
  const filters = {
    workModel: arr(sp.modelo),
    roles: cargos,
    onlyCompanies: sp.seg === "1",
    onlyRoles: sp.segc === "1",
  };
  const [feed, fol] = await Promise.all([feedFor(db(), userId, tab, filters), myFollows(db(), userId)]);
  const extras = feed.kind === "jobs" ? await cardExtras(db(), userId, [...new Set(feed.items.map((j) => j.companyId))]) : null;
  const asked =
    tab === "tudo"
      ? await db()
          .select({ id: referralRequests.id, name: users.name, photoUrl: users.photoUrl, linkedinUrl: users.linkedinUrl })
          .from(referralRequests)
          .innerJoin(users, eq(users.id, referralRequests.requesterId))
          .where(and(eq(referralRequests.targetId, userId), eq(referralRequests.status, "sent")))
          .orderBy(desc(referralRequests.createdAt))
          .limit(4)
      : [];

  async function salvar(form: FormData) {
    "use server";
    await toggleSaved(db(), userId!, String(form.get("id")));
    revalidatePath("/vagas");
  }
  async function seguir(form: FormData) {
    "use server";
    await toggleFollow(db(), userId!, ({ role: "role", company_ext: "company_ext" } as const)[String(form.get("kind")) as "role"] ?? "company", String(form.get("ref")));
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
          <h1 className="text-4xl font-medium">Vagas para você.</h1>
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
          {nActive > 0 && <p className="mt-3 text-sm text-[var(--tw-body)]">Filtrando a lista. Vagas para você mostra empresas e cargos que você segue.</p>}

          {tab === "tudo" && feed.kind === "jobs" && feed.items.length > 0 && (
            <section className="mt-5 rounded-xl bg-[var(--tw-dk)] p-5 text-white">
              <div className="font-mono text-xs uppercase tracking-[.04em] opacity-70">Essas vagas procuram indicação</div>
              <h2 className="mt-1 text-xl font-medium">Conhece alguém pra alguma delas? Indique.</h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                {feed.items.slice(0, 3).map((j) => (
                  <Link key={j.id} href={`/indicar?vaga=${j.id}`} className="flex items-center gap-3 rounded-[10px] bg-white/10 p-3 hover:bg-white/20">
                    <CompanyLogo name={j.companyName} url={extras?.logos.get(j.companyId)} size={36} />
                    <span className="min-w-0"><span className="block truncate text-sm font-medium">{j.title}</span><span className="block truncate text-xs opacity-70">{j.companyName}</span></span>
                  </Link>
                ))}
              </div>
              <Link href="/indicar" className="mt-4 inline-block h-11 rounded-[10px] bg-[var(--tw-or)] px-6 text-base font-medium leading-[44px] text-white hover:bg-[var(--tw-or2)]">Indicar alguém</Link>
            </section>
          )}
          {asked.length > 0 && (
            <section className="mt-4 rounded-xl bg-[#fff1ec] p-5">
              <div className="font-mono text-xs uppercase tracking-[.04em] text-[#c4290a]">Você trabalhou com essas pessoas</div>
              <h2 className="mt-1 text-xl font-medium">Como foi a experiência? Elas pediram sua indicação.</h2>
              <ul className="mt-3 space-y-2">
                {asked.map((a) => (
                  <li key={a.id} className="flex items-center gap-3 rounded-[10px] bg-white p-3">
                    {a.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={a.photoUrl} alt="" referrerPolicy="no-referrer" className="h-10 w-10 rounded-full object-cover" />
                    ) : (
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--tw-wash)] text-sm">{a.name.slice(0, 2).toUpperCase()}</span>
                    )}
                    <span className="min-w-0 flex-1 truncate font-medium">{a.name}</span>
                    <Link href={`/indicar${a.linkedinUrl ? `?url=${encodeURIComponent(a.linkedinUrl)}` : ""}`} className="h-9 shrink-0 rounded-[10px] bg-[var(--tw-dk)] px-4 text-sm leading-9 text-white">Indicar</Link>
                  </li>
                ))}
              </ul>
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
              <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">{tab === "salvas" ? "Você ainda não salvou vagas." : "Nenhuma vaga por aqui ainda. Siga empresas e cargos ao lado pra montar suas vagas."}</p>
            ) : feed.items.map((j) => {
              const logo = extras?.logos.get(j.companyId);
              const know = extras?.friends.get(j.companyId) ?? [];
              return (
                <article key={j.id} className="group relative rounded-xl border border-transparent bg-white p-5 transition-colors hover:border-[var(--tw-rule)] hover:bg-[#fff8f5]">
                  <Link href={`/vagas/${j.id}`} aria-label={`${j.title}, ${j.companyName}`} className="absolute inset-0 rounded-xl" />
                  <div className="flex items-start gap-4">
                    <CompanyLogo name={j.companyName} url={logo} size={52} />
                    <div className="min-w-0 flex-1">
                      <div className="text-lg font-medium group-hover:underline">{j.title}</div>
                      <div className="text-sm text-[var(--tw-body)]">{j.companyName} · {j.city ?? j.country} · {MODEL_LABEL[j.workModel] ?? j.workModel}</div>
                      {know.length > 0 && (
                        <div className="mt-2 flex items-center gap-2 text-xs text-[var(--tw-body)]">
                          <span className="flex -space-x-2">
                            {know.map((k) =>
                              k.photoUrl ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img key={k.id} src={k.photoUrl} alt="" referrerPolicy="no-referrer" className="h-6 w-6 rounded-full border-2 border-white object-cover" />
                              ) : (
                                <span key={k.id} className="grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[var(--tw-wash)] text-[9px]">{k.name.slice(0, 2).toUpperCase()}</span>
                              ),
                            )}
                          </span>
                          <span>Você conhece {know.map((k) => k.name.split(" ")[0]).join(", ")} aí</span>
                        </div>
                      )}
                    </div>
                    <div className="relative z-10 flex flex-col items-end gap-2 sm:flex-row sm:items-center">
                      {j.exclusive && <span className="rounded-full bg-[#fff1ec] px-3 py-1 text-[13px] text-[#c4290a]">Vaga exclusiva Trust Work</span>}
                      <form action={salvar}>
                        <input type="hidden" name="id" value={j.id} />
                        <button
                          aria-label={j.saved ? "Remover dos salvos" : "Salvar vaga"}
                          className={`h-9 rounded-full border px-3 text-sm transition-colors ${j.saved ? "border-[var(--tw-dk)] bg-[var(--tw-dk)] text-white hover:bg-[#1c2a38]" : "border-[var(--tw-rule)] bg-white hover:border-[var(--tw-dk)] hover:bg-[var(--tw-wash)]"}`}
                        >
                          {j.saved ? "✓ Salva" : "Salvar"}
                        </button>
                      </form>
                      {j.saved && tab !== "salvas" && <Link href="/vagas?aba=salvas" className="text-xs text-[var(--tw-body)] underline">Ver em Vagas salvas</Link>}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>

        <aside className="space-y-4">
          <FollowList
            title="Empresas que você segue"
            action={seguir}
            empty="Pesquise uma empresa no topo e siga."
            items={[
              ...fol.companies.map((c) => ({ key: c.id, label: c.name, kind: "company", ref: c.id })),
              ...fol.waiting.map((w) => ({ key: w.ref, label: w.name, sub: "Avisamos quando entrar", kind: "company_ext", ref: w.ref })),
            ]}
          />
          <FollowList title="Cargos que você segue" action={seguir} empty="Siga cargos pra ver as vagas deles no feed."  items={fol.roles.map((r) => ({ key: r, label: r, kind: "role", ref: r }))}>
            <form action={seguirCargo} className="mt-3 flex gap-2">
              <RoleCombobox name="ref" required placeholder="Adicionar cargo" className="h-10 w-full rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />
              <button className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-3 text-sm text-white">Seguir</button>
            </form>
            {sp.erro === "cargo" && <p className="mt-2 text-xs text-[#d92d20]">Escolha uma das opções que aparecem enquanto você digita.</p>}
          </FollowList>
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
