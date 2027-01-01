import { Suspense } from "react";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { CompanyLogo } from "@/components/company-logo";
import { jobsForReferral, toggleReferralJob } from "@/referrals/jobs";

export const metadata = { title: "Indicar para vagas | Trust Work" };
const MODEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };

async function Inner({ searchParams }: { searchParams: Promise<{ r?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const { r } = await searchParams;
  if (!userId) redirect("/entrar?next=/indicar");
  if (!r || !/^[0-9a-f-]{36}$/i.test(r)) redirect("/indicar");
  const data = await jobsForReferral(db(), r, userId);
  if (!data) redirect("/indicar");
  const [person] = await db().select({ name: users.name }).from(users).where(eq(users.id, data.refereeId));
  const first = person?.name.split(" ")[0] ?? "a pessoa";

  async function alternar(form: FormData) {
    "use server";
    await toggleReferralJob(db(), r!, userId!, String(form.get("job")));
    revalidatePath("/indicar/vagas");
  }

  const n = data.picked.size;

  return (
    <main className="mx-auto max-w-3xl px-6 py-10 tracking-tight text-[var(--tw-ink)]">
      <p className="font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]">Indicação criada</p>
      <h1 className="mt-2 text-4xl font-medium leading-tight">Para quais dessas vagas você indicaria {first}?</h1>
      <p className="mt-2 text-[var(--tw-body)]">A indicação continua valendo pra qualquer vaga. Aqui você diz em quais pensou, e a gente avisa {first}.</p>
      {data.jobs.length === 0 ? (
        <p className="mt-6 rounded-xl bg-white p-6 text-[var(--tw-body)]">Não há vagas abertas agora que combinem com essa indicação.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {data.jobs.map((j) => {
            const on = data.picked.has(j.id);
            return (
              <li key={j.id} className={`flex items-center gap-4 rounded-xl p-4 transition-colors ${on ? "bg-[#fff1ec]" : "bg-white"}`}>
                <CompanyLogo name={j.companyName} size={48} />
                <div className="min-w-0 flex-1">
                  <div className="truncate font-medium">{j.title}</div>
                  <div className="truncate text-sm text-[var(--tw-body)]">{j.companyName} · {j.city ?? j.country} · {MODEL[j.workModel] ?? j.workModel}</div>
                </div>
                <form action={alternar}>
                  <input type="hidden" name="job" value={j.id} />
                  <button className={`h-10 shrink-0 rounded-[10px] px-4 text-sm ${on ? "bg-[var(--tw-dk)] text-white" : "border border-[var(--tw-rule)] bg-white hover:bg-[var(--tw-wash)]"}`}>{on ? "✓ Indico pra essa" : "Indicar pra essa vaga"}</button>
                </form>
              </li>
            );
          })}
        </ul>
      )}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a href={`/indicar?ok=${encodeURIComponent(person?.name ?? "")}&r=${r}`} className="flex h-12 items-center rounded-[10px] bg-[var(--tw-or)] px-8 font-medium text-white hover:bg-[var(--tw-or2)]">Continuar</a>
        <span className="text-sm text-[var(--tw-body)]">{n === 0 ? "Você pode pular essa etapa." : `${n} ${n === 1 ? "vaga escolhida" : "vagas escolhidas"}`}</span>
      </div>
    </main>
  );
}

export default function Page(props: { searchParams: Promise<{ r?: string }> }) {
  return <Suspense fallback={null}><Inner {...props} /></Suspense>;
}
