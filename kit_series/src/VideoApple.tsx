import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {COR} from "./base";
import {QUADROS_APPLE} from "./cenasApple";
import voz from "./data/anonima_apple.json";
import {comCtaParte2} from "./cenasKit";
import vozTT from "./data/anonima_apple_tt.json";

export const FPS_APPLE = FPS_GEN;
export const TOTAL_APPLE = TOTAL_GEN;

const PALAVRAS = [7, 13, 16, 12, 13, 9, 22, 15, 16, 14, 14, 9];
const DESTAQUE = [
	["dessa", "empresa"],
	["1985", "demitido"],
	["diretoria", "executivo"],
	["arrasado", "ações"],
	["demissão", "ruim"],
	["exílio", "computadores"],
	["1986", "10"],
	["primeiro", "filme"],
	["paralisada", "crise"],
	["sistema", "operacional"],
	["marca", "valiosa"],
	["comenta"],
];

export const AnonimaApple = criarVideo({voz, mp3: "voz/anonima_apple.mp3", quadros: QUADROS_APPLE, palavrasPorFrase: PALAVRAS, destaque: DESTAQUE});

// Versão TikTok da Parte 1: só troca o CTA final (aponta para a Parte 2).
export const AnonimaAppleTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_apple_tt.mp3",
	quadros: comCtaParte2(QUADROS_APPLE, {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS.slice(0, 11), 7, 6],
	destaque: [...DESTAQUE.slice(0, 11), ["comenta", "empresa"], ["parte", "2"]],
});
