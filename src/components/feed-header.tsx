import Link from "next/link";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { Bell } from "@/components/bell";
import { GearIcon } from "@/components/gear-icon";
import { SearchBox } from "@/components/search-box";

/** Faixa do topo das telas do candidato: logo, pesquisa, sino e foto (leva ao perfil). */
export async function FeedHeader({ q, mode = "vagas" }: { q?: string; mode?: "vagas" | "emp" }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const [me] = userId ? await db().select({ name: users.name, photoUrl: users.photoUrl }).from(users).where(eq(users.id, userId)) : [];
  const initials = (me?.name ?? "?").split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
  return (
    <header className="flex h-16 items-center gap-4 bg-white px-6 shadow-[0_1px_0_rgba(66,87,138,.15)]">
      <Link href="/vagas" aria-label="Trust Work, feed" className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</Link>
      <div className="flex-1"><SearchBox q={q} mode={mode} /></div>
      <Bell />
      <Link href="/configuracoes" aria-label="Configurações" title="Configurações" className="grid h-9 w-9 place-items-center rounded-full hover:bg-[var(--tw-wash)]"><GearIcon /></Link>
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
