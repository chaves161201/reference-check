import {criarVideo} from "./VideoGen";
import {BASE_GATES, OPCOES_GATES} from "./cenasGates";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_gates.json";
import vozTT from "./data/anonima_gates_tt.json";

// Bill Gates / Microsoft / IBM (história 144), Instagram, modelo novo (12/12/2026): hook direto na
// aposta, categoria escondida, sem as 3 opções (CTA direto). total = último fim (54,335 s) + 0,5 + 0,3 + 3 (card)
// = 58,135 s -> 58,5 s.
export const FPS_GATES = 30;
export const TOTAL_GATES = 58.5 * FPS_GATES;

const PALAVRAS = [4, 4, 10, 2, 12, 12, 3, 4, 10, 9, 11, 9, 12, 10, 4, 14, 8, 7, 11];
const DESTAQUE = [
	["duas", "vezes"],
	["ganhou"],
	["nem", "existia"],
	["acreditou"],
	["1980"],
	["faltava"],
	["nada"],
	["voltou", "atrás"],
	["não"],
	["licença"],
	["outro", "lugar"],
	["prometera"],
	["50", "mil", "dólares"],
	["sem", "concorrência"],
	["sortudo"],
	["um", "produto"],
	["mais", "ricos"],
	["100", "bilhões"],
	["105", "bilhões"],
];

export const AnonimaGates = criarVideo({
	voz,
	mp3: "voz/anonima_gates.mp3",
	quadros: BASE_GATES,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58.5,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
export const AnonimaGatesTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_gates_tt.mp3",
	quadros: comCtaOpcoes(BASE_GATES, OPCOES_GATES, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 5,
});
