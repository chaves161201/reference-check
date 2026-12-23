import { Suspense } from "react";
import { BackLink } from "@/components/back-link";
import { chooseFetcher, hdwEnabled, readCompany } from "@/profile/manual";
import { hdwErrorMessage } from "@/lib/hdw-error";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { validateLinkedInUrl } from "@/lib/validation";
import { createReferral } from "@/referrals/create";
import { findOrCreateReferee } from "@/referrals/referee";
import { REFERRAL_ERRORS } from "@/referrals/messages";
import { isEmail, referralInviteEmail, sendEmail } from "@/email/send";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";

export const metadata = { title: "Indicar alguém | Trust Work" };

const field = "w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3";
const btn = "h-12 rounded-[10px] bg-[var(--tw-or)] px-6 text-white hover:bg-[var(--tw-or2)]";

async function Inner({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar?next=/indicar");
  const { erro, ok } = await searchParams;

  async function enviar(form: FormData) {
    "use server";
    const url = String(form.get("url") ?? "");
    const v = validateLinkedInUrl(url);
    if (!v.valid) redirect(`/indicar?erro=${encodeURIComponent(v.error ?? "Link inválido.")}`);
    let target: string;
    try {
      const referee = await findOrCreateReferee(db(), url, chooseFetcher({ name: String(form.get("personName") ?? ""), company: readCompany(form) }));
      const r = await createReferral(db(), userId!, referee.id, {
        relation: String(form.get("relation") ?? "").trim() || "Trabalhamos juntos",
        togetherMonths: Number(form.get("months")) || undefined,
        body: String(form.get("body") ?? ""),
      });
      const mail = String(form.get("email") ?? "").trim();
      if (r.ok && isEmail(mail)) {
        const [me] = await db().select().from(users).where(eq(users.id, userId!));
        const base = process.env.APP_URL ?? "https://trustworkoficial.vercel.app";
        const m = referralInviteEmail(me?.name ?? "Alguém", referee.name, `${base}/entrar?next=/perfil?aba=indicacoes`);
        await sendEmail(mail, m.subject, m.html);
      }
      target = r.ok ? `/indicar?ok=${encodeURIComponent(referee.name)}` : `/indicar?erro=${encodeURIComponent(REFERRAL_ERRORS[r.reason])}`;
    } catch (e) {
      target = `/indicar?erro=${encodeURIComponent(hdwErrorMessage(e))}`;
    }
    redirect(target);
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-12 text-[var(--tw-ink)] tracking-tight">
      <BackLink href="/vagas">Voltar ao feed</BackLink>
      <p className="font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Indicação no perfil da pessoa</p>
      <h1 className="mt-2 text-4xl font-medium">Indicar alguém</h1>
      <p className="mt-2 text-[var(--tw-body)]">Vale pra qualquer vaga. A pessoa recebe um convite e só depois a indicação aparece no perfil dela.</p>
      {ok && (
        <div role="status" className="mt-6 rounded-xl bg-[#ecfdf3] p-4 text-[#067647]">
          <p>Indicação enviada. {ok} decide se aceita.</p>
          <p className="mt-2 text-[#15191e]">Pra {ok} ver hoje, avise por onde vocês já conversam:</p>
          <a
            className="mt-3 inline-block h-11 rounded-[10px] bg-[#16a34a] px-5 leading-[44px] text-white"
            href={`https://wa.me/?text=${encodeURIComponent(`Oi! Escrevi uma indicação sua no Trust Work. Ela só aparece no seu perfil se você aceitar: ${process.env.APP_URL ?? "https://trustworkoficial.vercel.app"}/entrar?next=/perfil`)}`}
            target="_blank"
            rel="noreferrer"
          >
            Avisar no WhatsApp
          </a>
        </div>
      )}
      {erro && (
        <p role="alert" className="mt-6 rounded-xl bg-[#fef3f2] p-4 text-[#d92d20]">{erro}</p>
      )}
      <form action={enviar} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-1 block text-sm">Link do LinkedIn da pessoa</span>
          <input name="url" required placeholder="linkedin.com/in/nome" className={field} />
        </label>
        {!hdwEnabled() && (
          <div className="space-y-3 rounded-xl bg-white p-4">
            <p className="text-sm text-[var(--tw-body)]">Ainda não lemos o LinkedIn automaticamente. Preencha pra gente checar se vocês não trabalham na mesma empresa hoje.</p>
            <input name="personName" placeholder="Nome da pessoa" className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
            <input name="company" placeholder="Onde ela trabalha hoje" className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="noCompany" /> Ela não trabalha em nenhuma empresa hoje</label>
          </div>
        )}
        <label className="block">
          <span className="mb-1 block text-sm">E-mail da pessoa, pra avisar (opcional)</span>
          <input name="email" type="email" placeholder="nome@email.com" className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm">Como vocês trabalharam juntos?</span>
          <input name="relation" placeholder="Ex.: fui gestor dela por 2 anos" className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm">Tempo juntos (meses)</span>
          <input name="months" type="number" min={1} className={field} />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm">Por que você indica? (mínimo 140 caracteres)</span>
          <textarea name="body" required minLength={140} rows={6} className={field} placeholder="Conte o que você viu a pessoa fazendo. Texto específico pesa mais que elogio genérico." />
        </label>
        <button type="submit" className={btn}>Enviar indicação</button>
      </form>
    </main>
  );
}

export default function Indicar(props: { searchParams: Promise<{ erro?: string; ok?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
