"use client";

import { useEffect, useRef, useState } from "react";

export const RELATIONS = [
  "Fui gestor(a) dele(a)",
  "Ele(a) foi meu gestor(a)",
  "Colegas no mesmo time",
  "Colegas de outra área, na mesma empresa",
  "Mentoria",
  "Sócios ou cofundadores",
  "Cliente ou fornecedor",
] as const;

const TIPS: [RegExp, string][] = [
  [/projeto|migra|lançou|lançamento|constru|redesenh|liderou|criou/i, "Cite um projeto"],
  [/\d+([.,]\d+)?\s?(%|x\b|vezes|mil\b|milh|k\b|reais|clientes|usu[aá]rios|pessoas|vendas|oportunidades|deploys|horas|dias)|r\$\s?\d|reduz|aument|subiu|caiu|economiz|cresc|dobr|triplic|bat[eiu]\w* (a )?meta/i, "Mostre um resultado"],
  [/comunica|ajud|mentor|dono|autonom|confi[aá]vel|entreg|proativ|responsab|colabor|refer[eê]ncia|resolv|procura quando|inspir|organizad|detalhist/i, "Diga como a pessoa trabalha"],
];

type Hit = { name: string; slug: string; logo: string | null; industry: string | null };
const MIN = 140;

/** Faixas do medidor: até 39 pode melhorar (vermelho), 40 a 69 bom (âmbar), 70 ou mais muito bom (verde). */
export function qualityBand(score: number) {
  if (score >= 70) return { label: "Muito bom", bar: "#16a34a", text: "#067647" };
  if (score >= 40) return { label: "Bom", bar: "#f79009", text: "#b54708" };
  return { label: "Pode melhorar", bar: "#d92d20", text: "#d92d20" };
}
const field = "w-full rounded-[10px] border border-[var(--tw-rule)] bg-white px-4 py-3";

