import type { ReactNode } from "react";

type Block = { title: string; paragraphs: string[]; items: string[] };

/** Lê o texto da vaga: "## Título" abre uma seção, "- item" vira lista, o resto vira parágrafo. */
export function parseDescription(text: string): Block[] {
  const blocks: Block[] = [];
  let cur: Block = { title: "Sobre a vaga", paragraphs: [], items: [] };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const h = line.match(/^##\s+(.+)$/);
    if (h) {
      if (cur.paragraphs.length || cur.items.length) blocks.push(cur);
      cur = { title: h[1], paragraphs: [], items: [] };
    } else if (/^[-•]\s+/.test(line)) cur.items.push(line.replace(/^[-•]\s+/, ""));
    else cur.paragraphs.push(line);
  }
  if (cur.paragraphs.length || cur.items.length) blocks.push(cur);
  return blocks;
}

export function JobDescription({ text, fallback }: { text: string; fallback: ReactNode }) {
  const blocks = parseDescription(text);
  if (!blocks.length) return <div className="rounded-xl bg-white p-8"><h2 className="mb-3.5 text-2xl font-medium">Sobre a vaga</h2><p className="text-[var(--tw-body)]">{fallback}</p></div>;
  return (
    <>
      {blocks.map((b) => {
        const soft = /diferencial|benef/i.test(b.title);
        const steps = /processo|etapas/i.test(b.title);
        return (
          <section key={b.title} className="rounded-xl bg-white p-8">
            <h2 className="mb-3.5 text-2xl font-medium tracking-[-.02em]">{b.title}</h2>
            {b.paragraphs.map((p, i) => <p key={i} className="mb-3 text-[#30343a]">{p}</p>)}
            {steps && b.items.length > 0 ? (
              <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {b.items.map((it, i) => {
                  const [t, d] = it.split("|").map((x) => x.trim());
                  return (
                    <li key={i} className="rounded-[10px] bg-[var(--tw-wash)] p-4">
                      <i className="mb-2 block text-[28px] font-medium not-italic leading-none text-[var(--tw-or)]">{i + 1}</i>
                      <b className="block font-medium">{t}</b>
                      {d && <small className="text-[13px] text-[var(--tw-body)]">{d}</small>}
                    </li>
                  );
                })}
              </ol>
            ) : (
              b.items.length > 0 && (
                <ul>
                  {b.items.map((it, i) => (
                    <li key={i} className="relative border-t border-[var(--tw-rule)] py-2.5 pl-7 first:border-t-0">
                      <span className={`absolute left-1 top-[19px] h-2 w-2 rounded-sm ${soft ? "bg-[var(--tw-rule)]" : "bg-[var(--tw-or)]"}`} />
                      {it}
                    </li>
                  ))}
                </ul>
              )
            )}
          </section>
        );
      })}
    </>
  );
}
