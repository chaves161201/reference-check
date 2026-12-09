import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {COR} from "./base";
import {QUADROS_HABIBS} from "./cenasHabibs";
import voz from "./data/anonima_habibs.json";
import {comCtaParte2} from "./cenasKit";
import vozTT from "./data/anonima_habibs_tt.json";

export const FPS_HABIBS = FPS_GEN;
export const TOTAL_HABIBS = TOTAL_GEN;

const PALAVRAS = [7, 17, 21, 15, 10, 14, 12, 9, 21, 13, 15, 9];
const DESTAQUE = [
	["dessa", "empresa"],
	["assalto", "padaria"],
	["assumir", "padaria"],
	["gosto", "comércio"],
	["vontade", "própria"],
	["1988", "árabe"],
	["especializados"],
	["esfihas", "cafezinho"],
	["10", "mesas"],
	["305", "bilhão"],
	["segunda", "maior"],
	["comenta"],
];

export const AnonimaHabibs = criarVideo({voz, mp3: "voz/anonima_habibs.mp3", quadros: QUADROS_HABIBS, palavrasPorFrase: PALAVRAS, destaque: DESTAQUE});

// Versão TikTok da Parte 1: só troca o CTA final (aponta para a Parte 2).
export const AnonimaHabibsTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_habibs_tt.mp3",
	quadros: comCtaParte2(QUADROS_HABIBS, {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS.slice(0, 11), 7, 6],
	destaque: [...DESTAQUE.slice(0, 11), ["comenta", "empresa"], ["parte", "2"]],
});
