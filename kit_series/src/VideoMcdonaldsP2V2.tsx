import {criarVideo} from "./VideoGen";
import {QUADROS_MCDONALDS_P2V2} from "./cenasMcdonaldsP2V2";
import voz from "./data/parte2_mcdonalds.json";

export const Parte2McdonaldsV2 = criarVideo({
	voz,
	mp3: "voz/parte2_mcdonalds.mp3",
	quadros: QUADROS_MCDONALDS_P2V2,
	palavrasPorFrase: [2, 13, 7, 14, 22, 17, 21, 23, 20, 20, 9],
	destaque: [
		["parte", "2"],
		["tv"],
		["ronald", "mcdonald"],
		["circo", "bozo"],
		["willard", "scott"],
		["outro", "nome"],
		["próprias", "lojas"],
		["todos", "os", "países"],
		["previsão", "do", "tempo"],
		["bozo"],
		["salva", "comenta"],
	],
});
