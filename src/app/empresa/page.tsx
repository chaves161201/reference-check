import { Suspense } from "react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { desc, eq, inArray } from "drizzle-orm";

import { db } from "@/db";
import { contactsForApplication, requestContact } from "@/companies/contact";
import { applicationReferrals, applications, candidateProfiles, experiences, jobs, referrals, users } from "@/db/schema";
import { kindLabel } from "@/profile/links";
import { moveApplication } from "@/jobs/funnel";
import { offerInterview, sendProposal } from "@/jobs/interview";
import { employeeReferredApplications } from "@/jobs/employee-tag";
import { jobExtras } from "@/db/schema";
import { redirect } from "next/navigation";
import { CompanyShell } from "@/components/company-shell";
import { requireCompany } from "@/companies/guard";

export const metadata = { title: "Painel da empresa | Trust Work" };

const STAGES = [["new", "Novos"], ["review", "Em análise"], ["interview", "Entrevista"], ["offer", "Proposta"], ["hired", "Contratados"]] as const;

async function Inner({ searchParams }: { searchParams: Promise<{ erro?: string; c?: string; vaga?: string; q?: string; func?: string }> }) {
  const { company } = await requireCompany("/empresa");
  const { erro, c: openId, vaga: jobFilter, q: nameQ, func } = await searchParams;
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
  async function falar(form: FormData) {
    "use server";
    await requestContact(db(), company.id, String(form.get("app")), String(form.get("ref")));
    revalidatePath("/empresa");
  }
  async function proposta(form: FormData) {
    "use server";
    const r = await sendProposal(db(), String(form.get("id")), String(form.get("msg") ?? ""));
    revalidatePath("/empresa");
    if (r === "message_required") redirect(`/empresa?erro=${encodeURIComponent("Escreva a mensagem da proposta.")}`);
  }
  const shown = apps.filter((a) => (!jobFilter || a.jobId === jobFilter) && (!nameQ || a.name.toLowerCase().includes(nameQ.toLowerCase())) && (func !== "1" || empRef.has(a.id)));
  const sel = openId ? apps.find((a) => a.id === openId) : undefined;
  const selData = sel
    ? await (async () => {
        const [app] = await db().select({ cover: applications.coverText, answers: applications.extraAnswers, createdAt: applications.createdAt }).from(applications).where(eq(applications.id, sel.id));
        const refs = await db()
          .select({ id: referrals.id, referrerId: referrals.referrerId, from: users.name, relation: referrals.relation, body: referrals.body })
          .from(applicationReferrals)
          .innerJoin(referrals, eq(referrals.id, applicationReferrals.referralId))
          .innerJoin(users, eq(users.id, referrals.referrerId))
          .where(eq(applicationReferrals.applicationId, sel.id));
        const [u] = await db().select({ linkedinUrl: users.linkedinUrl }).from(users).where(eq(users.id, sel.candidateId));
        const exps = await db().select().from(experiences).where(eq(experiences.userId, sel.candidateId));
        const cur = exps.find((e) => e.endDate === null);
        const labels = await db().select({ id: jobExtras.id, label: jobExtras.label }).from(jobExtras).where(eq(jobExtras.jobId, sel.jobId));
        const contacts = await contactsForApplication(db(), company.id, sel.id);
        return { app, refs, contacts, linkedinUrl: u?.linkedinUrl ?? null, current: cur ? `${cur.title && cur.title !== "Declarado manualmente" ? cur.title + " · " : ""}${cur.companyName}` : null, labels };
      })()
    : null;
  const countByJob = new Map<string, number>();
  for (const a of apps) countByJob.set(a.jobId, (countByJob.get(a.jobId) ?? 0) + 1);
  const initialsOf = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((x) => x[0]).join("").toUpperCase();
  const q = (extra: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const base: Record<string, string | undefined> = { vaga: jobFilter, q: nameQ, func, ...extra };
    for (const [k, v] of Object.entries(base)) if (v) p.set(k, v);
    const str = p.toString();
    return `/empresa${str ? `?${str}` : ""}`;
  };
  const f = "h-11 w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm";
  const mono = "font-mono text-[12px] uppercase tracking-[.04em] text-[var(--tw-mute)]";

  return (
    <CompanyShell company={company} active="candidatos">
        {erro && <p role="alert" className="mb-4 rounded-xl bg-[#fef3f2] p-4 text-sm text-[#d92d20]">{erro}</p>}
        <>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="text-3xl font-medium">Candidatos</h1>
                <p className="text-sm text-[var(--tw-body)]">{apps.length === 0 ? "Quando alguém se candidatar com indicação, aparece aqui." : `${shown.length} ${shown.length === 1 ? "candidato" : "candidatos"}${jobFilter ? " nessa vaga" : " em todas as vagas"}`}</p>
              </div>
              <form action="/empresa" className="flex gap-2">
                {jobFilter && <input type="hidden" name="vaga" value={jobFilter} />}
                {func === "1" && <input type="hidden" name="func" value="1" />}
                <input name="q" defaultValue={nameQ} placeholder="Buscar por nome" className="h-10 w-48 rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm" />
                <button className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm hover:bg-[var(--tw-wash)]">Buscar</button>
              </form>
            </div>
            <div className="mb-5 flex flex-wrap gap-2">
              <Link href={q({ vaga: undefined })} className={`rounded-full px-3.5 py-1.5 text-sm ${!jobFilter ? "bg-[var(--tw-ink)] text-white" : "bg-white text-[var(--tw-body)]"}`}>Todas as vagas</Link>
              {myJobs.filter((j) => countByJob.get(j.id)).map((j) => (
                <Link key={j.id} href={q({ vaga: j.id })} className={`rounded-full px-3.5 py-1.5 text-sm ${jobFilter === j.id ? "bg-[var(--tw-ink)] text-white" : "bg-white text-[var(--tw-body)]"}`}>{j.title} ({countByJob.get(j.id)})</Link>
              ))}
              <Link href={q({ func: func === "1" ? undefined : "1" })} className={`rounded-full px-3.5 py-1.5 text-sm ${func === "1" ? "bg-[var(--tw-ink)] text-white" : "bg-white text-[var(--tw-body)]"}`}>Indicados por funcionário</Link>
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
                        {(() => {
                          const c = selData.contacts.get(r.referrerId);
                          const first = r.from.split(" ")[0];
                          if (!c) return (
                            <form action={falar} className="mt-3">
                              <input type="hidden" name="app" value={sel.id} /><input type="hidden" name="ref" value={r.id} />
                              <button className="h-9 rounded-[10px] border border-[var(--tw-dk)] bg-white px-4 text-sm font-medium hover:bg-white/60">Falar com {first}</button>
                              <p className="mt-1 text-xs text-[var(--tw-mute)]">{first} precisa aceitar antes de você ver o contato.</p>
                            </form>
                          );
                          if (c.status === "accepted") return <p className="mt-3 rounded-lg bg-[#ecfdf3] p-3 text-sm text-[#067647]">{first} aceitou falar com você{c.email ? `: ${c.email}` : "."}</p>;
                          if (c.status === "declined") return <p className="mt-3 text-sm text-[var(--tw-mute)]">{first} preferiu não conversar.</p>;
                          return <p className="mt-3 text-sm text-[var(--tw-body)]">Pedido enviado. Aguardando {first}.</p>;
                        })()}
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
    </CompanyShell>
  );
}

export default function Empresa(props: { searchParams: Promise<{ erro?: string; c?: string; vaga?: string; q?: string; func?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
