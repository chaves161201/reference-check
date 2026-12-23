import { Suspense } from "react";
import { BackLink } from "@/components/back-link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { users } from "@/db/schema";
import { fetchExperienceRaw, fetchProfile, fetchProfileWithParam } from "@/lib/hdw-client";

export const metadata = { title: "Diagnóstico HDW | Trust Work" };

/** Só admin: mostra os campos de experiência exatamente como o HDW devolve (1 crédito). */
async function Inner({ searchParams }: { searchParams: Promise<{ rodar?: string }> }) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) notFound();
  const [me] = await db().select().from(users).where(eq(users.id, userId));
  const admins = (process.env.ADMIN_EMAILS ?? "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  if (!me?.email || !admins.includes(me.email.toLowerCase())) notFound();
  const { rodar } = await searchParams;

  let out = "";
  if (rodar && me.linkedinUrl) {
    try {
      const p = (await fetchProfile(`https://${me.linkedinUrl}`)) as unknown as Record<string, unknown>;
      const exp = (p.experience as Record<string, unknown>[] | undefined) ?? [];
      out = JSON.stringify(
        {
          fetched_at: p.fetched_at,
          headline: p.headline,
          headlines: p.headlines,
          topLevelKeys: Object.keys(p),
          experiences: exp.map((e) => ({ ...e, description: typeof e.description === "string" ? e.description.slice(0, 40) + "…" : e.description })),
        },
        null,
        2,
      );
      try {
        const urn = (p.urn as { type?: string; value?: string } | null)?.value ?? "";
        const raw = await fetchExperienceRaw(urn.includes(":") ? urn : `fsd_profile:${urn}`);
        const list = (Array.isArray(raw) ? raw : (raw as { items?: unknown[] })?.items ?? [raw]) as Record<string, unknown>[];
        out += "\n\n--- /linkedin/user/experience ---\n" + JSON.stringify(list.slice(0, 10).map((e) => ({ position: e?.position, interval: e?.interval, location: e?.location })), null, 2);
      } catch (e) {
        out += "\n\n--- /linkedin/user/experience --- erro: " + (e instanceof Error ? e.message.slice(0, 300) : String(e));
      }
      for (const extra of [{ locale: "pt_BR" }, { language: "pt" }, { lang: "pt_BR" }]) {
        try {
          const raw0 = (await fetchProfileWithParam(`https://${me.linkedinUrl}`, extra)) as unknown;
          const r = (Array.isArray(raw0) ? raw0[0] : raw0) as { experience?: { position?: string }[]; headlines?: { locale?: string }[] };
          out += `\n\n--- teste ${JSON.stringify(extra)} ---\n` + JSON.stringify({ headlines: r.headlines?.map((h) => h.locale), cargos: (r.experience ?? []).slice(0, 5).map((x) => x.position) }, null, 2);
        } catch (e) {
          out += `\n\n--- teste ${JSON.stringify(extra)} --- erro: ` + (e instanceof Error ? e.message.slice(0, 200) : String(e));
        }
      }
    } catch (e) {
      out = "Erro: " + (e instanceof Error ? e.message : String(e));
    }
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-10 tracking-tight">
      <BackLink href="/">Voltar</BackLink>
      <h1 className="text-3xl font-medium">Diagnóstico do HDW</h1>
      <p className="mt-2 text-[var(--tw-body)]">Consulta o seu perfil ({me.linkedinUrl ?? "sem link"}) e mostra os campos de cada cargo como o HDW devolve. Custa 1 crédito.</p>
      <a href="/admin/hdw?rodar=1" className="mt-4 inline-block h-11 rounded-[10px] bg-[var(--tw-or)] px-5 leading-[44px] text-white">Consultar agora</a>
      {out && <pre className="mt-6 overflow-auto rounded-xl bg-white p-4 text-xs">{out}</pre>}
    </main>
  );
}

export default function Page(props: { searchParams: Promise<{ rodar?: string }> }) {
  return (
    <Suspense fallback={null}>
      <Inner {...props} />
    </Suspense>
  );
}
