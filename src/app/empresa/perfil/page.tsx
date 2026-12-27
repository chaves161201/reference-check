import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { companies } from "@/db/schema";
import { CompanyLogo } from "@/components/company-logo";
import { CompanyShell } from "@/components/company-shell";
import { canManage, requireCompany } from "@/companies/guard";

export const metadata = { title: "Perfil da empresa | Trust Work" };
const f = "h-11 w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm";
const mono = "font-mono text-[12px] uppercase tracking-[.04em] text-[var(--tw-mute)]";

function cleanSite(v: string) {
  const s = v.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  return /^[^\s/]+\.[^\s/]+/.test(s) ? s.slice(0, 200) : null;
}

async function Inner({ searchParams }: { searchParams: Promise<{ ok?: string; erro?: string }> }) {
  const { company, role } = await requireCompany("/empresa/perfil");
  const { ok, erro } = await searchParams;
  const editable = canManage(role);
  const appUrl = (process.env.APP_URL ?? "https://trustworkoficial.vercel.app") + "/empresas/" + company.slug + "?func=1";

  async function salvar(form: FormData) {
    "use server";
    if (!editable) return;
    const logo = form.get("logo");
    const patch: Partial<typeof companies.$inferInsert> = {
      about: String(form.get("about") ?? "").trim().slice(0, 2000) || null,
      website: cleanSite(String(form.get("website") ?? "")),
      linkedinUrl: String(form.get("linkedin") ?? "").trim().slice(0, 300) || null,
    };
    if (form.get("removeLogo") === "1") patch.logoUrl = null;
    else if (logo instanceof File && logo.size > 0) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(logo.type) || logo.size > 300_000) redirect("/empresa/perfil?erro=logo");
      patch.logoUrl = `data:${logo.type};base64,${Buffer.from(await logo.arrayBuffer()).toString("base64")}`;
    }
    await db().update(companies).set(patch).where(eq(companies.id, company.id));
    revalidatePath("/empresa/perfil");
    revalidatePath(`/empresas/${company.slug}`);
    redirect("/empresa/perfil?ok=1");
  }

  return (
    <CompanyShell company={company} active="perfil">
      <h1 className="text-3xl font-medium">Perfil da empresa</h1>
      <p className="mb-5 text-sm text-[var(--tw-body)]">É o que o candidato vê na página da empresa e nas vagas.</p>
      {ok && <p role="status" className="mb-4 rounded-xl bg-[#ecfdf3] p-4 text-sm text-[#067647]">Perfil atualizado.</p>}
      {erro && <p role="alert" className="mb-4 rounded-xl bg-[#fef3f2] p-4 text-sm text-[#d92d20]">A logo precisa ser JPG, PNG ou WebP de até 300 KB.</p>}
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <form action={salvar} className="space-y-4 rounded-xl bg-white p-6">
          <div className="flex items-center gap-4">
            <CompanyLogo name={company.name} url={company.logoUrl} size={72} />
            <div className="min-w-0 flex-1">
              <div className="text-xl font-medium">{company.name}</div>
              <div className="text-sm text-[var(--tw-body)]">O nome só muda falando com a gente, porque vem do cadastro.</div>
            </div>
          </div>
          {editable && (
            <div className="flex flex-wrap items-center gap-3">
              <input name="logo" type="file" accept="image/jpeg,image/png,image/webp" className="text-sm" />
              {company.logoUrl && <label className="text-sm"><input type="checkbox" name="removeLogo" value="1" /> Remover logo</label>}
            </div>
          )}
          <label className="block"><span className="mb-1 block text-sm font-medium">Site</span><input name="website" defaultValue={company.website ?? ""} disabled={!editable} placeholder="empresa.com.br" className={f} /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium">Página da empresa no LinkedIn</span><input name="linkedin" defaultValue={company.linkedinUrl ?? ""} disabled={!editable} placeholder="linkedin.com/company/sua-empresa" className={f} /></label>
          <label className="block"><span className="mb-1 block text-sm font-medium">Sobre a empresa</span><textarea name="about" rows={7} defaultValue={company.about ?? ""} disabled={!editable} maxLength={2000} placeholder="O que a empresa faz, o time, como é trabalhar aí." className={`${f} h-auto py-3`} /></label>
          {editable ? (
            <div className="flex items-center justify-between gap-3">
              <Link href={`/empresas/${company.slug}`} className="text-sm underline">Ver como o candidato vê</Link>
              <button className="h-11 rounded-[10px] bg-[var(--tw-dk)] px-6 text-white">Salvar</button>
            </div>
          ) : (
            <p className="text-sm text-[var(--tw-mute)]">Só admins editam o perfil da empresa.</p>
          )}
        </form>
        <section className="space-y-4">
          <div className="rounded-xl bg-white p-6">
            <div className={mono}>Link para os funcionários</div>
            <p className="mt-2 break-all rounded-lg bg-[var(--tw-wash)] p-3 font-mono text-xs">{appUrl}</p>
            <p className="mt-2 text-sm text-[var(--tw-body)]">Quem entra por esse link vê as vagas e indica ex-colegas.</p>
          </div>
        </section>
      </div>
    </CompanyShell>
  );
}

export default function Page(props: { searchParams: Promise<{ ok?: string; erro?: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
