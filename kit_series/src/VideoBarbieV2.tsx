import {criarVideo} from "./VideoGen";
import {BASE_BARBIE_V2, OPCOES_BARBIE, QUADROS_BARBIE_V2} from "./cenasBarbieV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import vozTT from "./data/anonima_barbie_v2_tt.json";
import voz from "./data/anonima_barbie_v2_opc.json";

// Instagram, versão 2 (11/12/2026): história com tensão, 56 s (faixa de 30 s a 1 min liberada pelo usuário).
export const FPS_BARBIE_V2 = 30;
export const TOTAL_BARBIE_V2 = 56 * FPS_BARBIE_V2;

export const AnonimaBarbieV2 = criarVideo({
	voz,
	mp3: "voz/anonima_barbie_v2_opc.mp3",
	quadros: QUADROS_BARBIE_V2,
	palavrasPorFrase: [7, 10, 8, 10, 11, 11, 8, 10, 9, 9, 11, 12, 7, 14, 9],
	destaque: [
		["dessa", "empresa"],
		["engavetou", "cara", "demais"],
		["1", "bilhão"],
		["1950", "los", "angeles"],
		["10", "anos"],
		["entendeu"],
		["crescesse"],
		["mulher", "adulta"],
		["engavetar"],
		["1956", "suíça"],
		["cabeça"],
		["referência", "1959"],
		["nova", "york"],
		["gigante"],
		["comenta"],
	],
	total: 56,
	card: 3,
});

// TikTok, Parte 1: o MESMO vídeo, com o final trocado (opções + "A resposta está na Parte 2") e card até 62 s.
export const AnonimaBarbieV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_barbie_v2_tt.mp3",
	quadros: comCtaOpcoes(BASE_BARBIE_V2, OPCOES_BARBIE, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [7, 10, 8, 10, 11, 11, 8, 10, 9, 9, 11, 12, 7, 14, 5, 6],
	destaque: [
		["dessa", "empresa"],
		["engavetou", "cara", "demais"],
		["1", "bilhão"],
		["1950", "los", "angeles"],
		["10", "anos"],
		["entendeu"],
		["crescesse"],
		["mulher", "adulta"],
		["engavetar"],
		["1956", "suíça"],
		["cabeça"],
		["referência", "1959"],
		["nova", "york"],
		["gigante"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 7.5,
});
