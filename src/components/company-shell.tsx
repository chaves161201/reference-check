import Link from "next/link";
import { signOut } from "@/auth";
import { Bell } from "@/components/bell";

export const COMPANY_TABS = [
  ["candidatos", "Candidatos", "/empresa"],
  ["talentos", "Talentos", "/empresa/talentos"],
  ["vagas", "Vagas", "/empresa/vagas"],
  ["perfil", "Perfil", "/empresa/perfil"],
  ["equipe", "Equipe", "/empresa/equipe"],
  ["configuracoes", "Configurações", "/empresa/configuracoes"],
] as const;

type Company = { name: string; status: string };

/** Topo e moldura de todas as telas da área da empresa. */
export function CompanyShell({ company, active, children, wide = true }: { company: Company; active: string; children: React.ReactNode; wide?: boolean }) {
  async function sair() {
    "use server";
    await signOut({ redirectTo: "/" });
  }
  return (
    <div className="min-h-screen bg-[var(--tw-wash)] tracking-tight">
      <header className="bg-white shadow-[0_1px_0_rgba(66,87,138,.15)]">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-6">
          <Link href="/empresa" aria-label="Trust Work, painel da empresa" className="grid h-9 w-9 shrink-0 place-items-center rounded-[9px] bg-[var(--tw-or)] text-xl font-semibold text-white">T</Link>
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate font-medium">{company.name}</span>
            {company.status === "pending" && <span className="shrink-0 rounded-full bg-[#fffaeb] px-2.5 py-0.5 text-xs text-[#b54708]">Em análise</span>}
            {company.status === "approved" && <span className="hidden shrink-0 rounded-full bg-[#ecfdf3] px-2.5 py-0.5 text-xs text-[#067647] sm:inline">Aprovada</span>}
          </div>
          <div className="flex-1" />
          <Link href="/empresa/candidatos" className="hidden h-10 items-center rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 text-sm hover:bg-[var(--tw-wash)] md:inline-flex">Buscar candidatos</Link>
          <Link href="/empresa/vagas?nova=1" className="inline-flex h-10 items-center rounded-[10px] bg-[var(--tw-or)] px-4 text-sm font-medium text-white hover:bg-[var(--tw-or2)]">Nova vaga</Link>
          <Bell />
          <form action={sair}><button className="h-10 rounded-[10px] px-3 text-sm text-[var(--tw-body)] hover:bg-[var(--tw-wash)]">Sair</button></form>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-6 pb-2" aria-label="Seções da empresa">
          {COMPANY_TABS.map(([k, label, href]) => (
            <Link key={k} href={href} className={`h-10 shrink-0 rounded-[10px] px-4 text-[15px] leading-10 ${active === k ? "bg-[var(--tw-wash)] font-medium" : "text-[var(--tw-body)] hover:bg-[var(--tw-wash)]"}`}>{label}</Link>
          ))}
        </nav>
      </header>
      <main className={`mx-auto px-6 py-8 ${wide ? "max-w-7xl" : "max-w-3xl"}`}>
        {company.status === "pending" && (
          <p className="mb-4 rounded-xl bg-[#fffaeb] p-4 text-sm text-[#b54708]">Cadastro em análise, em até 1 dia útil. Você já pode montar vagas, mas só publica depois da aprovação.</p>
        )}
        {company.status === "rejected" && <p className="mb-4 rounded-xl bg-[#fef3f2] p-4 text-sm text-[#d92d20]">Não conseguimos aprovar esse cadastro. Fale com a gente.</p>}
        {children}
      </main>
    </div>
  );
}
