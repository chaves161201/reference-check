import { Suspense } from "react";
import { IndicarFields } from "@/components/indicar-fields";
import { BackLink } from "@/components/back-link";
import { chooseFetcher, hdwEnabled, readCompany } from "@/profile/manual";
import { hdwErrorMessage } from "@/lib/hdw-error";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { validateLinkedInUrl } from "@/lib/validation";
import { toggleReferralJob } from "@/referrals/jobs";
import { createReferral } from "@/referrals/create";
import { checkCommonCompany } from "@/referrals/common-company";
import { findOrCreateReferee } from "@/referrals/referee";
import { REFERRAL_ERRORS } from "@/referrals/messages";
import { isEmail, referralInviteEmail, referralWhatsappText, sendEmail } from "@/email/send";
import { companies, jobs, referralJobs, users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const metadata = { title: "Indicar alguém | Trust Work" };

const field = "w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3";

class CompanyMismatch extends Error {}

async function Inner({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string; r?: string; url?: string; vaga?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar?next=/indicar");
  const { erro, ok, r: refId, url: urlPre, vaga } = await searchParams;
  const inviteLink = refId && /^[0-9a-f-]{36}$/i.test(refId) ? `${process.env.APP_URL ?? "https://trustworkoficial.vercel.app"}/convite/${refId}` : undefined;
  const [me] = await db().select().from(users).where(eq(users.id, userId));
  const meName = me?.name ?? "Alguém";

  const pickedJobs = inviteLink && refId
    ? (await db().select({ t: jobs.title, c: companies.name }).from(referralJobs).innerJoin(jobs, eq(jobs.id, referralJobs.jobId)).innerJoin(companies, eq(companies.id, jobs.companyId)).where(eq(referralJobs.referralId, refId))).map((j) => `${j.t} (${j.c})`)
    : [];

  async function enviar(form: FormData) {
    "use server";
    const url = String(form.get("url") ?? "");
    const v = validateLinkedInUrl(url);
    if (!v.valid) redirect(`/indicar?erro=${encodeURIComponent(v.error ?? "Link inválido.")}`);
    let target: string;
    try {
      const referee = await findOrCreateReferee(db(), url, chooseFetcher({ name: String(form.get("personName") ?? ""), company: readCompany(form) }));
      const company = String(form.get("together") ?? "").trim().slice(0, 80);
      const check = company ? await checkCommonCompany(db(), userId!, referee.id, company) : ({ status: "unknown" } as const);
      if (check.status === "not_both") {
        const quem = check.who === "indicado" ? `${referee.name} não aparece trabalhando na ${company} no LinkedIn` : check.who === "voce" ? `Você não aparece trabalhando na ${company} no seu perfil` : `Nenhum de vocês aparece na ${company} no LinkedIn`;
        const dica = check.common.length ? ` Empresas em comum: ${check.common.join(", ")}.` : " Não achamos nenhuma empresa em comum nos dois perfis.";
        throw new CompanyMismatch(`${quem}.${dica} Escolha uma empresa em que vocês dois trabalharam.`);
      }
      const r = await createReferral(db(), userId!, referee.id, {
        relation: [String(form.get("relationLabel") ?? "").trim() || "Trabalhamos juntos", company, check.status === "unknown" ? "vínculo não confirmado" : ""].filter(Boolean).join(" · "),
        togetherMonths: Number(form.get("months")) || undefined,
        body: String(form.get("body") ?? ""),
      });
      const mail = String(form.get("email") ?? "").trim();
      if (r.ok && isEmail(mail)) {
        const [me] = await db().select().from(users).where(eq(users.id, userId!));
        const base = process.env.APP_URL ?? "https://trustworkoficial.vercel.app";
        const m = referralInviteEmail(me?.name ?? "Alguém", referee.name, `${base}/convite/${r.ok ? r.referralId : ""}`);
        await sendEmail(mail, m.subject, m.html);
      }
      if (r.ok) {
        const pre = String(form.get("vaga") ?? "");
        if (/^[0-9a-f-]{36}$/i.test(pre)) await toggleReferralJob(db(), r.referralId, userId!, pre, true);
      }
      target = r.ok ? `/indicar/vagas?r=${r.referralId}` : `/indicar?erro=${encodeURIComponent(REFERRAL_ERRORS[r.reason])}`;
    } catch (e) {
      target = `/indicar?erro=${encodeURIComponent(e instanceof CompanyMismatch ? e.message : hdwErrorMessage(e))}`;
    }
    redirect(target);
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 text-[var(--tw-ink)] tracking-tight">
      <BackLink href="/vagas">Voltar</BackLink>
      {!ok && (
        <>
          <p className="font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Indicação no perfil da pessoa</p>
          <h1 className="mt-2 text-4xl font-medium">Indicar alguém</h1>
          <p className="mt-2 text-[var(--tw-body)]">Vale pra qualquer vaga. A pessoa recebe um convite e só depois a indicação aparece no perfil dela.</p>
        </>
      )}
      {ok && (
        <div role="status" className="mt-6 rounded-xl border border-[var(--tw-rule)] bg-white p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ecfdf3] text-lg text-[#067647]" aria-hidden>✓</span>
          <h1 className="mt-4 text-2xl font-medium">Indicação enviada</h1>
          <p className="mt-1 text-[var(--tw-body)]">{ok} decide se aceita. Pra ela ver hoje, avise por onde vocês já conversam.</p>
          <a
            className="mt-5 flex h-14 w-full items-center justify-center rounded-[10px] bg-[var(--tw-or)] text-base font-medium text-white hover:bg-[var(--tw-or2)]"
            href={`https://wa.me/?text=${encodeURIComponent(referralWhatsappText(meName, ok, inviteLink, pickedJobs))}`}
            target="_blank"
            rel="noreferrer"
          >
            Avisar {ok.split(" ")[0]} no WhatsApp
          </a>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <a href="/indicar" className="flex h-11 items-center justify-center rounded-[10px] border border-[var(--tw-rule)] bg-white hover:bg-[var(--tw-wash)]">Indicar outra pessoa</a>
            <a href="/vagas" className="flex h-11 items-center justify-center rounded-[10px] bg-[var(--tw-dk)] text-white">Finalizar indicação</a>
          </div>
        </div>
      )}
      {erro && (
        <p role="alert" className="mt-6 rounded-xl bg-[#fef3f2] p-4 text-[#d92d20]">{erro}</p>
      )}
      {!ok && (
      <form action={enviar} className="mt-8 space-y-5">
        {vaga && <input type="hidden" name="vaga" value={vaga} />}
        <label className="block">
          <span className="mb-1 block text-sm">Link do LinkedIn da pessoa</span>
          <input name="url" required defaultValue={urlPre ?? ""} placeholder="linkedin.com/in/nome" className={field} />
        </label>
        {!hdwEnabled() && (
          <div className="space-y-3 rounded-xl bg-white p-4">
            <p className="text-sm text-[var(--tw-body)]">Ainda não lemos o LinkedIn automaticamente. Diga onde a pessoa trabalha hoje pra ligarmos a indicação ao perfil dela.</p>
            <input name="personName" placeholder="Nome da pessoa" className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
            <input name="company" placeholder="Onde ela trabalha hoje" className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="noCompany" /> Ela não trabalha em nenhuma empresa hoje</label>
          </div>
        )}
        <label className="block">
          <span className="mb-1 block text-sm">E-mail da pessoa, pra avisar (opcional)</span>
          <input name="email" type="email" placeholder="nome@email.com" className={field} />
        </label>
        <IndicarFields />
      </form>
      )}
    </main>
  );
}

export default function Indicar(props: { searchParams: Promise<{ erro?: string; ok?: string; r?: string; url?: string; vaga?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
