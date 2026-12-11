import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_VICTORIASSECRET_P2} from "./cenasVictoriasSecretP2";
import voz from "./data/parte2_victoriassecret.json";

export const FPS_VICTORIASSECRET_P2 = FPS_GEN;
export const TOTAL_VICTORIASSECRET_P2 = TOTAL_GEN;

export const VictoriasSecretP2 = criarVideo({
	voz,
	mp3: "voz/parte2_victoriassecret.mp3",
	quadros: QUADROS_VICTORIASSECRET_P2,
	palavrasPorFrase: [12, 10, 13, 16, 11, 12, 14, 34, 22, 9],
	destaque: [
		["parte", "2"],
["victoria's", "secret", "wexner"],
		["ohio"],
		["1982", "falindo"],
		["significava"],
		["10", "vezes"],
		["2", "vezes"],
		["desejam", "precisam"],
		["bilhões"],
		["comenta"],
	],
});
