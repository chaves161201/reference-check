import {criarVideo} from "./VideoGen";
import {QUADROS_BARBIE_P2V2} from "./cenasBarbieP2V2";
import voz from "./data/parte2_barbie_v2.json";

export const Parte2BarbieV2 = criarVideo({
	voz,
	mp3: "voz/parte2_barbie_v2.mp3",
	quadros: QUADROS_BARBIE_P2V2,
	palavrasPorFrase: [13, 13, 8, 11, 18, 13, 10, 12, 12, 11, 15, 11, 9],
	destaque: [
		["parte", "2"],
		["ruth", "handler", "barbie"],
		["apelido", "bárbara"],
		["elliot", "arquivou"],
		["1956", "suíça", "lili"],
		["possível"],
		["lili", "referência"],
		["1959", "nova", "york"],
		["mattel"],
		["1", "bilhão"],
		["yves", "saint-laurent", "dior"],
		["prestou", "atenção"],
		["salva", "comenta"],
	],
});
