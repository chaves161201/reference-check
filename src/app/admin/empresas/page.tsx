import { Suspense } from "react";
import { BackLink } from "@/components/back-link";
import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { companies, users } from "@/db/schema";
import { reviewCompany } from "@/companies/review";

export const metadata = { title: "Revisão de empresas | Trust Work" };

/** Time Trust Work: ADMIN_EMAILS (lista separada por vírgula) define quem revisa. */
async function Inner() {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) notFound();
  const [me] = await db().select().from(users).where(eq(users.id, userId));
  const admins = (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (!me?.email || !admins.includes(me.email.toLowerCase())) notFound();

  const pending = await db().select().from(companies).where(eq(companies.status, "pending"));

  async function decidir(form: FormData) {
    "use server";
    await reviewCompany(db(), String(form.get("id")), form.get("ok") === "1");
    revalidatePath("/admin/empresas");
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 tracking-tight">
      <BackLink href="/">Voltar</BackLink>
      <h1 className="text-3xl font-medium">Empresas pendentes</h1>
      {pending.length === 0 && <p className="mt-4 text-[var(--tw-body)]">Nada pra revisar.</p>}
      <ul className="mt-4 space-y-3">
        {pending.map((c) => (
          <li key={c.id} className="rounded-xl bg-white p-5">
            <div className="text-lg font-medium">{c.name}</div>
            <div className="text-sm text-[var(--tw-body)]">{c.website} · {c.emailDomain} · CNPJ {c.cnpj} · {c.legalName || "razão social não verificada"} ({c.receitaStatus === "NAO_VERIFICADO" ? "Receita fora do ar: conferir na mão" : c.receitaStatus})</div>
            <form action={decidir} className="mt-3 flex gap-3">
              <input type="hidden" name="id" value={c.id} />
              <button name="ok" value="1" className="h-10 rounded-[10px] bg-[var(--tw-or)] px-5 text-white">Aprovar</button>
              <button name="ok" value="0" className="h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-5">Recusar</button>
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
