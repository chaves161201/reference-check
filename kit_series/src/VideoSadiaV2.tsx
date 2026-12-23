import {criarVideo} from "./VideoGen";
import {BASE_SADIA_V2} from "./cenasSadiaV2";
import voz from "./data/anonima_sadia_transbrasil.json";

// Sadia / Transbrasil, Instagram (modelo novo, 12/12/2026): hook direto na aposta, categoria escondida, sem as 3 opções.
// total = último fim (52,941 s) + 0,5 + 0,3 + 3 = 56,74 -> 57 s.
export const FPS_SADIA_V2 = 30;
export const TOTAL_SADIA_V2 = 57 * FPS_SADIA_V2;

export const AnonimaSadiaV2 = criarVideo({
	voz,
	mp3: "voz/anonima_sadia_transbrasil.mp3",
	quadros: BASE_SADIA_V2,
	palavrasPorFrase: [7, 11, 15, 11, 16, 16, 15, 8, 13, 10, 16, 10, 9],
	destaque: [
		["companhia", "aérea"],
		["problema", "entrega"],
		["1950"],
		["estragado"],
		["dinheiro"],
		["pelo", "ar"],
		["dc-3"],
		["horas", "meia"],
		["3", "aviões"],
		["verdade"],
		["nova", "york", "londres"],
		["terceira", "maior"],
		["comenta"],
	],
	total: 57,
	card: 3,
});
