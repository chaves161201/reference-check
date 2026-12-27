import { Suspense } from "react";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { companyMembers, jobs, users } from "@/db/schema";
import { CompanyShell } from "@/components/company-shell";
import { requireCompany } from "@/companies/guard";
import { PLAN_LIMITS } from "@/jobs/jobs";

export const metadata = { title: "Configurações da empresa | Trust Work" };
const card = "rounded-xl bg-white p-6";
const mono = "font-mono text-[12px] uppercase tracking-[.04em] text-[var(--tw-mute)]";

function maskCnpj(c: string | null) {
  if (!c) return "não informado";
  const d = c.replace(/\D/g, "");
  return d.length === 14 ? `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}` : c;
}

async function Inner() {
  const { userId, company, role } = await requireCompany("/empresa/configuracoes");
  const [me] = await db().select({ email: users.email }).from(users).where(eq(users.id, userId));
  const [{ open }] = await db().select({ open: sql<number>`count(*) filter (where ${jobs.status} = 'open')::int` }).from(jobs).where(eq(jobs.companyId, company.id));
  const [{ team }] = await db().select({ team: sql<number>`count(*)::int` }).from(companyMembers).where(eq(companyMembers.companyId, company.id));
  const limits = PLAN_LIMITS[company.plan] ?? PLAN_LIMITS.free;
  const lim = (n: number) => (Number.isFinite(n) ? String(n) : "sem limite");
  const receita = company.receitaStatus === "ATIVA" ? ["Ativa na Receita", "bg-[#ecfdf3] text-[#067647]"] : ["Aguardando conferência", "bg-[#fffaeb] text-[#b54708]"];
  return (
    <CompanyShell company={company} active="configuracoes" wide={false}>
      <h1 className="text-3xl font-medium">Configurações</h1>
      <p className="mb-5 text-sm text-[var(--tw-body)]">Valem pra toda a equipe da {company.name}.</p>
      <div className="space-y-4">
        <section className={card}>
          <div className={mono}>Empresa</div>
          <dl className="mt-3 divide-y divide-[var(--tw-rule)]">
            <div className="flex items-center justify-between gap-4 py-3"><dt><div className="font-medium">Razão social e CNPJ</div><div className="text-sm text-[var(--tw-body)]">{company.legalName ?? company.name} · {maskCnpj(company.cnpj)}</div></dt><dd><span className={`rounded-full px-2.5 py-0.5 text-xs ${receita[1]}`}>{receita[0]}</span></dd></div>
            <div className="flex items-center justify-between gap-4 py-3"><dt><div className="font-medium">Domínio de e-mail</div><div className="text-sm text-[var(--tw-body)]">{company.emailDomain ? `@${company.emailDomain}` : "não informado"}</div></dt><dd className="text-sm text-[var(--tw-body)]">Só quem tem esse domínio entra na equipe</dd></div>
            <div className="flex items-center justify-between gap-4 py-3"><dt><div className="font-medium">Cadastro</div><div className="text-sm text-[var(--tw-body)]">{company.status === "approved" ? "Aprovado pelo time do Trust Work" : company.status === "pending" ? "Em análise, até 1 dia útil" : "Não aprovado"}</div></dt></div>
          </dl>
          <p className="mt-3 text-xs text-[var(--tw-mute)]">Pra mudar razão social, CNPJ ou domínio, fale com a gente. Esses dados passam por conferência.</p>
        </section>
        <section className={card}>
          <div className={mono}>Plano</div>
          <p className="mt-3 font-medium">{company.plan === "free" ? "Gratuito" : company.plan}</p>
          <p className="text-sm text-[var(--tw-body)]">{open} de {lim(limits.jobs)} vagas abertas · {team} de {lim(limits.team)} pessoas na equipe. Vagas pausadas e encerradas não contam.</p>
        </section>
        <section className={card}>
          <div className={mono}>Sua conta</div>
          <dl className="mt-3 divide-y divide-[var(--tw-rule)]">
            <div className="flex items-center justify-between gap-4 py-3"><dt className="font-medium">E-mail de acesso</dt><dd className="text-sm">{me?.email ?? "não informado"}</dd></div>
            <div className="flex items-center justify-between gap-4 py-3"><dt className="font-medium">Seu papel</dt><dd className="text-sm">{role === "owner" ? "Dono" : role === "admin" ? "Admin" : "Recrutador"}</dd></div>
          </dl>
        </section>
      </div>
    </CompanyShell>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Inner /></Suspense>;
}
