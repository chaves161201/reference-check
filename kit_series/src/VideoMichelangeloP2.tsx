import {criarVideo} from "./VideoGen";
import {QUADROS_MICHELANGELO_P2V2} from "./cenasMichelangeloP2V2";
import voz from "./data/parte2_michelangelo.json";

// Parte 2 (TikTok) | Michelangelo / Capela Sistina (história 128). Narração terminou em 56,8 s (1ª
// geração com a frase nova) e foi acelerada em 1,0519x para 53,994 s (dentro de 52-56,5 s). Card
// final = 62 - (53,994 + 0,5 + 0,3) = 7,2 -> 7,0 s.
export const Parte2Michelangelo = criarVideo({
	voz,
	mp3: "voz/parte2_michelangelo.mp3",
	quadros: QUADROS_MICHELANGELO_P2V2,
	palavrasPorFrase: [17, 9, 10, 13, 10, 8, 14, 15, 9, 10, 11, 10, 7, 14, 9],
	destaque: [
		["terminar"],
		["escultores"],
		["júlio", "ii"],
		["mausoléu"],
		["enorme"],
		["cancelar", "tudo"],
		["manchasse", "imagem"],
		["vaticano"],
		["antes", "vida"],
		["sistina"],
		["6", "milhões"],
		["vaticano"],
		["novo"],
		["famoso"],
		["salva", "comenta"],
	],
	total: 62,
	card: 7,
});
