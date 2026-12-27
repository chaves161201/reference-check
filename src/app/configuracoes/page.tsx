import { Suspense } from "react";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { auth, signOut } from "@/auth";
import { db } from "@/db";
import { blockedCompanies, candidateProfiles, companies, users } from "@/db/schema";
import { FeedHeader } from "@/components/feed-header";
import { BackLink } from "@/components/back-link";
import { hdwEnabled } from "@/profile/manual";
import { syncFromForm } from "@/profile/run-sync";

export const metadata = { title: "Configurações | Trust Work" };

const card = "rounded-xl bg-white p-6";
const mono = "font-mono text-[12px] uppercase tracking-[.04em] text-[var(--tw-mute)]";
const btn = "h-10 rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm hover:bg-[var(--tw-wash)]";

function maskEmail(e: string | null) {
  if (!e) return "não informado";
  const [u, d] = e.split("@");
  return `${u.slice(0, 1)}***@${d}`;
}

async function Inner({ searchParams }: { searchParams: Promise<{ sync?: string }> }) {
  const sp = await searchParams;
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/entrar?next=/configuracoes");
  const [me] = await db().select().from(users).where(eq(users.id, userId));
  if (!me) redirect("/entrar");
  const [profile] = await db().select({ syncedAt: candidateProfiles.syncedAt }).from(candidateProfiles).where(eq(candidateProfiles.userId, userId));
  const blocked = await db()
    .select({ id: blockedCompanies.id, name: companies.name, origin: blockedCompanies.origin })
    .from(blockedCompanies)
    .innerJoin(companies, eq(companies.id, blockedCompanies.companyId))
    .where(eq(blockedCompanies.userId, userId));
  const auto = hdwEnabled();

  async function sincronizar(form: FormData) {
    "use server";
    const r = await syncFromForm(userId!, form, { linkedinUrl: me.linkedinUrl, name: me.name });
    revalidatePath("/perfil");
    redirect(`/configuracoes?sync=${r}`);
  }
  async function desbloquear(form: FormData) {
    "use server";
    await db().delete(blockedCompanies).where(and(eq(blockedCompanies.id, String(form.get("id"))), eq(blockedCompanies.userId, userId!), eq(blockedCompanies.origin, "manual")));
    revalidatePath("/configuracoes");
  }
  async function sair() {
    "use server";
    await signOut({ redirectTo: "/" });
  }
  async function excluir(form: FormData) {
    "use server";
    if (String(form.get("confirmar")).trim().toUpperCase() !== "EXCLUIR") redirect("/configuracoes?erro=confirmar");
    await db().delete(users).where(eq(users.id, userId!));
    await signOut({ redirectTo: "/" });
  }

  const msg =
    sp.sync === "ok" ? ["Perfil atualizado.", "text-[#067647] bg-[#ecfdf3]"] :
    sp.sync === "failed" ? ["Não consegui atualizar agora. Tente de novo em instantes.", "text-[#c4290a] bg-[#fff1ec]"] :
    sp.sync === "invalid" ? ["Confira o link do LinkedIn.", "text-[#c4290a] bg-[#fff1ec]"] : null;

  return (
    <>
      <FeedHeader />
      <main className="mx-auto max-w-2xl space-y-4 px-6 py-8 tracking-tight">
        <BackLink href="/perfil">Voltar</BackLink>
        <h1 className="text-4xl font-medium">Configurações</h1>

        <section className={card}>
          <div className={mono}>Conta</div>
          <dl className="mt-3 divide-y divide-[var(--tw-rule)]">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt><div className="font-medium">E-mail</div><div className="text-sm text-[var(--tw-body)]">Usado pra avisos da plataforma</div></dt>
              <dd className="text-sm">{maskEmail(me.email)}</dd>
            </div>
            <div className="py-3">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium">LinkedIn</div>
                  <div className="text-sm text-[var(--tw-body)]">
                    {me.linkedinUrl ? <>{me.linkedinUrl} · {profile?.syncedAt ? `atualizado em ${profile.syncedAt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}` : "ainda não importado"}</> : "Ainda não conectado"}
                  </div>
                </div>
              </div>
              {msg && <p role="status" className={`mt-3 rounded-lg px-3 py-2 text-sm ${msg[1]}`}>{msg[0]}</p>}
              <form action={sincronizar} className="mt-3 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                {!me.linkedinUrl && <input name="url" required placeholder="linkedin.com/in/seu-nome" className="h-10 flex-1 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />}
                {!auto && <input name="company" placeholder="Onde você trabalha hoje" className="h-10 flex-1 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />}
                {!auto && <label className="flex items-center gap-2 text-xs"><input type="checkbox" name="noCompany" /> Não trabalho em nenhuma empresa hoje</label>}
                <button className={btn}>{auto ? (me.linkedinUrl ? "Atualizar do LinkedIn" : "Importar do LinkedIn") : "Salvar"}</button>
              </form>
              <p className="mt-2 text-xs text-[var(--tw-mute)]">Usamos isso pra saber quais indicações valem em cada vaga. Cargos que você editou à mão são mantidos.</p>
            </div>
          </dl>
        </section>

        <section className={card}>
          <div className={mono}>Privacidade</div>
          <div className="mt-3">
            <div className="font-medium">Empresas bloqueadas</div>
            <p className="text-sm text-[var(--tw-body)]">Essas empresas não veem seu perfil nas buscas.</p>
            {blocked.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--tw-mute)]">Nenhuma empresa bloqueada.</p>
            ) : (
              <ul className="mt-3 divide-y divide-[var(--tw-rule)]">
                {blocked.map((b) => (
                  <li key={b.id} className="flex items-center justify-between py-3">
                    <span>{b.name}{b.origin === "auto" && <small className="ml-2 text-[var(--tw-mute)]">empregador atual, automático</small>}</span>
                    {b.origin === "manual" && (
                      <form action={desbloquear}><input type="hidden" name="id" value={b.id} /><button className={btn}>Desbloquear</button></form>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className={card}>
          <div className={mono}>Sair e excluir</div>
          <div className="mt-3 flex items-center justify-between gap-4">
            <div><div className="font-medium">Sair da conta</div><div className="text-sm text-[var(--tw-body)]">Encerra a sessão neste aparelho.</div></div>
            <form action={sair}><button className={btn}>Sair</button></form>
          </div>
          <details className="mt-4 border-t border-[var(--tw-rule)] pt-4">
            <summary className="cursor-pointer font-medium text-[#c4290a]">Excluir conta</summary>
            <p className="mt-2 text-sm text-[var(--tw-body)]">Apaga seu perfil, candidaturas e indicações recebidas e feitas. Não dá pra desfazer.</p>
            <form action={excluir} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input name="confirmar" placeholder='Digite EXCLUIR pra confirmar' className="h-10 flex-1 rounded-[10px] border border-[var(--tw-rule)] px-3 text-sm" />
              <button className="h-10 rounded-[10px] bg-[#c4290a] px-4 text-sm text-white">Excluir minha conta</button>
            </form>
          </details>
        </section>

        <p className="px-2 text-sm text-[var(--tw-mute)]">Notificações por canal e aparência escura entram numa próxima versão. <Link className="underline" href="/privacidade">Política de privacidade</Link></p>
      </main>
    </>
  );
}

export default function Page(props: { searchParams: Promise<{ sync?: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
