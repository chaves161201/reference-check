import { Suspense } from "react";
import { revalidatePath } from "next/cache";
import { inArray } from "drizzle-orm";
import { db } from "@/db";
import { experiences } from "@/db/schema";
import { CompanyShell } from "@/components/company-shell";
import { requireCompany } from "@/companies/guard";
import { listTalents, saveTalent, searchCandidates } from "@/companies/talents";

export const metadata = { title: "Buscar candidatos | Trust Work" };

async function Inner({ searchParams }: { searchParams: Promise<{ q?: string; ok?: string }> }) {
  const { company } = await requireCompany("/empresa/candidatos");
  const { q, ok } = await searchParams;
  const all = await searchCandidates(db(), company.id);
  const term = (q ?? "").trim().toLowerCase();
  const matched = term ? all.filter((p) => `${p.name} ${p.headline ?? ""}`.toLowerCase().includes(term)) : all;
  const people = matched.slice(0, 40);
  const exps = people.length ? await db().select().from(experiences).where(inArray(experiences.userId, people.map((p) => p.id))) : [];
  const currentOf = (id: string) => {
    const e = exps.find((x) => x.userId === id && x.endDate === null);
    return e ? [e.title && e.title !== "Declarado manualmente" ? e.title : null, e.companyName].filter(Boolean).join(" · ") : null;
  };
  const lists = await listTalents(db(), company.id);

  async function salvar(form: FormData) {
    "use server";
    const typed = String(form.get("nova") ?? "").trim();
    const list = typed || String(form.get("lista") || "Talentos");
    await saveTalent(db(), company.id, list.slice(0, 60), String(form.get("id")));
    revalidatePath("/empresa/candidatos");
    revalidatePath("/empresa/talentos");
  }
  const inList = new Set(lists.flatMap((l) => l.people.map((p) => p.id)));
  const initials = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((x) => x[0]).join("").toUpperCase();
  const f = "h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-3 text-sm";

  return (
    <CompanyShell company={company} active="talentos">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-medium">Buscar candidatos</h1>
          <p className="text-sm text-[var(--tw-body)]">Quem trabalha hoje na sua empresa não aparece. Salve em uma lista pra acompanhar.</p>
        </div>
        <form className="flex gap-2">
          <input name="q" defaultValue={q} placeholder="Nome ou cargo" className={`${f} w-56`} />
          <button className={`${f} hover:bg-[var(--tw-wash)]`}>Buscar</button>
        </form>
      </div>
      {ok && <p role="status" className="mb-4 rounded-xl bg-[#ecfdf3] p-4 text-sm text-[#067647]">Salvo.</p>}
      {matched.length > 40 && <p className="mb-3 text-sm text-[var(--tw-body)]">Mostrando 40 de {matched.length}. Use a busca pra filtrar.</p>}
      {people.length === 0 && <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">{term ? "Ninguém encontrado com esse termo." : "Ninguém disponível por enquanto."}</p>}
      <ul className="grid gap-3 md:grid-cols-2">
        {people.map((p) => (
          <li key={p.id} className="rounded-xl bg-white p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--tw-wash)] text-sm font-medium">{initials(p.name)}</span>
              <div className="min-w-0">
                <div className="truncate font-medium">{p.name}</div>
                <div className="truncate text-sm text-[var(--tw-body)]">{p.headline ?? currentOf(p.id) ?? ""}</div>
                {p.headline && currentOf(p.id) && <div className="truncate text-xs text-[var(--tw-mute)]">{currentOf(p.id)}</div>}
              </div>
              {inList.has(p.id) && <span className="ml-auto shrink-0 rounded-full bg-[#ecfdf3] px-2.5 py-0.5 text-xs text-[#067647]">Salvo</span>}
            </div>
            <form action={salvar} className="mt-4 flex flex-wrap gap-2">
              <input type="hidden" name="id" value={p.id} />
              {lists.length > 0 && (
                <select name="lista" className={f}>{lists.map((l) => <option key={l.id} value={l.name}>{l.name}</option>)}</select>
              )}
              <input name="nova" placeholder={lists.length ? "ou nova lista" : "Nome da lista"} className={`${f} w-36`} />
              <button className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-4 text-sm text-white">Salvar</button>
            </form>
          </li>
        ))}
      </ul>
    </CompanyShell>
  );
}

export default function Page(props: { searchParams: Promise<{ q?: string; ok?: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
