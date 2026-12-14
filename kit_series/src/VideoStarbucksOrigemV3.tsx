import {criarVideo} from "./VideoGen";
import {BASE_STARBUCKSORIGEM_V3, OPCOES_STARBUCKSORIGEM_V3} from "./cenasStarbucksOrigemV3";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_starbucksorigem.json";
import vozTT from "./data/anonima_starbucksorigem_tt.json";

// Starbucks (os três fundadores), versão 3 (14/12/2026, Instagram): hook direto na aposta, categoria escondida
// (nunca "café"/"chá"/"Seattle"), sem as 3 opções. total = último fim (54,06 s) + 0,5 + 0,3 + 3 (card) = 57,86 -> 58 s.
export const FPS_STARBUCKSORIGEM_V3 = 30;
export const TOTAL_STARBUCKSORIGEM_V3 = 58 * FPS_STARBUCKSORIGEM_V3;

const PALAVRAS = [5, 9, 16, 14, 14, 13, 14, 15, 10, 14, 16, 10];
const DESTAQUE = [
	["point"],
	["negócio"],
	["1960"],
	["três", "horas"],
	["sem", "esperar"],
	["melhor"],
	["ponto", "simples"],
	["marinheiro"],
	["1971"],
	["dez", "anos"],
	["outra", "história"],
	["41", "mil"],
];

export const AnonimaStarbucksOrigemV3 = criarVideo({
	voz,
	mp3: "voz/anonima_starbucksorigem.mp3",
	quadros: BASE_STARBUCKSORIGEM_V3,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
export const AnonimaStarbucksOrigemV3TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_starbucksorigem_tt.mp3",
	quadros: comCtaOpcoes(BASE_STARBUCKSORIGEM_V3, OPCOES_STARBUCKSORIGEM_V3, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 5.5,
});
