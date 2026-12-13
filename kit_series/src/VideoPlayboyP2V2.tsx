import {criarVideo} from "./VideoGen";
import {QUADROS_PLAYBOY_P2V2} from "./cenasPlayboyP2V2";
import voz from "./data/parte2_playboy.json";

// Parte 2 (TikTok) | Hugh Hefner / Playboy.
export const FPS_PLAYBOY_P2V2 = 30;
export const TOTAL_PLAYBOY_P2V2 = 62 * 30;

export const Parte2PlayboyV2 = criarVideo({
	voz,
	mp3: "voz/parte2_playboy.mp3",
	quadros: QUADROS_PLAYBOY_P2V2,
	palavrasPorFrase: [14, 7, 12, 11, 8, 8, 10, 9, 4, 17, 9, 15, 14, 9],
	destaque: [
		["parte", "2"],
		["playboy"],
		["children's", "activities"],
		["stag", "party"],
		["top", "hat", "bachelor", "gentlemen"],
		["playboy"],
		["fábrica", "carros"],
		["não", "mais", "faliu"],
		["aceitou", "mesmo", "assim"],
		["marilyn", "monroe"],
		["frase"],
		["estilo", "vida"],
		["impérios", "editoriais"],
		["salva"],
	],
	total: 62,
	card: 4.5,
});
