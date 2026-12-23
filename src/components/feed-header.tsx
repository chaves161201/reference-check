import Link from "next/link";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { Bell } from "@/components/bell";

/** Faixa do topo das telas do candidato: logo, pesquisa, sino e foto (leva ao perfil). */
export async function FeedHeader({ q }: { q?: string }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const [me] = userId ? await db().select({ name: users.name, photoUrl: users.photoUrl }).from(users).where(eq(users.id, userId)) : [];
  const initials = (me?.name ?? "?").split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  return (
    <header className="flex h-16 items-center gap-4 bg-white px-6 shadow-[0_1px_0_rgba(66,87,138,.15)]">
      <Link href="/vagas" aria-label="Trust Work, feed" className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</Link>
      <form action="/busca" className="flex-1">
        <input name="q" defaultValue={q} placeholder="Pesquisar empresas e vagas" className="h-10 w-full max-w-md rounded-[10px] bg-[var(--tw-wash)] px-4" />
      </form>
      <Bell />
      <Link href="/perfil" aria-label="Meu perfil" title="Meu perfil" className="shrink-0">
        {me?.photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={me.photoUrl} alt="" referrerPolicy="no-referrer" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--tw-wash)] text-sm">{initials}</span>
        )}
      </Link>
    </header>
  );
}
