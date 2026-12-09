import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_EP18} from "./cenasEp18";
import {comCtaParte2} from "./cenasKit";
import {COR} from "./base";
import vozTT from "./data/anonima_ep18_tt.json";

export const FPS_EP18_TT = FPS_GEN;
export const TOTAL_EP18_TT = TOTAL_GEN;

// Versão TikTok da Parte 1 (Häagen-Dazs): só troca o CTA final (aponta para a Parte 2). Voz: scripts/cta_tiktok.mjs.
export const AnonimaEp18TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_ep18_tt.mp3",
	quadros: comCtaParte2(QUADROS_EP18, {camisaCor: COR.coral}),
	palavrasPorFrase: [7, 15, 11, 6, 4, 12, 17, 9, 3, 15, 6, 13, 12, 22, 7, 6],
	destaque: [
		["dessa", "empresa"],
		["altíssima"],
		["ninguém", "ligava"],
		["não", "era"],
		["origem"],
		["dinamarquês"],
		["dinamarquês"],
		["mudar", "cabeça"],
		["contrário"],
		["escandinava"],
		["nada"],
		["exatamente"],
		["1961"],
		["premium", "50", "países"],
		["comenta", "empresa"],
		["parte", "2"],
	],
});
