import {criarVideo} from "./VideoGen";
import {BASE_DISNEY_V2} from "./cenasDisney";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_disney.json";
import vozTT from "./data/anonima_disney_tt.json";

// Anônima | história 129 (Walt Disney / Mickey Mouse). Instagram, modelo novo (12/12/2026): hook direto na
// aposta, categoria escondida, sem as 3 opções. TikTok Parte 1: mesmas cenas e voz, final trocado (opções +
// "A resposta está na Parte 2"). Voz desacelerada (fator 0,9492) na etapa 3 para caber no card da Parte 2.

export const FPS_DISNEY_V2 = 30;
export const TOTAL_DISNEY_V2 = 58.5 * FPS_DISNEY_V2;

export const AnonimaDisneyV2 = criarVideo({
	voz,
	mp3: "voz/anonima_disney.mp3",
	quadros: BASE_DISNEY_V2,
	palavrasPorFrase: [12, 12, 7, 11, 15, 14, 11, 14, 10, 9, 15, 15, 9],
	destaque: [
		["ódio"],
		["garagem", "modesta"],
		["sucesso"],
		["distribuidora"],
		["todos", "direitos"],
		["contratou", "equipe"],
		["traído"],
		["novo", "personagem"],
		["ratos"],
		["repugnante"],
		["confiável"],
		["94", "bilhões"],
		["comenta"],
	],
	total: 58.5,
	card: 3,
});

export const OPCOES_DISNEY: [string, string, string] = ["Warner Bros.", "Universal Pictures", "Disney"];

export const AnonimaDisneyV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_disney_tt.mp3",
	quadros: comCtaOpcoes(BASE_DISNEY_V2, OPCOES_DISNEY, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [12, 12, 7, 11, 15, 14, 11, 14, 10, 9, 15, 15, 5, 6],
	destaque: [
		["ódio"],
		["garagem", "modesta"],
		["sucesso"],
		["distribuidora"],
		["todos", "direitos"],
		["contratou", "equipe"],
		["traído"],
		["novo", "personagem"],
		["ratos"],
		["repugnante"],
		["confiável"],
		["94", "bilhões"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 5,
});
