import {criarVideo} from "./VideoGen";
import {comCtaOpcoes} from "./cenasKit";
import {BASE_MASP_V2, OPCOES_MASP, HOMEM} from "./cenasMaspV2";
import voz from "./data/anonima_masp.json";
import vozTT from "./data/anonima_masp_tt.json";

// MASP (história 127), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. Narração termina em 53,731 s; total = 53,731 + 0,5 + 0,3 + 3 (card)
// = 57,531 -> 58 s.
export const FPS_MASP = 30;
export const TOTAL_MASP = 58 * FPS_MASP;

const PALAVRAS = [10, 12, 11, 14, 10, 9, 9, 5, 11, 8, 16, 15, 14, 6];
const DESTAQUE = [
	["destruída", "pela", "guerra"],
	["táxi"],
	["carroça"],
	["plano", "marshall"],
	["loucura"],
	["heranças", "valiosas"],
	["preço", "de", "banana"],
	["loucura"],
	["doações"],
	["peça", "após"],
	["14", "mil", "dólares"],
	["pirata"],
	["mais", "importante", "do", "tipo"],
	["11", "mil", "peças"],
];

export const AnonimaMaspV2 = criarVideo({
	voz,
	mp3: "voz/anonima_masp.mp3",
	quadros: BASE_MASP_V2,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
// card = 62 - (último fim da voz _tt, 55,052 s + 0,5 + 0,3) = 6,15 -> 6,0 s.
export const AnonimaMaspV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_masp_tt.mp3",
	quadros: comCtaOpcoes(BASE_MASP_V2, OPCOES_MASP, "parte2", {camisaCor: HOMEM.roupa, peleCor: HOMEM.pele, cabeloCor: HOMEM.cabelo}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 6,
});
