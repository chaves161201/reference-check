import {criarVideo} from "./VideoGen";
import {QUADROS_KLEENEX_P2V2} from "./cenasKleenexP2V2";
import voz from "./data/parte2_kleenex.json";

export const Parte2KleenexV2 = criarVideo({
	voz,
	mp3: "voz/parte2_kleenex.mp3",
	quadros: QUADROS_KLEENEX_P2V2,
	palavrasPorFrase: [2, 13, 5, 14, 17, 14, 12, 19, 11, 15, 8, 19, 9],
	destaque: [
		["parte", "2"],
		["fracasso"],
		["kleenex"],
		["cellucoton"],
		["100", "unidades"],
		["desperdício"],
		["reconstrução"],
		["última", "tentativa"],
		["nariz"],
		["famosa"],
		["kleenex"],
		["imaginou"],
		["salva", "comenta"],
	],
});
