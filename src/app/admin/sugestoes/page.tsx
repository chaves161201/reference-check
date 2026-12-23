import { Suspense } from "react";
import { notFound } from "next/navigation";
import { eq, sql } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { follows, users } from "@/db/schema";
import { BackLink } from "@/components/back-link";

export const metadata = { title: "Sugestões de empresas | Trust Work" };

async function Inner() {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) notFound();
  const [me] = await db().select().from(users).where(eq(users.id, userId));
  const admins = (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (!me?.email || !admins.includes(me.email.toLowerCase())) notFound();
  const rows = await db()
    .select({ ref: follows.ref, n: sql<number>`count(*)::int` })
    .from(follows)
    .where(eq(follows.kind, "company_suggest"))
    .groupBy(follows.ref)
    .orderBy(sql`count(*) desc`);
  return (
    <main className="mx-auto max-w-3xl px-6 py-10 tracking-tight">
      <BackLink href="/">Voltar</BackLink>
      <h1 className="text-3xl font-medium">Empresas sugeridas</h1>
      <p className="mt-1 text-[var(--tw-body)]">Quem mais foi pedido pelos candidatos. Convide as do topo primeiro.</p>
      {rows.length === 0 && <p className="mt-4 text-[var(--tw-body)]">Nenhuma sugestão ainda.</p>}
      <ul className="mt-4 space-y-2">
        {rows.map((r) => (
          <li key={r.ref} className="flex items-center justify-between rounded-xl bg-white p-4"><span className="font-medium">{r.ref}</span><span className="text-sm text-[var(--tw-body)]">{r.n} {r.n === 1 ? "pedido" : "pedidos"}</span></li>
        ))}
      </ul>
    </main>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Inner /></Suspense>;
}
