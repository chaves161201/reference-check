import {criarVideo} from "./VideoGen";
import {QUADROS_YOUTUBE_P2} from "./cenasYoutubeP2";
import voz from "./data/parte2_youtube.json";

// Parte 2 (TikTok) | Chad Hurley e Steven Chen / YouTube. Último fim do json: 54,985 s.
export const Parte2Youtube = criarVideo({
	voz,
	mp3: "voz/parte2_youtube.mp3",
	quadros: QUADROS_YOUTUBE_P2,
	palavrasPorFrase: [12, 11, 13, 15, 11, 12, 12, 12, 11, 12, 17, 18, 12, 9],
	destaque: [
		["vídeos"],
		["youtube"],
		["primeira", "vez"],
		["trunfo"],
		["29", "27"],
		["google"],
		["portal"],
		["internet"],
		["fracassado"],
		["nunca", "mais"],
		["salvou", "tudo"],
		["disney"],
		["ideia", "certa"],
		["salva", "comenta"],
	],
	card: 4.5,
});
