import {criarVideo} from "./VideoGen";
import {BASE_MICHELANGELO_V2} from "./cenasMichelangeloV2";
import voz from "./data/anonima_michelangelo.json";

// Michelangelo / Capela Sistina (história 128), Instagram, modelo novo (12/12/2026): hook direto
// na aposta, categoria escondida, sem as 3 opções. Narração termina em 55,403 s; total = 55,403 +
// 0,5 + 0,3 + 3 (card) = 59,203 -> 59,5 s.
export const FPS_MICHELANGELO = 30;
export const TOTAL_MICHELANGELO = 59.5 * FPS_MICHELANGELO;

const PALAVRAS = [7, 7, 10, 13, 15, 8, 5, 19, 4, 7, 6, 11, 11, 11, 18];
const DESTAQUE = [
	["tornaria", "imortal"],
	["odiava", "trabalho"],
	["planeta"],
	["diferente", "trabalho"],
	["grandioso"],
	["cancelar", "tudo"],
	["compensação"],
	["armadilha"],
	["ofenderia", "mandava"],
	["mediano"],
	["mergulhou", "cabeça"],
	["quatro", "anos"],
	["mundo"],
	["6", "milhões"],
	["exausto"],
];

export const AnonimaMichelangeloV2 = criarVideo({
	voz,
	mp3: "voz/anonima_michelangelo.mp3",
	quadros: BASE_MICHELANGELO_V2,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 59.5,
	card: 3,
});

export {PALAVRAS, DESTAQUE};
