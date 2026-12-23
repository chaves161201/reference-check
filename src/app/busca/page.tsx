import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import { db } from "@/db";
import { BackLink } from "@/components/back-link";
import { FeedHeader } from "@/components/feed-header";
import { listFeed, searchCompanies } from "@/jobs/feed";
import { myFollows, toggleFollow } from "@/jobs/feed-user";

export const metadata = { title: "Pesquisa | Trust Work" };

type SP = { q?: string; sugerido?: string };
const MODEL_LABEL: Record<string, string> = { remote: "Remoto", hybrid: "Híbrido", onsite: "Presencial" };
const mono = "font-mono text-xs uppercase tracking-[.04em] text-[var(--tw-mute)]";

async function Inner({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) redirect(`/entrar?next=${encodeURIComponent(`/busca?q=${q}`)}`);

  const [companies, jobs, fol] = await Promise.all([
    q ? searchCompanies(db(), q) : Promise.resolve([]),
    q ? listFeed(db(), userId, { q }) : Promise.resolve([]),
    myFollows(db(), userId),
  ]);
  const following = new Set(fol.companies.map((c) => c.id));
  const waiting = fol.waiting.some((n) => n.toLowerCase() === q.toLowerCase());

  async function seguir(form: FormData) {
    "use server";
    const kind = String(form.get("kind")) === "company_ext" ? "company_ext" : "company";
    await toggleFollow(db(), userId!, kind, String(form.get("ref")));
    revalidatePath("/busca");
    redirect(`/busca?q=${encodeURIComponent(String(form.get("q") ?? ""))}`);
  }
  async function sugerir(form: FormData) {
    "use server";
    // o registro da sugestão entra junto com a tabela de sugestões; por ora só confirma na tela
    redirect(`/busca?q=${encodeURIComponent(String(form.get("q") ?? ""))}&sugerido=1`);
  }

  return (
    <div className="min-h-screen bg-[var(--tw-wash)] tracking-tight text-[var(--tw-ink)]">
      <FeedHeader q={q} />
      <main className="mx-auto max-w-3xl px-6 py-8">
        <BackLink href="/vagas">Voltar</BackLink>
        <h1 className="text-4xl font-medium">{q ? <>Resultados para &ldquo;{q}&rdquo;</> : "Pesquisa"}</h1>
        {!q && <p className="mt-2 text-[var(--tw-body)]">Digite o nome de uma empresa ou de uma vaga no campo do topo.</p>}

        {q && (
          <>
            <section className="mt-8">
              <h2 className={mono}>Empresas</h2>
              <div className="mt-3 space-y-3">
                {companies.map((c) => (
                  <article key={c.id} className="flex items-center justify-between gap-3 rounded-xl bg-white p-5">
                    <Link href={`/empresas/${c.slug}`} className="text-lg font-medium">{c.name}</Link>
                    <form action={seguir}>
                      <input type="hidden" name="kind" value="company" /><input type="hidden" name="ref" value={c.id} /><input type="hidden" name="q" value={q} />
                      <button className={`h-10 rounded-[10px] px-4 text-sm ${following.has(c.id) ? "border border-[var(--tw-rule)] bg-white" : "bg-[var(--tw-dk)] text-white"}`}>{following.has(c.id) ? "Seguindo" : "Seguir"}</button>
                    </form>
                  </article>
                ))}
                {companies.length === 0 && (
                  <article className="rounded-xl bg-white p-5">
                    <p><b className="font-medium">{q}</b> ainda não usa o Trust Work.</p>
                    <p className="mt-1 text-sm text-[var(--tw-body)]">Você pode seguir mesmo assim. Quando a empresa entrar, as vagas dela aparecem no seu feed.</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <form action={seguir}>
                        <input type="hidden" name="kind" value="company_ext" /><input type="hidden" name="ref" value={q} /><input type="hidden" name="q" value={q} />
                        <button className={`h-10 rounded-[10px] px-4 text-sm ${waiting ? "border border-[var(--tw-rule)] bg-white" : "bg-[var(--tw-dk)] text-white"}`}>{waiting ? "Seguindo" : `Seguir ${q}`}</button>
                      </form>
                      {sp.sugerido ? (
                        <span className="h-10 rounded-[10px] bg-[#ecfdf3] px-4 text-sm leading-10 text-[#067647]">Anotado, vamos convidar.</span>
                      ) : (
                        <form action={sugerir}><input type="hidden" name="q" value={q} /><button className="h-10 rounded-[10px] bg-[var(--tw-or)] px-4 text-sm text-white">Sugerir para a empresa</button></form>
                      )}
                    </div>
                  </article>
                )}
              </div>
            </section>

            <section className="mt-8">
              <h2 className={mono}>Vagas</h2>
              <div className="mt-3 space-y-3">
                {jobs.map((j) => (
                  <Link key={j.id} href={`/vagas/${j.id}`} className="block rounded-xl bg-white p-5">
                    <div className="text-lg font-medium">{j.title}</div>
                    <div className="text-sm text-[var(--tw-body)]">{j.companyName} · {j.city ?? j.country} · {MODEL_LABEL[j.workModel] ?? j.workModel}</div>
                  </Link>
                ))}
                {jobs.length === 0 && <p className="rounded-xl bg-white p-5 text-[var(--tw-body)]">Nenhuma vaga com esse nome.</p>}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default function Busca(props: { searchParams: Promise<SP> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
