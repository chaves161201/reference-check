import {criarVideo} from "./VideoGen";
import {BASE_BIC_V3, BASE_BIC_IG, OPCOES_BIC_V3} from "./cenasBicV3";
import vozIG from "./data/anonima_bic_ig.json";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_bic.json";
import vozTT from "./data/anonima_bic_tt.json";

// Bic, versão 3 (14/12/2026, Instagram): hook direto na aposta, categoria escondida (nunca "caneta"), sem as
// 3 opções. total = último fim (53,86 s) + 0,5 + 0,3 + 3 (card) = 57,66 -> 58 s.
export const FPS_BIC_V3 = 30;
export const TOTAL_BIC_V3 = 58 * FPS_BIC_V3;

const PALAVRAS = [4, 5, 10, 14, 14, 19, 16, 11, 10, 13, 13, 18];
const DESTAQUE = [
	["objeto"],
	["crédito"],
	["1937"],
	["vazava"],
	["rotativa"],
	["virada"],
	["protótipo"],
	["perseguido"],
	["argentina"],
	["2", "milhões"],
	["sobrenome"],
	["100", "bilhões"],
];

export const AnonimaBicV3 = criarVideo({
	voz,
	mp3: "voz/anonima_bic.mp3",
	quadros: BASE_BIC_V3,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
// card = 62 - (último fim da voz _tt, 55,36 s + 0,5 + 0,3) = 5,84 -> 5,5 s.
export const AnonimaBicV3TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_bic_tt.mp3",
	quadros: comCtaOpcoes(BASE_BIC_V3, OPCOES_BIC_V3, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 5.5,
});

// Instagram (versão 4, 14/12/2026): fala "caneta" e fecha no valor de mercado (ver cenasBicV3.BASE_BIC_IG).
// total = último fim (53,51 s) + 0,5 + 0,3 + 3 (card) = 57,3 -> 57,5 s.
export const FPS_BIC_IG = 30;
export const TOTAL_BIC_IG = 57.5 * FPS_BIC_IG;
export const AnonimaBicIG = criarVideo({
	voz: vozIG,
	mp3: "voz/anonima_bic_ig.mp3",
	quadros: BASE_BIC_IG,
	palavrasPorFrase: [4, 5, 10, 15, 14, 19, 16, 11, 10, 13, 13, 14, 9],
	destaque: [["caneta"], ["crédito"], ["1937"], ["vazava"], ["rotativa"], ["virada"], ["protótipo"], ["perseguido"], ["argentina"], ["2", "milhões"], ["sobrenome"], ["dois", "bilhões", "euros"], ["comenta"]],
	total: 57.5,
	card: 3,
});
