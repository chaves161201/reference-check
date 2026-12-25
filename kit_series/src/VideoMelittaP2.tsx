import {criarVideo} from "./VideoGen";
import {QUADROS_MELITTA_P2} from "./cenasMelittaP2";
import voz from "./data/parte2_melitta.json";

export const Parte2Melitta = criarVideo({
	voz,
	mp3: "voz/parte2_melitta.mp3",
	quadros: QUADROS_MELITTA_P2,
	palavrasPorFrase: [21, 3, 11, 16, 19, 16, 16, 15, 13, 16, 9],
	destaque: [
		["panela"],
		["melitta"],
		["bentz"],
		["hoje", "fraco"],
["mata-borrão"],
		["próprio", "nome"],
		["2", "bilhões", "149", "milhões"],
		["18"],
		["5", "mil", "500", "funcionários"],
		["maiores"],
		["salva", "comenta"],
	],
});
