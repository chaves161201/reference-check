// Troca o timbre da narração pela voz do Arthur, mantendo ritmo e tempo (speech-to-speech).
// Fluxo: vozes.mjs gera a narração com a voz Lucas (ritmo aprovado) e este script converte para a voz clonada.
// Uso: NODE_USE_ENV_PROXY=1 node scripts/converter.mjs <entrada.mp3> <saida.mp3>
// Chave: igual ao vozes.mjs (no proxy da nuvem não precisa de .env).
import { readFileSync, writeFileSync } from "node:fs";

const [entrada, saida] = process.argv.slice(2);
if (!entrada || !saida) {
  console.error("Uso: node scripts/converter.mjs <entrada.mp3> <saida.mp3>");
  process.exit(1);
}
const voz = JSON.parse(readFileSync(new URL("./vozes.json", import.meta.url))).arthur;
const form = new FormData();
form.append("audio", new Blob([readFileSync(entrada)], { type: "audio/mpeg" }), "entrada.mp3");
form.append("model_id", "eleven_multilingual_sts_v2");
form.append("voice_settings", JSON.stringify({ stability: 0.4, similarity_boost: 0.9 }));
form.append("remove_background_noise", "false");
const headers = {};
if (process.env.ELEVENLABS_API_KEY) headers["xi-api-key"] = process.env.ELEVENLABS_API_KEY;
const resp = await fetch(`https://api.elevenlabs.io/v1/speech-to-speech/${voz.id}?output_format=mp3_44100_128`, { method: "POST", headers, body: form });
if (!resp.ok) {
  console.error(`Erro ${resp.status}: ${await resp.text()}`);
  process.exit(1);
}
writeFileSync(saida, Buffer.from(await resp.arrayBuffer()));
console.log(`ok: ${saida}`);
