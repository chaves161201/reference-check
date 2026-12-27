import { welcomeGate } from "@/components/welcome-gate";
import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { companies, follows, jobs } from "@/db/schema";
import { toggleFollow } from "@/jobs/feed-user";
import { BackLink } from "@/components/back-link";
import { CompanyLogo } from "@/components/company-logo";
import { FeedHeader } from "@/components/feed-header";

async function Inner({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ func?: string }> }) {
  const { slug } = await params;
  const { func } = await searchParams;
  const [co] = await db().select().from(companies).where(and(eq(companies.slug, slug), eq(companies.status, "approved")));
  if (!co) notFound();
  const open = await db().select().from(jobs).where(and(eq(jobs.companyId, co.id), eq(jobs.status, "open")));
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (userId) await welcomeGate(userId, `/empresas/${slug}`);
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

  const MODEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
  return (
    <>
      <FeedHeader />
      <main className="mx-auto w-full max-w-[860px] px-4 py-6 tracking-tight">
        <BackLink href="/vagas">Voltar</BackLink>
        {func === "1" && (
          <div className="mb-4 rounded-xl bg-[#fff1ec] px-5 py-3.5 text-sm text-[#b42a00]">
            <b className="font-medium">Você chegou pela equipe da {co.name}.</b> Indique ex-colegas que merecem uma vaga aqui. A indicação vai pro perfil da pessoa e vale pra qualquer vaga, mas não vale pras vagas da empresa onde vocês trabalham hoje.
          </div>
        )}
        <section className="mb-4 rounded-xl bg-white p-7">
          <div className="flex flex-wrap items-center gap-5">
            <CompanyLogo name={co.name} url={co.logoUrl} size={76} />
            <div className="min-w-0 flex-1">
              <h1 className="text-[34px] font-medium leading-[1.1]">{co.name}</h1>
              {co.website && <div className="text-sm text-[var(--tw-body)]">{co.website.replace(/^https?:\/\//, "")}</div>}
            </div>
            <form action={seguir}>
              <button className={`h-11 rounded-[10px] px-5 text-[15px] ${f ? "border border-[var(--tw-rule)] bg-white" : "bg-[var(--tw-or)] text-white hover:bg-[var(--tw-or2)]"}`}>{f ? "Seguindo" : "Seguir"}</button>
            </form>
          </div>
          {co.about && <p className="mt-5 whitespace-pre-line text-[#30343a]">{co.about}</p>}
        </section>
        <section className="rounded-xl bg-white p-7">
          <h2 className="mb-1 text-[22px] font-medium">{open.length} {open.length === 1 ? "vaga aberta" : "vagas abertas"}</h2>
          {open.map((j) => (
            <div key={j.id} className="flex items-center gap-4 border-t border-[var(--tw-rule)] py-4 first:border-t-0">
              <div className="min-w-0 flex-1">
                <Link href={`/vagas/${j.id}`} className="text-[17px] font-medium hover:underline">{j.title}</Link>
                {j.exclusive && <span className="ml-2 rounded-full bg-[var(--tw-dk)] px-2.5 py-0.5 text-xs text-white">Vaga exclusiva</span>}
                <div className="text-sm text-[var(--tw-body)]">{[j.city ?? j.country, MODEL[j.workModel] ?? j.workModel].join(" · ")}</div>
                {j.role && <span className="mt-1.5 inline-block rounded-full bg-[var(--tw-wash)] px-2.5 py-0.5 text-xs">{j.role}</span>}
              </div>
              {func === "1" ? (
                <Link href="/indicar" className="inline-flex h-11 items-center rounded-[10px] bg-[var(--tw-or)] px-5 text-[15px] text-white hover:bg-[var(--tw-or2)]">Indicar alguém</Link>
              ) : (
                <Link href={`/vagas/${j.id}`} className="inline-flex h-11 items-center rounded-[10px] bg-[var(--tw-or)] px-5 text-[15px] text-white hover:bg-[var(--tw-or2)]">Ver vaga</Link>
              )}
            </div>
          ))}
          {open.length === 0 && <p className="mt-3 text-[var(--tw-body)]">Nenhuma vaga aberta agora. Siga a empresa pra ser avisado.</p>}
        </section>
      </main>
    </>
  );
}

export default function Page(props: { params: Promise<{ slug: string }>; searchParams: Promise<{ func?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
