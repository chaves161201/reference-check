import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_GATORADE_P2} from "./cenasGatoradeP2";
import voz from "./data/parte2_gatorade.json";

export const FPS_GATORADE_P2 = FPS_GEN;
export const TOTAL_GATORADE_P2 = TOTAL_GEN;

export const Parte2Gatorade = criarVideo({
	voz,
	mp3: "voz/parte2_gatorade.mp3",
	quadros: QUADROS_GATORADE_P2,
	palavrasPorFrase: [12, 3, 24, 10, 22, 15, 6, 18, 4, 23, 9],
	destaque: [
		["parte", "2"],
		["gatorade"],
		["universidade", "flórida"],
		["gators", "cobaia"],
		["tonturas", "câimbras"],
		["miami", "herald"],
		["nome"],
		["lemonade"],
		["gatorade"],
		["suor"],
		["salva", "comenta"],
	],
});
