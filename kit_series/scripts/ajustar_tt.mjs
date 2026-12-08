// Se a narração da versão TikTok passou de 56,7 s, acelera o áudio inteiro o mínimo necessário (alvo 56,5 s)
// e reescala os tempos das palavras. Uso: node scripts/ajustar_tt.mjs <nome>   (ex.: anonima_toyota, lê o _tt)
import {readFileSync, writeFileSync} from "node:fs";
import {spawnSync} from "node:child_process";
const nome = process.argv[2];
const arq = `src/data/${nome}_tt.json`;
const d = JSON.parse(readFileSync(arq, "utf8"));
if (d.duracao <= 56.7) { console.log(`${nome}_tt já cabe (${d.duracao.toFixed(2)} s)`); process.exit(0); }
const f = d.duracao / 56.5;
if (f > 1.06) { console.log(`Fator ${f.toFixed(3)} alto demais, encurte o CTA`); process.exit(1); }
const mp3 = `public/voz/${nome}_tt.mp3`;
const r = spawnSync("npx", ["remotion", "ffmpeg", "-y", "-loglevel", "error", "-i", mp3, "-filter:a", `atempo=${f.toFixed(4)}`, "-c:a", "libmp3lame", "-b:a", "192k", mp3 + ".tmp.mp3"], {stdio: "inherit"});
if (r.status !== 0) process.exit(1);
spawnSync("mv", [mp3 + ".tmp.mp3", mp3]);
const palavras = d.palavras.map((w) => ({...w, inicio: +(w.inicio / f).toFixed(3), fim: +(w.fim / f).toFixed(3)}));
writeFileSync(arq, JSON.stringify({duracao: palavras[palavras.length - 1].fim, palavras}, null, 2));
console.log(`${nome}_tt acelerado ${f.toFixed(4)}x, termina em ${palavras[palavras.length - 1].fim.toFixed(2)} s`);
