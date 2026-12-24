import { Suspense } from "react";
import { signIn } from "@/auth";

function safeNext(n?: string) {
  return n && n.startsWith("/") && !n.startsWith("//") ? n : "/vagas";
}

export const metadata = { title: "Entrar | Trust Work" };

const STEPS = [
  ["1", "Você entra com o LinkedIn", "É só pra confirmar quem você é e onde trabalha. Leva segundos."],
  ["2", "Indicações e pedidos", "Ex-colegas escrevem o que viram do seu trabalho, e você faz o mesmo por quem merece."],
  ["3", "Empresas contratam", "Pra se candidatar, você leva indicações de quem trabalhou com você. A empresa recebe candidatos com credencial."],
] as const;

async function Inner({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  const invited = next.startsWith("/indicar") || next.startsWith("/perfil");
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
        {invited && <p className="mb-2 font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Alguém te chamou pro Trust Work</p>}
        <h1 className="text-5xl font-medium leading-[1.1]">Vaga boa começa com quem já trabalhou com você.</h1>
        <p className="mt-5 text-lg text-[var(--tw-body)]">
          O Trust Work é uma plataforma onde ex-colegas indicam o trabalho uns dos outros e as empresas de tecnologia contratam a partir dessas indicações. Menos currículo solto, mais confiança.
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
        <h2 className="text-2xl font-medium">{invited ? "Entre pra ver e responder" : "Entrar"}</h2>
        <p className="mt-2 text-sm text-[var(--tw-body)]">
          {invited ? "Leva cerca de 2 minutos. Você decide se quer indicar." : "É grátis pra quem busca vaga."}
        </p>
        <form
          className="mt-5"
          action={async () => {
            "use server";
            await signIn("linkedin", { redirectTo: next });
          }}
        >
          <button type="submit" className="h-12 w-full rounded-[10px] bg-[var(--tw-or)] text-white hover:bg-[var(--tw-or2)]">
            Entrar com LinkedIn
          </button>
        </form>
        <p className="mt-3 text-center text-xs text-[var(--tw-mute)]">Ao entrar, você aceita os <a className="underline" href="/termos">Termos de uso</a> e a <a className="underline" href="/privacidade">Política de privacidade</a>.</p>
        <ul className="mt-6 space-y-2 text-sm text-[var(--tw-body)]">
          <li>✓ Lemos só o seu nome, foto, e-mail e a experiência do perfil público.</li>
          <li>✓ Não publicamos nada no seu LinkedIn e não falamos com seus contatos.</li>
          <li>✓ Seu empregador atual nunca vê o seu perfil nas buscas dele.</li>
        </ul>
        <p className="mt-5 text-xs text-[var(--tw-mute)]">Ao entrar você aceita que a gente leia seu perfil público pra validar as indicações.</p>
        <div className="mt-5 border-t border-[var(--tw-rule)] pt-4 text-sm text-[var(--tw-body)]">
          É uma empresa? <a className="underline" href="/empresa/entrar">Entrar como empresa</a> ou <a className="underline" href="/empresa/cadastro">cadastrar minha empresa</a>
        </div>
      </div>
      <div className="rounded-xl bg-[#000710] p-6 text-white">
        <p className="font-mono text-xs uppercase tracking-[.04em] text-white/60">Exemplo de indicação</p>
        <p className="mt-3 text-lg leading-snug">&ldquo;Liderou o redesenho do checkout e a conversão subiu 12%. É quem o time procura quando algo trava.&rdquo;</p>
        <p className="mt-3 text-sm text-white/60">Carolina Mendes, que trabalhou 3 anos com o candidato</p>
      </div>
      </section>
    </main>
    </>
  );
}

export default function Entrar(props: { searchParams: Promise<{ next?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
