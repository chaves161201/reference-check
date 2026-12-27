import { Suspense } from "react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { CompanyShell } from "@/components/company-shell";
import { requireCompany } from "@/companies/guard";
import { deleteTalentList, listTalents, removeTalent } from "@/companies/talents";

export const metadata = { title: "Talentos | Trust Work" };
const btn = "h-9 rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm hover:bg-[var(--tw-wash)]";

async function Inner() {
  const { company } = await requireCompany("/empresa/talentos");
  const lists = await listTalents(db(), company.id);
  async function remover(form: FormData) {
    "use server";
    await removeTalent(db(), company.id, String(form.get("list")), String(form.get("id")));
    revalidatePath("/empresa/talentos");
  }
  async function apagarLista(form: FormData) {
    "use server";
    await deleteTalentList(db(), company.id, String(form.get("list")));
    revalidatePath("/empresa/talentos");
  }
  const initials = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((x) => x[0]).join("").toUpperCase();
  return (
    <CompanyShell company={company} active="talentos">
      <div className="mb-5 flex items-end justify-between gap-3">
        <div><h1 className="text-3xl font-medium">Talentos salvos</h1><p className="text-sm text-[var(--tw-body)]">Pessoas que você guardou em listas, por exemplo uma lista por vaga. Só a sua equipe vê.</p></div>
        <Link href="/empresa/candidatos" className="h-10 shrink-0 rounded-[10px] bg-[var(--tw-or)] px-4 text-sm font-medium leading-10 text-white hover:bg-[var(--tw-or2)]">Buscar candidatos</Link>
      </div>
      {lists.length === 0 && <p className="rounded-xl bg-white p-6 text-[var(--tw-body)]">Nenhuma lista ainda. Em Buscar candidatos, salve alguém numa lista pra ela aparecer aqui.</p>}
      <div className="space-y-4">
        {lists.map((l) => (
          <section key={l.id} className="rounded-xl bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-lg font-medium">{l.name} <span className="text-sm font-normal text-[var(--tw-mute)]">· {l.people.length}</span></h2>
              {l.people.length === 0 && <form action={apagarLista}><input type="hidden" name="list" value={l.id} /><button className={btn}>Apagar lista</button></form>}
            </div>
            {l.people.length === 0 ? <p className="mt-3 text-sm text-[var(--tw-mute)]">Lista vazia.</p> : (
              <ul className="mt-3 divide-y divide-[var(--tw-rule)]">
                {l.people.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 py-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--tw-wash)] text-sm font-medium">{initials(p.name)}</span>
                    <div className="min-w-0 flex-1"><div className="truncate font-medium">{p.name}</div>{p.headline && <div className="truncate text-sm text-[var(--tw-body)]">{p.headline}</div>}</div>
                    <form action={remover}><input type="hidden" name="list" value={l.id} /><input type="hidden" name="id" value={p.id} /><button className={btn}>Remover</button></form>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </CompanyShell>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Inner /></Suspense>;
}
