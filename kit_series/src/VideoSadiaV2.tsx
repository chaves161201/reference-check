import {criarVideo} from "./VideoGen";
import {BASE_SADIA_V2, DONO, OPCOES_SADIA_V2} from "./cenasSadiaV2";
import {comCtaOpcoes} from "./cenasKit";
import vozTT from "./data/anonima_sadia_transbrasil_tt.json";
import voz from "./data/anonima_sadia_transbrasil.json";

// Sadia / Transbrasil, Instagram (modelo novo, 12/12/2026): hook direto na aposta, categoria escondida, sem as 3 opções.
// total = último fim (52,941 s) + 0,5 + 0,3 + 3 = 56,74 -> 57 s.
export const FPS_SADIA_V2 = 30;
export const TOTAL_SADIA_V2 = 57 * FPS_SADIA_V2;

export const AnonimaSadiaV2 = criarVideo({
	voz,
	mp3: "voz/anonima_sadia_transbrasil.mp3",
	quadros: BASE_SADIA_V2,
	palavrasPorFrase: [7, 11, 15, 11, 16, 16, 15, 8, 13, 10, 16, 10, 9],
	destaque: [
		["companhia", "aérea"],
		["problema", "entrega"],
		["1950"],
		["estragado"],
		["dinheiro"],
		["pelo", "ar"],
		["dc-3"],
		["horas", "meia"],
		["3", "aviões"],
		["verdade"],
		["nova", "york", "londres"],
		["terceira", "maior"],
		["comenta"],
	],
	total: 57,
	card: 3,
});

// Parte 1 do TikTok (etapa 5): mesmo vídeo, troca só o final (3 opções + "Parte 2!"). 62 s, card 6,5 s
// (62 - (54,343 + 0,5 + 0,3) = 6,857 -> 6,5, arredondado para baixo).
export const AnonimaSadiaV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_sadia_transbrasil_tt.mp3",
	quadros: comCtaOpcoes(BASE_SADIA_V2, OPCOES_SADIA_V2, "parte2", {camisaCor: DONO.roupa}),
	palavrasPorFrase: [7, 11, 15, 11, 16, 16, 15, 8, 13, 10, 16, 10, 5, 6],
	destaque: [
		["companhia", "aérea"],
		["problema", "entrega"],
		["1950"],
		["estragado"],
		["dinheiro"],
		["pelo", "ar"],
		["dc-3"],
		["horas", "meia"],
		["3", "aviões"],
		["verdade"],
		["nova", "york", "londres"],
		["terceira", "maior"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 6.5,
});
