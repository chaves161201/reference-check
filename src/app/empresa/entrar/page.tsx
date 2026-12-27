import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { auth, signIn } from "@/auth";
import { db } from "@/db";
import { myCompany } from "@/companies/access";
import { CODE_TTL_MIN, checkLoginEmail, issueCode } from "@/companies/login-code";
import { loginCodeEmail, sendEmail } from "@/email/send";

export const metadata = { title: "Entrar como empresa | Trust Work" };

const safeNext = (n?: string) => (n && n.startsWith("/") && !n.startsWith("//") ? n : "/empresa");

const ERR: Record<string, string> = {
  free_provider: "Use o e-mail profissional da empresa. Gmail, Outlook e similares não valem.",
  invalid: "Esse e-mail não parece válido. Confira e tente de novo.",
  too_many: "Você já pediu códigos demais. Espere uns 15 minutos e tente de novo.",
  envio: "Não conseguimos enviar o e-mail agora. Tente de novo em instantes.",
  codigo: "Código errado ou vencido. Confira os 6 números ou peça um novo.",
};

const STEPS = [
  ["1", "Seu e-mail profissional", "Usamos só pra confirmar que você é da empresa. Gmail e Outlook não valem."],
  ["2", "Um código de 6 dígitos", "Chega na hora na sua caixa de entrada. Vale por 10 minutos."],
  ["3", "Painel da empresa", "Publique vagas e receba candidatos que chegam com indicação de quem já trabalhou com eles."],
] as const;