/** Perguntas da indicação: onde, quanto tempo, relação e o texto com medidor de qualidade. */
export function IndicarFields() {
  const [company, setCompany] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [open, setOpen] = useState(false);
  const [num, setNum] = useState("");
  const [unit, setUnit] = useState<"meses" | "anos">("anos");
  const [rel, setRel] = useState("");
  const [text, setText] = useState("");
  const picked = useRef("");
  const [ai, setAi] = useState<{ text: string; score: number; projeto: boolean; resultado: boolean; jeito: boolean; dica: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [aiWhy, setAiWhy] = useState("");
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

  // análise por IA depois que a pessoa para de digitar; sem chave ou em falha, fica o sensor simples
  useEffect(() => {
    const t = text.trim();
    if (t.length < 40 || ai?.text === t) return;
    setBusy(true);
    const id = setTimeout(async () => {
      try {
        const r = await fetch("/api/indicacao/analisar", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: t }) });
        const j = (await r.json()) as { analysis?: { score: number; projeto: boolean; resultado: boolean; jeito: boolean; dica: string } | null; reason?: string };
        if (j.analysis) { setAi({ text: t, ...j.analysis }); setAiWhy(""); }
        else setAiWhy(j.reason ?? "");
      } catch {}
      setBusy(false);
    }, 1600);
    return () => { clearTimeout(id); setBusy(false); };
  }, [text, ai]);

  const months = Math.round((Number(num.replace(",", ".")) || 0) * (unit === "anos" ? 12 : 1));
  const n = text.trim().length;
  const done = TIPS.filter(([re]) => re.test(text)).length;
  const fresh = ai && ai.text === text.trim() ? ai : null;
  const quality = fresh ? fresh.score : Math.min(100, Math.round((Math.min(n, 400) / 400) * 55 + (done / TIPS.length) * 45));
  const band = qualityBand(quality);
  const ready = common?.status !== "none" && common?.status !== "self" && company.trim() && months > 0 && rel && n >= MIN;

  return (
    <>
      {checking && <p className="rounded-lg bg-[var(--tw-wash)] p-3 text-sm text-[var(--tw-body)]">Lendo o LinkedIn dos dois pra achar empresas em comum…</p>}
      {common?.status === "error" && <p role="alert" className="rounded-lg bg-[#fef3f2] p-3 text-sm text-[#d92d20]">{common.message}</p>}
      {common?.status === "none" && (
        <p role="alert" className="rounded-lg bg-[#fef3f2] p-3 text-sm text-[#d92d20]">
          Não achamos nenhuma empresa em comum entre o seu perfil e o de {common.name}. A indicação precisa de um lugar onde vocês trabalharam juntos. Confira se o link é da pessoa certa e se os dois perfis têm as experiências.
        </p>
      )}
      {common?.status === "self" && <p role="alert" className="rounded-lg bg-[#fef3f2] p-3 text-sm text-[#d92d20]">Esse link é o seu próprio perfil.</p>}
      {common?.status === "common" && (
        <fieldset>
          <legend className="mb-2 block text-sm">Onde trabalharam juntos?</legend>
          <div className="flex flex-wrap gap-2">
            {common.companies!.map((c) => (
              <button key={c} type="button" onClick={() => { setCompany(c); picked.current = c; }} aria-pressed={company === c}
                className={`h-11 rounded-[10px] border px-4 text-sm ${company === c ? "border-[var(--tw-dk)] bg-[var(--tw-dk)] text-white" : "border-[var(--tw-rule)] bg-white"}`}>{c}</button>
            ))}
          </div>
          <p className="mt-2 text-xs text-[var(--tw-mute)]">Só aparecem empresas que estão nos dois perfis do LinkedIn.</p>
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

      <div>
        <label className="mb-1 block text-sm" htmlFor="body">Por que você indica?</label>
        <textarea id="body" name="body" required rows={6} value={text} onChange={(e) => setText(e.target.value)} className={field}
          placeholder="Ex.: Trabalhamos 3 anos juntos. Ela redesenhou o checkout e a conversão subiu 12%. É a pessoa que o time procura quando algo trava." />
        <div className="mt-3">
          <div className="flex items-center justify-between text-sm"><span className="text-[var(--tw-body)]">Qualidade do texto (30% do score){busy ? " · analisando…" : fresh ? " · indicação analisada" : ""}</span><b className="font-medium" style={{ color: n > 0 ? band.text : undefined }}>{n > 0 ? `${band.label} · ${quality}` : quality}</b></div>
          <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--tw-wash)]"><i className="block h-full" style={{ width: `${quality}%`, background: band.bar }} /></div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {TIPS.map(([re, label], i) => {
            const ok = fresh ? [fresh.projeto, fresh.resultado, fresh.jeito][i] : re.test(text);
            return <span key={label} className={`rounded-full px-3 py-1 text-[13px] ${ok ? "bg-[#ecfdf3] text-[#067647]" : "bg-[var(--tw-wash)] text-[var(--tw-body)]"}`}>{ok ? "✓ " : ""}{label}</span>;
          })}
        </div>
        {!fresh && !busy && aiWhy && <p className="mt-3 rounded-lg bg-[#fff8f5] p-3 text-xs text-[#b54708]">IA indisponível (aviso de admin): {aiWhy}</p>}
        {fresh?.dica && <p className="mt-3 rounded-lg bg-[var(--tw-wash)] p-3 text-sm text-[var(--tw-body)]">Dica: {fresh.dica}</p>}
        {n < MIN && n > 0 && <p className="mt-2 text-sm text-[#b54708]">Seu texto está curto. Conte um pouco mais do que você viu a pessoa fazendo (faltam {MIN - n} caracteres).</p>}
        {n >= MIN && <p className="mt-2 text-sm text-[var(--tw-mute)]">{n} caracteres.</p>}
      </div>

      <button type="submit" disabled={!ready} className="h-12 rounded-[10px] bg-[var(--tw-or)] px-6 text-white hover:bg-[var(--tw-or2)] disabled:cursor-not-allowed disabled:opacity-40">Enviar indicação</button>
    </>
  );
}
