import {criarVideo} from "./VideoGen";
import {BASE_YOUTUBE, OPCOES_YOUTUBE, RAPAZ1} from "./cenasYoutube";
import {comCtaOpcoes} from "./cenasKit";
import vozTT from "./data/anonima_youtube_tt.json";
import voz from "./data/anonima_youtube.json";

// YouTube (Chad Hurley e Steven Chen), Instagram (modelo novo, 12/12/2026): hook direto na aposta, categoria mantida genérica, sem as 3 opções.
// total = último fim (53,406 s) + 0,5 + 0,3 + 3 = 57,206 -> 57,5 s.
export const FPS_YOUTUBE = 30;
export const TOTAL_YOUTUBE = 57.5 * FPS_YOUTUBE;

export const AnonimaYoutube = criarVideo({
	voz,
	mp3: "voz/anonima_youtube.mp3",
	quadros: BASE_YOUTUBE,
	palavrasPorFrase: [7, 16, 11, 11, 8, 9, 13, 15, 10, 12, 13, 9, 13, 10, 9],
	destaque: [
		["paquera"],
		["2005"],
		["homem", "mulher"],
		["emplacou"],
		["estranho"],
		["demais"],
		["ligação", "namoro"],
		["fora"],
		["arriscada"],
		["qualquer", "assunto"],
		["pagou", "pelo", "site"],
		["1", "bilhão", "600", "milhões", "dólares"],
		["mídia", "mundo"],
		["televisão"],
		["comenta"],
	],
	total: 57.5,
	card: 3,
});

// Parte 1 do TikTok (etapa 5): mesmo vídeo, troca só o final (3 opções + "Parte 2!"). 62 s.
// card = 62 - (54,67 + 0,5 + 0,3) = 6,53 -> 6,5 (arredondado para baixo em 0,5 s).
export const AnonimaYoutubeTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_youtube_tt.mp3",
	quadros: comCtaOpcoes(BASE_YOUTUBE, OPCOES_YOUTUBE, "parte2", {tipo: "fabricante", camisaCor: RAPAZ1.roupa}),
	palavrasPorFrase: [7, 16, 11, 11, 8, 9, 13, 15, 10, 12, 13, 9, 13, 10, 5, 6],
	destaque: [
		["paquera"],
		["2005"],
		["homem", "mulher"],
		["emplacou"],
		["estranho"],
		["demais"],
		["ligação", "namoro"],
		["fora"],
		["arriscada"],
		["qualquer", "assunto"],
		["pagou", "pelo", "site"],
		["1", "bilhão", "600", "milhões", "dólares"],
		["mídia", "mundo"],
		["televisão"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 6.5,
});
