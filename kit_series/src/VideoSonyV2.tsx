import {criarVideo} from "./VideoGen";
import {comCtaOpcoes} from "./cenasKit";
import {BASE_SONY_V2, OPCOES_SONY, PRESIDENTE} from "./cenasSonyV2";
import voz from "./data/anonima_sony.json";
import vozTT from "./data/anonima_sony_tt.json";

// Sony (história 136), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. Voz ajustada (fator 0,9370) para 54,0 s; total = 54,0 + 0,5 + 0,3 + 3 (card) = 57,8 -> 58 s.
export const FPS_SONY = 30;
export const TOTAL_SONY = 58 * FPS_SONY;

const PALAVRAS = [5, 6, 13, 17, 11, 8, 16, 13, 12, 15, 8, 13, 8];
const DESTAQUE = [
	["cargo"],
	["renunciar"],
	["japão"],
	["sem", "gravar", "nada"],
	["ninguém", "acreditava"],
	["quase", "morreu"],
	["não", "gostaram"],
	["aposta"],
	["30", "mil"],
	["líder", "certo"],
	["2", "meses"],
	["300", "milhões"],
	["substituto", "digital"],
];

export const AnonimaSonyV2 = criarVideo({
	voz,
	mp3: "voz/anonima_sony.mp3",
	quadros: BASE_SONY_V2,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
// card = 62 - (último fim da voz _tt, 55,37 s + 0,5 + 0,3) = 5,83 -> 5,5 s.
export const AnonimaSonyV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_sony_tt.mp3",
	quadros: comCtaOpcoes(BASE_SONY_V2, OPCOES_SONY, "parte2", {camisaCor: PRESIDENTE.roupa, peleCor: PRESIDENTE.pele, cabeloCor: PRESIDENTE.cabelo}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 5.5,
});
