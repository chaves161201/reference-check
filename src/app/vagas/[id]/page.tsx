import { welcomeGate } from "@/components/welcome-gate";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { and, eq, inArray, ne, sql } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { applications, companies, follows, jobExtras, jobs, referrals, savedJobs, users } from "@/db/schema";
import { ReferralPicker } from "@/components/referral-picker";
import { BackLink } from "@/components/back-link";
import { JobDescription } from "@/components/job-description";
import { CompanyLogo } from "@/components/company-logo";
import { FeedHeader } from "@/components/feed-header";
import { toggleFollow, toggleSaved } from "@/jobs/feed-user";
import { applyToJob } from "@/jobs/jobs";
import { ineligibleForCompany } from "@/referrals/eligibility";

const ERR = {
  job_closed: "Essa vaga não está mais aberta.",
  missing_extra: "Preencha os campos obrigatórios que a empresa pediu.",
  blocked_company: "Você bloqueou essa empresa.",
  no_referral: "Pra se candidatar você precisa de pelo menos uma indicação aceita.",
  too_many_referrals: "Escolha no máximo 3 indicações.",
  invalid_referral: "Alguma indicação escolhida não é sua.",
  already_applied: "Você já se candidatou a essa vaga.",
} as const;

async function Inner({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string; ok?: string }> }) {
  const { id } = await params;
  const { erro, ok } = await searchParams;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [row] = await db()
    .select({ job: jobs, company: companies })
    .from(jobs)
    .innerJoin(companies, eq(companies.id, jobs.companyId))
    .where(and(eq(jobs.id, id), eq(jobs.status, "open"), eq(companies.status, "approved")));
  if (!row) notFound();
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (userId) await welcomeGate(userId, `/vagas/${id}`);
  const extras = await db().select().from(jobExtras).where(eq(jobExtras.jobId, id));
  const accepted = userId
    ? await db().select().from(referrals).where(and(eq(referrals.refereeId, userId), eq(referrals.status, "accepted")))
    : [];
  // colega atual que trabalha na empresa da vaga não vale pra essa vaga (RN-001)
  const blockedRefs = userId ? await ineligibleForCompany(db(), row.company.id, userId, accepted) : new Set<string>();
  const mine = accepted.filter((r) => !blockedRefs.has(r.id));
  const [applied] = userId
    ? await db().select({ id: applications.id }).from(applications).where(and(eq(applications.jobId, id), eq(applications.candidateId, userId)))
    : [];
  const refNames = mine.length
    ? await db().select({ id: users.id, name: users.name }).from(users).where(inArray(users.id, mine.map((r) => r.referrerId)))
    : [];
  const pickerItems = mine.map((r) => ({
    id: r.id,
    name: refNames.find((u) => u.id === r.referrerId)?.name ?? "Ex-colega",
    relation: r.relation,
    body: r.body,
  }));

  async function candidatar(form: FormData) {
    "use server";
    if (!userId) redirect(`/entrar?next=/vagas/${id}`);
    const answers: Record<string, string> = {};
    for (const [k, v] of form.entries()) if (k.startsWith("extra_")) answers[k.slice(6)] = String(v);
    if (!String(form.get("texto") ?? "").trim()) redirect(`/vagas/${id}?erro=${encodeURIComponent("Conte por que você quer essa vaga.")}#candidatar`);
    const r = await applyToJob(db(), userId, id, form.getAll("ref").map(String), String(form.get("texto") ?? ""), answers);
    redirect(r.ok ? `/vagas/${id}/enviada` : `/vagas/${id}?erro=${encodeURIComponent(ERR[r.reason])}`);
  }

  const { job, company } = row;
  const MODEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
  const money = (n: number) => n.toLocaleString("pt-BR");
  const salary = job.salaryMin ? `R$ ${money(job.salaryMin)}${job.salaryMax ? ` a ${money(job.salaryMax)}` : "+"}` : null;
  const days = Math.max(0, Math.floor((Date.now() - new Date(job.createdAt).getTime()) / 86400000));
  const [{ n: openCount }] = await db().select({ n: sql<number>`count(*)::int` }).from(jobs).where(and(eq(jobs.companyId, company.id), eq(jobs.status, "open")));
  const similar = await db()
    .select({ job: jobs, company: companies })
    .from(jobs)
    .innerJoin(companies, eq(companies.id, jobs.companyId))
    .where(and(eq(jobs.status, "open"), eq(companies.status, "approved"), ne(jobs.id, id), job.role ? eq(jobs.role, job.role) : sql`true`))
    .limit(4);
  const [saved] = userId ? await db().select().from(savedJobs).where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, id))) : [];
  const [follow] = userId ? await db().select().from(follows).where(and(eq(follows.userId, userId), eq(follows.kind, "company"), eq(follows.ref, company.id))) : [];

  async function salvar() {
    "use server";
    if (!userId) redirect(`/entrar?next=/vagas/${id}`);
    await toggleSaved(db(), userId, id);
    revalidatePath(`/vagas/${id}`);
  }
  async function seguir() {
    "use server";
    if (!userId) redirect(`/entrar?next=/vagas/${id}`);
    await toggleFollow(db(), userId, "company", company.id);
    revalidatePath(`/vagas/${id}`);
  }

  const card = "rounded-xl bg-white p-8";
  const gate = !userId ? "Entre com o LinkedIn pra se candidatar." : mine.length === 0 ? (blockedRefs.size > 0 ? "Suas indicações são de pessoas que trabalham hoje nessa empresa e não valem pra vagas dela." : "Você ainda não tem indicações aceitas. Peça pra quem já trabalhou com você.") : `Você tem ${mine.length} ${mine.length === 1 ? "indicação aceita" : "indicações aceitas"}.`;

  return (
    <>
      <FeedHeader />
      <div className="mx-auto w-full max-w-[1296px] px-6 pt-5 tracking-tight">
        <BackLink href="/vagas">Voltar</BackLink>
      </div>
      <section className="mx-auto w-full max-w-[1296px] px-6 pt-0 tracking-tight">
        <div className="grid gap-6 rounded-xl bg-white p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <CompanyLogo name={company.name} url={company.logoUrl} size={52} />
              <div>
                <Link href={`/empresas/${company.slug}`} className="font-medium">{company.name}</Link>
                <div className="text-sm text-[var(--tw-body)]">{company.about ? company.about.slice(0, 60) : "Empresa no Trust Work"}</div>
              </div>
            </div>
            <h1 className="text-[44px] font-medium leading-[1.02] tracking-[-.03em]">{job.title}</h1>
            <p className="mt-3 text-[17px] text-[var(--tw-body)]">{[job.city ?? job.country, MODEL[job.workModel] ?? job.workModel, salary].filter(Boolean).join(" · ")}</p>
            <div className="mt-4 flex flex-wrap gap-1.5 text-[13px]">
              {job.exclusive && <span className="inline-flex items-center gap-1 rounded-full bg-[var(--tw-ink)] px-3 py-1 font-medium text-white"><span className="text-[var(--tw-or)]">★</span> Vaga exclusiva Trust Work</span>}
              {job.role && <span className="rounded-lg bg-[var(--tw-wash)] px-2.5 py-1">{job.role}</span>}
              {job.seniority && <span className="rounded-lg bg-[var(--tw-wash)] px-2.5 py-1">{job.seniority}</span>}
              <span className="rounded-lg bg-[var(--tw-wash)] px-2.5 py-1">Publicada {days === 0 ? "hoje" : `há ${days} ${days === 1 ? "dia" : "dias"}`}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {applied ? (
              <Link href="/perfil?aba=candidaturas" className="inline-flex h-[52px] items-center rounded-[10px] bg-[#ecfdf3] px-6 text-[15px] font-medium text-[#067647]">✓ Candidatura enviada</Link>
            ) : (
              <a href="#candidatar" className="inline-flex h-[52px] items-center rounded-[10px] bg-[var(--tw-or)] px-6 text-[15px] text-white hover:bg-[var(--tw-or2)]">Candidatar-se</a>
            )}
            <Link href={`/indicar?vaga=${job.id}`} className="inline-flex h-[52px] items-center rounded-[10px] border border-[var(--tw-rule)] bg-white px-5 text-[15px]">Indicar alguém</Link>
            <form action={salvar}>
              <button aria-label={saved ? "Remover dos salvos" : "Salvar vaga"} className={`grid h-[52px] w-[52px] place-items-center rounded-[10px] border ${saved ? "border-[var(--tw-ink)] bg-[var(--tw-ink)] text-white" : "border-[var(--tw-rule)] bg-white"}`}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8"><path d="M6 4h12v17l-6-4-6 4z" /></svg>
              </button>
            </form>
          </div>
          {userId && mine.length === 0 && !applied ? (
            <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[#ffd9cc] bg-[#fff8f5] p-5 lg:col-span-2">
              <div className="min-w-0 flex-1">
                <b className="block text-lg font-medium">Pra se candidatar você precisa de 1 indicação</b>
                <span className="text-sm text-[#60646c]">{blockedRefs.size > 0 ? "As suas são de quem trabalha hoje nessa empresa e não valem pra vagas dela. Peça a alguém de outro lugar." : "Peça pra alguém que já trabalhou com você. Leva 2 minutos e vale pra todas as vagas."}</span>
              </div>
              <Link href="/pedir" className="inline-flex h-[52px] items-center rounded-[10px] bg-[var(--tw-or)] px-6 text-[15px] font-medium text-white hover:bg-[var(--tw-or2)]">Pedir indicação agora</Link>
            </div>
          ) : applied ? null : (
            <p className="rounded-[10px] bg-[var(--tw-wash)] px-4 py-3 text-sm text-[#30343a] lg:col-span-2">Pra se candidatar você precisa de pelo menos 1 indicação. {gate}</p>
          )}
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-[1296px] gap-4 px-6 pb-20 pt-4 tracking-tight lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
        <main className="space-y-4">
          {ok && <p role="status" className="rounded-xl bg-[#ecfdf3] p-4 text-[#067647]">Candidatura enviada. A {company.name} recebe seu perfil com as indicações escolhidas.</p>}
          {erro && <p role="alert" className="rounded-xl bg-[#fef3f2] p-4 text-[#d92d20]">{erro}</p>}
          {job.exclusive && (
            <div className="flex gap-3 rounded-xl border border-[#ffd9cc] bg-[#fff8f5] p-4 text-sm">
              <span className="text-xl leading-none text-[var(--tw-or)]">★</span>
              <div><b className="block font-medium">Vaga exclusiva do Trust Work</b>A {company.name} só recebe candidatos pra essa vaga pelo Trust Work. Ela não está no LinkedIn nem no site da empresa.</div>
            </div>
          )}
          <div className={card}>
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {[["Salário", salary ?? "A combinar"], ["Modelo", MODEL[job.workModel] ?? job.workModel], ["Local", job.city ?? job.country], ["Cargo", job.role ?? job.title]].map(([k, v]) => (
                <div key={k}><span className="block text-[13px] text-[var(--tw-body)]">{k}</span><b className="block text-lg font-medium">{v}</b></div>
              ))}
            </div>
          </div>
          <JobDescription text={job.description} fallback="A empresa ainda não detalhou a vaga." />
          <div className="flex flex-wrap items-center gap-6 rounded-xl bg-[var(--tw-dk)] p-8 text-[#fcfcfd]">
            <div className="min-w-0 flex-1">
              <span className="font-mono text-xs uppercase tracking-[.04em] text-[#b9bbc6]">Indicação</span>
              <div className="my-2 text-[28px] font-medium leading-tight">Conhece alguém pra essa área?</div>
              <p className="text-[15px] text-[#b9bbc6]">A indicação vai pro perfil da pessoa e vale pra qualquer vaga. Você só indica quem trabalhou com você.</p>
            </div>
            <Link href={`/indicar?vaga=${job.id}`} className="flex h-14 items-center justify-center rounded-[10px] bg-[var(--tw-or)] px-8 text-base font-medium text-white hover:bg-[var(--tw-or2)]">Indicar alguém</Link>
          </div>
          <div id="candidatar" className={`${card} scroll-mt-20`}>
            <h2 className="mb-3.5 text-2xl font-medium">Candidatar-se</h2>
            {applied ? (
              <div className="rounded-xl bg-[#ecfdf3] p-6 text-[#067647]">
                <p className="font-medium">Você já se candidatou a essa vaga.</p>
                <Link href="/perfil?aba=candidaturas" className="mt-2 inline-block underline">Ver minhas candidaturas</Link>
              </div>
            ) : userId && mine.length === 0 ? (
              <div className="rounded-xl bg-[var(--tw-dk)] p-6 text-white">
                <p className="text-[#dcdde3]">
                  {blockedRefs.size > 0
                    ? `Suas indicações são de pessoas que trabalham hoje na ${company.name}, e elas não valem pra vagas da própria empresa.`
                    : "Você ainda não tem indicações aceitas."}{" "}
                  Peça pra quem já trabalhou com você em outro lugar. Quando a pessoa aceitar, o botão de candidatura libera.
                </p>
                <Link href="/pedir" className="mt-4 inline-flex h-12 items-center rounded-[10px] bg-[var(--tw-or)] px-6 font-medium text-white hover:bg-[var(--tw-or2)]">Pedir indicação agora</Link>
              </div>
            ) : (
              <form action={candidatar} className="space-y-4">
                {mine.length > 0 && (
                  <div>
                    {blockedRefs.size > 0 && <p className="mb-2 text-xs text-[var(--tw-mute)]">{blockedRefs.size} indicação(ões) de quem trabalha hoje na {company.name} não aparece(m) aqui.</p>}
                    <ReferralPicker items={pickerItems} />
                  </div>
                )}
                {extras.map((e) => (
                  <label key={e.id} className="block">
                    <span className="mb-1 block text-sm font-medium">{e.label} <small className="font-normal text-[var(--tw-body)]">{e.required ? "obrigatório" : "opcional"}</small></span>
                    <input name={`extra_${e.id}`} required={e.required} className="h-11 w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4" />
                  </label>
                ))}
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Por que você quer essa vaga? <small className="font-normal text-[var(--tw-body)]">obrigatório</small></span>
                  <textarea name="texto" rows={4} maxLength={500} required className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
                </label>
                <button className="h-12 rounded-[10px] bg-[var(--tw-or)] px-6 text-white hover:bg-[var(--tw-or2)]">{userId ? "Enviar candidatura" : "Entrar pra se candidatar"}</button>
              </form>
            )}
          </div>
        </main>

        <aside className="space-y-4">
          <div className="rounded-xl bg-white p-6">
            <div className="flex items-center gap-3">
              <CompanyLogo name={company.name} url={company.logoUrl} size={44} />
              <Link href={`/empresas/${company.slug}`} className="font-medium">{company.name}</Link>
            </div>
            {company.about && <p className="mt-3.5 text-sm text-[#30343a]">{company.about}</p>}
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              <dt className="text-[var(--tw-body)]">Vagas abertas</dt><dd className="text-right">{openCount}</dd>
              {company.website && (<><dt className="text-[var(--tw-body)]">Site</dt><dd className="truncate text-right">{company.website.replace(/^https?:\/\//, "")}</dd></>)}
            </dl>
            <form action={seguir}>
              <button className={`mt-4 h-10 w-full rounded-lg border text-sm ${follow ? "border-[var(--tw-rule)] text-[var(--tw-body)]" : "border-[var(--tw-ink)]"}`}>{follow ? "Seguindo" : `Seguir ${company.name}`}</button>
            </form>
          </div>
          {similar.length > 0 && (
            <div className="rounded-xl bg-white p-6">
              <h2 className="mb-1 text-lg font-medium">Vagas parecidas</h2>
              {similar.map((x) => (
                <Link key={x.job.id} href={`/vagas/${x.job.id}`} className="flex items-center gap-3 border-t border-[var(--tw-rule)] py-3 first:border-t-0">
                  <CompanyLogo name={x.company.name} url={x.company.logoUrl} size={36} />
                  <span><b className="block text-[15px] font-medium leading-snug">{x.job.title}</b><small className="text-[13px] text-[var(--tw-body)]">{x.company.name} · {MODEL[x.job.workModel] ?? x.job.workModel}{x.job.exclusive ? " · Exclusiva" : ""}</small></span>
                </Link>
              ))}
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

export default function Vaga(props: { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string; ok?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
