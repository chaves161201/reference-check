import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_ITUNES_P2} from "./cenasItunesP2";
import voz from "./data/parte2_itunes.json";

export const FPS_ITUNES_P2 = FPS_GEN;
export const TOTAL_ITUNES_P2 = TOTAL_GEN;

export const Parte2Itunes = criarVideo({
	voz,
	mp3: "voz/parte2_itunes.mp3",
	quadros: QUADROS_ITUNES_P2,
	palavrasPorFrase: [2, 13, 16, 20, 14, 17, 19, 20, 20, 15, 9],
	destaque: [
		["parte", "2"],
		["indústria", "conseguiu"],
		["apple", "jobs"],
		["gravadoras", "recusar"],
		["visão", "fora"],
		["6", "bilhões"],
		["600", "dólares"],
		["170", "milhões"],
		["marshall", "mcluhan"],
		["resolve", "setor"],
		["salva", "comenta"],
	],
});
