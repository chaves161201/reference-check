import {criarVideo} from "./VideoGen";
import {QUADROS_STARBUCKSORIGEM_P2} from "./cenasStarbucksOrigemP2";
import voz from "./data/parte2_starbucksorigem.json";

export const Parte2StarbucksOrigem = criarVideo({
	voz,
	mp3: "voz/parte2_starbucksorigem.mp3",
	quadros: QUADROS_STARBUCKSORIGEM_P2,
	palavrasPorFrase: [14, 18, 5, 14, 9, 14, 12, 11, 12, 9, 17, 16, 9],
	destaque: [
		["parte", "2"],
		["jerry", "baldwin", "gordon", "bowker", "zev", "siegl"],
		["negócio"],
		["vancouver", "canadá"],
		["café", "ruim"],
		["1350", "dólares"],
		["moby", "dick"],
		["mar"],
		["starbucks", "coffee", "tea", "and", "spice"],
		["quatro", "lojas"],
		["visão"],
		["visão"],
		["salva", "comenta"],
	],
});