async function Inner({ searchParams }: { searchParams: Promise<{ next?: string; e?: string; erro?: string; c?: string }> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  // Quem já está logado (ex.: pelo LinkedIn) e é membro de uma empresa entra direto, sem código.
  const session = await auth();
  const uid = (session?.user as { id?: string } | undefined)?.id;
  if (uid && (await myCompany(db(), uid))) redirect(next);
  const nextQs = next === "/empresa" ? "" : `&next=${encodeURIComponent(next)}`;
  const mail = sp.e ? checkLoginEmail(sp.e) : null;
  const email = mail?.ok ? mail.email : null;
  const erro = sp.erro ? ERR[sp.erro] : null;
  const testMode = process.env.EMPRESA_MODO_TESTE === "1";

  async function pedirCodigo(form: FormData) {
    "use server";
    const c = checkLoginEmail(String(form.get("email") ?? ""));
    if (!c.ok) redirect(`/empresa/entrar?erro=${c.reason}${nextQs}`);
    const r = await issueCode(db(), c.email);
    if (!r.ok) redirect(`/empresa/entrar?e=${encodeURIComponent(c.email)}&erro=too_many${nextQs}`);
    const m = loginCodeEmail(r.code, CODE_TTL_MIN);
    const sent = await sendEmail(c.email, m.subject, m.html);
    if (sent === "failed") redirect(`/empresa/entrar?erro=envio${nextQs}`);
    // Sem chave do Resend ainda: o código vai pro log do servidor, pra testar.
    if (sent === "skipped") console.log(`[login-empresa] e-mail não configurado. Código de ${c.email}: ${r.code}`);
    // Modo de teste (EMPRESA_MODO_TESTE=1 no Vercel): preenche o código na tela. Desligar antes de abrir pra empresas reais.
    const testCode = process.env.EMPRESA_MODO_TESTE === "1" ? `&c=${r.code}` : "";
    redirect(`/empresa/entrar?e=${encodeURIComponent(c.email)}${testCode}${nextQs}`);
  }

  async function entrar(form: FormData) {
    "use server";
    const c = checkLoginEmail(String(form.get("email") ?? ""));
    if (!c.ok) redirect(`/empresa/entrar?erro=${c.reason}${nextQs}`);
    try {
      await signIn("empresa-codigo", { email: c.email, code: String(form.get("code") ?? ""), redirectTo: next });
    } catch (e) {
      if (e instanceof AuthError) redirect(`/empresa/entrar?e=${encodeURIComponent(c.email)}&erro=codigo${nextQs}`);
      throw e;
    }
  }

  const field = "h-12 w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4";
  const primary = "h-12 w-full rounded-[10px] bg-[var(--tw-or)] text-white hover:bg-[var(--tw-or2)]";
  return (
    <>
      <header className="border-b border-[var(--tw-rule)] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-6">
          <a href="/" aria-label="Trust Work, ir para o site" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</span>
            <span className="text-lg font-medium text-[var(--tw-ink)]">Trust Work</span>
          </a>
        </div>
      </header>
      <main className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-16 px-6 py-12 tracking-tight md:grid-cols-[1.15fr_1fr]">
        <section>
          <p className="mb-2 font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Para empresas</p>
          <h1 className="text-5xl font-medium leading-[1.1]">Contrate quem já chega com a palavra de quem trabalhou junto.</h1>
          <p className="mt-5 text-lg text-[var(--tw-body)]">
            No Trust Work, candidatos só se candidatam com indicação de ex-colegas. Você vê o que cada pessoa fez, contado por quem viu de perto.
          </p>
          <ol className="mt-10 space-y-6">
            {STEPS.map(([n, t, d]) => (
              <li key={n} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white font-mono text-sm text-[var(--tw-ink)]">{n}</span>
                <div>
                  <div className="font-medium">{t}</div>
                  <div className="text-sm text-[var(--tw-body)]">{d}</div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-5">
          <div className="rounded-xl bg-white p-8 shadow-sm">
            {email ? (
              <>
                <h2 className="text-2xl font-medium">Digite o código</h2>
                <p className="mt-2 text-sm text-[var(--tw-body)]">Enviamos 6 números para <b className="font-medium text-[var(--tw-ink)]">{email}</b>. Vale por {CODE_TTL_MIN} minutos.</p>
                {erro && <p role="alert" className="mt-4 rounded-[10px] bg-[#fef3f2] p-3 text-sm text-[#d92d20]">{erro}</p>}
                <form action={entrar} className="mt-5 space-y-3">
                  <input type="hidden" name="email" value={email} />
                  <input name="code" required inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" placeholder="000000" aria-label="Código de 6 dígitos" autoFocus defaultValue={testMode && /^\d{6}$/.test(sp.c ?? "") ? sp.c : undefined} className={`${field} text-center font-mono text-2xl tracking-[.4em]`} />
                  {testMode && sp.c && <p className="text-center text-xs text-[var(--tw-mute)]">Modo de teste: o código já veio preenchido.</p>}
                  <button className={primary}>Entrar</button>
                </form>
                <div className="mt-4 flex items-center justify-between text-sm text-[var(--tw-body)]">
                  <form action={pedirCodigo}><input type="hidden" name="email" value={email} /><button className="underline">Enviar um novo código</button></form>
                  <a className="underline" href={`/empresa/entrar${nextQs ? `?${nextQs.slice(1)}` : ""}`}>Usar outro e-mail</a>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-medium">Entrar como empresa</h2>
                <p className="mt-2 text-sm text-[var(--tw-body)]">Use o e-mail profissional. Mandamos um código, sem senha.</p>
                {erro && <p role="alert" className="mt-4 rounded-[10px] bg-[#fef3f2] p-3 text-sm text-[#d92d20]">{erro}</p>}
                <form action={pedirCodigo} className="mt-5 space-y-3">
                  <input name="email" type="email" required autoComplete="email" placeholder="voce@suaempresa.com.br" aria-label="E-mail profissional" className={field} />
                  <button className={primary}>Receber código</button>
                </form>
              </>
            )}
            <p className="mt-4 text-center text-xs text-[var(--tw-mute)]">Ao entrar, você aceita os <a className="underline" href="/termos">Termos de uso</a> e a <a className="underline" href="/privacidade">Política de privacidade</a>.</p>
            <div className="mt-5 space-y-1 border-t border-[var(--tw-rule)] pt-4 text-sm text-[var(--tw-body)]">
              <div>Ainda não tem empresa aqui? <a className="underline" href="/empresa/cadastro">Cadastrar minha empresa</a></div>
              <div>Está procurando vaga? <a className="underline" href="/entrar">Entrar como candidato</a></div>
            </div>
          </div>
          <div className="rounded-xl bg-[#000710] p-6 text-white">
            <p className="font-mono text-xs uppercase tracking-[.04em] text-white/60">Como a empresa vê um candidato</p>
            <p className="mt-3 text-lg leading-snug">&ldquo;Liderou o redesenho do checkout e a conversão subiu 12%.&rdquo;</p>
            <p className="mt-3 text-sm text-white/60">Indicação de quem trabalhou 3 anos com a pessoa, com nota de confiança</p>
          </div>
        </section>
      </main>
    </>
  );
}

export default function EmpresaEntrar(props: { searchParams: Promise<{ next?: string; e?: string; erro?: string; c?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
