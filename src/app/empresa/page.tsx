import { Suspense } from "react";
import { RoleCombobox } from "@/components/role-combobox";
import { canonicalRole } from "@/jobs/roles";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { desc, eq, inArray } from "drizzle-orm";
import { auth, signOut } from "@/auth";
import { db } from "@/db";
import { applicationReferrals, applications, candidateProfiles, experiences, jobs, referrals, users } from "@/db/schema";
import { kindLabel } from "@/profile/links";
import { myCompany } from "@/companies/access";
import { moveApplication } from "@/jobs/funnel";
import { publishJob } from "@/jobs/jobs";
import { offerInterview, sendProposal } from "@/jobs/interview";
import { employeeReferredApplications } from "@/jobs/employee-tag";
import { parseExtras } from "@/jobs/extras";
import { jobExtras } from "@/db/schema";
import { CompanyLogo } from "@/components/company-logo";

export const metadata = { title: "Painel da empresa | Trust Work" };

const STAGES = [["new", "Novos"], ["review", "Em análise"], ["interview", "Entrevista"], ["offer", "Proposta"], ["hired", "Contratados"]] as const;
const PUB_ERR = { not_found: "Vaga não encontrada.", company_not_approved: "Sua empresa ainda está em análise. Você publica assim que for aprovada.", plan_limit: "Você chegou no limite de vagas do plano gratuito (5)." } as const;

