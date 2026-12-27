import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { applications, jobExtras, jobs } from "@/db/schema";
import { CompanyShell } from "@/components/company-shell";
import { RoleCombobox } from "@/components/role-combobox";
import { requireCompany } from "@/companies/guard";
import { canonicalRole } from "@/jobs/roles";
import { parseExtras } from "@/jobs/extras";
import { publishJob } from "@/jobs/jobs";
import { closeJob, duplicateJob, ownJob, pauseJob } from "@/jobs/manage";

export const metadata = { title: "Vagas | Trust Work" };

const PUB_ERR = { not_found: "Vaga não encontrada.", company_not_approved: "Sua empresa ainda está em análise. Você publica assim que for aprovada.", plan_limit: "Você chegou no limite de vagas abertas do plano gratuito (5)." } as const;
const MODEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
const STATUS: Record<string, [string, string]> = {
  open: ["Aberta", "bg-[#ecfdf3] text-[#067647]"],
  draft: ["Pausada ou rascunho", "bg-[var(--tw-wash)] text-[var(--tw-body)]"],
  closed: ["Encerrada", "bg-[#fef3f2] text-[#d92d20]"],
};
const f = "h-11 w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm";
const mono = "font-mono text-[12px] uppercase tracking-[.04em] text-[var(--tw-mute)]";
const btn = "h-9 rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm hover:bg-[var(--tw-wash)]";

