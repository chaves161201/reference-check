import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_LOCALIZA_P2} from "./cenasLocalizaP2";
import voz from "./data/parte2_localiza.json";

export const FPS_LOCALIZA_P2 = FPS_GEN;
export const TOTAL_LOCALIZA_P2 = TOTAL_GEN;

export const Parte2Localiza = criarVideo({
	voz,
	mp3: "voz/parte2_localiza.mp3",
	quadros: QUADROS_LOCALIZA_P2,
	palavrasPorFrase: [2, 20, 6, 19, 15, 14, 13, 19, 20, 14, 9],
	destaque: [
		["parte", "2"],
		["negócio"],
		["localiza"],
		["salim", "mattar"],
		["raro"],
		["documento"],
		["1973", "fuscas"],
		["8", "18"],
		["sofá", "plantão"],
		["crescer"],
		["salva", "comenta"],
	],
});
