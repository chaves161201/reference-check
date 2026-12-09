// Checagem automática de fatos: confere se números, anos e nomes próprios dos textos de um post
// aparecem na história de origem (.md). Não substitui a leitura, mas pega dado inventado ou trocado.
// Uso: node scripts/checar_fatos.mjs <numero-ou-arquivo-da-historia> <texto1> [texto2 ...]
//   ex.: node scripts/checar_fatos.mjs 86 roteiros/anonima_toyota-falas.txt entregas/2026-12-08_Toyota_Anonima/*_legenda.txt
import fs from "node:fs";
import path from "node:path";

const [, , hist, ...textos] = process.argv;
if (!hist || !textos.length) {
	console.error("Uso: node scripts/checar_fatos.mjs <numero-da-historia|arquivo.md> <texto> [texto ...]");
	process.exit(2);
}
const dir = path.resolve(import.meta.dirname, "../../oportunidades-disfarçadas/historias");
let arq = hist;
if (!fs.existsSync(arq)) {
	const f = fs.readdirSync(dir).find((n) => n.startsWith(`${String(hist).padStart(2, "0")}-`) || n.startsWith(`${hist}-`));
	if (!f) {
		console.error(`História ${hist} não encontrada em ${dir}`);
		process.exit(2);
	}
	arq = path.join(dir, f);
}
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const fonte = norm(fs.readFileSync(arq, "utf8")).replace(/(\d)[.\s](\d{3})\b/g, "$1$2");

const IGNORAR = new Set(["voce", "comenta", "salva", "duvido", "aposto", "deslize", "era", "agora", "gostou", "ate", "narrador", "so", "com", "em", "os", "as", "o", "a", "e", "de", "do", "da", "para", "ele", "ela", "isso", "depois", "hoje", "daí", "dai", "pista", "qual", "que", "vieram", "virou", "uma", "um"]);
let problemas = 0;
for (const t of textos) {
	const bruto = fs.readFileSync(t, "utf8").replace(/#\S+/g, "");
	const texto = bruto.replace(/(\d)[.\s](\d{3})\b/g, "$1$2");
	const faltam = [];
	// números e anos
	for (const m of new Set(texto.match(/\d[\d,]*/g) || [])) {
		const n = m.replace(/,$/, "");
		if (!fonte.includes(norm(n))) faltam.push(`número ${n}`);
	}
	// nomes próprios: palavra capitalizada que não abre frase
	const frases = texto.split(/(?<=[.!?:\n])\s+/);
	for (const fr of frases) {
		const palavras = fr.split(/\s+/).slice(1);
		for (const p of palavras) {
			const w = p.replace(/[^\p{L}-]/gu, "");
			if (w.length > 2 && /^\p{Lu}/u.test(w) && !IGNORAR.has(norm(w)) && !fonte.includes(norm(w))) faltam.push(`nome ${w}`);
		}
	}
	// dado datado: o livro tem uns 15 anos, então nada de retrato atual ("hoje é", "são 305 lojas", "atualmente")
	for (const fr of frases) {
		if (/\b(hoje|atualmente|atual|ainda hoje)\b/i.test(fr) || /\bsão \d[\d.,]*\s+\p{L}+/iu.test(fr) || /\bé (a|o) (maior|segunda|terceira|líder|principal)/i.test(fr))
			faltam.push(`DADO DATADO (use o ano ou "na época"): "${fr.trim().slice(0, 70)}"`);
	}
	const u = [...new Set(faltam)];
	problemas += u.length;
	console.log(`${u.length ? "ATENÇÃO" : "ok     "}  ${t}${u.length ? "\n   não achei na história: " + u.join(", ") : ""}`);
}
console.log(problemas ? `\n${problemas} item(ns) para conferir à mão em ${path.basename(arq)}` : `\nTudo bate com ${path.basename(arq)}`);
process.exit(problemas ? 1 : 0);
