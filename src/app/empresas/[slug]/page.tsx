import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { companies, follows, jobs } from "@/db/schema";
import { toggleFollow } from "@/jobs/feed-user";

async function Inner({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ func?: string }> }) {
  const { slug } = await params;
  const { func } = await searchParams;
  const [co] = await db().select().from(companies).where(and(eq(companies.slug, slug), eq(companies.status, "approved")));
  if (!co) notFound();
  const open = await db().select().from(jobs).where(and(eq(jobs.companyId, co.id), eq(jobs.status, "open")));
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (func === "1" && !userId) redirect(`/entrar?next=${encodeURIComponent(`/empresas/${slug}?func=1`)}`);
  const [f] = userId
    ? await db().select().from(follows).where(and(eq(follows.userId, userId), eq(follows.kind, "company"), eq(follows.ref, co.id)))
    : [];

  async function seguir() {
    "use server";
    if (!userId) redirect(`/entrar?next=/empresas/${slug}`);
    await toggleFollow(db(), userId, "company", co.id);
    revalidatePath(`/empresas/${slug}`);
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 tracking-tight">
      <Link href="/vagas" className="text-sm text-[var(--tw-body)]">← Feed</Link>
      <div className="mt-3 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-medium">{co.name}</h1>
          {co.website && <p className="text-[var(--tw-body)]">{co.website}</p>}
        </div>
        <form action={seguir}><button className={`h-11 rounded-[10px] px-6 ${f ? "border border-[var(--tw-rule)] bg-white" : "bg-[var(--tw-or)] text-white"}`}>{f ? "Seguindo" : "Seguir"}</button></form>
      </div>
      {func === "1" && (
        <p className="mt-6 rounded-xl bg-[#fff1ec] p-4 text-[#c4290a]">
          Você chegou pelo link do time da {co.name}. Veja as vagas abertas e <Link className="underline" href="/indicar">indique ex-colegas</Link> que merecem ser vistos.
        </p>
      )}
      {co.about && <p className="mt-6 whitespace-pre-line">{co.about}</p>}
      <h2 className="mt-8 text-xl font-medium">Vagas abertas ({open.length})</h2>
      <ul className="mt-3 space-y-3">
        {open.map((j) => (
          <li key={j.id}><Link href={`/vagas/${j.id}`} className="block rounded-xl bg-white p-5"><div className="text-lg font-medium">{j.title}</div><div className="text-sm text-[var(--tw-body)]">{j.city ?? j.country}</div></Link></li>
        ))}
        {open.length === 0 && <li className="rounded-xl bg-white p-5 text-[var(--tw-body)]">Nenhuma vaga aberta agora. Siga a empresa pra ser avisado.</li>}
      </ul>
    </main>
  );
}

export default function Page(props: { params: Promise<{ slug: string }>; searchParams: Promise<{ func?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
