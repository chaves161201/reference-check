import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { hdwEnabled } from "@/profile/manual";
import { syncFromForm } from "@/profile/run-sync";

export const metadata = { title: "Boas-vindas | Trust Work" };

function safeNext(n?: string) {
  return n && n.startsWith("/") && !n.startsWith("//") ? n : "/vagas";
}

async function Inner({ searchParams }: { searchParams: Promise<{ next?: string; erro?: string }> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar");
  const [me] = await db().select({ name: users.name, linkedinUrl: users.linkedinUrl }).from(users).where(eq(users.id, userId));
  if (me?.linkedinUrl) redirect(next);
  const auto = hdwEnabled();

  async function conectar(form: FormData) {
    "use server";
    const r = await syncFromForm(userId!, form, { linkedinUrl: null, name: me?.name ?? "" });
    if (r === "ok") redirect(next);
    redirect(`/boas-vindas?next=${encodeURIComponent(next)}&erro=${r}`);
  }
  async function pular() {
    "use server";
    (await cookies()).set("tw_skip_welcome", "1", { maxAge: 60 * 60 * 24 * 7, path: "/", sameSite: "lax", httpOnly: true });
    redirect(next);
  }

  const field = "h-12 w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4";
  return (
    <main className="mx-auto grid min-h-screen max-w-xl items-center px-6 py-12 tracking-tight">
      <div>
        <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</span>
        <h1 className="mt-6 text-4xl font-medium leading-tight">Bem-vindo, {(me?.name ?? "").split(" ")[0]}.</h1>
        <p className="mt-3 text-[var(--tw-body)]">
          {auto
            ? "Cole o link do seu perfil no LinkedIn e a gente importa suas experiências. É assim que descobrimos em quais vagas as suas indicações valem."
            : "Cole o link do seu perfil no LinkedIn e diga onde você trabalha hoje. É assim que descobrimos em quais vagas as suas indicações valem."}
        </p>
        {sp.erro && <p role="alert" className="mt-5 rounded-xl bg-[#fff1ec] p-4 text-sm text-[#c4290a]">{sp.erro === "failed" ? "Não consegui importar agora. Tente de novo em instantes ou pule e faça depois nas configurações." : "Confira o link e os campos. O link deve ser do tipo linkedin.com/in/seu-nome."}</p>}
        <form action={conectar} className="mt-6 space-y-3">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Link do seu LinkedIn</span>
            <input name="url" required placeholder="linkedin.com/in/seu-nome" className={field} />
          </label>
          {!auto && (
            <>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Onde você trabalha hoje</span>
                <input name="company" placeholder="Nome da empresa" className={field} />
              </label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="noCompany" /> Não trabalho em nenhuma empresa hoje</label>
            </>
          )}
          <button className="h-12 w-full rounded-[10px] bg-[var(--tw-or)] font-medium text-white hover:bg-[var(--tw-or2)]">{auto ? "Importar meu perfil" : "Continuar"}</button>
        </form>
        <form action={pular} className="mt-4 text-center">
          <button className="text-sm text-[var(--tw-body)] underline">Fazer isso depois</button>
        </form>
        <p className="mt-8 text-xs text-[var(--tw-mute)]">Você pode atualizar isso quando quiser em Configurações.</p>
      </div>
    </main>
  );
}

export default function Page(props: { searchParams: Promise<{ next?: string; erro?: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
