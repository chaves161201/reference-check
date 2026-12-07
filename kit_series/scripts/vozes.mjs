// Gera a narração (mp3) e o tempo de cada palavra (json) a partir de um arquivo de falas.
// Uso: node scripts/vozes.mjs roteiros/<formato>_epN-falas.txt <formato>_epN
// Chave: se ELEVENLABS_API_KEY existir (ex.: node --env-file=.env), é enviada.
// Em sessão na nuvem o proxy injeta a chave, então não precisa de .env.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const [arquivo, nome] = process.argv.slice(2);
if (!arquivo || !nome) {
  console.error("Uso: node scripts/vozes.mjs <arquivo-de-falas> <nome-saida>");
  process.exit(1);
}

const vozes = JSON.parse(readFileSync(new URL("./vozes.json", import.meta.url)));
const voz = { ...vozes[process.env.VOZ || "narrador"] };
if (process.env.VELOCIDADE) voz.velocidade = Number(process.env.VELOCIDADE);
if (process.env.ESTABILIDADE) voz.estabilidade = Number(process.env.ESTABILIDADE);
if (process.env.SIMILARIDADE) voz.similaridade = Number(process.env.SIMILARIDADE);
if (process.env.ESTILO) voz.estilo = Number(process.env.ESTILO);
if (process.env.MODELO) voz.modelo = process.env.MODELO;
const linha = readFileSync(arquivo, "utf8").trim();
const texto = linha.replace(/^NARRADOR:\s*/i, "");

const headers = { "Content-Type": "application/json" };
if (process.env.ELEVENLABS_API_KEY) headers["xi-api-key"] = process.env.ELEVENLABS_API_KEY;

const url = `https://api.elevenlabs.io/v1/text-to-speech/${voz.id}/with-timestamps?output_format=mp3_44100_128`;
const resp = await fetch(url, {
  method: "POST",
  headers,
  body: JSON.stringify({
    text: texto,
    model_id: voz.modelo,
    language_code: voz.idioma,
    voice_settings: {
      stability: voz.estabilidade,
      similarity_boost: voz.similaridade,
      speed: voz.velocidade,
      ...(voz.estilo !== undefined ? { style: voz.estilo, use_speaker_boost: true } : {}),
    },
  }),
});
if (!resp.ok) {
  console.error(`Erro ${resp.status}: ${await resp.text()}`);
  process.exit(1);
}
const dados = await resp.json();

// Junta os caracteres em palavras com início e fim em segundos.
const { characters, character_start_times_seconds: ini, character_end_times_seconds: fim } = dados.alignment;
const palavras = [];
let atual = null;
characters.forEach((c, i) => {
  if (/\s/.test(c)) {
    if (atual) palavras.push(atual), (atual = null);
  } else if (!atual) {
    atual = { palavra: c, inicio: ini[i], fim: fim[i] };
  } else {
    atual.palavra += c;
    atual.fim = fim[i];
  }
});
if (atual) palavras.push(atual);

mkdirSync("public/voz", { recursive: true });
mkdirSync("src/data", { recursive: true });
writeFileSync(`public/voz/${nome}.mp3`, Buffer.from(dados.audio_base64, "base64"));
const duracao = palavras.length ? palavras[palavras.length - 1].fim : 0;
writeFileSync(`src/data/${nome}.json`, JSON.stringify({ duracao, palavras }, null, 2));
console.log(`${nome}: ${palavras.length} palavras, ${duracao.toFixed(1)} s, ${texto.length} caracteres`);
