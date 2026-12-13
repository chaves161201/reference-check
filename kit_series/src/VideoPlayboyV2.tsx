import {criarVideo} from "./VideoGen";
import {BASE_PLAYBOY_V2, OPCOES_PLAYBOY, QUADROS_PLAYBOY_V2} from "./cenasPlayboyV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_playboy_opc.json";
import vozTT from "./data/anonima_playboy_tt.json";

// Instagram (Anônima, história 78 - Hugh Hefner/Playboy): história com tensão, dentro da faixa 30 s a 1 min.
export const FPS_PLAYBOY_V2 = 30;
export const TOTAL_PLAYBOY_V2 = 60 * FPS_PLAYBOY_V2;

export const AnonimaPlayboyV2 = criarVideo({
	voz,
	mp3: "voz/anonima_playboy_opc.mp3",
	quadros: QUADROS_PLAYBOY_V2,
	palavrasPorFrase: [7, 8, 11, 14, 5, 12, 16, 14, 4, 6, 10, 10, 5, 8, 10, 11, 13],
	destaque: [
		["dessa", "empresa"],
		["nome"],
		["24", "horas"],
		["1953"],
		["vazio"],
		["masculino", "adulto"],
		["quinhentos", "dólares"],
		["outra", "revista"],
		["nenhum", "convencia"],
		["novo"],
		["fábrica", "carro"],
		["falido"],
		["ficou"],
		["dezembro"],
		["69500", "54175"],
		["maior", "porta-voz"],
		["comenta"],
	],
	total: 60,
	card: 3,
});

// TikTok, Parte 1: o MESMO vídeo (mesmas cenas e voz), só com o final trocado (opções + "A resposta está na Parte 2") e card até 62 s.
export const AnonimaPlayboyV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_playboy_tt.mp3",
	quadros: comCtaOpcoes(BASE_PLAYBOY_V2, OPCOES_PLAYBOY, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [7, 8, 11, 14, 5, 12, 16, 14, 4, 6, 10, 10, 5, 8, 10, 11, 5, 6],
	destaque: [
		["dessa", "empresa"],
		["nome"],
		["24", "horas"],
		["1953"],
		["vazio"],
		["masculino", "adulto"],
		["quinhentos", "dólares"],
		["outra", "revista"],
		["nenhum", "convencia"],
		["novo"],
		["fábrica", "carro"],
		["falido"],
		["ficou"],
		["dezembro"],
		["69500", "54175"],
		["maior", "porta-voz"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 4.5,
});
