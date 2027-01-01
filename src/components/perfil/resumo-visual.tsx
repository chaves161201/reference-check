import Link from "next/link";
import type { ProfileData } from "@/profile/queries";
import { RELATION_OPTIONS, relationKey } from "@/referrals/relations";
import { kindLabel } from "@/profile/links";

const mono = "font-mono text-[12px] uppercase tracking-[.04em] text-[var(--tw-mute)]";

const TRAITS: [string, RegExp][] = [
  ["Comunicação", /comunica/i],
  ["Autonomia", /autonom|sem precisar de cobran|dono/i],
  ["Liderança", /lider|mentor|treino|desenvolv/i],
  ["Entrega no prazo", /prazo|entreg/i],
  ["Confiança", /confi[aá]vel|confian|confiei/i],
  ["Colaboração", /colabor|time|equipe/i],
  ["Proatividade", /proativ|iniciativa/i],
  ["Calma sob pressão", /calma|press[aã]o|incidente/i],
  ["Organização", /organiz|detalhist|process/i],
];

function idx(d: string | null): number | null {
  const m = d?.match(/^(\d{4})(?:-(\d{1,2}))?/);
  return m ? Number(m[1]) * 12 + (m[2] ? Number(m[2]) - 1 : 0) : null;
}

/** Números e quem indicou, em gráficos simples. Tudo calculado do que já existe no perfil. */
export function ResumoVisual({ data }: { data: ProfileData }) {
  const ok = data.received.filter((r) => r.status === "accepted");
  const now = new Date();
  const nowIdx = now.getFullYear() * 12 + now.getMonth();
  const spans = data.experiences
    .map((e) => ({ company: e.company, s: idx(e.start), e: e.end ? idx(e.end) : nowIdx }))
    .filter((x): x is { company: string; s: number; e: number } => x.s !== null && x.e !== null && x.e >= x.s);
  const totalMonths = spans.length ? Math.max(...spans.map((x) => x.e)) - Math.min(...spans.map((x) => x.s)) : 0;
  const years = Math.floor(totalMonths / 12);
  const byCompany = new Map<string, number>();
  for (const x of spans) byCompany.set(x.company, (byCompany.get(x.company) ?? 0) + (x.e - x.s + 1));
  const bars = [...byCompany.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxBar = Math.max(1, ...bars.map((b) => b[1]));

  const relCount = RELATION_OPTIONS.map((o) => ({ label: o.asRecipient, n: ok.filter((r) => relationKey(r.relation) === o.key).length })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n);
  const maxRel = Math.max(1, ...relCount.map((r) => r.n));
  const traits = TRAITS.map(([label, re]) => ({ label, n: ok.filter((r) => re.test(r.body)).length })).filter((t) => t.n > 0).sort((a, b) => b.n - a.n).slice(0, 6);
  const results = ok
    .flatMap((r) => r.body.split(/(?<=[.!?])\s+/).filter((s) => /\d+([.,]\d+)?\s?(%|x\b|vezes|mil\b|k\b)|r\$\s?\d/i.test(s)).map((s) => ({ s: s.trim(), from: r.from })))
    .slice(0, 3);
  const feature = ok.slice(0, 2);

  const stats: [string, number][] = [
    ["Indicações recebidas", ok.length],
    ["Indicações feitas", data.given.length],
    ["Candidaturas", data.applications.length],
    ["Anos de carreira", years],
  ];

  return (
    <div className="space-y-4">
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(([label, n]) => (
          <div key={label} className="rounded-xl bg-white p-5">
            <div className="text-4xl font-medium">{n}</div>
            <div className="mt-1 text-sm text-[var(--tw-body)]">{label}</div>
          </div>
        ))}
      </section>

      <section className="rounded-xl bg-[var(--tw-dk)] p-6 text-white">
        <div className="font-mono text-xs uppercase tracking-[.04em] opacity-70">O que dizem de {data.name.split(" ")[0]}</div>
        {feature.length === 0 ? (
          <div className="mt-2">
            <p className="text-xl font-medium">Indicações aceitas aparecem aqui, em destaque.</p>
            <Link href="/pedir" className="mt-4 inline-block h-11 rounded-[10px] bg-[var(--tw-or)] px-5 leading-[44px] text-white hover:bg-[var(--tw-or2)]">Pedir indicação</Link>
          </div>
        ) : (
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            {feature.map((r) => (
              <blockquote key={r.id}>
                <p className="line-clamp-5 font-[family-name:var(--font-serif,Georgia)] text-lg leading-snug">&ldquo;{r.body}&rdquo;</p>
                <footer className="mt-2 text-sm opacity-70">{r.from} · {r.relation.split(" · ")[0]}</footer>
              </blockquote>
            ))}
          </div>
        )}
        {ok.length > 2 && <Link href="/perfil?aba=recebidas" className="mt-4 inline-block text-sm underline">Ver as {ok.length} indicações</Link>}
      </section>

      {(traits.length > 0 || relCount.length > 0) && (
        <section className="grid gap-4 md:grid-cols-2">
          {traits.length > 0 && (
            <div className="rounded-xl bg-white p-6">
              <div className={mono}>Características principais</div>
              <p className="mt-1 text-sm text-[var(--tw-body)]">O que mais aparece nas indicações recebidas.</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {traits.map((t) => (
                  <li key={t.label} className="rounded-full bg-[var(--tw-wash)] px-3 py-1.5 text-sm">{t.label} <b className="font-medium text-[var(--tw-or)]">{t.n}</b></li>
                ))}
              </ul>
            </div>
          )}
          {relCount.length > 0 && (
            <div className="rounded-xl bg-white p-6">
              <div className={mono}>Quem indicou</div>
              <ul className="mt-3 space-y-3">
                {relCount.map((r) => (
                  <li key={r.label}>
                    <div className="flex justify-between text-sm"><span>{r.label}</span><b className="font-medium">{r.n}</b></div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--tw-wash)]"><i className="block h-full rounded-full bg-[var(--tw-dk)]" style={{ width: `${(r.n / maxRel) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {results.length > 0 && (
        <section className="rounded-xl bg-white p-6">
          <div className={mono}>Resultados relevantes</div>
          <ul className="mt-3 space-y-3">
            {results.map((r, i) => (
              <li key={i} className="flex gap-3"><span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#fff1ec] text-xs text-[var(--tw-or)]">↑</span><span className="text-[15px]">{r.s}<span className="block text-sm text-[var(--tw-mute)]">{r.from}</span></span></li>
            ))}
          </ul>
        </section>
      )}

      {bars.length > 0 && (
        <section className="rounded-xl bg-white p-6">
          <div className={mono}>Tempo por empresa</div>
          <ul className="mt-3 space-y-3">
            {bars.map(([c, m]) => (
              <li key={c}>
                <div className="flex justify-between text-sm"><span className="truncate">{c}</span><span className="text-[var(--tw-body)]">{m >= 12 ? `${Math.floor(m / 12)} ${Math.floor(m / 12) === 1 ? "ano" : "anos"}${m % 12 ? ` e ${m % 12} m` : ""}` : `${m} m`}</span></div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--tw-wash)]"><i className="block h-full rounded-full bg-[var(--tw-or)]" style={{ width: `${(m / maxBar) * 100}%` }} /></div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="rounded-xl bg-white p-6">
        <div className="flex items-center justify-between">
          <div className={mono}>Links úteis</div>
          <Link href="/perfil?aba=links" className="text-sm underline">{data.links.length ? "Editar" : "Adicionar"}</Link>
        </div>
        {data.links.length === 0 ? (
          <p className="mt-2 text-sm text-[var(--tw-body)]">Portfólio, GitHub e outros links. As empresas veem na sua candidatura.</p>
        ) : (
          <ul className="mt-3 flex flex-wrap gap-2">
            {data.links.map((l) => (
              <li key={l.url}><a href={l.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-block rounded-full border border-[var(--tw-rule)] px-3 py-1 text-sm hover:bg-[var(--tw-wash)]">{kindLabel(l.kind)}</a></li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
