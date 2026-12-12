import {criarVideo} from "./VideoGen";
import {QUADROS_COCACOLA_P2V3} from "./cenasCocaColaP2V3";
import voz from "./data/parte2_cocacola_v3.json";

export const Parte2CocaColaV3 = criarVideo({
	voz,
	mp3: "voz/parte2_cocacola_v3.mp3",
	quadros: QUADROS_COCACOLA_P2V3,
	palavrasPorFrase: [3, 13, 13, 12, 9, 10, 21, 9, 10, 9, 9, 15, 11, 9],
	destaque: [
		["coca-cola!", "coca-cola"],
		["engano", "biblioteca"],
		["153", "pepsi-cola"],
		["asa", "cadler"],
		["inconfundível", "escuro"],
		["root", "glass"],
		["noz", "coca"],
		["assistente"],
		["cacau"],
		["coca-cola"],
		["gomos", "perfeita"],
		["warhol", "moma"],
		["engano", "mundo"],
		["salva", "comenta"],
	],
});
