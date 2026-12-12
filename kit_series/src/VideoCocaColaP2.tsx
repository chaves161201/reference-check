import {criarVideo} from "./VideoGen";
import {QUADROS_COCACOLA_P2} from "./cenasCocaColaP2";
import voz from "./data/parte2_cocacola.json";

export const Parte2CocaCola = criarVideo({
	voz,
	mp3: "voz/parte2_cocacola.mp3",
	quadros: QUADROS_COCACOLA_P2,
	palavrasPorFrase: [12, 3, 16, 10, 13, 12, 19, 16, 16, 19, 11, 9],
	destaque: [
		["parte", "2"],
		["coca-cola"],
		["153", "cadler"],
		["escuro"],
		["difícil", "confundia"],
		["root", "glass"],
		["plantas"],
		["cacau"],
		["coca-cola"],
		["warhol", "moma"],
		["erro", "mundo"],
		["salva", "comenta"],
	],
});
