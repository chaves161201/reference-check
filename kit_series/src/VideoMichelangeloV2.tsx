import {criarVideo} from "./VideoGen";
import {comCtaOpcoes} from "./cenasKit";
import {BASE_MICHELANGELO_V2, OPCOES_MICHELANGELO, ARTISTA} from "./cenasMichelangeloV2";
import voz from "./data/anonima_michelangelo.json";
import vozTT from "./data/anonima_michelangelo_tt.json";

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

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
// Narração (_tt) termina em 56,5 s; card = 62 - (56,5 + 0,5 + 0,3) = 4,7 -> 4,5 s.
export const AnonimaMichelangeloV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_michelangelo_tt.mp3",
	quadros: comCtaOpcoes(BASE_MICHELANGELO_V2, OPCOES_MICHELANGELO, "parte2", {camisaCor: ARTISTA.roupa, peleCor: ARTISTA.pele, cabeloCor: ARTISTA.cabelo}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 4.5,
});
