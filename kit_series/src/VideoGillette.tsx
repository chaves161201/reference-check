import {criarVideo} from "./VideoGen";
import {BASE_GILLETTE, OPCOES_GILLETTE} from "./cenasGillette";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_gillette.json";
import vozTT from "./data/anonima_gillette_tt.json";

// Gillette (história 73), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. Voz desacelerada em 0,95x (AJUSTE DE DURAÇÃO) para a Parte 1 do TikTok
// caber no card entre 4,5 e 7 s. total = último fim (54,603 s) + 0,5 + 0,3 + 3 (card) = 58,4 -> 58,5 s.
export const FPS_GILLETTE = 30;
export const TOTAL_GILLETTE = 58.5 * FPS_GILLETTE;

const PALAVRAS = [8, 10, 16, 9, 13, 10, 13, 10, 8, 5, 8, 9, 12, 7, 8, 11];
const DESTAQUE = [
	["medo", "do", "futuro"],
	["garantia", "de", "verdade"],
	["sem", "parar"],
	["tampinhas", "descartáveis"],
	["joguem", "fora"],
	["cabeça"],
	["instrumento", "comum", "da", "época"],
	["difícil", "de", "manusear"],
	["cortou"],
	["irritado"],
	["bem", "melhor"],
	["decidiu", "agir"],
	["pequeno", "seguro", "e", "descartável"],
	["5", "anos"],
	["milhões", "de", "unidades"],
	["sinônimo", "do", "produto"],
];

export const AnonimaGillette = criarVideo({
	voz,
	mp3: "voz/anonima_gillette.mp3",
	quadros: BASE_GILLETTE,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58.5,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
// card = 62 - (último fim da voz _tt, 56,08 s + 0,5 + 0,3) = 5,12 -> 5 s.
export const AnonimaGilletteTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_gillette_tt.mp3",
	quadros: comCtaOpcoes(BASE_GILLETTE, OPCOES_GILLETTE, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 5,
});
