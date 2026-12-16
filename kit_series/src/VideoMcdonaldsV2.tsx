import {criarVideo} from "./VideoGen";
import {BASE_MCDONALDS_V2} from "./cenasMcdonaldsV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_mcdonalds.json";
import vozTT from "./data/anonima_mcdonalds_tt.json";

// Anônima | história 51 (McDonald's / Ronald McDonald). Instagram, modelo novo (12/12/2026): hook direto na
// aposta, categoria escondida, sem as 3 opções. TikTok Parte 1: mesmas cenas e voz, final trocado (opções + Parte 2).

export const FPS_MCDONALDS_V2 = 30;
export const TOTAL_MCDONALDS_V2 = 57.5 * FPS_MCDONALDS_V2;

export const AnonimaMcdonaldsV2 = criarVideo({
	voz,
	mp3: "voz/anonima_mcdonalds.mp3",
	quadros: BASE_MCDONALDS_V2,
	palavrasPorFrase: [5, 16, 14, 11, 16, 8, 15, 11, 14, 20, 16, 18, 9],
	destaque: [
		["nome"],
		["mais", "famoso"],
		["1963", "washington"],
		["palhaço"],
		["corriam"],
		["cancelou"],
		["temia", "perder"],
		["recontratar"],
		["outro", "nome"],
		["25", "anos"],
		["todos", "os", "países"],
		["mais", "reconhecido"],
		["comenta"],
	],
	total: 57.5,
	card: 3,
});

export const OPCOES_MCDONALDS: [string, string, string] = ["Burger King", "McDonald's", "Bob's"];

export const AnonimaMcdonaldsV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_mcdonalds_tt.mp3",
	quadros: comCtaOpcoes(BASE_MCDONALDS_V2, OPCOES_MCDONALDS, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [5, 16, 14, 11, 16, 8, 15, 11, 14, 20, 16, 18, 5, 6],
	destaque: [
		["nome"],
		["mais", "famoso"],
		["1963", "washington"],
		["palhaço"],
		["corriam"],
		["cancelou"],
		["temia", "perder"],
		["recontratar"],
		["outro", "nome"],
		["25", "anos"],
		["todos", "os", "países"],
		["mais", "reconhecido"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 6,
});
