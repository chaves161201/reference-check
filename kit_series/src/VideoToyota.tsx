import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_TOYOTA} from "./cenasToyota";
import voz from "./data/anonima_toyota.json";

export const FPS_TOYOTA = FPS_GEN;
export const TOTAL_TOYOTA = TOTAL_GEN;

export const AnonimaToyota = criarVideo({
	voz,
	mp3: "voz/anonima_toyota.mp3",
	quadros: QUADROS_TOYOTA,
	palavrasPorFrase: [7, 15, 12, 4, 14, 3, 17, 11, 29, 9, 17, 9],
	destaque: [
		["dessa", "empresa"],
		["1959", "taxistas"],
		["tremia", "óleo"],
		["chacota"],
		["abandonar"],
		["discordou"],
		["excepcional"],
		["autópsia"],
		["confiança"],
		["novos", "modelos"],
		["1967", "38", "mil"],
		["comenta"],
	],
});

// Versão TikTok da Parte 1: só troca o CTA final (aponta para a Parte 2). Voz gerada por scripts/cta_tiktok.mjs.
import {comCtaParte2} from "./cenasKit";
import vozTT from "./data/anonima_toyota_tt.json";
import {COR} from "./base";

export const AnonimaToyotaTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_toyota_tt.mp3",
	quadros: comCtaParte2(QUADROS_TOYOTA, {camisaCor: COR.coral}),
	palavrasPorFrase: [7, 15, 12, 4, 14, 3, 17, 11, 29, 9, 17, 7, 6],
	destaque: [
		["dessa", "empresa"],
		["1959", "taxistas"],
		["tremia", "óleo"],
		["chacota"],
		["abandonar"],
		["discordou"],
		["excepcional"],
		["autópsia"],
		["confiança"],
		["novos", "modelos"],
		["1967", "38", "mil"],
		["comenta", "empresa"],
		["parte", "2"],
	],
});
