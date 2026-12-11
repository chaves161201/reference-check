import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {COR} from "./base";
import {QUADROS_VICTORIASSECRET} from "./cenasVictoriasSecret";
import voz from "./data/anonima_victoriassecret.json";

export const FPS_VICTORIASSECRET = FPS_GEN;
export const TOTAL_VICTORIASSECRET = TOTAL_GEN;

export const AnonimaVictoriasSecret = criarVideo({
	voz,
	mp3: "voz/anonima_victoriassecret.mp3",
	quadros: QUADROS_VICTORIASSECRET,
	palavrasPorFrase: [7, 12, 19, 11, 14, 16, 16, 9, 11, 14, 12, 9],
	destaque: [
		["dessa", "empresa"],
		["poder", "feminilidade"],
		["1982", "falida"],
		["homens", "mulheres"],
		["luxo", "sedução"],
		["Vivaldi", "Bach"],
		["europeu", "continente"],
		["mentira", "Unidos"],
		["7", "milhões"],
		["1", "bilhão", "800"],
		["6", "bilhões"],
		["comenta"],
	],
});

// Versão TikTok da Parte 1: só troca o CTA final (aponta para a Parte 2). Voz gerada por scripts/cta_tiktok.mjs.
import {comCtaParte2} from "./cenasKit";
import vozTT from "./data/anonima_victoriassecret_tt.json";

export const AnonimaVictoriasSecretTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_victoriassecret_tt.mp3",
	quadros: comCtaParte2(QUADROS_VICTORIASSECRET, {camisaCor: COR.coral}),
	palavrasPorFrase: [7, 12, 19, 11, 14, 16, 16, 9, 11, 14, 12, 7, 6],
	destaque: [
		["dessa", "empresa"],
		["poder", "feminilidade"],
		["1982", "falida"],
		["homens", "mulheres"],
		["luxo", "sedução"],
		["Vivaldi", "Bach"],
		["europeu", "continente"],
		["mentira", "Unidos"],
		["7", "milhões"],
		["1", "bilhão", "800"],
		["6", "bilhões"],
		["comenta", "empresa"],
		["parte", "2"],
	],
});
