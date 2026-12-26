import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { applicationReferrals, applications, companies, jobs, referrals, users } from "@/db/schema";
import { CompanyLogo } from "@/components/company-logo";
import { FeedHeader } from "@/components/feed-header";
import { parseDescription } from "@/components/job-description";

export const metadata = { title: "Candidatura enviada | Trust Work" };

const DEFAULT_STEPS = [
  ["Análise do perfil", "A empresa olha seu perfil e suas indicações."],
  ["Entrevista", "Se avançar, a empresa manda horários e você escolhe."],
  ["Proposta", "A empresa envia a proposta pelo Trust Work."],
] as const;

function processSteps(description: string): [string, string][] {
  const block = parseDescription(description).find((b) => /processo|etapas/i.test(b.title));
  const items = (block?.items ?? []).map((it) => {
    const [t, d] = it.split("|").map((x) => x.trim());
    return [t, d ?? ""] as [string, string];
  });
  return items.length ? items : DEFAULT_STEPS.map(([t, d]) => [t, d] as [string, string]);
}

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
  const steps = processSteps(row.job.description);
  return (
    <>
      <FeedHeader />
      <main className="mx-auto max-w-2xl px-6 py-12 tracking-tight">
        <div className="rounded-xl bg-white p-8 text-center shadow-sm sm:p-12">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#ecfdf3] text-3xl text-[#067647]" aria-hidden>✓</span>
          <h1 className="mt-5 text-4xl font-medium">Candidatura enviada</h1>
          <p className="mt-2 text-[var(--tw-body)]">Deu tudo certo. A {row.company.name} recebeu a sua candidatura.</p>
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
        <section className="mt-8 rounded-xl bg-white p-8">
          <div className="font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Processo seletivo da {row.company.name}</div>
          <ol className="mt-4 space-y-0">
            {[["Candidatura enviada", "Feito. Seu perfil e as indicações já estão com a empresa."] as [string, string], ...steps].map(([t, d], i) => (
              <li key={i} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm ${i === 0 ? "bg-[#ecfdf3] text-[#067647]" : "bg-[var(--tw-wash)] font-mono"}`}>{i === 0 ? "✓" : i}</span>
                  {i < steps.length && <span className="my-1 w-px flex-1 bg-[var(--tw-rule)]" />}
                </div>
                <div className="pb-5"><div className="font-medium">{t}</div>{d && <div className="text-sm text-[var(--tw-body)]">{d}</div>}</div>
              </li>
            ))}
          </ol>
          <p className="mt-1 text-sm text-[var(--tw-body)]">Cada mudança de etapa aparece na aba Candidaturas do seu perfil e nas notificações.</p>
        </section>
      </main>
    </>
  );
}

export default function Page(props: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
