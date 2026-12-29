import {criarVideo} from "./VideoGen";
import {QUADROS_MONOPOLY_P2} from "./cenasMonopolyP2";
import voz from "./data/parte2_monopoly.json";

export const Parte2Monopoly = criarVideo({
	voz,
	mp3: "voz/parte2_monopoly.mp3",
	quadros: QUADROS_MONOPOLY_P2,
	palavrasPorFrase: [11, 15, 13, 19, 19, 9, 15, 17, 17, 10, 9],
	destaque: [
		["não", "52", "vezes"],
		["charles", "darrow"],
		["menos", "ele", "mesmo"],
		["parker", "brothers"],
		["philadelphia"],
		["não", "eram", "inventadas"],
		["costa", "leste"],
		["275", "milhões"],
		["nunca", "mais"],
		["estar", "errado"],
		["salva", "comenta"],
	],
});
