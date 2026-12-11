// Cria a versão TikTok da Parte 1 (Anônima): troca só a frase final do CTA.
// Instagram: "Comenta que eu te conto a resposta no direct." | TikTok: "Comenta qual empresa você acha que é. A resposta está na Parte 2."
// Uso: NODE_USE_ENV_PROXY=1 node scripts/cta_tiktok.mjs <nome> [--palavras-cta=9] [--atempo=1.027] [--frase="..."]
//   <nome> = o mesmo de scripts/vozes.mjs (ex.: anonima_toyota). Lê public/voz/<nome>.mp3 e src/data/<nome>.json.
//   Gera public/voz/<nome>_tt.mp3 e src/data/<nome>_tt.json (gasta ~50 caracteres de voz).
//   --atempo: se a voz original foi acelerada/desacelerada (AJUSTE DE DURAÇÃO), passe o mesmo fator para a frase nova.
import {readFileSync, writeFileSync, unlinkSync, existsSync} from "node:fs";
import {spawnSync} from "node:child_process";

const nome = process.argv[2];
const arg = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || "").split("=")[1] || d;
if (!nome) {
	console.error("Uso: node scripts/cta_tiktok.mjs <nome> [--palavras-cta=9] [--atempo=1.027]");
	process.exit(1);
}
const N = Number(arg("palavras-cta", 9));
const fator = Number(arg("atempo", 1));
const FRASE = arg("frase", "Comenta qual empresa você acha que é. A resposta está na Parte 2.");
// --saida=<sufixo> (padrão "tt") define os arquivos gerados: public/voz/<nome>_<sufixo>.mp3 e src/data/<nome>_<sufixo>.json.
// --clipe=<nome> (padrão "<nome>_ctatt") é o clipe da frase nova (public/voz/<clipe>.mp3). Clipes fixos compartilhados: cta_opcoes_ig e cta_opcoes_tt.
const SAIDA = arg("saida", "tt");
const CLIPE = arg("clipe", `${nome}_ctatt`);
const ffmpeg = (args) => {
	const r = spawnSync("npx", ["remotion", "ffmpeg", "-y", "-loglevel", "error", ...args], {stdio: "inherit"});
	if (r.status !== 0) process.exit(r.status || 1);
};

const orig = JSON.parse(readFileSync(`src/data/${nome}.json`, "utf8"));
const p = orig.palavras;
const ant = p[p.length - N - 1];
const prox = p[p.length - N]; // primeira palavra do CTA original
// Corta no meio do vão entre a última palavra do roteiro e o "Comenta" original (nunca dentro dele, senão sobra eco do CTA antigo).
const corte = Math.min(ant.fim + 0.35, (ant.fim + prox.inicio) / 2);
const PAUSA = 0.3; // silêncio antes da frase nova

// O clipe da frase nova fica guardado (public/voz/<nome>_ctatt.mp3); com --reusar não gasta voz de novo.
if (!(process.argv.includes("--reusar") && existsSync(`public/voz/${CLIPE}.mp3`))) {
	const tmpFalas = `roteiros/_tmp_${CLIPE}.txt`;
	writeFileSync(tmpFalas, `NARRADOR: ${FRASE}\n`);
	const g = spawnSync("node", ["scripts/vozes.mjs", tmpFalas, `${CLIPE}`], {stdio: "inherit", env: {...process.env, NODE_USE_ENV_PROXY: "1"}});
	unlinkSync(tmpFalas);
	if (g.status !== 0) process.exit(g.status || 1);
}

const clipe = JSON.parse(readFileSync(`src/data/${CLIPE}.json`, "utf8"));
const filtroClipe = `[1:a]atempo=${fator},adelay=${Math.round(PAUSA * 1000)}|${Math.round(PAUSA * 1000)}[c];`;
const entradaClipe = "[c]";
ffmpeg([
	"-i", `public/voz/${nome}.mp3`,
	"-i", `public/voz/${CLIPE}.mp3`,
	"-filter_complex", `[0:a]atrim=0:${corte.toFixed(3)},asetpts=PTS-STARTPTS[a];${filtroClipe}[a]${entradaClipe}concat=n=2:v=0:a=1[o]`,
	"-map", "[o]", "-c:a", "libmp3lame", "-b:a", "192k", `public/voz/${nome}_${SAIDA}.mp3`,
]);

const novas = clipe.palavras.map((w) => ({palavra: w.palavra, inicio: +(corte + PAUSA + w.inicio / fator).toFixed(3), fim: +(corte + PAUSA + w.fim / fator).toFixed(3)}));
const palavras = [...p.slice(0, p.length - N), ...novas];
const duracao = palavras[palavras.length - 1].fim;
writeFileSync(`src/data/${nome}_${SAIDA}.json`, JSON.stringify({duracao, palavras}, null, 2));
console.log(`${nome}_${SAIDA}: ${palavras.length} palavras (CTA novo: ${novas.length}), narração termina em ${duracao.toFixed(2)} s`);
if (duracao > 56.7) console.log("ATENÇÃO: passou de 56,7 s. Acelere a voz inteira (AJUSTE DE DURAÇÃO) ou encurte o roteiro.");
