import {criarVideo} from "./VideoGen";
import {BASE_COCACOLA_V3, OPCOES_COCACOLA_V3, QUADROS_COCACOLA_V3} from "./cenasCocaColaV3";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import vozTT from "./data/anonima_coca-cola_v3_tt.json";
import voz from "./data/anonima_coca-cola_v3_opc.json";

// Coca-Cola, versão 3 (12/12/2026): hook novo (aposta direta, sem "Duvido você adivinhar" falado) e categoria escondida.
// Instagram: total = último fim do _opc.json (52,51 s) + 0,5 + 0,3 + 3 (card) = 56,31, arredondado para 56,5 s.
export const FPS_COCACOLA_V3 = 30;
export const TOTAL_COCACOLA_V3 = 56.5 * FPS_COCACOLA_V3;

const PALAVRAS = [5, 4, 12, 15, 10, 7, 6, 8, 12, 8, 8, 5, 7, 12, 6, 5, 4, 14];
const DESTAQUE = [
	["assistente"],
	["errado"],
	["erro", "ícones", "design"],
	["153", "concorrentes"],
	["verdadeira"],
	["impossível", "confundir"],
	["escuro"],
	["indiana"],
	["plantas", "produto"],
	["sabia"],
	["biblioteca"],
	["botânica"],
	["cacau"],
	["bojudo", "gomos"],
	["aprovaram"],
	["perfeita"],
	["engano"],
	["garrafa", "ícones"],
];

export const AnonimaCocaColaV3 = criarVideo({
	voz,
	mp3: "voz/anonima_coca-cola_v3_opc.mp3",
	quadros: QUADROS_COCACOLA_V3,
	palavrasPorFrase: [...PALAVRAS, 13],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 56.5,
	card: 3,
});

export const AnonimaCocaColaV3TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_coca-cola_v3_tt.mp3",
	quadros: comCtaOpcoes(BASE_COCACOLA_V3, OPCOES_COCACOLA_V3, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 8,
});
