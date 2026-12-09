import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_HABIBS_P2} from "./cenasHabibsP2";
import voz from "./data/parte2_habibs.json";

export const FPS_HABIBS_P2 = FPS_GEN;
export const TOTAL_HABIBS_P2 = TOTAL_GEN;

export const Parte2Habibs = criarVideo({
	voz,
	mp3: "voz/parte2_habibs.mp3",
	quadros: QUADROS_HABIBS_P2,
	palavrasPorFrase: [19, 3, 13, 16, 13, 19, 15, 10, 16, 18, 9],
	destaque: [
		["parte", "2"],
		["habib's"],
		["antônio", "medicina"],
		["pastelaria", "pizzaria"],
		["rede", "nicho"],
		["cozinheiro", "árabe"],
		["25", "30"],
		["2007", "bilhão"],
		["português"],
		["querido", "vocação"],
		["salva", "comenta"],
	],
});
