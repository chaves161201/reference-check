import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/db";
import { BackLink } from "@/components/back-link";
import { FeedHeader } from "@/components/feed-header";
import { listFeed, searchCompanies } from "@/jobs/feed";
import { myFollows, toggleFollow } from "@/jobs/feed-user";
import { SearchFilters } from "@/components/search-filters";
import { canonicalRole, roleMatches } from "@/jobs/roles";
import { extRef } from "@/jobs/feed-user";
import { searchLinkedInCompanies, type LinkedInCompanyHit } from "@/lib/hdw-client";
import { hdwErrorMessage } from "@/lib/hdw-error";
import { hdwEnabled } from "@/profile/manual";

export const metadata = { title: "Pesquisa | Trust Work" };

type SP = {
  q?: string; sugerido?: string; t?: string; o?: string;
  modelo?: string | string[]; cargo?: string | string[]; cidade?: string; sal?: string; exc?: string; seg?: string; segc?: string; li?: string;
};
const arr = (v?: string | string[]) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const MODEL_LABEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
const COLORS = ["#820ad1", "#ea1d2c", "#3c64f4", "#00a868", "#1a1a2e", "#f71963", "#0086ff", "#be0380", "#2b5cff", "#018762"];

function Logo({ name }: { name: string }) {
  const hash = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  return <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[10px] text-sm font-semibold text-white" style={{ background: COLORS[hash % COLORS.length] }}>{name.slice(0, 2).toLowerCase()}</div>;
}

const money = (n: number) => `R$ ${(n / 1000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil`;

