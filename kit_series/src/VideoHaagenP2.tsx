import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_HAAGEN_P2} from "./cenasHaagenP2";
import voz from "./data/parte2_haagen.json";

export const FPS_HAAGEN_P2 = FPS_GEN;
export const TOTAL_HAAGEN_P2 = TOTAL_GEN;

export const Parte2Haagen = criarVideo({
	voz,
	mp3: "voz/parte2_haagen.mp3",
	quadros: QUADROS_HAAGEN_P2,
	palavrasPorFrase: [12, 3, 15, 11, 14, 10, 14, 15, 22, 11, 10, 9],
	destaque: [
		["parte", "2"],
		["häagen-dazs"],
		["reuben", "mattus"],
		["origem", "americana"],
		["interesse"],
		["aproveitou"],
		["nada"],
		["procedência"],
		["havaianas", "antarctica"],
		["freezer"],
		["percepção", "realidade"],
		["salva", "comenta"],
	],
});
