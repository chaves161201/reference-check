// Uso: node scripts/stills_multi.mjs <Composicao> <pastaSaida> <escala> <seg1,seg2,...>
import {bundle} from "@remotion/bundler";
import {renderStill, selectComposition} from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
const [comp, out, escala, segs] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve("src/index.ts")});
const c = await selectComposition({serveUrl, id: comp, browserExecutable: "/opt/pw-browsers/chromium"});
for (const s of segs.split(",")) {
	const frame = Math.min(c.durationInFrames - 1, Math.round(parseFloat(s) * c.fps));
	await renderStill({composition: c, serveUrl, frame, scale: parseFloat(escala), output: path.join(out, `s${String(s).replace(".", "_")}.png`), browserExecutable: "/opt/pw-browsers/chromium"});
}
console.log("ok");
