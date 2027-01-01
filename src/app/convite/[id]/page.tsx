import { Suspense } from "react";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { referrals, users } from "@/db/schema";

export const metadata = { title: "Você recebeu uma indicação | Trust Work", robots: { index: false } };

async function Inner({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) redirect("/entrar");
  const [row] = await db()
    .select({ from: users.name, photoUrl: users.photoUrl, status: referrals.status })
    .from(referrals)
    .innerJoin(users, eq(users.id, referrals.referrerId))
    .where(eq(referrals.id, id));
  const session = await auth();
  const logged = Boolean((session?.user as { id?: string } | undefined)?.id);
  if (!row) redirect("/entrar");
  const dest = "/perfil?aba=recebidas";
  if (logged) redirect(dest);
  const first = row.from.split(" ")[0];
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-10 tracking-tight text-[var(--tw-ink)]">
      <a href="/" className="mb-8 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</span><span className="text-lg font-medium">Trust Work</span></a>
      <p className="font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Você recebeu uma indicação</p>
      <h1 className="mt-2 text-3xl font-medium leading-tight">{first} escreveu sobre o seu trabalho.</h1>
      <div className="relative mt-6 overflow-hidden rounded-xl bg-white p-5" aria-hidden>
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--tw-wash)] text-sm">{row.from.slice(0, 2).toUpperCase()}</span>
          <span className="font-medium">{row.from}</span>
        </div>
        <p className="mt-4 select-none font-serif text-[17px] leading-relaxed text-[#30343a] blur-[6px]">
          “Trabalhamos juntos num projeto grande e ela cuidou da parte mais difícil. Entregou no prazo, com calma quando apareciam problemas e uma comunicação excelente com o time todo.”
        </p>
      </div>
      <p className="mt-4 text-[var(--tw-body)]">Entre pra ler o que {first} disse e decidir se a indicação aparece no seu perfil. Leva 1 minuto.</p>
      <a href={`/entrar?next=${encodeURIComponent(dest)}`} className="mt-6 flex h-14 items-center justify-center rounded-[10px] bg-[var(--tw-or)] text-base font-medium text-white hover:bg-[var(--tw-or2)]">Ver indicação</a>
    </main>
  );
}

export default function Page(props: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
