import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_BARBIE, MAE} from "./cenasBarbie";
import voz from "./data/anonima_barbie.json";

export const FPS_BARBIE = FPS_GEN;
export const TOTAL_BARBIE = TOTAL_GEN;

export const AnonimaBarbie = criarVideo({
	voz,
	mp3: "voz/anonima_barbie.mp3",
	quadros: QUADROS_BARBIE,
	palavrasPorFrase: [7, 19, 15, 16, 13, 12, 21, 4, 14, 21, 11, 9],
	destaque: [
		["dessa", "empresa"],
		["10", "anos"],
		["recortar", "revistas"],
		["futuro"],
		["boneca", "adulta"],
		["caro", "engavetou"],
		["europa", "vitrine"],
		["referência"],
		["1959"],
		["gigante"],
		["1", "bilhão"],
		["comenta"],
	],
});

// Versão TikTok da Parte 1: só troca o CTA final (aponta para a Parte 2). Voz gerada por scripts/cta_tiktok.mjs.
import {comCtaParte2} from "./cenasKit";
import vozTT from "./data/anonima_barbie_tt.json";

export const AnonimaBarbieTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_barbie_tt.mp3",
	quadros: comCtaParte2(QUADROS_BARBIE, {camisaCor: MAE.camisaCor}),
	palavrasPorFrase: [7, 19, 15, 16, 13, 12, 21, 4, 14, 21, 11, 7, 6],
	destaque: [
		["dessa", "empresa"],
		["10", "anos"],
		["recortar", "revistas"],
		["futuro"],
		["boneca", "adulta"],
		["caro", "engavetou"],
		["europa", "vitrine"],
		["referência"],
		["1959"],
		["gigante"],
		["1", "bilhão"],
		["comenta", "empresa"],
		["parte", "2"],
	],
});
