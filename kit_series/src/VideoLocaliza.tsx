import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {COR} from "./base";
import {QUADROS_LOCALIZA} from "./cenasLocaliza";
import voz from "./data/anonima_localiza.json";
import {comCtaParte2} from "./cenasKit";
import vozTT from "./data/anonima_localiza_tt.json";

export const FPS_LOCALIZA = FPS_GEN;
export const TOTAL_LOCALIZA = TOTAL_GEN;

const PALAVRAS = [7, 15, 14, 15, 14, 13, 14, 17, 12, 11, 13, 9];
const DESTAQUE = [
	["dessa", "empresa"],
	["office-boy", "locadora"],
	["tabela", "preços"],
	["negócio", "desses"],
	["1973", "locadora"],
	["crise", "petróleo"],
	["dispararam", "diferenciais"],
	["24", "7"],
	["aluguel", "hora"],
	["6", "500"],
	["maior", "américa"],
	["comenta"],
];

export const AnonimaLocaliza = criarVideo({voz, mp3: "voz/anonima_localiza.mp3", quadros: QUADROS_LOCALIZA, palavrasPorFrase: PALAVRAS, destaque: DESTAQUE});

// Versão TikTok da Parte 1: só troca o CTA final (aponta para a Parte 2).
export const AnonimaLocalizaTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_localiza_tt.mp3",
	quadros: comCtaParte2(QUADROS_LOCALIZA, {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS.slice(0, 11), 7, 6],
	destaque: [...DESTAQUE.slice(0, 11), ["comenta", "empresa"], ["parte", "2"]],
});
