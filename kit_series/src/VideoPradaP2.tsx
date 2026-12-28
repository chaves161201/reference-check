import {criarVideo} from "./VideoGen";
import {QUADROS_PRADA_P2V2} from "./cenasPradaP2V2";
import voz from "./data/parte2_prada.json";

// Parte 2 (TikTok) | Prada (história 16). Voz ajustada (fator 0,9535) para terminar em 56,5 s;
// card = 62 - (56,5 + 0,5 + 0,3) = 4,7 -> 4,5 s (padrão).
export const Parte2Prada = criarVideo({
	voz,
	mp3: "voz/parte2_prada.mp3",
	quadros: QUADROS_PRADA_P2V2,
	palavrasPorFrase: [13, 11, 14, 16, 15, 12, 12, 10, 11, 11, 9, 13, 14, 10, 9],
	destaque: [
		["material", "errado"],
		["miuccia", "prada"],
		["sobrenome", "da", "própria", "família"],
		["milão"],
		["gucci", "e", "a", "hermès"],
		["brasil", "e", "no", "mundo"],
		["pergunta"],
		["couro"],
		["italianos"],
		["mochilas", "e", "bolsas"],
		["simples", "demais"],
		["oposto", "dele"],
		["sinônimo", "de", "luxo"],
		["vantagem", "competitiva"],
		["salva", "comenta"],
	],
});
