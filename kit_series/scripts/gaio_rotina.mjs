// Rotina: para cada post recente sem automação na Gaio, acha a pasta em kit_series/posts/<Pasta>/ pela legenda
// e cria/publica a automação. Não depende do Google Drive.
// Uso: NODE_USE_ENV_PROXY=1 node scripts/gaio_rotina.mjs [horas=48] [--simular]
import {execFileSync} from "node:child_process";
import {existsSync, readdirSync, readFileSync} from "node:fs";
import {dirname, join} from "node:path";
import {fileURLToPath} from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const raiz = join(aqui, "..");
const horas = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "48";
const simular = process.argv.includes("--simular");
const roda = (script, args) =>
	execFileSync("node", [join(aqui, script), ...args], {cwd: raiz, encoding: "utf8", env: {...process.env, NODE_USE_ENV_PROXY: "1"}, stdio: ["ignore", "pipe", "pipe"]});

const pendentes = JSON.parse(roda("gaio_pendentes.mjs", [horas]));
if (!pendentes.length) {
	console.log("Nada pendente.");
	process.exit(0);
}
const pastas = existsSync(join(raiz, "posts")) ? readdirSync(join(raiz, "posts")) : [];
const norm = (t) => t.replace(/\s+/g, " ").trim();
let problema = false;
for (const p of pendentes) {
	const pasta = pastas.find((n) => {
		const f = join(raiz, "posts", n, "legenda.txt");
		return existsSync(f) && norm(readFileSync(f, "utf8").split("\n")[0]).startsWith(norm(p.inicio_legenda).slice(0, 60));
	});
	if (!pasta) {
		problema = true;
		console.log(`SEM PASTA CORRESPONDENTE: post ${p.id} (${p.published_at}) "${p.inicio_legenda}"`);
		continue;
	}
	const resposta = join(raiz, "posts", pasta, "resposta_direct.txt");
	if (!existsSync(resposta)) {
		console.log(`Original pulado (sem direct): ${pasta}`);
		continue;
	}
	if (simular) {
		console.log(`SIMULAÇÃO: criaria a automação de ${pasta} para o post ${p.id}`);
		continue;
	}
	try {
		const out = roda("gaio_automacao.mjs", [pasta, p.inicio_legenda.slice(0, 60), resposta, "--publicar"]);
		console.log(`OK ${pasta}:`, out.trim().split("\n").slice(-1)[0]);
	} catch (e) {
		problema = true;
		console.log(`ERRO ${pasta}:`, String(e.stderr || e.message).trim().split("\n").slice(-4).join(" | "));
	}
}
process.exit(problema ? 2 : 0);