async function Inner({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const tab = sp.t === "emp" ? "emp" : "vagas";
  const order = sp.o === "sal" ? "sal" : "rec";
  const models = arr(sp.modelo);
  const roles = [...new Set(arr(sp.cargo).map((c) => c.trim()).filter(Boolean).map((c) => canonicalRole(c) ?? c))];
  const city = (sp.cidade ?? "").trim();
  const salary = sp.sal && /^\d+$/.test(sp.sal) ? sp.sal : "";
  const exclusive = sp.exc === "1";
  const onlyFollowed = sp.seg === "1";
  const onlyRoles = sp.segc === "1";
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect(`/entrar?next=${encodeURIComponent(`/busca?q=${q}`)}`);

  const uid = userId!;
  async function load() {
    const [companies, rawJobs, fol] = await Promise.all([
      q ? searchCompanies(db(), q) : Promise.resolve([]),
      listFeed(db(), uid, { q: q || undefined, workModel: models, exclusiveOnly: exclusive }),
      myFollows(db(), uid),
    ]);
    const following = new Set(fol.companies.map((c) => c.id));
    const waitingRefs = new Set(fol.waiting.map((w) => w.ref));
    const waiting = fol.waiting.some((w) => w.name.toLowerCase() === q.toLowerCase());
    let hits: LinkedInCompanyHit[] = [];
    let liError = "";
    if (tab === "emp" && q && sp.li === "1") {
      try {
        const onPlatform = new Set(companies.map((c) => c.slug));
        hits = (await searchLinkedInCompanies(q)).filter((h) => !onPlatform.has(h.slug));
      } catch (e) {
        liError = hdwErrorMessage(e);
      }
    }
    let jobs = rawJobs;
    if (roles.length) jobs = jobs.filter((j) => roles.some((r) => roleMatches(j.role ?? j.title, r)));
    if (city) jobs = jobs.filter((j) => (j.city ?? "").toLowerCase().includes(city.toLowerCase()));
    if (salary) jobs = jobs.filter((j) => (j.salaryMax ?? j.salaryMin ?? 0) >= Number(salary));
    if (onlyFollowed || onlyRoles) jobs = jobs.filter((j) => (onlyFollowed && following.has(j.companyId)) || (onlyRoles && fol.roles.some((r) => roleMatches(j.role ?? j.title, r))));
    if (order === "sal") jobs = [...jobs].sort((a, b) => (b.salaryMax ?? b.salaryMin ?? 0) - (a.salaryMax ?? a.salaryMin ?? 0));
    const filtersOn = models.length + roles.length + (city ? 1 : 0) + (salary ? 1 : 0) + (exclusive ? 1 : 0) + (onlyFollowed ? 1 : 0) + (onlyRoles ? 1 : 0);

    // empresas: as que batem com o nome, mais as das vagas que passaram nos filtros
    const jobCompanies = new Map(jobs.map((j) => [j.companyId, { id: j.companyId, name: j.companyName, slug: j.companySlug, n: 0 }]));
    jobs.forEach((j) => { jobCompanies.get(j.companyId)!.n++; });
    const compList = filtersOn > 0
      ? [...jobCompanies.values()]
      : [...new Map([...companies.map((c) => [c.id, { id: c.id, name: c.name, slug: c.slug, n: jobs.filter((j) => j.companyId === c.id).length }] as const), ...[...jobCompanies.entries()]]).values()];

    return { companies, following, waitingRefs, waiting, hits, liError, jobs, filtersOn, compList, fol };
  }
  let data: Awaited<ReturnType<typeof load>>;
  try {
    data = await load();
  } catch (e) {
    console.error("busca:", e);
    const admin = (process.env.ADMIN_EMAILS ?? "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean).includes(String((session?.user as { email?: string } | undefined)?.email ?? "").toLowerCase());
    return (
      <div className="min-h-screen bg-[var(--tw-wash)] tracking-tight text-[var(--tw-ink)]">
        <FeedHeader q={q} />
        <main className="mx-auto max-w-xl px-6 py-12">
          <h1 className="text-3xl font-medium">Não conseguimos pesquisar agora</h1>
          <p className="mt-2 text-[var(--tw-body)]">Tente de novo em instantes.</p>
          {admin && <pre className="mt-4 whitespace-pre-wrap rounded-xl bg-white p-4 text-xs">{e instanceof Error ? e.message.slice(0, 600) : String(e)}</pre>}
        </main>
      </div>
    );
  }
  const { companies, following, waitingRefs, waiting, hits, liError, jobs, filtersOn, compList, fol } = data;

  async function seguir(form: FormData) {
    "use server";
    const kind = String(form.get("kind")) === "company_ext" ? "company_ext" : "company";
    await toggleFollow(db(), userId!, kind, String(form.get("ref")));
    revalidatePath("/busca");
    redirect(String(form.get("back") || `/busca?q=${encodeURIComponent(String(form.get("q") ?? ""))}`));
  }
  async function sugerir(form: FormData) {
    "use server";
    // o registro da sugestão entra junto com a tabela de sugestões; por ora só confirma na tela
    redirect(`/busca?q=${encodeURIComponent(String(form.get("q") ?? ""))}&sugerido=1`);
  }

  const params = (extra: Record<string, string | undefined>) => {
    const u = new URLSearchParams();
    if (q) u.set("q", q);
    models.forEach((m) => u.append("modelo", m));
    roles.forEach((r) => u.append("cargo", r));
    if (city) u.set("cidade", city);
    if (salary) u.set("sal", salary);
    if (exclusive) u.set("exc", "1");
    if (onlyFollowed) u.set("seg", "1");
    if (onlyRoles) u.set("segc", "1");
    if (tab === "emp") u.set("t", "emp");
    if (order === "sal") u.set("o", "sal");
    for (const [k, v] of Object.entries(extra)) v === undefined ? u.delete(k) : u.set(k, v);
    if (!("li" in extra)) u.delete("li");
    return `/busca?${u}`;
  };
  const back = params({});
  const hidden: Record<string, string> = { ...(q ? { q } : {}), ...(tab === "emp" ? { t: "emp" } : {}), ...(order === "sal" ? { o: "sal" } : {}) };
  const chips: [string, string][] = [
    ...models.map((m) => [MODEL_LABEL[m] ?? m, `/busca?${(() => { const u = new URLSearchParams(params({}).split("?")[1]); u.delete("modelo"); models.filter((x) => x !== m).forEach((x) => u.append("modelo", x)); return u; })()}`] as [string, string]),
    ...roles.map((r) => [r, `/busca?${(() => { const u = new URLSearchParams(params({}).split("?")[1]); u.delete("cargo"); roles.filter((x) => x !== r).forEach((x) => u.append("cargo", x)); return u; })()}`] as [string, string]),
    ...(city ? [[city, params({ cidade: undefined })] as [string, string]] : []),
    ...(salary ? [[`A partir de ${money(Number(salary))}`, params({ sal: undefined })] as [string, string]] : []),
    ...(exclusive ? [["Exclusivas", params({ exc: undefined })] as [string, string]] : []),
    ...(onlyFollowed ? [["Empresas que sigo", params({ seg: undefined })] as [string, string]] : []),
    ...(onlyRoles ? [["Cargos que sigo", params({ segc: undefined })] as [string, string]] : []),
  ];

  return (
    <div className="min-h-screen bg-[var(--tw-wash)] tracking-tight text-[var(--tw-ink)]">
      <FeedHeader q={q} />
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-8 md:grid-cols-[280px_minmax(0,1fr)]">
        <aside>
          <SearchFilters hidden={hidden} models={models} roles={roles} city={city} salary={salary} exclusive={exclusive} followed={onlyFollowed} followedRoles={onlyRoles} clearHref={`/busca?${new URLSearchParams(hidden)}`} active={filtersOn} />
        </aside>
        <main>
          <BackLink href="/vagas">Voltar</BackLink>
          <h1 className="text-4xl font-medium leading-none">{q ? <>Resultados para &ldquo;{q}&rdquo;</> : "Explorar"}</h1>
          <p className="mb-5 mt-2 text-[var(--tw-body)]">Vagas e empresas de tecnologia que aceitam indicação.</p>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex gap-1 rounded-xl border border-[var(--tw-rule)] bg-white p-1">
              {([["vagas", "Vagas"], ["emp", "Empresas"]] as const).map(([k, l]) => (
                <Link key={k} href={params({ t: k === "emp" ? "emp" : undefined })} className={`h-9 rounded-lg px-4 text-sm leading-9 ${tab === k ? "bg-[var(--tw-ink)] text-white" : "text-[var(--tw-body)]"}`}>{l}</Link>
              ))}
            </div>
            {tab === "vagas" && (
              <div className="inline-flex gap-1 rounded-xl border border-[var(--tw-rule)] bg-white p-1 text-sm">
                {([["rec", "Mais recentes"], ["sal", "Maior salário"]] as const).map(([k, l]) => (
                  <Link key={k} href={params({ o: k === "sal" ? "sal" : undefined })} className={`h-9 rounded-lg px-4 leading-9 ${order === k ? "bg-[var(--tw-wash)] text-[var(--tw-ink)]" : "text-[var(--tw-body)]"}`}>{l}</Link>
                ))}
              </div>
            )}
          </div>

          {chips.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {chips.map(([l, href]) => <Link key={l + href} href={href} className="flex h-8 items-center gap-2 rounded-full border border-[var(--tw-ink)] bg-white px-3 text-sm">{l} <b className="font-normal opacity-60">✕</b></Link>)}
            </div>
          )}

          <p className="mb-3 mt-4 text-sm text-[var(--tw-body)]">
            {tab === "vagas" ? `${jobs.length} ${jobs.length === 1 ? "vaga" : "vagas"}` : `${compList.length} ${compList.length === 1 ? "empresa" : "empresas"}`}
          </p>

          {tab === "vagas" ? (
            <div className="space-y-3">
              {jobs.map((j) => (
                <article key={j.id} className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-start gap-4 rounded-xl bg-white p-5">
                  <Logo name={j.companyName} />
                  <div>
                    <Link href={`/vagas/${j.id}`} className="text-xl font-medium hover:underline">{j.title}</Link>
                    {j.exclusive && <span className="ml-3 rounded-full bg-[var(--tw-ink)] px-2.5 py-0.5 align-middle text-xs text-white">★ Vaga exclusiva</span>}
                    <div className="mt-1 text-sm text-[var(--tw-body)]">{j.companyName} · {j.city ?? j.country} · {MODEL_LABEL[j.workModel] ?? j.workModel}</div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {j.role && <span className="rounded-lg bg-[var(--tw-wash)] px-2.5 py-1 text-[13px]">{j.role}</span>}
                      {(j.salaryMin || j.salaryMax) && <span className="rounded-lg bg-[var(--tw-wash)] px-2.5 py-1 text-[13px]">{money((j.salaryMax ?? j.salaryMin)!)}</span>}
                    </div>
                  </div>
                  <Link href={`/vagas/${j.id}`} className="h-10 rounded-[10px] bg-[var(--tw-or)] px-4 text-sm leading-10 text-white">Ver vaga</Link>
                </article>
              ))}
              {jobs.length === 0 && <p className="rounded-xl bg-white p-8 text-center text-[var(--tw-body)]">{filtersOn > 0 ? "Nenhuma vaga com esses filtros. Tente tirar um deles." : "Nenhuma vaga com esse nome."}</p>}
            </div>
          ) : (
            <div className="space-y-3">
              {compList.map((c) => (
                <article key={c.id} className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-4 rounded-xl bg-white p-5">
                  <Logo name={c.name} />
                  <div>
                    <Link href={`/empresas/${c.slug}`} className="text-xl font-medium hover:underline">{c.name}</Link>
                    <div className="mt-1 text-sm text-[var(--tw-body)]">{c.n} {c.n === 1 ? "vaga aberta" : "vagas abertas"}</div>
                  </div>
                  <form action={seguir} className="flex gap-2">
                    <input type="hidden" name="kind" value="company" /><input type="hidden" name="ref" value={c.id} /><input type="hidden" name="back" value={back} />
                    <button className={`h-10 rounded-[10px] px-4 text-sm ${following.has(c.id) ? "border border-[var(--tw-rule)] bg-white" : "bg-[var(--tw-or)] text-white"}`}>{following.has(c.id) ? "Seguindo" : "Seguir"}</button>
                    <Link href={params({ t: undefined, q: c.name })} className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm leading-10">Ver vagas</Link>
                  </form>
                </article>
              ))}
              {tab === "emp" && q && filtersOn === 0 && (
                <section className="rounded-xl bg-white p-5">
                  {sp.li === "1" ? (
                    <>
                      <h2 className="font-medium">Empresas no LinkedIn</h2>
                      <p className="mt-1 text-sm text-[var(--tw-body)]">Ainda não usam o Trust Work. Siga e a gente avisa quando entrarem.</p>
                      {liError && <p role="alert" className="mt-3 rounded-lg bg-[#fef3f2] p-3 text-sm text-[#d92d20]">{liError}</p>}
                      {!liError && hits.length === 0 && <p className="mt-3 text-sm text-[var(--tw-body)]">Não achamos páginas com esse nome.</p>}
                      <div className="mt-3 space-y-2">
                        {hits.map((h) => {
                          const ref = extRef(h.name, h.slug);
                          const on = waitingRefs.has(ref);
                          return (
                            <div key={h.slug} className="grid grid-cols-[48px_minmax(0,1fr)_auto] items-center gap-3 rounded-lg border border-[var(--tw-rule)] p-3">
                              {h.logo ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={h.logo} alt="" referrerPolicy="no-referrer" width={48} height={48} className="h-12 w-12 rounded-[10px] object-cover" />
                              ) : <Logo name={h.name} />}
                              <div>
                                <div className="font-medium">{h.name}</div>
                                <div className="text-sm text-[var(--tw-body)]">{[h.industry, h.location].filter(Boolean).join(" · ")}</div>
                              </div>
                              <form action={seguir}>
                                <input type="hidden" name="kind" value="company_ext" /><input type="hidden" name="ref" value={ref} /><input type="hidden" name="back" value={params({ li: "1" })} />
                                <button className={`h-10 rounded-[10px] px-4 text-sm ${on ? "border border-[var(--tw-rule)] bg-white" : "bg-[var(--tw-dk)] text-white"}`}>{on ? "Seguindo" : "Seguir"}</button>
                              </form>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : hdwEnabled() ? (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm text-[var(--tw-body)]">Não está na lista? Procure a página da empresa no LinkedIn.</p>
                      <Link href={params({ li: "1" })} className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-4 text-sm leading-10 text-white">Buscar &ldquo;{q}&rdquo; no LinkedIn</Link>
                    </div>
                  ) : null}
                </section>
              )}
              {compList.length === 0 && q && filtersOn === 0 && (!hdwEnabled() || (sp.li === "1" && hits.length === 0)) && (
                <article className="rounded-xl bg-white p-6">
                  <p><b className="font-medium">{q}</b> ainda não usa o Trust Work.</p>
                  <p className="mt-1 text-sm text-[var(--tw-body)]">Você pode seguir mesmo assim. Quando a empresa entrar, as vagas dela aparecem no seu feed.</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <form action={seguir}>
                      <input type="hidden" name="kind" value="company_ext" /><input type="hidden" name="ref" value={q} /><input type="hidden" name="back" value={back} />
                      <button className={`h-10 rounded-[10px] px-4 text-sm ${waiting ? "border border-[var(--tw-rule)] bg-white" : "bg-[var(--tw-dk)] text-white"}`}>{waiting ? "Seguindo" : `Seguir ${q}`}</button>
                    </form>
                    {sp.sugerido ? (
                      <span className="h-10 rounded-[10px] bg-[#ecfdf3] px-4 text-sm leading-10 text-[#067647]">Anotado, vamos convidar.</span>
                    ) : (
                      <form action={sugerir}><input type="hidden" name="q" value={q} /><button className="h-10 rounded-[10px] bg-[var(--tw-or)] px-4 text-sm text-white">Sugerir para a empresa</button></form>
                    )}
                  </div>
                </article>
              )}
              {compList.length === 0 && (!q || filtersOn > 0) && <p className="rounded-xl bg-white p-8 text-center text-[var(--tw-body)]">Nenhuma empresa com esses filtros.</p>}
            </div>
          )}
          {tab === "vagas" && q && companies.length === 0 && jobs.length === 0 && (
            <p className="mt-4 text-sm text-[var(--tw-body)]">Procurando uma empresa? Veja a aba <Link className="underline" href={params({ t: "emp" })}>Empresas</Link> pra seguir mesmo que ela ainda não use o Trust Work.</p>
          )}
        </main>
      </div>
    </div>
  );
}

export default function Busca(props: { searchParams: Promise<SP> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
