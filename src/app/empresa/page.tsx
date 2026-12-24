import { Suspense } from "react";
import { RoleCombobox } from "@/components/role-combobox";
import { canonicalRole } from "@/jobs/roles";
import { BackLink } from "@/components/back-link";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { desc, eq, inArray } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { applications, candidateProfiles, jobs, users } from "@/db/schema";
import { kindLabel } from "@/profile/links";
import { myCompany } from "@/companies/access";
import { moveApplication } from "@/jobs/funnel";
import { publishJob } from "@/jobs/jobs";
import { offerInterview, sendProposal } from "@/jobs/interview";
import { employeeReferredApplications } from "@/jobs/employee-tag";
import { parseExtras } from "@/jobs/extras";
import { jobExtras } from "@/db/schema";

export const metadata = { title: "Painel da empresa | Trust Work" };

const STAGES = [["new", "Novos"], ["review", "Em análise"], ["interview", "Entrevista"], ["offer", "Proposta"], ["hired", "Contratados"]] as const;
const PUB_ERR = { not_found: "Vaga não encontrada.", company_not_approved: "Sua empresa ainda está em análise. Você publica assim que for aprovada.", plan_limit: "Você chegou no limite de vagas do plano gratuito (5)." } as const;

async function Inner({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/empresa/entrar?next=/empresa");
  const mine = await myCompany(db(), userId);
  if (!mine) redirect("/empresa/cadastro");
  const { company } = mine;
  const { erro } = await searchParams;

  const myJobs = await db().select().from(jobs).where(eq(jobs.companyId, company.id)).orderBy(desc(jobs.createdAt));
  const apps = await db()
    .select({ id: applications.id, stage: applications.stage, jobTitle: jobs.title, name: users.name, candidateId: applications.candidateId })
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

  const f = "rounded-[10px] border border-[var(--tw-rule)] bg-white px-3 py-2";
  return (
    <main className="mx-auto max-w-5xl px-6 py-10 tracking-tight">
      <BackLink href="/">Voltar</BackLink>
      <h1 className="text-3xl font-medium">{company.name}</h1>
      {company.status === "pending" && (
        <p className="mt-3 rounded-xl bg-[#fffaeb] p-4 text-[#b54708]">Cadastro em análise, em até 1 dia útil. Você já pode montar vagas, mas só publica depois da aprovação.</p>
      )}
      {company.status === "rejected" && <p className="mt-3 rounded-xl bg-[#fef3f2] p-4 text-[#d92d20]">Não conseguimos aprovar esse cadastro. Fale com a gente.</p>}
      <p className="mt-3 rounded-xl bg-white p-4 text-sm">Link para os funcionários: <code>{(process.env.APP_URL ?? "https://trustworkoficial.vercel.app") + "/empresas/" + company.slug + "?func=1"}</code></p>
      {erro && <p role="alert" className="mt-3 rounded-xl bg-[#fef3f2] p-4 text-[#d92d20]">{erro}</p>}

      <div className="mt-8 flex items-center justify-between"><h2 className="text-xl font-medium">Candidatos</h2><Link href="/empresa/candidatos" className="text-[var(--tw-or)]">Buscar candidatos</Link></div>
      <div className="mt-3 grid gap-3 md:grid-cols-5">
        {STAGES.map(([k, label]) => (
          <section key={k} className="rounded-xl bg-[var(--tw-wash)] p-3">
            <div className="font-mono text-xs uppercase text-[var(--tw-mute)]">{label}</div>
            {apps.filter((a) => a.stage === k).map((a) => (
              <form key={a.id} action={mover} className="mt-2 rounded-lg bg-white p-3 text-sm">
                <input type="hidden" name="id" value={a.id} />
                <div className="font-medium">{a.name}</div>
                {empRef.has(a.id) && <span className="mb-1 inline-block rounded-full bg-[#fff1ec] px-2 py-0.5 text-xs text-[#c4290a]">Indicado por funcionário</span>}
                <div className="text-[var(--tw-body)]">{a.jobTitle}</div>
                {(linksOf.get(a.candidateId) ?? []).length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {(linksOf.get(a.candidateId) ?? []).map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="rounded-full border border-[var(--tw-rule)] px-2 py-0.5 text-xs">{kindLabel(l.kind)}</a>
                    ))}
                  </div>
                )}
                <select name="stage" defaultValue={k} className={`${f} mt-2 w-full`}>
                  {STAGES.map(([s, l]) => <option key={s} value={s}>{l}</option>)}
                  <option value="rejected">Recusar</option>
                </select>
                <input name="reason" placeholder="Motivo (se recusar)" className={`${f} mt-2 w-full`} />
                <input name="message" placeholder="Mensagem (se recusar)" className={`${f} mt-2 w-full`} />
                <button className="mt-2 h-9 w-full rounded-[10px] bg-[var(--tw-dk)] text-white">Mover</button>
              </form>
              ))}
              {apps.filter((a) => a.stage === k && (k === "review" || k === "interview")).map((a) => (
                <details key={`h${a.id}`} className="mt-2 rounded-lg bg-white p-3 text-sm">
                  <summary className="cursor-pointer">{k === "review" ? "Oferecer horários" : "Mais horários"} · {a.name}</summary>
                  <form action={horarios} className="mt-2 space-y-2">
                    <input type="hidden" name="id" value={a.id} />
                    {["h1", "h2", "h3", "h4", "h5"].map((h) => <input key={h} type="datetime-local" name={h} className={`${f} w-full`} />)}
                    <input name="msg" placeholder="Mensagem (opcional)" className={`${f} w-full`} />
                    <button className="h-9 w-full rounded-[10px] bg-[var(--tw-or)] text-white">Enviar horários</button>
                  </form>
                </details>
              ))}
              {k === "interview" && apps.filter((a) => a.stage === k).map((a) => (
                <details key={`p${a.id}`} className="mt-2 rounded-lg bg-white p-3 text-sm">
                  <summary className="cursor-pointer">Enviar proposta · {a.name}</summary>
                  <form action={proposta} className="mt-2 space-y-2">
                    <input type="hidden" name="id" value={a.id} />
                    <textarea name="msg" rows={3} className={`${f} w-full`} />
                    <button className="h-9 w-full rounded-[10px] bg-[var(--tw-or)] text-white">Enviar proposta</button>
                  </form>
                </details>
              ))}
          </section>
        ))}
      </div>

      <h2 className="mt-10 text-xl font-medium">Vagas</h2>
      <ul className="mt-3 space-y-2">
        {myJobs.map((j) => (
          <li key={j.id} className="flex items-center justify-between rounded-xl bg-white p-4">
            <span>{j.title} <span className="text-sm text-[var(--tw-mute)]">· {j.status === "open" ? "aberta" : "rascunho"}</span></span>
            {j.status !== "open" && (
              <form action={publicar}><input type="hidden" name="id" value={j.id} /><button className="h-9 rounded-[10px] bg-[var(--tw-or)] px-4 text-white">Publicar</button></form>
            )}
          </li>
        ))}
      </ul>
      <form action={novaVaga} className="mt-4 grid gap-3 rounded-xl bg-[var(--tw-wash)] p-4">
        <input name="title" required placeholder="Título da vaga" className={f} />
        <RoleCombobox name="role" placeholder="Cargo (digite e escolha), usado pra quem segue cargos" className={f} />
        <textarea name="description" rows={10} placeholder={"Descreva a vaga em seções. Exemplo:\n## Sobre a vaga\nTexto livre.\n## O que você vai fazer\n- Item\n## O que buscamos\n- Item\n## Diferenciais\n- Item\n## Benefícios\n- Item\n## Como é o processo\n- Conversa com RH | 30 min"} className={f} />
        <div className="grid grid-cols-3 gap-3">
          <input name="city" placeholder="Cidade" className={f} />
          <input name="salMin" type="number" min={0} placeholder="Salário mín. (R$)" className={f} />
          <input name="salMax" type="number" min={0} placeholder="Salário máx. (R$)" className={f} />
        </div>
        <textarea name="extras" rows={3} placeholder={"Pedidos extras na candidatura, um por linha. * = obrigatório\nEx.: *GitHub\nPortfólio\nPor que você quer essa vaga?"} className={f} />
        <div className="flex flex-wrap items-center gap-3">
          <select name="workModel" className={f}><option value="remote">Remoto</option><option value="hybrid">Híbrido</option><option value="onsite">Presencial</option></select>
          <label className="text-sm"><input type="checkbox" name="exclusive" /> Vaga exclusiva</label>
          <button className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-5 text-white">Criar vaga</button>
        </div>
      </form>
    </main>
  );
}

export default function Empresa(props: { searchParams: Promise<{ erro?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
