import {criarVideo} from "./VideoGen";
import {comCtaOpcoes} from "./cenasKit";
import {BASE_AVON_V2, OPCOES_AVON, MCCONNELL} from "./cenasAvonV2";
import voz from "./data/anonima_avon.json";
import vozTT from "./data/anonima_avon_tt.json";

// Avon (história 09), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. Voz ajustada (fator 0,92) para 53,507 s;
// total = 53,507 + 0,5 + 0,3 + 3 (card) = 57,307 -> 57,5 s.
export const FPS_AVON = 30;
export const TOTAL_AVON = 57.5 * FPS_AVON;

const PALAVRAS = [7, 16, 15, 14, 10, 15, 9, 14, 15, 14, 6, 11];
const DESTAQUE = [
	["vendia"],
	["de", "graça"],
	["16", "anos"],
	["raramente", "compravam"],
	["decepção"],
	["óbvio"],
	["frasco"],
	["frascos"],
	["sorriam"],
	["maiores", "setor"],
	["dezenas", "países"],
	["centenas", "milhares"],
];

export const AnonimaAvonV2 = criarVideo({
	voz,
	mp3: "voz/anonima_avon.mp3",
	quadros: BASE_AVON_V2,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 57.5,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!". Narração termina em 54,74 s;
// card = 62 - (54,74 + 0,5 + 0,3) = 6,46 -> 6 s (arredondado para baixo em 0,5 s).
export const AnonimaAvonV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_avon_tt.mp3",
	quadros: comCtaOpcoes(BASE_AVON_V2, OPCOES_AVON, "parte2", {camisaCor: MCCONNELL.roupa, peleCor: MCCONNELL.pele, cabeloCor: MCCONNELL.cabelo}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 6,
});
