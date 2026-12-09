import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_APPLE_P2} from "./cenasAppleP2";
import voz from "./data/parte2_apple.json";

export const FPS_APPLE_P2 = FPS_GEN;
export const TOTAL_APPLE_P2 = TOTAL_GEN;

export const Parte2Apple = criarVideo({
	voz,
	mp3: "voz/parte2_apple.mp3",
	quadros: QUADROS_APPLE_P2,
	palavrasPorFrase: [14, 3, 17, 18, 12, 12, 13, 24, 13, 18, 9],
	destaque: [
		["parte", "2"],
		["apple"],
		["steve", "sculley"],
		["desentendimentos", "diretoria"],
		["menos", "uma"],
		["melhor", "coisa"],
		["leveza", "iniciante"],
		["next", "pixar"],
		["apple", "mal"],
		["demissão", "criativos"],
		["salva", "comenta"],
	],
});
