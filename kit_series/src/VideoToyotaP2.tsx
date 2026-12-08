import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_TOYOTA_P2} from "./cenasToyotaP2";
import voz from "./data/parte2_toyota.json";

export const FPS_TOYOTA_P2 = FPS_GEN;
export const TOTAL_TOYOTA_P2 = TOTAL_GEN;

export const Parte2Toyota = criarVideo({
	voz,
	mp3: "voz/parte2_toyota.mp3",
	quadros: QUADROS_TOYOTA_P2,
	palavrasPorFrase: [13, 10, 7, 23, 15, 18, 3, 17, 17, 22, 9],
	destaque: [
		["parte", "2"],
		["toyota", "crown"],
		["guerra"],
		["segundo", "carro"],
		["japão", "devastado"],
		["abandonar"],
		["discordou"],
		["humilhados"],
		["corolla", "celica"],
		["globalização"],
		["salva", "comenta"],
	],
});
