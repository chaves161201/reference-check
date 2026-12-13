import {criarVideo} from "./VideoGen";
import {BASE_PLAYBOY_V3} from "./cenasPlayboyV3";
import voz from "./data/anonima_playboy_v3.json";

// Playboy, versão 3 (13/12/2026, Instagram): hook direto, categoria escondida, sem opções.
// total = último fim (50,43 s) + 0,5 + 0,3 + 3 = 54,2 -> 54,5 s.
export const FPS_PLAYBOY_V3 = 30;
export const TOTAL_PLAYBOY_V3 = 54.5 * FPS_PLAYBOY_V3;

export const AnonimaPlayboyV3 = criarVideo({
	voz,
	mp3: "voz/anonima_playboy_v3.mp3",
	quadros: BASE_PLAYBOY_V3,
	palavrasPorFrase: [7, 11, 14, 7, 11, 12, 14, 4, 6, 10, 10, 5, 8, 10, 10, 9],
	destaque: [
		["nome"],
		["24", "horas"],
		["27"],
		["vazio"],
		["risco"],
		["quinhentos", "dólares"],
		["outra", "revista"],
		["nenhum", "convencia"],
		["novo"],
		["fábrica", "carro"],
		["falido"],
		["ficou"],
		["dezembro"],
		["69500", "54175"],
		["maiores", "revistas"],
		["comenta"],
	],
	total: 54.5,
	card: 3,
});
