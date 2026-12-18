import {criarVideo} from "./VideoGen";
import {QUADROS_LIQUIDPAPER_P2V2} from "./cenasLiquidPaperP2V2";
import voz from "./data/parte2_liquidpaper.json";

export const Parte2LiquidPaperV2 = criarVideo({
	voz,
	mp3: "voz/parte2_liquidpaper.mp3",
	quadros: QUADROS_LIQUIDPAPER_P2V2,
	palavrasPorFrase: [2, 16, 4, 13, 15, 17, 14, 23, 10, 18, 16, 9],
	destaque: [
		["parte", "2"],
		["esconder"],
		["liquid", "paper"],
		["bette", "graham"],
		["sozinha"],
		["enxergou"],
		["mistake", "out", "company"],
		["manual"],
		["secretárias"],
		["gillette"],
		["trabalho"],
		["salva", "comenta"],
	],
});
