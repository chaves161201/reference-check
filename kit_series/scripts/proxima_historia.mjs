// Escolhe a próxima história do Anônima (único formato ativo), sem repetir nenhuma história já produzida em qualquer formato.
// Uso: node scripts/proxima_historia.mjs anonima|escada [--pular=12,34] [--reserva]
// Faixas em formatos.json: A (melhor), B, C (só com adaptação), D (reserva, só com --reserva).
// Uma história começada e não terminada (etapa diferente de "final"/"descartada") volta primeiro, com retomar:true.
// Critério: faixa A, B, C; dentro da faixa, potencial alto, reconhecimento alto, material suficiente; desempate pelo id.
import {readFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const formato = (process.argv[2] || "").toLowerCase();
const pular = new Set(((process.argv.find((a) => a.startsWith("--pular=")) || "").split("=")[1] || "").split(",").filter(Boolean));
const NOME = {anonima: "Anônima", escada: "Escada"};
const reserva = process.argv.includes("--reserva");
if (!NOME[formato]) {
	console.error("Uso: node scripts/proxima_historia.mjs anonima|escada");
	process.exit(1);
}
const lista = JSON.parse(readFileSync(join(raiz, "formatos.json"), "utf8"));
const prod = JSON.parse(readFileSync(join(raiz, "producao.json"), "utf8")).producao;
const comecada = prod.find((p) => p.formatos?.[formato] && !["final", "descartada", "postado"].includes(p.formatos[formato].etapa));
if (comecada) {
	console.log(JSON.stringify({formato, id: comecada.id, empresa: comecada.empresa, retomar: true, etapa: comecada.formatos[formato].etapa}, null, 1));
	process.exit(0);
}
const feito = new Set([...prod.filter((p) => Object.keys(p.formatos || {}).length).map((p) => p.id), ...pular]);
const nivel = {alto: 3, médio: 2, medio: 2, baixo: 1};
const nota = (x) => (nivel[x.potencial] || 1) * 10 + (nivel[x.reconhecimento] || 1) * 3 + Math.min((x.material || 0) / 100, 3);
const candidatas = lista
	.filter((x) => !feito.has(x.id))
	.map((x) => ({...x, grupo: "ABCD".indexOf(x.faixa)}))
	.filter((x) => x.grupo >= 0 && (x.grupo < 3 || reserva))
	.sort((a, b) => a.grupo - b.grupo || nota(b) - nota(a) || a.id.localeCompare(b.id));
if (!candidatas.length) {
	console.log(JSON.stringify({erro: "sem história disponível para este formato"}));
	process.exit(3);
}
const {id, empresa, faixa, faixa_motivo, porque, material, potencial, reconhecimento, pistas_prontas_no_livro} = candidatas[0];
console.log(JSON.stringify({formato, id, empresa, faixa, faixa_motivo, porque, material, potencial, reconhecimento, pistas_prontas_no_livro, restantes: candidatas.length}, null, 1));
