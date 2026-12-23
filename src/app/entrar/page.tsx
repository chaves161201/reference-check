import { Suspense } from "react";
import { BackLink } from "@/components/back-link";
import { signIn } from "@/auth";

function safeNext(n?: string) {
  return n && n.startsWith("/") && !n.startsWith("//") ? n : "/vagas";
}

export const metadata = { title: "Entrar | Trust Work" };

async function Inner({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const next = safeNext((await searchParams).next);
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 px-6">
      <BackLink href="/">Voltar ao início</BackLink>
      <h1 className="text-3xl font-medium tracking-tight">Entrar</h1>
      <p className="text-sm text-stone-600">
        Usamos o LinkedIn só pra confirmar quem você é. Ao entrar, você aceita
        que a gente leia seu perfil público pra validar suas indicações.
      </p>
      <form
        action={async () => {
          "use server";
          await signIn("linkedin", { redirectTo: next });
        }}
      >
        <button
          type="submit"
          className="h-12 w-full rounded-[10px] bg-[#ff3d00] text-white hover:bg-[#ff6b18]"
        >
          Entrar com LinkedIn
        </button>
      </form>
    </main>
  );
}

export default function Entrar(props: { searchParams: Promise<{ next?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
