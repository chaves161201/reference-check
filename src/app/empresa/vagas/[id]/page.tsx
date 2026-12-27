import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { CompanyShell } from "@/components/company-shell";
import { RoleCombobox } from "@/components/role-combobox";
import { requireCompany } from "@/companies/guard";
import { canonicalRole } from "@/jobs/roles";
import { ownJob, updateJob } from "@/jobs/manage";

export const metadata = { title: "Editar vaga | Trust Work" };
const f = "h-11 w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm";

async function Inner({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; erro?: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { company } = await requireCompany(`/empresa/vagas/${id}`);
  const job = await ownJob(db(), company.id, id);
  if (!job) notFound();
  const { ok, erro } = await searchParams;

  async function salvar(form: FormData) {
    "use server";
    const roleRaw = String(form.get("role") ?? "").trim();
    const r = await updateJob(db(), company.id, id, {
      title: String(form.get("title") ?? ""),
      role: canonicalRole(roleRaw) ?? (roleRaw || null),
      city: String(form.get("city") ?? "").trim() || null,
      salaryMin: Number(form.get("salMin")) || null,
      salaryMax: Number(form.get("salMax")) || null,
      workModel: String(form.get("workModel") ?? "hybrid"),
      description: String(form.get("description") ?? ""),
      exclusive: form.get("exclusive") === "on",
    });
    revalidatePath("/empresa/vagas");
    revalidatePath(`/vagas/${id}`);
    redirect(r === "ok" ? `/empresa/vagas/${id}?ok=1` : `/empresa/vagas/${id}?erro=1`);
  }

  return (
    <CompanyShell company={company} active="vagas" wide={false}>
      <Link href="/empresa/vagas" className="text-sm text-[var(--tw-body)] hover:underline">Voltar</Link>
      <h1 className="mt-2 text-3xl font-medium">Editar vaga</h1>
      {ok && <p role="status" className="mt-4 rounded-xl bg-[#ecfdf3] p-4 text-sm text-[#067647]">Alterações salvas.</p>}
      {erro && <p role="alert" className="mt-4 rounded-xl bg-[#fef3f2] p-4 text-sm text-[#d92d20]">Informe o título da vaga.</p>}
      <form action={salvar} className="mt-5 grid gap-3 rounded-xl bg-white p-6">
        <label className="block"><span className="mb-1 block text-sm font-medium">Título</span><input name="title" required defaultValue={job.title} className={f} /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium">Cargo</span><RoleCombobox name="role" defaultValue={job.role ?? ""} placeholder="Cargo" className={f} /></label>
        <label className="block"><span className="mb-1 block text-sm font-medium">Descrição</span><textarea name="description" rows={14} defaultValue={job.description} className={`${f} h-auto py-3`} /></label>
        <div className="grid gap-3 sm:grid-cols-3">
          <input name="city" defaultValue={job.city ?? ""} placeholder="Cidade" className={f} />
          <input name="salMin" type="number" min={0} defaultValue={job.salaryMin ?? ""} placeholder="Salário mín. (R$)" className={f} />
          <input name="salMax" type="number" min={0} defaultValue={job.salaryMax ?? ""} placeholder="Salário máx. (R$)" className={f} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select name="workModel" defaultValue={job.workModel} className={`${f} w-auto`}><option value="remote">Remoto</option><option value="hybrid">Híbrido</option><option value="onsite">Presencial</option></select>
          <label className="text-sm"><input type="checkbox" name="exclusive" defaultChecked={job.exclusive} /> Vaga exclusiva</label>
          <button className="ml-auto h-11 rounded-[10px] bg-[var(--tw-dk)] px-6 text-white">Salvar</button>
        </div>
      </form>
    </CompanyShell>
  );
}

export default function Page(props: { params: Promise<{ id: string }>; searchParams: Promise<{ ok?: string; erro?: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
