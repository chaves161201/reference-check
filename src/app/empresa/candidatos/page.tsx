import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/db";
import { myCompany } from "@/companies/access";
import { saveTalent, searchCandidates } from "@/companies/talents";

export const metadata = { title: "Buscar candidatos | Trust Work" };

async function Inner() {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar?next=/empresa/candidatos");
  const mine = await myCompany(db(), userId);
  if (!mine) redirect("/empresa/cadastro");
  const people = await searchCandidates(db(), mine.company.id);

  async function salvar(form: FormData) {
    "use server";
    await saveTalent(db(), mine!.company.id, String(form.get("lista") || "Talentos"), String(form.get("id")));
    revalidatePath("/empresa/candidatos");
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 tracking-tight">
      <Link href="/empresa" className="text-sm text-[var(--tw-body)]">← Painel</Link>
      <h1 className="mt-2 text-3xl font-medium">Buscar candidatos</h1>
      <p className="mt-1 text-[var(--tw-body)]">Só aparece quem está aberto a propostas. Quem trabalha na sua empresa ou bloqueou vocês fica de fora.</p>
      {people.length === 0 && <p className="mt-6 rounded-xl bg-white p-6 text-[var(--tw-body)]">Ninguém disponível por enquanto.</p>}
      <ul className="mt-6 space-y-3">
        {people.map((p) => (
          <li key={p.id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-5">
            <div>
              <div className="font-medium">{p.name}</div>
              <div className="text-sm text-[var(--tw-body)]">{p.headline ?? ""} · {p.status === "looking" ? "Procurando ativamente" : "Aberto a propostas"}</div>
            </div>
            <form action={salvar} className="flex gap-2">
              <input type="hidden" name="id" value={p.id} />
              <input name="lista" placeholder="Lista" defaultValue="Talentos" className="h-10 w-32 rounded-[10px] border border-[var(--tw-rule)] px-3" />
              <button className="h-10 rounded-[10px] bg-[var(--tw-dk)] px-4 text-white">Salvar</button>
            </form>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <Inner />
    </Suspense>
  );
}
