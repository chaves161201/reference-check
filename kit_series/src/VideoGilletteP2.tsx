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
	// Quadro 1 ("Recap") cobre 2 frases da voz ("Parte 2." + "Lembra..."): por isso as contagens
	// de palavras são somadas num único item (2+10=12) para bater 1:1 com os quadros (regra do
	// criarVideo: um item de palavrasPorFrase/destaque por quadro falado, na mesma ordem).
	palavrasPorFrase: [12, 13, 10, 16, 8, 15, 12, 18, 19, 14, 9, 9],
	destaque: [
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
