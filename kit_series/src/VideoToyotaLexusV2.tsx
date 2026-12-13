import {criarVideo} from "./VideoGen";
import {BASE_TOYOTALEXUS_V2, OPCOES_TOYOTALEXUS, QUADROS_TOYOTALEXUS_V2} from "./cenasToyotaLexusV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import vozTT from "./data/anonima_toyotalexus_tt.json";
import voz from "./data/anonima_toyotalexus_opc.json";

// Instagram: história 147 (Toyota/Lexus), 59,5 s (faixa de 30 s a 1 min).
export const FPS_TOYOTALEXUS_V2 = 30;
export const TOTAL_TOYOTALEXUS_V2 = 59.5 * FPS_TOYOTALEXUS_V2;

const BODY_PALAVRAS = [7, 13, 6, 13, 9, 14, 18, 6, 15, 11, 10, 16, 6];
const BODY_DESTAQUE = [
	["dessa", "empresa"],
	["espelhos"],
	["1980"],
	["econômico"],
	["impossível"],
	["peça"],
	["califórnia"],
	["golfe"],
	["motor"],
	["zero"],
	["perfeição"],
	["1989"],
	["venceu"],
];

export const AnonimaToyotaLexusV2 = criarVideo({
	voz,
	mp3: "voz/anonima_toyotalexus_opc.mp3",
	quadros: QUADROS_TOYOTALEXUS_V2,
	palavrasPorFrase: [...BODY_PALAVRAS, 13],
	destaque: [...BODY_DESTAQUE, ["comenta"]],
	total: 59.5,
	card: 3,
});

// TikTok, Parte 1: o MESMO vídeo, com o final trocado (opções + "A resposta está na Parte 2") e card até 62 s.
export const AnonimaToyotaLexusV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_toyotalexus_tt.mp3",
	quadros: comCtaOpcoes(BASE_TOYOTALEXUS_V2, OPCOES_TOYOTALEXUS, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...BODY_PALAVRAS, 5, 6],
	destaque: [...BODY_DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 5,
});
