import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_BARBIE_P2} from "./cenasBarbieP2";
import voz from "./data/parte2_barbie.json";

export const FPS_BARBIE_P2 = FPS_GEN;
export const TOTAL_BARBIE_P2 = TOTAL_GEN;

export const Parte2Barbie = criarVideo({
	voz,
	mp3: "voz/parte2_barbie.mp3",
	quadros: QUADROS_BARBIE_P2,
	palavrasPorFrase: [20, 5, 19, 20, 16, 14, 12, 16, 15, 9],
	destaque: [
		["parte", "2"],
		["barbie"],
		["ruth", "handler"],
		["suíça", "lili"],
		["referência"],
		["elliot", "mattel"],
		["nova", "york"],
		["dior", "versace"],
		["observação", "vendido"],
		["salva", "comenta"],
	],
});
