import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_STARBUCKS_P2} from "./cenasStarbucksP2";
import voz from "./data/parte2_starbucks.json";

export const FPS_STARBUCKS_P2 = FPS_GEN;
export const TOTAL_STARBUCKS_P2 = TOTAL_GEN;

export const Parte2Starbucks = criarVideo({
	voz,
	mp3: "voz/parte2_starbucks.mp3",
	quadros: QUADROS_STARBUCKS_P2,
	palavrasPorFrase: [12, 12, 10, 11, 13, 19, 12, 7, 12, 13, 11, 16, 9],
	destaque: [
		["parte", "2"],
		["howard", "schultz"],
		["hammarplast"],
		["novo", "continente"],
		["empresa"],
		["escorregarem", "entre", "os", "dedos"],
		["maior", "qualidade"],
		["nosso", "legado"],
		["seattle"],
		["raízes"],
		["detalhe"],
		["24", "mil", "lojas"],
		["salva", "comenta"],
	],
});
