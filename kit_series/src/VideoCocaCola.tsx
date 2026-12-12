import {criarVideo} from "./VideoGen";
import {BASE_COCACOLA, OPCOES_COCACOLA, QUADROS_COCACOLA_V2} from "./cenasCocaColaV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import vozTT from "./data/anonima_coca-cola_tt.json";
import voz from "./data/anonima_coca-cola_opc.json";

// Instagram (12/12/2026): história com tensão, 57 s (faixa de 30 s a 1 min liberada pelo usuário).
// total = último fim do _opc.json (53,02 s) + 0,5 (início da voz) + 0,3 + 3 (card), arredondado para cima em 0,5 s.
export const FPS_COCACOLA = 30;
export const TOTAL_COCACOLA = 57 * FPS_COCACOLA;

export const AnonimaCocaCola = criarVideo({
	voz,
	mp3: "voz/anonima_coca-cola_opc.mp3",
	quadros: QUADROS_COCACOLA_V2,
	palavrasPorFrase: [7, 12, 15, 9, 6, 10, 13, 8, 8, 12, 7, 12, 6, 4, 11, 11, 13],
	destaque: [
		["dessa", "empresa"],
		["erro", "biblioteca"],
		["153", "concorrentes"],
		["confundir"],
		["escuro"],
		["indiana"],
		["plantas", "bebida"],
		["sabia"],
		["biblioteca"],
		["botânica", "errado"],
		["cacau"],
		["bojudo", "gomos"],
		["aprovaram"],
		["engano"],
		["ícones", "design"],
		["arte", "pop"],
		["comenta"],
	],
	total: 57,
	card: 3,
});

// TikTok, Parte 1: o MESMO vídeo, com o final trocado (opções + "A resposta está na Parte 2") e card até 62 s.
export const AnonimaCocaColaTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_coca-cola_tt.mp3",
	quadros: comCtaOpcoes(BASE_COCACOLA, OPCOES_COCACOLA, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [7, 12, 15, 9, 6, 10, 13, 8, 8, 12, 7, 12, 6, 4, 11, 11, 5, 6],
	destaque: [
		["dessa", "empresa"],
		["erro", "biblioteca"],
		["153", "concorrentes"],
		["confundir"],
		["escuro"],
		["indiana"],
		["plantas", "bebida"],
		["sabia"],
		["biblioteca"],
		["botânica", "errado"],
		["cacau"],
		["bojudo", "gomos"],
		["aprovaram"],
		["engano"],
		["ícones", "design"],
		["arte", "pop"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 7.5,
});