async function Inner({ searchParams }: { searchParams: Promise<{ erro?: string; aba?: string; c?: string; vaga?: string; nova?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/empresa/entrar?next=/empresa");
  const mine = await myCompany(db(), userId);
  if (!mine) redirect("/empresa/cadastro");
  const { company } = mine;
  const { erro, aba, c: openId, vaga: jobFilter, nova } = await searchParams;
  const tab = aba === "vagas" || aba === "perfil" ? aba : "candidatos";

  const myJobs = await db().select().from(jobs).where(eq(jobs.companyId, company.id)).orderBy(desc(jobs.createdAt));
  const apps = await db()
    .select({ id: applications.id, stage: applications.stage, jobId: jobs.id, jobTitle: jobs.title, name: users.name, candidateId: applications.candidateId })
    .from(applications)
    .innerJoin(jobs, eq(jobs.id, applications.jobId))
    .innerJoin(users, eq(users.id, applications.candidateId))
    .where(eq(jobs.companyId, company.id));

  const linkRows = apps.length
    ? await db().select({ id: candidateProfiles.userId, links: candidateProfiles.links }).from(candidateProfiles).where(inArray(candidateProfiles.userId, [...new Set(apps.map((a) => a.candidateId))]))
    : [];
  const linksOf = new Map(linkRows.map((r) => [r.id, r.links]));
  const empRef = await employeeReferredApplications(db(), company.id);

  async function novaVaga(form: FormData) {
    "use server";
    const title = String(form.get("title") ?? "").trim();
    if (!title) return;
    const [created] = await db().insert(jobs).values({
      companyId: company.id,
      salaryMin: Number(form.get("salMin")) || null,
      salaryMax: Number(form.get("salMax")) || null,
      city: String(form.get("city") ?? "").trim() || null,
      title,
      role: canonicalRole(String(form.get("role") ?? "")) ?? (String(form.get("role") ?? "").trim() || null),
      description: String(form.get("description") ?? ""),
      workModel: String(form.get("workModel") ?? "hybrid"),
      exclusive: form.get("exclusive") === "on",
    }).returning({ id: jobs.id });
    const extras = parseExtras(String(form.get("extras") ?? ""));
    if (extras.length) await db().insert(jobExtras).values(extras.map((e) => ({ ...e, jobId: created.id })));
    revalidatePath("/empresa");
  }
  async function publicar(form: FormData) {
    "use server";
    const r = await publishJob(db(), String(form.get("id")));
    revalidatePath("/empresa");
    if (!r.ok) redirect(`/empresa?erro=${encodeURIComponent(PUB_ERR[r.reason])}`);
  }
  async function mover(form: FormData) {
    "use server";
    const stage = String(form.get("stage")) as "new" | "review" | "interview" | "offer" | "hired" | "rejected";
    if (stage === "rejected") {
      const r = await moveApplication(db(), String(form.get("id")), stage, {
        reason: String(form.get("reason") ?? ""),
        message: String(form.get("message") ?? ""),
      });
      if (r === "reason_required") redirect(`/empresa?erro=${encodeURIComponent("Recusa precisa de motivo e mensagem pro candidato.")}`);
    } else {
      await moveApplication(db(), String(form.get("id")), stage);
    }
    revalidatePath("/empresa");
  }

  async function horarios(form: FormData) {
    "use server";
    const slots = ["h1", "h2", "h3", "h4", "h5"]
      .map((k) => String(form.get(k) ?? ""))
      .filter(Boolean)
      .map((v) => new Date(v));
    const r = await offerInterview(db(), String(form.get("id")), slots, String(form.get("msg") ?? ""));
    revalidatePath("/empresa");
    if (!r.ok) redirect(`/empresa?erro=${encodeURIComponent({ no_slots: "Informe pelo menos um horário.", too_many_slots: "No máximo 5 horários.", past_slot: "Os horários precisam ser no futuro.", not_found: "Candidatura não encontrada." }[r.reason])}`);
  }
  async function proposta(form: FormData) {
    "use server";
    const r = await sendProposal(db(), String(form.get("id")), String(form.get("msg") ?? ""));
    revalidatePath("/empresa");
    if (r === "message_required") redirect(`/empresa?erro=${encodeURIComponent("Escreva a mensagem da proposta.")}`);
  }
  async function sair() {
    "use server";
    await signOut({ redirectTo: "/" });
  }

  const shown = apps.filter((a) => !jobFilter || a.jobId === jobFilter);
  const sel = openId ? apps.find((a) => a.id === openId) : undefined;
  const selData = sel
    ? await (async () => {
        const [app] = await db().select({ cover: applications.coverText, answers: applications.extraAnswers, createdAt: applications.createdAt }).from(applications).where(eq(applications.id, sel.id));
        const refs = await db()
          .select({ id: referrals.id, from: users.name, relation: referrals.relation, body: referrals.body })
          .from(applicationReferrals)
          .innerJoin(referrals, eq(referrals.id, applicationReferrals.referralId))
          .innerJoin(users, eq(users.id, referrals.referrerId))
          .where(eq(applicationReferrals.applicationId, sel.id));
        const [u] = await db().select({ linkedinUrl: users.linkedinUrl }).from(users).where(eq(users.id, sel.candidateId));
        const exps = await db().select().from(experiences).where(eq(experiences.userId, sel.candidateId));
        const cur = exps.find((e) => e.endDate === null);
        const labels = await db().select({ id: jobExtras.id, label: jobExtras.label }).from(jobExtras).where(eq(jobExtras.jobId, sel.jobId));
        return { app, refs, linkedinUrl: u?.linkedinUrl ?? null, current: cur ? `${cur.title && cur.title !== "Declarado manualmente" ? cur.title + " · " : ""}${cur.companyName}` : null, labels };
      })()
    : null;
  const countByJob = new Map<string, number>();
  for (const a of apps) countByJob.set(a.jobId, (countByJob.get(a.jobId) ?? 0) + 1);
  const initialsOf = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((x) => x[0]).join("").toUpperCase();
  const q = (extra: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const base: Record<string, string | undefined> = { aba: tab === "candidatos" ? undefined : tab, vaga: jobFilter, ...extra };
    for (const [k, v] of Object.entries(base)) if (v) p.set(k, v);
    const str = p.toString();
    return `/empresa${str ? `?${str}` : ""}`;
  };
  const appUrl = (process.env.APP_URL ?? "https://trustworkoficial.vercel.app") + "/empresas/" + company.slug + "?func=1";
  const f = "h-11 w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm";
  const mono = "font-mono text-[12px] uppercase tracking-[.04em] text-[var(--tw-mute)]";
  const pill = (st: string) => st === "open" ? ["Aberta", "bg-[#ecfdf3] text-[#067647]"] : ["Rascunho", "bg-[var(--tw-wash)] text-[var(--tw-body)]"];
  const TABS = [["candidatos", "Candidatos"], ["vagas", "Vagas"], ["perfil", "Perfil da empresa"]] as const;

  return (
    <div className="min-h-screen bg-[var(--tw-wash)] tracking-tight">
      <header className="bg-white shadow-[0_1px_0_rgba(66,87,138,.15)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-6">
          <Link href="/empresa" aria-label="Trust Work, painel da empresa" className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</Link>
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-medium">{company.name}</span>
            {company.status === "pending" && <span className="rounded-full bg-[#fffaeb] px-2.5 py-0.5 text-xs text-[#b54708]">Em análise</span>}
            {company.status === "approved" && <span className="rounded-full bg-[#ecfdf3] px-2.5 py-0.5 text-xs text-[#067647]">Aprovada</span>}
          </div>
          <nav className="ml-6 hidden gap-1 sm:flex" aria-label="Seções">
            {TABS.map(([k, label]) => (
              <Link key={k} href={k === "candidatos" ? "/empresa" : `/empresa?aba=${k}`} className={`h-10 rounded-[10px] px-4 text-[15px] leading-10 ${tab === k ? "bg-[var(--tw-wash)] font-medium" : "text-[var(--tw-body)] hover:bg-[var(--tw-wash)]"}`}>{label}</Link>
            ))}
          </nav>
          <div className="flex-1" />
          <Link href="/empresa/candidatos" className="hidden h-10 items-center rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm hover:bg-[var(--tw-wash)] md:inline-flex">Buscar candidatos</Link>
          <Link href="/empresa?aba=vagas&nova=1" className="inline-flex h-10 items-center rounded-[10px] bg-[var(--tw-or)] px-4 text-sm font-medium text-white hover:bg-[var(--tw-or2)]">Nova vaga</Link>
          <form action={sair}><button className="h-10 rounded-[10px] px-3 text-sm text-[var(--tw-body)] hover:bg-[var(--tw-wash)]">Sair</button></form>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 pb-2 sm:hidden" aria-label="Seções">
          {TABS.map(([k, label]) => (
            <Link key={k} href={k === "candidatos" ? "/empresa" : `/empresa?aba=${k}`} className={`h-9 shrink-0 rounded-[10px] px-3 text-sm leading-9 ${tab === k ? "bg-[var(--tw-wash)] font-medium" : "text-[var(--tw-body)]"}`}>{label}</Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {company.status === "pending" && (
          <p className="mb-4 rounded-xl bg-[#fffaeb] p-4 text-sm text-[#b54708]">Cadastro em análise, em até 1 dia útil. Você já pode montar vagas, mas só publica depois da aprovação.</p>
        )}
        {company.status === "rejected" && <p className="mb-4 rounded-xl bg-[#fef3f2] p-4 text-sm text-[#d92d20]">Não conseguimos aprovar esse cadastro. Fale com a gente.</p>}
        {erro && <p role="alert" className="mb-4 rounded-xl bg-[#fef3f2] p-4 text-sm text-[#d92d20]">{erro}</p>}

        {tab === "candidatos" && (
          <>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-3xl font-medium">Candidatos</h1>
                <p className="text-sm text-[var(--tw-body)]">{apps.length === 0 ? "Quando alguém se candidatar com indicação, aparece aqui." : `${shown.length} ${shown.length === 1 ? "candidato" : "candidatos"}${jobFilter ? " nessa vaga" : " em todas as vagas"}`}</p>
              </div>
              {myJobs.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  <Link href="/empresa" className={`rounded-full px-3.5 py-1.5 text-sm ${!jobFilter ? "bg-[var(--tw-ink)] text-white" : "bg-white text-[var(--tw-body)]"}`}>Todas as vagas</Link>
                  {myJobs.filter((j) => countByJob.get(j.id)).map((j) => (
                    <Link key={j.id} href={`/empresa?vaga=${j.id}`} className={`rounded-full px-3.5 py-1.5 text-sm ${jobFilter === j.id ? "bg-[var(--tw-ink)] text-white" : "bg-white text-[var(--tw-body)]"}`}>{j.title} ({countByJob.get(j.id)})</Link>
                  ))}
                </div>
              )}
            </div>
            <div className="flex gap-3 overflow-x-auto pb-4">
              {STAGES.map(([k, label]) => {
                const col = shown.filter((a) => a.stage === k);
                return (
                  <section key={k} className="min-w-[210px] flex-1 rounded-xl bg-[#e9e9f0]/60 p-3">
                    <div className="mb-3 flex items-center justify-between px-1"><span className={mono}>{label}</span><span className="rounded-full bg-white px-2 text-xs">{col.length}</span></div>
                    <div className="space-y-2">
                      {col.length === 0 && <p className="rounded-lg border border-dashed border-[var(--tw-rule)] p-4 text-center text-xs text-[var(--tw-mute)]">Ninguém aqui</p>}
                      {col.map((a) => (
                        <Link key={a.id} href={q({ c: a.id })} className={`block rounded-xl bg-white p-3.5 shadow-sm hover:shadow ${openId === a.id ? "ring-2 ring-[var(--tw-ink)]" : ""}`}>
                          <div className="flex items-center gap-2.5">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--tw-wash)] text-xs font-medium">{initialsOf(a.name)}</span>
                            <div className="min-w-0"><div className="truncate text-sm font-medium">{a.name}</div><div className="truncate text-xs text-[var(--tw-body)]">{a.jobTitle}</div></div>
                          </div>
                          {empRef.has(a.id) && <span className="mt-2 inline-block rounded-full bg-[#fff1ec] px-2 py-0.5 text-xs text-[#c4290a]">Indicado por funcionário</span>}
                        </Link>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>

            {sel && selData && (
              <>
                <Link href={q({ c: undefined })} aria-label="Fechar" className="fixed inset-0 z-20 bg-[#000710]/30" />
                <aside className="fixed inset-y-0 right-0 z-30 w-full max-w-md overflow-y-auto bg-white p-6 shadow-[-8px_0_30px_rgba(0,7,16,.12)]">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--tw-wash)] font-medium">{initialsOf(sel.name)}</span>
                      <div><h2 className="text-xl font-medium">{sel.name}</h2>{selData.current && <p className="text-sm text-[var(--tw-body)]">{selData.current}</p>}</div>
                    </div>
                    <Link href={q({ c: undefined })} className="rounded-full px-3 py-1 text-sm text-[var(--tw-body)] hover:bg-[var(--tw-wash)]">Fechar</Link>
                  </div>
                  <p className="mt-3 text-sm text-[var(--tw-body)]">Candidatou-se a <b className="font-medium text-[var(--tw-ink)]">{sel.jobTitle}</b> em {selData.app.createdAt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}</p>
                  {empRef.has(sel.id) && <span className="mt-2 inline-block rounded-full bg-[#fff1ec] px-2.5 py-0.5 text-xs text-[#c4290a]">Indicado por funcionário</span>}
                  {((linksOf.get(sel.candidateId) ?? []).length > 0 || selData.linkedinUrl) && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {selData.linkedinUrl && <a href={`https://${selData.linkedinUrl.replace(/^https?:\/\//, "")}`} target="_blank" rel="noopener noreferrer nofollow" className="rounded-full border border-[var(--tw-rule)] px-3 py-1 text-sm hover:bg-[var(--tw-wash)]">LinkedIn</a>}
                      {(linksOf.get(sel.candidateId) ?? []).map((l) => (
                        <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="rounded-full border border-[var(--tw-rule)] px-3 py-1 text-sm hover:bg-[var(--tw-wash)]">{kindLabel(l.kind)}</a>
                      ))}
                    </div>
                  )}

                  <div className={`${mono} mt-6`}>Por que quer a vaga</div>
                  <p className="mt-2 whitespace-pre-line text-[15px]">{selData.app.cover || "Não escreveu."}</p>
                  {Object.entries((selData.app.answers ?? {}) as Record<string, string>).map(([id, ans]) => (
                    <div key={id} className="mt-3"><div className="text-sm font-medium">{selData.labels.find((l) => l.id === id)?.label ?? "Resposta"}</div><p className="text-sm text-[var(--tw-body)]">{ans}</p></div>
                  ))}

                  <div className={`${mono} mt-6`}>Indicações em destaque ({selData.refs.length})</div>
                  <div className="mt-2 space-y-3">
                    {selData.refs.map((r) => (
                      <article key={r.id} className="rounded-xl bg-[var(--tw-wash)] p-4">
                        <div className="text-sm font-medium">{r.from}</div>
                        <div className={`${mono} mt-0.5`}>{r.relation}</div>
                        <p className="mt-2 font-[family-name:var(--font-serif,Georgia)] leading-snug">&ldquo;{r.body}&rdquo;</p>
                      </article>
                    ))}
                  </div>

                  <div className={`${mono} mt-6`}>Mover candidato</div>
                  <form action={mover} className="mt-2 space-y-2">
                    <input type="hidden" name="id" value={sel.id} />
                    <select name="stage" defaultValue={sel.stage} className={f}>
                      {STAGES.map(([s, l]) => <option key={s} value={s}>{l}</option>)}
                      <option value="rejected">Recusar</option>
                    </select>
                    <input name="reason" placeholder="Motivo (obrigatório se recusar)" className={f} />
                    <textarea name="message" rows={2} placeholder="Mensagem pro candidato (obrigatória se recusar)" className={`${f} h-auto py-2.5`} />
                    <button className="h-11 w-full rounded-[10px] bg-[var(--tw-dk)] text-white">Mover</button>
                  </form>

                  {(sel.stage === "review" || sel.stage === "interview") && (
                    <details className="mt-3 rounded-xl border border-[var(--tw-rule)] p-4">
                      <summary className="cursor-pointer text-sm font-medium">{sel.stage === "review" ? "Oferecer horários de entrevista" : "Oferecer mais horários"}</summary>
                      <form action={horarios} className="mt-3 space-y-2">
                        <input type="hidden" name="id" value={sel.id} />
                        {["h1", "h2", "h3", "h4", "h5"].map((h) => <input key={h} type="datetime-local" name={h} className={f} />)}
                        <input name="msg" placeholder="Mensagem (opcional)" className={f} />
                        <button className="h-11 w-full rounded-[10px] bg-[var(--tw-or)] text-white">Enviar horários</button>
                      </form>
                    </details>
                  )}
                  {sel.stage === "interview" && (
                    <details className="mt-3 rounded-xl border border-[var(--tw-rule)] p-4">
                      <summary className="cursor-pointer text-sm font-medium">Enviar proposta</summary>
                      <form action={proposta} className="mt-3 space-y-2">
                        <input type="hidden" name="id" value={sel.id} />
                        <textarea name="msg" rows={4} placeholder="Mensagem da proposta" className={`${f} h-auto py-2.5`} />
                        <button className="h-11 w-full rounded-[10px] bg-[var(--tw-or)] text-white">Enviar proposta</button>
                      </form>
                    </details>
                  )}
                </aside>
              </>
            )}
          </>
        )}

        {tab === "vagas" && (
          <>
            <div className="mb-5 flex items-end justify-between"><div><h1 className="text-3xl font-medium">Vagas</h1><p className="text-sm text-[var(--tw-body)]">{myJobs.length} {myJobs.length === 1 ? "vaga" : "vagas"} no total</p></div></div>
            <div className="grid gap-3 md:grid-cols-2">
              {myJobs.length === 0 && <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Você ainda não criou vagas. Use o botão &ldquo;Nova vaga&rdquo;.</p>}
              {myJobs.map((j) => {
                const [label, cls] = pill(j.status);
                return (
                  <article key={j.id} className="rounded-xl bg-white p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-medium">{j.title}</h2>
                      <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs ${cls}`}>{label}</span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--tw-body)]">{[j.role, j.city, { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" }[j.workModel as string]].filter(Boolean).join(" · ")}</p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <Link href={`/empresa?vaga=${j.id}`} className="text-sm underline">{countByJob.get(j.id) ?? 0} {(countByJob.get(j.id) ?? 0) === 1 ? "candidato" : "candidatos"}</Link>
                      {j.status !== "open" ? (
                        <form action={publicar}><input type="hidden" name="id" value={j.id} /><button className="h-10 rounded-[10px] bg-[var(--tw-or)] px-5 text-sm text-white hover:bg-[var(--tw-or2)]">Publicar</button></form>
                      ) : (
                        <Link href={`/vagas/${j.id}`} className="text-sm text-[var(--tw-body)] underline">Ver como candidato</Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            <details open={nova === "1"} className="mt-6 rounded-xl bg-white p-6">
              <summary className="cursor-pointer text-lg font-medium">Nova vaga</summary>
              <form action={novaVaga} className="mt-4 grid gap-3">
                <input name="title" required placeholder="Título da vaga" className={f} />
                <RoleCombobox name="role" placeholder="Cargo (digite e escolha), usado pra quem segue cargos" className={f} />
                <textarea name="description" rows={10} placeholder={"Descreva a vaga em seções. Exemplo:\n## Sobre a vaga\nTexto livre.\n## O que você vai fazer\n- Item\n## O que buscamos\n- Item\n## Diferenciais\n- Item\n## Benefícios\n- Item\n## Como é o processo\n- Conversa com RH | 30 min"} className={`${f} h-auto py-3`} />
                <div className="grid gap-3 sm:grid-cols-3">
                  <input name="city" placeholder="Cidade" className={f} />
                  <input name="salMin" type="number" min={0} placeholder="Salário mín. (R$)" className={f} />
                  <input name="salMax" type="number" min={0} placeholder="Salário máx. (R$)" className={f} />
                </div>
                <textarea name="extras" rows={3} placeholder={"Pedidos extras na candidatura, um por linha. * = obrigatório\nEx.: *GitHub\nPortfólio\nPor que você quer essa vaga?"} className={`${f} h-auto py-3`} />
                <div className="flex flex-wrap items-center gap-3">
                  <select name="workModel" className={`${f} w-auto`}><option value="remote">Remoto</option><option value="hybrid">Híbrido</option><option value="onsite">Presencial</option></select>
                  <label className="text-sm"><input type="checkbox" name="exclusive" /> Vaga exclusiva</label>
                  <button className="ml-auto h-11 rounded-[10px] bg-[var(--tw-dk)] px-6 text-white">Criar vaga</button>
                </div>
              </form>
            </details>
          </>
        )}

        {tab === "perfil" && (
          <>
            <h1 className="mb-5 text-3xl font-medium">Perfil da empresa</h1>
            <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
              <section className="rounded-xl bg-white p-6">
                <div className="flex items-center gap-4">
                  <CompanyLogo name={company.name} url={company.logoUrl} size={64} />
                  <div><h2 className="text-xl font-medium">{company.name}</h2>{company.website && <p className="text-sm text-[var(--tw-body)]">{company.website}</p>}</div>
                </div>
                <div className={`${mono} mt-6`}>Sobre</div>
                <p className="mt-2 text-[#30343a]">{company.about || "Ainda sem descrição."}</p>
                <Link href={`/empresas/${company.slug}`} className="mt-5 inline-block text-sm underline">Ver como o candidato vê</Link>
              </section>
              <section className="space-y-4">
                <div className="rounded-xl bg-white p-6">
                  <div className={mono}>Link para os funcionários</div>
                  <p className="mt-2 break-all rounded-lg bg-[var(--tw-wash)] p-3 font-mono text-xs">{appUrl}</p>
                  <p className="mt-2 text-sm text-[var(--tw-body)]">Quem entra por esse link vê as vagas e indica ex-colegas.</p>
                </div>
                <div className="rounded-xl bg-white p-6">
                  <div className={mono}>Plano</div>
                  <p className="mt-2 font-medium">{company.plan === "free" ? "Gratuito" : company.plan}</p>
                  <p className="text-sm text-[var(--tw-body)]">Até 5 vagas abertas.</p>
                </div>
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default function Empresa(props: { searchParams: Promise<{ erro?: string; aba?: string; c?: string; vaga?: string; nova?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
