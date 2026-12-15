import {criarVideo} from "./VideoGen";
import {QUADROS_GILLETTE_P2} from "./cenasGilletteP2";
import voz from "./data/parte2_gillette.json";

// Voz desacelerada em 0,945x (AJUSTE DE DURAÇÃO) para cair no alvo de 52-56,5 s.
// card = 62 - (último fim, 54,547 s + 0,5 + 0,3) = 6,65 -> 6,5 s.
export const Parte2Gillette = criarVideo({
	voz,
	mp3: "voz/parte2_gillette.mp3",
	quadros: QUADROS_GILLETTE_P2,
	total: 62,
	card: 6.5,
	palavrasPorFrase: [2, 10, 13, 10, 16, 8, 15, 12, 18, 19, 14, 9, 9],
	destaque: [
		["parte", "2"],
		["medo", "do", "futuro"],
		["king", "camp", "gillette"],
		["william", "painter"],
		["jogue", "fora"],
		["absurda"],
		["navalha", "comum"],
		["corte"],
		["lâmina", "de", "aço"],
		["57", "bilhões"],
		["segue", "firme"],
		["milhões", "de", "pessoas"],
		["salva", "comenta"],
	],
});
