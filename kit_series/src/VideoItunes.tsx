import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {COR} from "./base";
import {QUADROS_ITUNES} from "./cenasItunes";
import voz from "./data/anonima_itunes.json";
import vozTT from "./data/anonima_itunes_tt.json";
import {comCtaParte2} from "./cenasKit";

export const FPS_ITUNES = FPS_GEN;
export const TOTAL_ITUNES = TOTAL_GEN;

const PALAVRAS = [7, 15, 12, 9, 13, 11, 16, 15, 14, 18, 17, 9];
const DESTAQUE = [
	["dessa", "empresa"],
	["crise", "pirataria"],
	["20%", "5%"],
	["napster"],
	["continuou", "crescendo"],
	["2002", "briga"],
	["rivais", "fragmentados"],
	["fora", "oportunidade"],
	["software", "radical"],
	["99", "milhão"],
	["2003", "milhão"],
	["comenta"],
];

export const AnonimaItunes = criarVideo({voz, mp3: "voz/anonima_itunes.mp3", quadros: QUADROS_ITUNES, palavrasPorFrase: PALAVRAS, destaque: DESTAQUE});

// Versão TikTok da Parte 1: só troca o CTA final (aponta para a Parte 2).
export const AnonimaItunesTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_itunes_tt.mp3",
	quadros: comCtaParte2(QUADROS_ITUNES, {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS.slice(0, 11), 7, 6],
	destaque: [...DESTAQUE.slice(0, 11), ["comenta", "empresa"], ["parte", "2"]],
});
