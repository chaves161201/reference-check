import {criarVideo} from "./VideoGen";
import {BASE_ESCADA_BOTICARIO} from "./cenasEscadaBoticario";
import voz from "./data/escada_boticario.json";

// Escada, O Boticário (teste 15/12/2026). total = último fim (77,28 s) + 0,5 + 0,3 + 3 (card) = 81,08 -> 81,5 s.
export const FPS_ESCADA = 30;
export const TOTAL_ESCADA = 81.5 * FPS_ESCADA;

export const EscadaBoticario = criarVideo({
	voz,
	mp3: "voz/escada_boticario.mp3",
	quadros: BASE_ESCADA_BOTICARIO,
	palavrasPorFrase: [13, 17, 17, 17, 7, 20, 15, 8, 19, 12, 15, 19, 6, 18, 8, 14, 7, 7],
	destaque: [
		["40", "bilhões"], ["qual", "empresa"], ["1970"], ["ladeira"], ["ninguém", "quer"], ["esperam"], ["vitrine"], ["vende"], ["aeroporto"], ["perfume"],
		["país", "inteiro"], ["brasil"], ["voa"], ["franquia"], ["2.400", "lojas"], ["38", "bilhões"], ["ninguém", "queria"], ["boticário"],
	],
	total: 81.5,
	card: 3,
});
