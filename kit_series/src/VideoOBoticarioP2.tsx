import {criarVideo} from "./VideoGen";
import {QUADROS_OBOTICARIO_P2} from "./cenasOBoticarioP2";
import voz from "./data/parte2_oboticario.json";

export const Parte2OBoticario = criarVideo({
	voz,
	mp3: "voz/parte2_oboticario.mp3",
	quadros: QUADROS_OBOTICARIO_P2,
	palavrasPorFrase: [14, 12, 9, 18, 12, 15, 9, 11, 19, 9, 9, 13, 9],
	destaque: [
		["pior", "ponto", "da", "cidade"],
		["miguel", "krigsner"],
		["curitiba"],
		["antigos", "boticários"],
		["afonso", "pena"],
		["país"],
		["duvidou"],
		["convites", "franquias"],
		["lojas", "de", "beleza", "do", "mundo"],
		["40", "países"],
		["começo"],
		["queridas"],
		["salva", "comenta"],
	],
});
