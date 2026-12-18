import {criarVideo} from "./VideoGen";
import {BASE_LIQUIDPAPER_V2} from "./cenasLiquidPaperV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_liquidpaper.json";
import vozTT from "./data/anonima_liquidpaper_tt.json";

// Anônima | história 82 (Bette Graham / Liquid Paper). Instagram, modelo novo (12/12/2026): hook direto na
// aposta, categoria escondida, sem as 3 opções. TikTok Parte 1: mesmas cenas e voz, final trocado (opções + Parte 2).

export const FPS_LIQUIDPAPER_V2 = 30;
export const TOTAL_LIQUIDPAPER_V2 = 58 * FPS_LIQUIDPAPER_V2;

export const AnonimaLiquidPaperV2 = criarVideo({
	voz,
	mp3: "voz/anonima_liquidpaper.mp3",
	quadros: BASE_LIQUIDPAPER_V2,
	palavrasPorFrase: [6, 9, 10, 13, 7, 12, 14, 8, 12, 12, 15, 12, 11, 9],
	destaque: [
		["vergonha"],
		["1950"],
		["datilografia"],
		["refazendo", "tudo"],
		["ideia", "estranha"],
		["tinta", "branca"],
		["cobriu", "erro"],
		["surpreendeu"],
		["líquido", "emprestado"],
		["sozinha", "casa"],
		["1956"],
		["alvo", "gigante"],
		["47", "milhões"],
		["comenta"],
	],
	total: 58,
	card: 3,
});

export const OPCOES_LIQUIDPAPER: [string, string, string] = ["BIC", "Liquid Paper", "Mercur"];

export const AnonimaLiquidPaperV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_liquidpaper_tt.mp3",
	quadros: comCtaOpcoes(BASE_LIQUIDPAPER_V2, OPCOES_LIQUIDPAPER, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [6, 9, 10, 13, 7, 12, 14, 8, 12, 12, 15, 12, 11, 5, 6],
	destaque: [
		["vergonha"],
		["1950"],
		["datilografia"],
		["refazendo", "tudo"],
		["ideia", "estranha"],
		["tinta", "branca"],
		["cobriu", "erro"],
		["surpreendeu"],
		["líquido", "emprestado"],
		["sozinha", "casa"],
		["1956"],
		["alvo", "gigante"],
		["47", "milhões"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 5.5,
});
