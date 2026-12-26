import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { applicationReferrals, applications, companies, jobs, referrals, users } from "@/db/schema";
import { CompanyLogo } from "@/components/company-logo";
import { FeedHeader } from "@/components/feed-header";

export const metadata = { title: "Candidatura enviada | Trust Work" };

const NEXT_STEPS = [
  ["1", "A empresa recebe seu perfil", "Com as indicações que você escolheu e o texto que escreveu."],
  ["2", "Você acompanha pelo perfil", "Cada mudança de etapa aparece na aba Candidaturas."],
  ["3", "Entrevista", "Se a empresa quiser conversar, ela manda horários e você escolhe o melhor."],
] as const;

async function Inner({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect(`/entrar?next=/vagas/${id}`);
  const [row] = await db()
    .select({ app: applications, job: jobs, company: companies })
    .from(applications)
    .innerJoin(jobs, eq(jobs.id, applications.jobId))
    .innerJoin(companies, eq(companies.id, jobs.companyId))
    .where(and(eq(applications.jobId, id), eq(applications.candidateId, userId)));
  if (!row) redirect(`/vagas/${id}`);
  const refs = await db()
    .select({ name: users.name, score: referrals.score })
    .from(applicationReferrals)
    .innerJoin(referrals, eq(referrals.id, applicationReferrals.referralId))
    .innerJoin(users, eq(users.id, referrals.referrerId))
    .where(eq(applicationReferrals.applicationId, row.app.id));
  return (
    <>
      <FeedHeader />
      <main className="mx-auto max-w-2xl px-6 py-12 tracking-tight">
        <div className="rounded-xl bg-white p-8 text-center shadow-sm sm:p-12">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ecfdf3] text-3xl text-[#067647]" aria-hidden>✓</span>
          <h1 className="mt-5 text-4xl font-medium">Candidatura enviada</h1>
          <p className="mt-2 text-[var(--tw-body)]">Deu tudo certo. A {row.company.name} já pode ver o seu perfil.</p>
          <div className="mx-auto mt-6 flex max-w-sm items-center gap-3 rounded-xl border border-[var(--tw-rule)] p-4 text-left">
            <CompanyLogo name={row.company.name} url={row.company.logoUrl} size={44} />
            <div className="min-w-0">
              <div className="truncate font-medium">{row.job.title}</div>
              <div className="truncate text-sm text-[var(--tw-body)]">{row.company.name}</div>
            </div>
          </div>
          {refs.length > 0 && (
            <p className="mt-4 text-sm text-[var(--tw-body)]">
              Indicações levadas: {refs.map((r) => r.name).join(", ")}.
            </p>
          )}
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/perfil?aba=candidaturas" className="inline-flex h-12 items-center justify-center rounded-[10px] bg-[var(--tw-or)] px-6 font-medium text-white hover:bg-[var(--tw-or2)]">Ver minhas candidaturas</Link>
            <Link href="/vagas" className="inline-flex h-12 items-center justify-center rounded-[10px] border border-[var(--tw-rule)] bg-white px-6 hover:bg-[var(--tw-wash)]">Ver mais vagas</Link>
          </div>
        </div>
        <ol className="mt-8 space-y-5 px-2">
          <li className="font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">E agora?</li>
          {NEXT_STEPS.map(([n, t, d]) => (
            <li key={n} className="flex gap-4">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white font-mono text-sm">{n}</span>
              <div><div className="font-medium">{t}</div><div className="text-sm text-[var(--tw-body)]">{d}</div></div>
            </li>
          ))}
        </ol>
      </main>
    </>
  );
}

export default function Page(props: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
