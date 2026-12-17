import {criarVideo} from "./VideoGen";
import {BASE_KLEENEX_V2} from "./cenasKleenexV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_kleenex.json";
import vozTT from "./data/anonima_kleenex_tt.json";

// Anônima | história 88 (Kimberly-Clark / Kleenex). Instagram, modelo novo (12/12/2026): hook direto na
// aposta, categoria escondida, sem as 3 opções. TikTok Parte 1: mesmas cenas e voz, final trocado (opções + Parte 2).

export const FPS_KLEENEX_V2 = 30;
export const TOTAL_KLEENEX_V2 = 55.5 * FPS_KLEENEX_V2;

export const AnonimaKleenexV2 = criarVideo({
	voz,
	mp3: "voz/anonima_kleenex.mp3",
	quadros: BASE_KLEENEX_V2,
	palavrasPorFrase: [9, 5, 9, 14, 18, 11, 11, 12, 13, 11, 14, 10, 9],
	destaque: [
		["fracasso"],
		["sucesso", "mundial"],
		["guerra", "mundial"],
		["substituto"],
		["estoque", "enorme"],
		["maquiagem"],
		["ninguém", "comprava"],
		["motivo"],
		["surpreendeu"],
		["nariz"],
		["trocou", "tudo"],
		["vendidos"],
		["comenta"],
	],
	total: 55.5,
	card: 3,
});

export const OPCOES_KLEENEX: [string, string, string] = ["Kleenex", "Scott", "Snob"];

export const AnonimaKleenexV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_kleenex_tt.mp3",
	quadros: comCtaOpcoes(BASE_KLEENEX_V2, OPCOES_KLEENEX, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [9, 5, 9, 14, 18, 11, 11, 12, 13, 11, 14, 10, 5, 6],
	destaque: [
		["fracasso"],
		["sucesso", "mundial"],
		["guerra", "mundial"],
		["substituto"],
		["estoque", "enorme"],
		["maquiagem"],
		["ninguém", "comprava"],
		["motivo"],
		["surpreendeu"],
		["nariz"],
		["trocou", "tudo"],
		["vendidos"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 6,
});
