import { Suspense } from "react";
import { BackLink } from "@/components/back-link";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { db } from "@/db";
import { registerCompany } from "@/companies/register";
import { lookupReceita } from "@/companies/verify";
import { checkLoginEmail } from "@/companies/login-code";
import { eq } from "drizzle-orm";
import { users } from "@/db/schema";

export const metadata = { title: "Cadastrar empresa | Trust Work" };

const ERR: Record<string, string> = {
  email_free_provider: "Use o e-mail profissional da empresa. Gmail, Outlook e similares não valem.",
  email_domain_mismatch: "O domínio do e-mail precisa ser o mesmo do site da empresa.",
  email_invalid: "Esse e-mail não parece válido.",
  cnpj_invalid: "Esse CNPJ não é válido. Confira os números.",
  cnpj_not_found: "Esse CNPJ não existe na Receita. Confira os números.",
  cnpj_inactive: "A Receita mostra esse CNPJ como inativo. Só aceitamos empresas com CNPJ ativo.",
  cnpj_name_mismatch: "Esse CNPJ está em nome de outra empresa. Confira o número.",
  slug_taken: "Já existe uma empresa com esse nome na plataforma.",
};

const slugify = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function Inner({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect("/empresa/entrar?next=/empresa/cadastro");
  const { erro } = await searchParams;
  const [me] = await db().select({ email: users.email }).from(users).where(eq(users.id, userId));
  const mine = me?.email && checkLoginEmail(me.email).ok ? me.email : "";

  async function cadastrar(form: FormData) {
    "use server";
    const name = String(form.get("name") ?? "").trim();
    const r = await registerCompany(
      db(),
      userId!,
      {
        name,
        slug: slugify(name),
        site: String(form.get("site") ?? ""),
        email: String(form.get("email") ?? ""),
        cnpj: String(form.get("cnpj") ?? ""),
        linkedinUrl: String(form.get("linkedin") ?? "") || undefined,
      },
      lookupReceita,
    );
    redirect(r.ok ? "/empresa" : `/empresa/cadastro?erro=${encodeURIComponent(ERR[r.reason] ?? "Não foi possível cadastrar.")}`);
  }

  const f = "w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3";
  return (
    <main className="mx-auto max-w-xl px-6 py-12 tracking-tight">
      <BackLink href="/">Voltar</BackLink>
      <h1 className="text-4xl font-medium">Cadastrar minha empresa</h1>
      <p className="mt-2 text-[var(--tw-body)]">Só o básico e a segurança. Nosso time revisa em até 1 dia útil, e você já pode usar o painel enquanto isso.</p>
      {erro && <p role="alert" className="mt-6 rounded-xl bg-[#fef3f2] p-4 text-[#d92d20]">{erro}</p>}
      <form action={cadastrar} className="mt-8 space-y-5">
        <label className="block"><span className="mb-1 block text-sm">Nome da empresa</span><input name="name" required className={f} /></label>
        <label className="block"><span className="mb-1 block text-sm">Site</span><input name="site" required placeholder="empresa.com.br" className={f} /></label>
        <label className="block"><span className="mb-1 block text-sm">Página da empresa no LinkedIn (opcional)</span><input name="linkedin" className={f} /></label>
        <label className="block"><span className="mb-1 block text-sm">E-mail profissional</span><input name="email" type="email" required defaultValue={mine} className={f} /></label>
        <label className="block"><span className="mb-1 block text-sm">CNPJ</span><input name="cnpj" required placeholder="00.000.000/0000-00" className={f} /></label>
        <button className="h-12 rounded-[10px] bg-[var(--tw-or)] px-6 text-white hover:bg-[var(--tw-or2)]">Cadastrar</button>
      </form>
    </main>
  );
}

export default function Cadastro(props: { searchParams: Promise<{ erro?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
