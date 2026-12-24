import {criarVideo} from "./VideoGen";
import {BASE_APPLEDELL_V2, FUNDADOR, OPCOES_APPLEDELL_V2} from "./cenasAppleDellV2";
import {comCtaOpcoes} from "./cenasKit";
import vozTT from "./data/anonima_appledell_tt.json";
import voz from "./data/anonima_appledell.json";

// Apple / Dell / Steve Jobs, Instagram (modelo novo, 12/12/2026): hook direto na aposta, categoria escondida, sem as 3 opções.
// 3ª geração de voz (etapa 5 revelou card do TikTok > 7 s; acrescentei história em vez de esticar o card, como o manual manda).
// total = último fim (53,607 s) + 0,5 + 0,3 + 3 = 57,407 -> 57,5 s.
export const FPS_APPLEDELL_V2 = 30;
export const TOTAL_APPLEDELL_V2 = 57.5 * FPS_APPLEDELL_V2;

export const AnonimaAppleDellV2 = criarVideo({
	voz,
	mp3: "voz/anonima_appledell.mp3",
	quadros: BASE_APPLEDELL_V2,
	palavrasPorFrase: [8, 9, 16, 8, 11, 15, 5, 8, 17, 6, 16, 7, 11, 10, 19, 9],
	destaque: [
		["morte"],
		["fecharia", "tudo"],
		["1996"],
		["centavo"],
		["jornalista"],
		["acionistas"],
		["mundo"],
		["semanas"],
		["segredo"],
		["vazou"],
		["queria", "ter"],
		["disparou"],
		["valia", "mais"],
		["comunicado"],
		["futuro"],
		["comenta"],
	],
	total: 57.5,
	card: 3,
});

// Parte 1 do TikTok (etapa 5): mesmo vídeo, troca só o final (3 opções + "Parte 2!"). 62 s.
// card = 62 - (54,90 + 0,5 + 0,3) = 6,3 -> 6,0 (arredondado para baixo em 0,5 s).
export const AnonimaAppleDellV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_appledell_tt.mp3",
	quadros: comCtaOpcoes(BASE_APPLEDELL_V2, OPCOES_APPLEDELL_V2, "parte2", {tipo: "fabricante", camisaCor: FUNDADOR.roupa}),
	palavrasPorFrase: [8, 9, 16, 8, 11, 15, 5, 8, 17, 6, 16, 7, 11, 10, 19, 5, 6],
	destaque: [
		["morte"],
		["fecharia", "tudo"],
		["1996"],
		["centavo"],
		["jornalista"],
		["acionistas"],
		["mundo"],
		["semanas"],
		["segredo"],
		["vazou"],
		["queria", "ter"],
		["disparou"],
		["valia", "mais"],
		["comunicado"],
		["futuro"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 6.0,
});
