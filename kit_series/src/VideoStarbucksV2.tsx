import {criarVideo} from "./VideoGen";
import {BASE_STARBUCKS, OPCOES_STARBUCKS, QUADROS_STARBUCKS_V2} from "./cenasStarbucksV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import vozTT from "./data/anonima_starbucks_tt.json";
import voz from "./data/anonima_starbucks_opc.json";

// Instagram (faixa de 30 s a 1 min liberada pelo usuário).
export const FPS_STARBUCKS = 30;
export const TOTAL_STARBUCKS = 58 * FPS_STARBUCKS;

export const AnonimaStarbucksV2 = criarVideo({
	voz,
	mp3: "voz/anonima_starbucks_opc.mp3",
	quadros: QUADROS_STARBUCKS_V2,
	palavrasPorFrase: [7, 16, 16, 4, 14, 13, 5, 16, 6, 12, 10, 8, 14, 7, 13],
	destaque: [
		["dessa", "empresa"],
		["gigante", "do", "varejo"],
		["1980"],
		["explicar", "aquilo"],
		["arriscado"],
		["seattle"],
		["parou"],
		["quênia", "etiópia", "sumatra", "costa", "rica"],
		["tantas", "cafeteiras"],
		["preparado", "à", "mão"],
		["pedir", "demissão"],
		["seattle"],
		["15", "mil", "lojas", "43", "países"],
		["40", "mil", "lojas"],
		["comenta"],
	],
	total: 58,
	card: 3,
});

// TikTok, Parte 1: o MESMO vídeo, com o final trocado (opções + "A resposta está na Parte 2") e card até 62 s.
export const AnonimaStarbucksV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_starbucks_tt.mp3",
	quadros: comCtaOpcoes(BASE_STARBUCKS, OPCOES_STARBUCKS, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [7, 16, 16, 4, 14, 13, 5, 16, 6, 12, 10, 8, 14, 7, 5, 6],
	destaque: [
		["dessa", "empresa"],
		["gigante", "do", "varejo"],
		["1980"],
		["explicar", "aquilo"],
		["arriscado"],
		["seattle"],
		["parou"],
		["quênia", "etiópia", "sumatra", "costa", "rica"],
		["tantas", "cafeteiras"],
		["preparado", "à", "mão"],
		["pedir", "demissão"],
		["seattle"],
		["15", "mil", "lojas", "43", "países"],
		["40", "mil", "lojas"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 6.5,
});
