import {criarVideo} from "./VideoGen";
import {QUADROS_SADIA_P2V2} from "./cenasSadiaP2V2";
import voz from "./data/parte2_sadia_transbrasil.json";

// Parte 2 (TikTok) | Sadia/Transbrasil. Último fim do json: 55,727 s.
export const Parte2SadiaV2 = criarVideo({
	voz,
	mp3: "voz/parte2_sadia_transbrasil.mp3",
	quadros: QUADROS_SADIA_P2V2,
	palavrasPorFrase: [10, 13, 14, 19, 6, 8, 11, 9, 10, 12, 13, 21, 9],
	destaque: [
		["céu"],
		["sadia", "transbrasil"],
		["omar", "fontana"],
		["pelo", "ar"],
		["funcionou"],
		["panair"],
		["sadia", "transportes", "aéreos"],
		["lar"],
		["1972", "transbrasil"],
		["juscelino", "kubitschek"],
		["miami", "amsterdã"],
		["carne"],
		["salva", "comenta"],
	],
});
