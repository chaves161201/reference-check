import {criarVideo} from "./VideoGen";
import {comCtaOpcoes} from "./cenasKit";
import {BASE_MONOPOLY_V2, OPCOES_MONOPOLY, ENGENHEIRO} from "./cenasMonopolyV2";
import voz from "./data/anonima_monopoly.json";
import vozTT from "./data/anonima_monopoly_tt.json";

// Monopoly (história 02), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. Voz ajustada (fator 0,9408) para 54,0 s; total = 54,0 + 0,5 + 0,3 + 3 (card) = 57,8 -> 58 s.
export const FPS_MONOPOLY = 30;
export const TOTAL_MONOPOLY = 58 * FPS_MONOPOLY;

const PALAVRAS = [6, 13, 12, 16, 9, 13, 9, 10, 16, 7, 15, 12];
const DESTAQUE = [
	["52", "vezes"],
	["crise", "econômica"],
	["ocupar", "cabeça"],
	["editora", "do", "ramo"],
	["52", "motivos"],
	["5.000", "cópias"],
	["loja", "por", "loja"],
	["sucesso", "foi", "imediato"],
	["comprou", "o", "jogo"],
	["milionário"],
	["500", "milhões"],
	["1", "bilhão"],
];

export const AnonimaMonopolyV2 = criarVideo({
	voz,
	mp3: "voz/anonima_monopoly.mp3",
	quadros: BASE_MONOPOLY_V2,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
export const AnonimaMonopolyV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_monopoly_tt.mp3",
	quadros: comCtaOpcoes(BASE_MONOPOLY_V2, OPCOES_MONOPOLY, "parte2", {camisaCor: ENGENHEIRO.roupa, peleCor: ENGENHEIRO.pele, cabeloCor: ENGENHEIRO.cabelo}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 6,
});
