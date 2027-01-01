"use client";

import { useEffect, useRef, useState } from "react";
import { RELATIONS } from "@/referrals/relations";


type Hit = { name: string; slug: string; logo: string | null; industry: string | null };
const MIN = 140;

const field = "w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3";

/** Perguntas da indicação: onde, quanto tempo, relação e o texto com medidor de qualidade. */
export function IndicarFields() {
  const [company, setCompany] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [open, setOpen] = useState(false);
  const [num, setNum] = useState("");
  const [unit, setUnit] = useState<"meses" | "anos">("anos");
  const [rel, setRel] = useState("");
  const picked = useRef("");
  const [busy, setBusy] = useState(false);
  const [relOpen, setRelOpen] = useState(false);
  const relBox = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!relOpen) return;
    const f = (e: MouseEvent) => { if (relBox.current && !relBox.current.contains(e.target as Node)) setRelOpen(false); };
    document.addEventListener("mousedown", f);
    return () => document.removeEventListener("mousedown", f);
  }, [relOpen]);

  const [searching, setSearching] = useState(false);
  const [chosen, setChosen] = useState<Hit | null>(null);
  type Common = { status: string; name?: string; companies?: string[]; message?: string };
  const [common, setCommon] = useState<Common | null>(null);
  const [checking, setChecking] = useState(false);

  // quando o link do LinkedIn é preenchido, buscamos as empresas em comum entre os dois perfis
  useEffect(() => {
    const input = document.querySelector<HTMLInputElement>('input[name="url"]');
    if (!input) return;
    let last = "";
    const run = async () => {
      const v = input.value.trim();
      if (!/linkedin\.com\/in\//i.test(v) || v === last) return;
      last = v;
      setChecking(true);
      setCommon(null);
      setCompany("");
      setChosen(null);
      try {
        const r = await fetch(`/api/indicacao/em-comum?url=${encodeURIComponent(v)}`);
        setCommon((await r.json()) as Common);
      } catch {
        setCommon({ status: "unknown" });
      }
      setChecking(false);
    };
    input.addEventListener("change", run);
    input.addEventListener("blur", run);
    run();
    return () => {
      input.removeEventListener("change", run);
      input.removeEventListener("blur", run);
    };
  }, []);
  useEffect(() => {
    const q = company.trim();
    if (q.length < 2 || company === picked.current) {
      setHits([]);
      setSearching(false);
      return;
    }
    const ctrl = new AbortController();
    const get = async (fonte: string) => {
      const r = await fetch(`/api/empresas/buscar?q=${encodeURIComponent(q)}&fonte=${fonte}`, { signal: ctrl.signal });
      return ((await r.json()) as { hits?: Hit[] }).hits ?? [];
    };
    // 1) empresas que já usam o Trust Work, na hora; 2) páginas do LinkedIn logo depois que a pessoa pausa
    get("local").then((l) => setHits(l)).catch(() => {});
    if (q.length < 3) return () => ctrl.abort();
    setSearching(true);
    const t = setTimeout(async () => {
      try {
        const li = await get("linkedin");
        setHits((cur) => {
          const have = new Set(cur.map((c) => c.name.toLowerCase()));
          return [...cur.filter((c) => !c.industry), ...li.filter((c) => !have.has(c.name.toLowerCase()))].slice(0, 8);
        });
      } catch {}
      setSearching(false);
    }, 300);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [company]);

  const [answers, setAnswers] = useState({ projeto: "", resultado: "", jeito: "", melhoria: "" });
  const [review, setReview] = useState<{ projeto: boolean; resultado: boolean; jeito: boolean; dica: string } | null>(null);
  const [reviewMsg, setReviewMsg] = useState("");
  const set = (k: keyof typeof answers) => (v: string) => { setAnswers((o) => ({ ...o, [k]: v })); setReview(null); setReviewMsg(""); };
  const text = [answers.projeto, answers.resultado, answers.jeito, answers.melhoria.trim() ? `Ponto de melhoria: ${answers.melhoria.trim()}` : ""].map((x) => x.trim()).filter(Boolean).join("\n\n");
  async function analisar() {
    setBusy(true);
    setReview(null);
    setReviewMsg("");
    try {
      const r = await fetch("/api/indicacao/analisar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }) });
      const j = (await r.json()) as { analysis?: { projeto: boolean; resultado: boolean; jeito: boolean; dica: string } | null };
      if (j.analysis) setReview(j.analysis);
      else setReviewMsg("Não consegui analisar agora. Confira se cada pergunta tem um exemplo concreto e tente de novo.");
    } catch {
      setReviewMsg("Não consegui analisar agora. Tente de novo em instantes.");
    }
    setBusy(false);
  }

  const months = Math.round((Number(num.replace(",", ".")) || 0) * (unit === "anos" ? 12 : 1));
  const n = text.trim().length;
  const filled = answers.projeto.trim().length >= 15 && answers.resultado.trim().length >= 15 && answers.jeito.trim().length >= 15 && answers.melhoria.trim().length >= 10;
  const ready = common?.status !== "none" && common?.status !== "self" && common?.status !== "duplicate" && company.trim() && months > 0 && rel && n >= MIN && filled;

  return (
    <>
      {checking && <p className="rounded-lg bg-[var(--tw-wash)] p-3 text-sm text-[var(--tw-body)]">Lendo o LinkedIn dos dois pra achar empresas em comum…</p>}
      {common?.status === "error" && <p role="alert" className="rounded-lg bg-[#fef3f2] p-3 text-sm text-[#d92d20]">{common.message}</p>}
      {common?.status === "none" && (
        <p role="alert" className="rounded-lg bg-[#fef3f2] p-3 text-sm text-[#d92d20]">
          Não achamos nenhuma empresa em comum entre o seu perfil e o de {common.name}. A indicação precisa de um lugar onde vocês trabalharam juntos. Confira se o link é da pessoa certa e se os dois perfis têm as experiências.
        </p>
      )}
      {common?.status === "duplicate" && (
        <p role="alert" className="rounded-lg bg-[#fef3f2] p-3 text-sm text-[#d92d20]">Você já indicou {common.name}. Dá pra editar a indicação no seu perfil, na aba Feitas.</p>
      )}
      {common?.status === "self" && <p role="alert" className="rounded-lg bg-[#fef3f2] p-3 text-sm text-[#d92d20]">Esse link é o seu próprio perfil.</p>}
      {common?.status === "common" && (
        <fieldset>
          <legend className="mb-2 block text-sm">Onde trabalharam juntos? <b className="font-medium">Toque na empresa pra confirmar.</b></legend>
          <div className="flex flex-wrap gap-2">
            {common.companies!.map((c) => (
              <button key={c} type="button" onClick={() => { setCompany(c); picked.current = c; }} aria-pressed={company === c}
                className={`flex h-11 items-center gap-2 rounded-[10px] border px-4 text-sm transition-colors ${company === c ? "border-[var(--tw-dk)] bg-[var(--tw-dk)] text-white" : "border-[var(--tw-rule)] bg-white hover:border-[var(--tw-dk)]"}`}><span className={`grid h-4 w-4 place-items-center rounded-full border text-[10px] ${company === c ? "border-white" : "border-[var(--tw-mute)]"}`}>{company === c ? "✓" : ""}</span>{c}</button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--tw-mute)]">{company ? `✓ Confirmado: ${company}. ` : ""}Só aparecem empresas que estão nos dois perfis do LinkedIn.</p>
          <input type="hidden" name="together" value={company} />
        </fieldset>
      )}
      {(!common || common.status === "unknown" || common.status === "invalid") && !checking && (
      <div className="relative">
        <label className="mb-1 block text-sm" htmlFor="company">Onde trabalharam juntos?</label>
        <input id="company" name="together" value={company} autoComplete="off" required placeholder="Digite o nome da empresa" className={`${field} ${chosen ? "pl-14" : ""}`}
          onChange={(e) => { setCompany(e.target.value); setChosen(null); picked.current = ""; setOpen(true); }} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)} />
        {chosen && (
          chosen.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={chosen.logo} alt="" referrerPolicy="no-referrer" width={32} height={32} className="pointer-events-none absolute bottom-[10px] left-3 h-8 w-8 rounded-md object-cover" />
          ) : (
            <span className="pointer-events-none absolute bottom-[10px] left-3 grid h-8 w-8 place-items-center rounded-md bg-[var(--tw-wash)] text-xs font-semibold text-[var(--tw-body)]">{chosen.name.slice(0, 2).toLowerCase()}</span>
          )
        )}
        {open && searching && hits.length === 0 && <p className="absolute left-0 right-0 z-20 mt-1 rounded-xl border border-[var(--tw-rule)] bg-white p-3 text-sm text-[var(--tw-mute)] shadow-lg">Buscando no LinkedIn…</p>}
        {open && hits.length > 0 && (
          <ul className="absolute left-0 right-0 z-20 mt-1 overflow-hidden rounded-xl border border-[var(--tw-rule)] bg-white p-1 shadow-lg">
            {hits.map((h) => (
              <li key={h.slug}>
                <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { picked.current = h.name; setCompany(h.name); setChosen(h); setHits([]); setOpen(false); }}
                  className="grid w-full grid-cols-[32px_1fr] items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-[var(--tw-wash)]">
                  {h.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={h.logo} alt="" referrerPolicy="no-referrer" width={32} height={32} className="h-8 w-8 rounded-md object-cover" />
                  ) : <span className="h-8 w-8 rounded-md bg-[var(--tw-wash)]" />}
                  <span className="text-sm">{h.name}{h.industry && <small className="block text-[var(--tw-mute)]">{h.industry}</small>}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      )}

      <div>
        <span className="mb-1 block text-sm">Quanto tempo trabalharam juntos?</span>
        <div className="flex gap-2">
          <input type="number" min={1} step="any" inputMode="decimal" required value={num} onChange={(e) => setNum(e.target.value)} placeholder="Ex.: 2" aria-label="Tempo" className={`${field} w-28`} />
          <div className="flex rounded-[10px] border border-[var(--tw-rule)] bg-white p-1" role="group" aria-label="Unidade">
            {(["meses", "anos"] as const).map((u) => (
              <button key={u} type="button" aria-pressed={unit === u} onClick={() => setUnit(u)} className={`h-10 rounded-lg px-4 text-sm ${unit === u ? "bg-[var(--tw-dk)] text-white" : "text-[var(--tw-body)]"}`}>{u === "meses" ? "Meses" : "Anos"}</button>
            ))}
          </div>
        </div>
        <input type="hidden" name="months" value={months || ""} />
      </div>

      <div ref={relBox} className="relative">
        <span className="mb-1 block text-sm">Qual era a sua relação com a pessoa indicada?</span>
        <button type="button" onClick={() => setRelOpen((o) => !o)} aria-expanded={relOpen} className={`${field} flex items-center justify-between text-left ${rel ? "" : "text-[var(--tw-mute)]"}`}>
          {rel || "Selecione"}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={relOpen ? "rotate-180" : ""}><path d="M6 9l6 6 6-6" /></svg>
        </button>
        <input type="hidden" name="relationLabel" value={rel} />
        {relOpen && (
          <ul className="absolute left-0 right-0 z-20 mt-1 overflow-hidden rounded-xl border border-[var(--tw-rule)] bg-white p-1 shadow-lg">
            {RELATIONS.map((r) => (
              <li key={r}>
                <button type="button" onClick={() => { setRel(r); setRelOpen(false); }} className={`block w-full rounded-lg px-4 py-3 text-left text-sm hover:bg-[var(--tw-wash)] ${rel === r ? "font-medium" : ""}`}>{r}</button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <section className="grid gap-4 md:grid-cols-[1fr_280px] md:items-start">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-medium">Por que você indica?</h2>
            <p className="mt-1 rounded-lg border-l-4 border-[#e11d8a] bg-[#fdf2f8] px-3 py-2 text-sm text-[var(--tw-body)]">Responda cada pergunta com um exemplo real. Quanto mais concreto, mais a empresa confia na sua indicação.</p>
          </div>
          {([
            ["projeto", "Cite um projeto", "Ex.: Redesenhou o checkout do app de pagamentos."],
            ["resultado", "Mostre um resultado", "Ex.: A conversão subiu 12% em dois meses."],
            ["jeito", "Como a pessoa trabalha?", "Ex.: É quem o time procura quando algo trava. Comunica bem e entrega no prazo."],
            ["melhoria", "Qual o principal ponto de melhoria?", "Ex.: Às vezes assume coisa demais e demora a pedir ajuda."],
          ] as const).map(([k, label, ph]) => (
            <label key={k} className="block">
              <span className="mb-1 block text-sm font-medium">{label}</span>
              <textarea rows={2} value={answers[k]} onChange={(e) => set(k)(e.target.value)} placeholder={ph} className={field} />
            </label>
          ))}
          <input type="hidden" name="body" value={text} />
          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={analisar} disabled={busy || n < 40} className="h-11 rounded-[10px] border border-[var(--tw-dk)] bg-white px-5 text-sm font-medium hover:bg-[var(--tw-wash)] disabled:cursor-not-allowed disabled:opacity-40">{busy ? "Analisando..." : "Analisar indicação"}</button>
            <span className="text-sm text-[var(--tw-mute)]">{n} caracteres{n < MIN && n > 0 ? `, faltam ${MIN - n}` : ""}</span>
          </div>
        </div>
        <aside aria-live="polite" className="rounded-xl bg-[#fff1ec] p-5 md:sticky md:top-6">
          <div className="font-mono text-xs uppercase tracking-[.04em] text-[#c4290a]">Dicas</div>
          {!review && !reviewMsg && (
            <ul className="mt-3 space-y-2 text-sm text-[#30343a]">
              <li>Fale de um projeto ou fato, não só de qualidades.</li>
              <li>Traga um número ou impacto, se tiver.</li>
              <li>Conte como a pessoa trabalha no dia a dia.</li>
              <li>Cite um ponto de melhoria. Indicação honesta pesa mais.</li>
              <li className="pt-1 text-[#60646c]">Quando terminar, clique em &ldquo;Analisar indicação&rdquo; pra ver o que falta.</li>
            </ul>
          )}
          {reviewMsg && <p className="mt-3 text-sm text-[#30343a]">{reviewMsg}</p>}
          {review && (
            <div className="mt-3 space-y-2 text-sm">
              {([["projeto", "Projeto citado"], ["resultado", "Resultado mostrado"], ["jeito", "Jeito de trabalhar"]] as const).map(([k, label]) => (
                <div key={k} className={`flex items-center gap-2 rounded-lg px-3 py-2 ${review[k] ? "bg-[#ecfdf3] text-[#067647]" : "bg-white text-[#b54708]"}`}>
                  <span aria-hidden>{review[k] ? "✓" : "!"}</span>{review[k] ? label : `Falta: ${label.toLowerCase()}`}
                </div>
              ))}
              {review.dica && <p className="rounded-lg bg-white p-3 text-[#30343a]">{review.dica}</p>}
              {!review.dica && review.projeto && review.resultado && review.jeito && <p className="text-[#067647]">Está ótimo. Pode enviar.</p>}
            </div>
          )}
        </aside>
      </section>

      <button type="submit" disabled={!ready} className="h-12 rounded-[10px] bg-[var(--tw-or)] px-6 text-white hover:bg-[var(--tw-or2)] disabled:cursor-not-allowed disabled:opacity-40">Enviar indicação</button>
    </>
  );
}
