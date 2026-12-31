import {criarVideo} from "./VideoGen";
import {QUADROS_MASP_P2V2} from "./cenasMaspP2V2";
import voz from "./data/parte2_masp.json";

// Parte 2 (TikTok) | MASP (história 127). Narração termina em 56,284 s (dentro de 52-56,5 s, sem
// ajuste de velocidade); card final fixo de 4,5 s.
export const Parte2Masp = criarVideo({
	voz,
	mp3: "voz/parte2_masp.mp3",
	quadros: QUADROS_MASP_P2V2,
	palavrasPorFrase: [15, 9, 18, 13, 11, 6, 12, 9, 11, 9, 12, 12, 13, 9],
	destaque: [
		["oportunidade"],
		["chatô"],
		["diários", "associados"],
		["bardi"],
		["renoir", "rembrandt", "rodin"],
		["13", "mil", "dólares"],
		["louco"],
		["pirata", "da", "paraíba"],
		["pobres"],
		["masp"],
		["museu", "de", "arte", "mais", "importante"],
		["picasso", "e", "velásquez"],
		["existe"],
		["salva", "comenta"],
	],
	total: 62,
	card: 4.5,
});
