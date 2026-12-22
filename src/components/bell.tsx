import { Suspense } from "react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/db";
import { listNotifications, markAllRead } from "@/notifications/list";

async function BellInner() {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) return null;
  const items = await listNotifications(db(), userId);
  const unread = items.filter((n) => !n.read).length;
  async function read() {
    "use server";
    await markAllRead(db(), userId!);
    revalidatePath("/", "layout");
  }
  return (
    <details className="relative">
      <summary aria-label="Notificações" className="relative grid h-9 w-9 cursor-pointer list-none place-items-center rounded-full hover:bg-[var(--tw-wash)]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 004 0" /></svg>
        {unread > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-[var(--tw-or)] px-1 text-[10px] text-white">{unread}</span>}
      </summary>
      <div className="absolute right-0 z-10 mt-2 w-80 rounded-xl bg-white p-2 shadow-[0_8px_30px_rgba(0,7,16,.15)]">
        {items.length === 0 && <p className="p-3 text-sm text-[var(--tw-body)]">Nada novo por aqui.</p>}
        {items.map((n) => (
          <Link key={n.id} href={n.href ?? "/perfil"} className={`block rounded-lg p-3 text-sm hover:bg-[var(--tw-wash)] ${n.read ? "" : "bg-[#fff8f5]"}`}>
            <div className="font-medium">{n.title}</div>
            {n.subtitle && <div className="text-[var(--tw-body)]">{n.subtitle}</div>}
          </Link>
        ))}
        {unread > 0 && (
          <form action={read}><button className="mt-1 w-full rounded-lg p-2 text-sm text-[var(--tw-or)] hover:bg-[var(--tw-wash)]">Marcar tudo como lido</button></form>
        )}
      </div>
    </details>
  );
}

export function Bell() {
  return (
    <Suspense fallback={null}>
      <BellInner />
    </Suspense>
  );
}
