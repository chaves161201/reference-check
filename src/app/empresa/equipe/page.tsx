import { Suspense } from "react";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { companyMembers, users } from "@/db/schema";
import { CompanyShell } from "@/components/company-shell";
import { canManage, requireCompany } from "@/companies/guard";

export const metadata = { title: "Equipe | Trust Work" };
const ROLE: Record<string, string> = { owner: "Dono", admin: "Admin", recruiter: "Recrutador" };
const btn = "h-9 rounded-[10px] border border-[var(--tw-rule)] bg-white px-3.5 text-sm hover:bg-[var(--tw-wash)]";

async function Inner() {
  const { userId, company, role } = await requireCompany("/empresa/equipe");
  const manage = canManage(role);
  const members = await db()
    .select({ id: companyMembers.id, userId: companyMembers.userId, role: companyMembers.role, name: users.name, email: users.email })
    .from(companyMembers)
    .innerJoin(users, eq(users.id, companyMembers.userId))
    .where(eq(companyMembers.companyId, company.id));

  async function mudarPapel(form: FormData) {
    "use server";
    if (!manage) return;
    const newRole = String(form.get("role"));
    if (!["admin", "recruiter"].includes(newRole)) return;
    const [t] = await db().select().from(companyMembers).where(and(eq(companyMembers.id, String(form.get("id"))), eq(companyMembers.companyId, company.id)));
    if (!t || t.role === "owner") return;
    await db().update(companyMembers).set({ role: newRole }).where(eq(companyMembers.id, t.id));
    revalidatePath("/empresa/equipe");
  }
  async function remover(form: FormData) {
    "use server";
    if (!manage) return;
    const [t] = await db().select().from(companyMembers).where(and(eq(companyMembers.id, String(form.get("id"))), eq(companyMembers.companyId, company.id)));
    if (!t || t.role === "owner" || t.userId === userId) return;
    await db().delete(companyMembers).where(eq(companyMembers.id, t.id));
    revalidatePath("/empresa/equipe");
  }
  const initials = (n: string) => n.split(" ").filter(Boolean).slice(0, 2).map((x) => x[0]).join("").toUpperCase();

  return (
    <CompanyShell company={company} active="equipe" wide={false}>
      <h1 className="text-3xl font-medium">Equipe de recrutamento</h1>
      <p className="mb-5 text-sm text-[var(--tw-body)]">Quem pode mexer nas vagas e nos candidatos da {company.name}.</p>
      <section className="rounded-xl bg-white p-6">
        <ul className="divide-y divide-[var(--tw-rule)]">
          {members.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center gap-3 py-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--tw-wash)] text-sm font-medium">{initials(m.name)}</span>
              <div className="min-w-0 flex-1"><div className="truncate font-medium">{m.name}{m.userId === userId && <span className="ml-2 text-xs font-normal text-[var(--tw-mute)]">você</span>}</div><div className="truncate text-sm text-[var(--tw-body)]">{m.email ?? ""}</div></div>
              {manage && m.role !== "owner" ? (
                <>
                  <form action={mudarPapel} className="flex gap-2">
                    <input type="hidden" name="id" value={m.id} />
                    <select name="role" defaultValue={m.role} className="h-9 rounded-[10px] border border-[var(--tw-rule)] bg-white px-2 text-sm"><option value="admin">Admin</option><option value="recruiter">Recrutador</option></select>
                    <button className={btn}>Salvar</button>
                  </form>
                  {m.userId !== userId && <form action={remover}><input type="hidden" name="id" value={m.id} /><button className={btn}>Remover</button></form>}
                </>
              ) : (
                <span className="text-sm text-[var(--tw-body)]">{ROLE[m.role] ?? m.role}</span>
              )}
            </li>
          ))}
        </ul>
      </section>
    </CompanyShell>
  );
}

export default function Page() {
  return <Suspense fallback={null}><Inner /></Suspense>;
}
