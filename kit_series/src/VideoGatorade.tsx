import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_GATORADE} from "./cenasGatorade";
import voz from "./data/anonima_gatorade.json";

export const FPS_GATORADE = FPS_GEN;
export const TOTAL_GATORADE = TOTAL_GEN;

export const AnonimaGatorade = criarVideo({
	voz,
	mp3: "voz/anonima_gatorade.mp3",
	quadros: QUADROS_GATORADE,
	palavrasPorFrase: [7, 16, 9, 8, 13, 16, 19, 10, 18, 14, 10, 9],
	destaque: [
		["dessa", "empresa"],
		["20", "atletas", "calor"],
		["25", "hospitalizados"],
		["cólicas"],
		["suor", "balde"],
		["sódio", "potássio", "magnésio"],
		["horrível", "larva"],
		["açúcar", "limões"],
		["1966", "61", "perdeu"],
		["nome", "mistura"],
		["líder", "mundial"],
		["comenta"],
	],
});
