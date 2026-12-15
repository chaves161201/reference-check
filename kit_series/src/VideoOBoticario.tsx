import {criarVideo} from "./VideoGen";
import {BASE_OBOTICARIO, OPCOES_OBOTICARIO} from "./cenasOBoticario";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_oboticario.json";
import vozTT from "./data/anonima_oboticario_tt.json";

// O Boticário (história 47), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. total = último fim (53,73 s) + 0,5 + 0,3 + 3 (card) = 57,53 -> 58 s.
export const FPS_OBOTICARIO = 30;
export const TOTAL_OBOTICARIO = 58 * FPS_OBOTICARIO;

export const AnonimaOBoticario = criarVideo({
	voz,
	mp3: "voz/anonima_oboticario.mp3",
	quadros: BASE_OBOTICARIO,
	palavrasPorFrase: [7, 11, 13, 12, 6, 4, 16, 14, 6, 14, 5, 8, 11, 8, 12, 9],
	destaque: [
		["péssimo"],
		["ninguém", "queria"],
		["1970"],
		["pontos", "bons"],
		["incômodo"],
		["percebeu"],
		["novo"],
		["vitrines"],
		["experimentavam"],
		["aeroporto"],
		["então"],
		["brasil", "inteiro"],
		["referência", "nacional"],
		["2.400", "lojas", "24", "países"],
		["4", "mil", "lojas", "40", "países"],
		["comenta"],
	],
	total: 58,
	card: 3,
});

const PALAVRAS = [7, 11, 13, 12, 6, 4, 16, 14, 6, 14, 5, 8, 11, 8, 12];
const DESTAQUE = [
	["péssimo"],
	["ninguém", "queria"],
	["1970"],
	["pontos", "bons"],
	["incômodo"],
	["percebeu"],
	["novo"],
	["vitrines"],
	["experimentavam"],
	["aeroporto"],
	["então"],
	["brasil", "inteiro"],
	["referência", "nacional"],
	["2.400", "lojas", "24", "países"],
	["4", "mil", "lojas", "40", "países"],
];

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
// card = 62 - (último fim da voz _tt, 55,11 s + 0,5 + 0,3) = 6,1 -> 6 s.
export const AnonimaOBoticarioTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_oboticario_tt.mp3",
	quadros: comCtaOpcoes(BASE_OBOTICARIO, OPCOES_OBOTICARIO, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 6,
});
