import {criarVideo} from "./VideoGen";
import {BASE_LEVI, OPCOES_LEVI, QUADROS_LEVI_IG} from "./cenasLevi";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_levistrauss.json";
import vozTT from "./data/anonima_levistrauss_tt.json";

// Levi Strauss / Levi's, versão 3 (modelo novo do Instagram, 12/12/2026): hook direto na aposta, categoria
// escondida (nunca "calça", "jeans", "roupa" ou "moda"), sem as 3 opções no Instagram.
// total = último fim da voz base (52,4 s) + 0,5 + 0,3 + 3 (card) = 56,2 -> 56,5 s.
export const FPS_LEVI = 30;
export const TOTAL_LEVI = 56.5 * FPS_LEVI;

const PALAVRAS = [6, 7, 5, 15, 18, 6, 6, 6, 12, 11, 7, 4, 13, 11, 12];
const DESTAQUE = [
	["ninguém", "queria"],
	["usada", "história"],
	["califórnia"],
	["24", "anos"],
	["cheio", "demais"],
	["sem", "comprador"],
	["garimpeiro"],
	["rasgou"],
	["cheios", "de", "ouro"],
	["costureiro", "duvidou"],
	["ninguém", "vai", "querer"],
	["não", "ligou"],
	["mundo", "inteiro"],
	["todos", "os", "dias"],
	["seis", "bilhões", "de", "dólares"],
];

export const AnonimaLevi = criarVideo({
	voz,
	mp3: "voz/anonima_levistrauss.mp3",
	quadros: QUADROS_LEVI_IG,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 56.5,
	card: 3,
});

// TikTok, Parte 1: o MESMO vídeo, com o final trocado (opções A/B/C + "A resposta está na Parte 2") e card até 62 s.
// último fim da voz _tt (53,98 s) + 0,5 + 0,3 = 54,78 -> card = 62 - 54,78 = 7,22, arredondado para baixo = 7 s.
export const AnonimaLeviTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_levistrauss_tt.mp3",
	quadros: comCtaOpcoes(BASE_LEVI, OPCOES_LEVI, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 7,
});
