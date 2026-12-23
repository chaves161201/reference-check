import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { companies, jobExtras, jobs, referrals } from "@/db/schema";
import { applyToJob } from "@/jobs/jobs";
import { ineligibleForCompany } from "@/referrals/eligibility";

const ERR = {
  job_closed: "Essa vaga não está mais aberta.",
  missing_extra: "Preencha os campos obrigatórios que a empresa pediu.",
  blocked_company: "Você bloqueou essa empresa.",
  no_referral: "Pra se candidatar você precisa de pelo menos uma indicação aceita.",
  too_many_referrals: "Escolha no máximo 3 indicações.",
  invalid_referral: "Alguma indicação escolhida não é sua.",
  already_applied: "Você já se candidatou a essa vaga.",
} as const;

async function Inner({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string; ok?: string }> }) {
  const { id } = await params;
  const { erro, ok } = await searchParams;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const [row] = await db()
    .select({ job: jobs, company: companies })
    .from(jobs)
    .innerJoin(companies, eq(companies.id, jobs.companyId))
    .where(and(eq(jobs.id, id), eq(jobs.status, "open"), eq(companies.status, "approved")));
  if (!row) notFound();
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const extras = await db().select().from(jobExtras).where(eq(jobExtras.jobId, id));
  const accepted = userId
    ? await db().select().from(referrals).where(and(eq(referrals.refereeId, userId), eq(referrals.status, "accepted")))
    : [];
  // colega atual que trabalha na empresa da vaga não vale pra essa vaga (RN-001)
  const blockedRefs = userId ? await ineligibleForCompany(db(), row.company.id, userId, accepted) : new Set<string>();
  const mine = accepted.filter((r) => !blockedRefs.has(r.id));

  async function candidatar(form: FormData) {
    "use server";
    if (!userId) redirect(`/entrar?next=/vagas/${id}`);
    const answers: Record<string, string> = {};
    for (const [k, v] of form.entries()) if (k.startsWith("extra_")) answers[k.slice(6)] = String(v);
    const r = await applyToJob(db(), userId, id, form.getAll("ref").map(String), String(form.get("texto") ?? ""), answers);
    redirect(r.ok ? `/vagas/${id}?ok=1` : `/vagas/${id}?erro=${encodeURIComponent(ERR[r.reason])}`);
  }

  const { job, company } = row;
  return (
    <main className="mx-auto max-w-2xl px-6 py-10 tracking-tight">
      <Link href="/vagas" className="text-sm text-[var(--tw-body)]">Vagas</Link>
      <h1 className="mt-3 text-4xl font-medium">{job.title}</h1>
      <p className="text-[var(--tw-body)]">
        <Link className="underline" href={`/empresas/${company.slug}`}>{company.name}</Link> · {job.city ?? job.country}
        {job.salaryMin ? ` · R$ ${job.salaryMin.toLocaleString("pt-BR")}${job.salaryMax ? ` a ${job.salaryMax.toLocaleString("pt-BR")}` : "+"}` : ""}
      </p>
      <p className="mt-6 whitespace-pre-line">{job.description}</p>
      {ok && <p role="status" className="mt-6 rounded-xl bg-[#ecfdf3] p-4 text-[#067647]">Candidatura enviada.</p>}
      {erro && <p role="alert" className="mt-6 rounded-xl bg-[#fef3f2] p-4 text-[#d92d20]">{erro}</p>}
      <section className="mt-8 rounded-xl bg-[var(--tw-wash)] p-6">
        <h2 className="text-xl font-medium">Candidatar-se</h2>
        {userId && mine.length === 0 ? (
          <p className="mt-2 text-[var(--tw-body)]">
            {blockedRefs.size > 0
              ? `Suas indicações são de pessoas que trabalham hoje na ${company.name}, e elas não valem pra vagas da própria empresa. `
              : "Você ainda não tem indicações aceitas. "}
            <Link className="underline" href="/pedir">Peça uma indicação</Link> pra quem já trabalhou com você em outro lugar.
          </p>
        ) : (
          <form action={candidatar} className="mt-4 space-y-4">
            {mine.length > 0 && (
              <fieldset>
                <legend className="mb-2 text-sm">Escolha de 1 a 3 indicações em destaque</legend>
                {blockedRefs.size > 0 && <p className="mb-2 text-xs text-[var(--tw-mute)]">{blockedRefs.size} indicação(ões) de quem trabalha hoje na {company.name} não aparece(m) aqui.</p>}
                {mine.map((r) => (
                  <label key={r.id} className="mb-2 flex gap-3 rounded-xl bg-white p-4">
                    <input type="checkbox" name="ref" value={r.id} />
                    <span className="text-sm">{r.body.slice(0, 140)}…</span>
                  </label>
                ))}
              </fieldset>
            )}
            {extras.map((e) => (
              <label key={e.id} className="block">
                <span className="mb-1 block text-sm">{e.label}{e.required ? " *" : " (opcional)"}</span>
                <input name={`extra_${e.id}`} required={e.required} className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
              </label>
            ))}
            <label className="block">
              <span className="mb-1 block text-sm">Texto (opcional)</span>
              <textarea name="texto" rows={4} className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
            </label>
            <button className="h-12 rounded-[10px] bg-[var(--tw-or)] px-6 text-white hover:bg-[var(--tw-or2)]">{userId ? "Enviar candidatura" : "Entrar pra se candidatar"}</button>
          </form>
        )}
      </section>
    </main>
  );
}

export default function Vaga(props: { params: Promise<{ id: string }>; searchParams: Promise<{ erro?: string; ok?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