async function Inner({ searchParams }: { searchParams: Promise<{ erro?: string; nova?: string; ok?: string }> }) {
  const { company } = await requireCompany("/empresa/vagas");
  const { erro, nova, ok } = await searchParams;
  const myJobs = await db().select().from(jobs).where(eq(jobs.companyId, company.id)).orderBy(desc(jobs.createdAt));
  const counts = await db()
    .select({ jobId: applications.jobId, n: sql<number>`count(*)::int` })
    .from(applications)
    .innerJoin(jobs, eq(jobs.id, applications.jobId))
    .where(eq(jobs.companyId, company.id))
    .groupBy(applications.jobId);
  const countOf = new Map(counts.map((c) => [c.jobId, c.n]));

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
    revalidatePath("/empresa/vagas");
    redirect("/empresa/vagas?ok=criada");
  }
  async function publicar(form: FormData) {
    "use server";
    const id = String(form.get("id"));
    if (!(await ownJob(db(), company.id, id))) return;
    const r = await publishJob(db(), id);
    revalidatePath("/empresa/vagas");
    if (!r.ok) redirect(`/empresa/vagas?erro=${encodeURIComponent(PUB_ERR[r.reason])}`);
  }
  async function pausar(form: FormData) {
    "use server";
    await pauseJob(db(), company.id, String(form.get("id")));
    revalidatePath("/empresa/vagas");
  }
  async function encerrar(form: FormData) {
    "use server";
    await closeJob(db(), company.id, String(form.get("id")), String(form.get("message") ?? ""));
    revalidatePath("/empresa/vagas");
    revalidatePath("/empresa");
  }
  async function duplicar(form: FormData) {
    "use server";
    const id = await duplicateJob(db(), company.id, String(form.get("id")));
    revalidatePath("/empresa/vagas");
    if (id) redirect(`/empresa/vagas/${id}`);
  }

  return (
    <CompanyShell company={company} active="vagas">
      <div className="mb-5"><h1 className="text-3xl font-medium">Vagas</h1><p className="text-sm text-[var(--tw-body)]">{myJobs.length} {myJobs.length === 1 ? "vaga" : "vagas"} no total</p></div>
      {erro && <p role="alert" className="mb-4 rounded-xl bg-[#fef3f2] p-4 text-sm text-[#d92d20]">{erro}</p>}
      {ok === "criada" && <p role="status" className="mb-4 rounded-xl bg-[#ecfdf3] p-4 text-sm text-[#067647]">Vaga criada como rascunho. Clique em Publicar quando estiver pronta.</p>}

      <div className="grid gap-3 md:grid-cols-2">
        {myJobs.length === 0 && <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Você ainda não criou vagas. Use o botão &ldquo;Nova vaga&rdquo;.</p>}
        {myJobs.map((j) => {
          const [label, cls] = STATUS[j.status] ?? STATUS.draft;
          const n = countOf.get(j.id) ?? 0;
          return (
            <article key={j.id} className="rounded-xl bg-white p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-medium">{j.title}</h2>
                <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs ${cls}`}>{label}</span>
              </div>
              <p className="mt-1 text-sm text-[var(--tw-body)]">{[j.role, j.city, MODEL[j.workModel]].filter(Boolean).join(" · ")}{j.exclusive ? " · Vaga exclusiva" : ""}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Link href={`/empresa/vagas/${j.id}`} className={`${btn} inline-flex items-center`}>Editar</Link>
                {j.status !== "open" && j.status !== "closed" && (
                  <form action={publicar}><input type="hidden" name="id" value={j.id} /><button className="h-9 rounded-[10px] bg-[var(--tw-or)] px-4 text-sm text-white hover:bg-[var(--tw-or2)]">Publicar</button></form>
                )}
                {j.status === "open" && (
                  <form action={pausar}><input type="hidden" name="id" value={j.id} /><button className={btn}>Pausar</button></form>
                )}
                {j.status === "closed" && (
                  <form action={publicar}><input type="hidden" name="id" value={j.id} /><button className={btn}>Reabrir</button></form>
                )}
                <form action={duplicar}><input type="hidden" name="id" value={j.id} /><button className={btn}>Duplicar</button></form>
                <span className="flex-1" />
                {n > 0 ? <Link href={`/empresa?vaga=${j.id}`} className="text-sm underline">{n} {n === 1 ? "candidato" : "candidatos"}</Link> : <span className="text-sm text-[var(--tw-mute)]">Sem candidatos</span>}
              </div>
              {j.status === "open" && (
                <details className="mt-3 border-t border-[var(--tw-rule)] pt-3">
                  <summary className="cursor-pointer text-sm text-[var(--tw-body)]">Encerrar vaga</summary>
                  <form action={encerrar} className="mt-2 space-y-2">
                    <input type="hidden" name="id" value={j.id} />
                    <p className="text-xs text-[var(--tw-body)]">Quem ainda está no funil recebe a resposta abaixo. Quem já foi contratado não muda.</p>
                    <textarea name="message" rows={2} defaultValue="A empresa encerrou essa vaga e não vai seguir com o processo." className={`${f} h-auto py-2.5`} />
                    <button className="h-9 rounded-[10px] bg-[#c4290a] px-4 text-sm text-white">Encerrar e avisar candidatos</button>
                  </form>
                </details>
              )}
              {j.status === "open" && <Link href={`/vagas/${j.id}`} className="mt-3 inline-block text-sm text-[var(--tw-body)] underline">Ver como candidato</Link>}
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
          <textarea name="extras" rows={3} placeholder={"Pedidos extras na candidatura, um por linha. * = obrigatório\nEx.: *GitHub\nPortfólio"} className={`${f} h-auto py-3`} />
          <div className="flex flex-wrap items-center gap-3">
            <select name="workModel" className={`${f} w-auto`}><option value="remote">Remoto</option><option value="hybrid">Híbrido</option><option value="onsite">Presencial</option></select>
            <label className="text-sm"><input type="checkbox" name="exclusive" /> Vaga exclusiva</label>
            <button className="ml-auto h-11 rounded-[10px] bg-[var(--tw-dk)] px-6 text-white">Criar vaga</button>
          </div>
        </form>
      </details>
    </CompanyShell>
  );
}

export default function Page(props: { searchParams: Promise<{ erro?: string; nova?: string; ok?: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
