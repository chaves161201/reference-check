import {criarVideo} from "./VideoGen";
import {comCtaOpcoes} from "./cenasKit";
import {BASE_PRADA_V2, OPCOES_PRADA, HERDEIRA} from "./cenasPradaV2";
import voz from "./data/anonima_prada.json";
import vozTT from "./data/anonima_prada_tt.json";

// Prada (história 16), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. Narração termina em 55,449 s; total = 55,449 + 0,5 + 0,3 + 3 (card) = 59,25 -> 59,5 s.
export const FPS_PRADA = 30;
export const TOTAL_PRADA = 59.5 * FPS_PRADA;

const PALAVRAS = [7, 10, 14, 13, 13, 13, 14, 10, 11, 12, 11, 10, 13, 13];
const DESTAQUE = [
	["próprio", "negócio"],
	["quebrando", "toda", "regra"],
	["itália"],
	["em", "crise"],
	["mais", "fortes"],
	["maior", "fraqueza", "dela"],
	["perguntar"],
	["material"],
	["tecido", "estranho"],
	["paraquedas", "militares"],
	["peças", "inéditas"],
	["poucos", "acreditavam"],
	["decolou"],
	["marcas", "mais", "cobiçadas"],
];

export const AnonimaPradaV2 = criarVideo({
	voz,
	mp3: "voz/anonima_prada.mp3",
	quadros: BASE_PRADA_V2,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 59.5,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
// card = 62 - (último fim da voz _tt, 56,5 s + 0,5 + 0,3) = 4,7 -> 4,5 s.
export const AnonimaPradaV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_prada_tt.mp3",
	quadros: comCtaOpcoes(BASE_PRADA_V2, OPCOES_PRADA, "parte2", {camisaCor: HERDEIRA.roupa, peleCor: HERDEIRA.pele, cabeloCor: HERDEIRA.cabelo}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 4.5,
});
