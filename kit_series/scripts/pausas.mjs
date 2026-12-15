// Insere pausas de silêncio na voz depois de frases (pontos de virada) e desloca os tempos do json.
// Uso: node scripts/pausas.mjs <nome_base> <nome_saida> --ppf=4,6,6,... --apos=4,12,19 [--seg=0.5]
//   <nome_base>: public/voz/<nome_base>.mp3 + src/data/<nome_base>.json (gerados pelo vozes.mjs)
//   --ppf: palavras de cada frase (a mesma lista do palavrasPorFrase da composição)
//   --apos: números das frases (1 a N) depois das quais entra a pausa
//   --seg: duração da pausa em segundos (padrão 0,5; 0,8 a 1 s foi testado e ficou longo demais)
// Gera public/voz/<nome_saida>.mp3 e src/data/<nome_saida>.json. Depois, use <nome_saida> na composição e some as pausas ao total.
import {readFileSync, writeFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const raiz = join(dirname(fileURLToPath(import.meta.url)), "..");
const [base, saida] = process.argv.slice(2);
const arg = (k) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || "").split("=")[1];
const ppf = (arg("ppf") || "").split(",").filter(Boolean).map(Number);
const apos = (arg("apos") || "").split(",").filter(Boolean).map(Number);
const seg = parseFloat(arg("seg") || "0.5");
if (!base || !saida || !ppf.length || !apos.length) {
	console.error("Uso: node scripts/pausas.mjs <base> <saida> --ppf=... --apos=... [--seg=0.5]");
	process.exit(1);
}
const json = JSON.parse(readFileSync(join(raiz, `src/data/${base}.json`), "utf8"));
const P = json.palavras;
if (ppf.reduce((a, b) => a + b, 0) !== P.length) {
	console.error(`ERRO: --ppf soma ${ppf.reduce((a, b) => a + b, 0)} palavras, o json tem ${P.length}`);
	process.exit(2);
}
// ponto de corte de cada pausa: meio da folga entre a última palavra da frase e a primeira da próxima
const cortes = [...new Set(apos)]
	.sort((a, b) => a - b)
	.map((f) => {
		const ult = ppf.slice(0, f).reduce((a, b) => a + b, 0) - 1;
		if (ult + 1 >= P.length) return null;
		return {ult, t: (P[ult].fim + P[ult + 1].inicio) / 2};
	})
	.filter(Boolean);
const mp3 = join(raiz, `public/voz/${base}.mp3`);
const out = join(raiz, `public/voz/${saida}.mp3`);
let filtro = "";
let lista = "";
let ant = 0;
cortes.forEach((c, i) => {
	filtro += `[0:a]atrim=${ant}:${c.t},asetpts=PTS-STARTPTS[a${i}];anullsrc=r=44100:cl=mono,atrim=0:${seg},asetpts=PTS-STARTPTS[s${i}];`;
	lista += `[a${i}][s${i}]`;
	ant = c.t;
});
filtro += `[0:a]atrim=${ant},asetpts=PTS-STARTPTS[z];${lista}[z]concat=n=${cortes.length * 2 + 1}:v=0:a=1[o]`;
execFileSync("npx", ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-filter_complex", filtro, "-map", "[o]", "-c:a", "libmp3lame", "-b:a", "192k", "-ar", "44100", out], {cwd: raiz, stdio: "inherit"});
const novo = P.map((p, i) => {
	const desloc = cortes.filter((c) => i > c.ult).length * seg;
	return {...p, inicio: +(p.inicio + desloc).toFixed(3), fim: +(p.fim + desloc).toFixed(3)};
});
writeFileSync(join(raiz, `src/data/${saida}.json`), JSON.stringify({...json, duracao: +(json.duracao + cortes.length * seg).toFixed(3), palavras: novo}, null, "\t"));
console.log(`ok: ${cortes.length} pausas de ${seg} s; duração ${json.duracao} -> ${(json.duracao + cortes.length * seg).toFixed(3)}; última fala termina em ${novo[novo.length - 1].fim} s`);
