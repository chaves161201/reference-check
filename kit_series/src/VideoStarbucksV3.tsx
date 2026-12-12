import {criarVideo} from "./VideoGen";
import {BASE_STARBUCKS_V3} from "./cenasStarbucksV3";
import voz from "./data/anonima_starbucks_v3.json";

// Starbucks, versão 3 (12/12/2026, Instagram): hook direto na aposta, categoria escondida, sem as 3 opções.
// total = último fim (53,31 s) + 0,5 + 0,3 + 3 = 57,1 -> 57,5 s.
export const FPS_STARBUCKS_V3 = 30;
export const TOTAL_STARBUCKS_V3 = 57.5 * FPS_STARBUCKS_V3;

export const AnonimaStarbucksV3 = criarVideo({
	voz,
	mp3: "voz/anonima_starbucks_v3.mp3",
	quadros: BASE_STARBUCKS_V3,
	palavrasPorFrase: [7, 13, 16, 11, 10, 11, 5, 16, 6, 11, 10, 6, 14, 7, 9],
	destaque: [
		["única", "noite"],
		["1980"],
		["gigante", "do", "varejo"],
		["explicar", "aquilo"],
		["arriscado"],
		["próprios", "olhos"],
		["parou"],
		["quênia", "etiópia", "sumatra", "costa", "rica"],
		["tantos", "aparelhos"],
		["preparado", "à", "mão"],
		["pedir", "demissão"],
		["pequena", "rede"],
		["15", "mil", "lojas", "43", "países"],
		["40", "mil", "lojas"],
		["comenta"],
	],
	total: 57.5,
	card: 3,
});
