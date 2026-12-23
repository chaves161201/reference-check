import { Suspense } from "react";
import { BackLink } from "@/components/back-link";
import { isEmail, requestEmail, requestWhatsappText, sendEmail } from "@/email/send";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { chooseFetcher, hdwEnabled, readCompany } from "@/profile/manual";
import { hdwErrorMessage } from "@/lib/hdw-error";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { validateLinkedInUrl } from "@/lib/validation";
import { findOrCreateReferee } from "@/referrals/referee";
import { createRequest } from "@/referrals/request";

export const metadata = { title: "Pedir indicação | Trust Work" };

const ERR = {
  self: "Você não pode pedir pra si mesmo.",
  duplicate: "Você já tem um pedido aberto pra essa pessoa.",
  current_coworker: "Essa pessoa trabalha hoje na mesma empresa que você, então não pode te indicar. Peça pra alguém de fora.",
  ambiguous_company: "Não conseguimos confirmar onde vocês trabalham hoje. Informe onde você trabalha hoje no seu perfil e tente de novo.",
  not_found: "Não encontramos essa pessoa.",
} as const;

async function Inner({ searchParams }: { searchParams: Promise<{ erro?: string; ok?: string; email?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar?next=/pedir");
  const { erro, ok, email } = await searchParams;

  async function pedir(form: FormData) {
    "use server";
    const url = String(form.get("url") ?? "");
    const v = validateLinkedInUrl(url);
    if (!v.valid) redirect(`/pedir?erro=${encodeURIComponent(v.error ?? "Link inválido.")}`);
    let target: string;
    try {
      const person = await findOrCreateReferee(db(), url, chooseFetcher({ name: String(form.get("personName") ?? ""), company: readCompany(form) }));
      const r = await createRequest(db(), userId!, person.id, String(form.get("message") ?? ""));
      target = r.ok ? `/pedir?ok=${encodeURIComponent(person.name)}` : `/pedir?erro=${encodeURIComponent(ERR[r.reason])}`;
    } catch (e) {
      target = `/pedir?erro=${encodeURIComponent(hdwErrorMessage(e))}`;
    }
    redirect(target);
  }

  const [me] = await db().select().from(users).where(eq(users.id, userId));
  const meName = me?.name ?? "Alguém";

  async function avisar(form: FormData) {
    "use server";
    const mail = String(form.get("email") ?? "").trim();
    const name = String(form.get("name") ?? "");
    if (!isEmail(mail)) redirect(`/pedir?ok=${encodeURIComponent(name)}&email=invalido`);
    const base = process.env.APP_URL ?? "https://trustworkoficial.vercel.app";
    const m = requestEmail(meName, name, `${base}/entrar?next=/indicar`);
    const r = await sendEmail(mail, m.subject, m.html);
    redirect(`/pedir?ok=${encodeURIComponent(name)}&email=${r}`);
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-12 tracking-tight">
      <BackLink href="/vagas">Voltar</BackLink>
      <h1 className="text-4xl font-medium">Peça uma indicação</h1>
      {!ok && <p className="mt-2 text-[var(--tw-body)]">Escolha quem pode falar do seu trabalho. A pessoa decide se indica você, quando e se quiser.</p>}
      {ok && (
        <div role="status" className="mt-6 space-y-4 rounded-xl bg-[#ecfdf3] p-4 text-[#067647]">
          <p>Pedido registrado pra {ok}. Ele aparece no perfil da pessoa quando ela entrar. Pra ela ver hoje, avise:</p>
          <a
            className="inline-block h-11 rounded-[10px] bg-[#16a34a] px-5 leading-[44px] text-white"
            href={`https://wa.me/?text=${encodeURIComponent(requestWhatsappText(meName, ok))}`}
            target="_blank"
            rel="noreferrer"
          >
            Avisar no WhatsApp
          </a>
          <form action={avisar} className="flex flex-wrap gap-2">
            <input type="hidden" name="name" value={ok} />
            <input name="email" type="email" required placeholder="ou digite o e-mail da pessoa" className="h-11 min-w-0 flex-1 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-[#15191e]" />
            <button type="submit" className="h-11 rounded-[10px] border border-[#16a34a] bg-white px-5 text-[#067647]">Avisar por e-mail</button>
          </form>
          {email === "sent" && <p>E-mail enviado.</p>}
          {email === "skipped" && <p className="text-[#b54708]">O envio de e-mail ainda não está ligado. Use o WhatsApp por enquanto.</p>}
          {email === "failed" && <p className="text-[#d92d20]">Não conseguimos enviar o e-mail. Tente o WhatsApp.</p>}
          <a href="/pedir" className="block text-sm text-[#15191e] underline">Pedir a outra pessoa</a>
          {email === "invalido" && <p className="text-[#d92d20]">Esse e-mail parece errado.</p>}
        </div>
      )}
      {erro && <p role="alert" className="mt-6 rounded-xl bg-[#fef3f2] p-4 text-[#d92d20]">{erro}</p>}
      {!ok && (
      <form action={pedir} className="mt-8 space-y-5">
        <label className="block">
          <span className="mb-1 block text-sm">Link do LinkedIn da pessoa</span>
          <input name="url" required placeholder="linkedin.com/in/nome" className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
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
          <span className="mb-1 block text-sm">Recado pra pessoa (opcional)</span>
          <textarea name="message" rows={4} defaultValue="Oi! Estou me candidatando a novas vagas e você já viu meu trabalho de perto. Topa me indicar? Leva uns 2 minutos." className="w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3" />
        </label>
        <button type="submit" className="h-12 rounded-[10px] bg-[var(--tw-or)] px-6 text-white hover:bg-[var(--tw-or2)]">Enviar pedido</button>
      </form>
      )}
    </main>
  );
}

export default function Pedir(props: { searchParams: Promise<{ erro?: string; ok?: string; email?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
