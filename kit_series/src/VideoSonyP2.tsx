import {criarVideo} from "./VideoGen";
import {QUADROS_SONY_P2} from "./cenasSonyP2";
import voz from "./data/parte2_sony.json";

export const Parte2Sony = criarVideo({
	voz,
	mp3: "voz/parte2_sony.mp3",
	quadros: QUADROS_SONY_P2,
	palavrasPorFrase: [16, 8, 14, 17, 16, 15, 15, 13, 14, 17, 9],
	destaque: [
		["cargo"],
		["sony", "walkman"],
		["akio", "morita"],
		["radiogravadores"],
		["constrangido"],
		["responsabilidade"],
		["nunca", "precisou"],
		["ipod"],
		["caminho"],
		["ninguém", "queria"],
		["salva", "comenta"],
	],
});
