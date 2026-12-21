import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {BASE_LEVI_P2} from "./cenasLeviP2";
import voz from "./data/parte2_levistrauss.json";

export const FPS_LEVI_P2 = FPS_GEN;
export const TOTAL_LEVI_P2 = TOTAL_GEN;

export const Parte2Levi = criarVideo({
	voz,
	mp3: "voz/parte2_levistrauss.mp3",
	quadros: BASE_LEVI_P2,
	palavrasPorFrase: [2, 10, 3, 8, 18, 7, 12, 29, 17, 17, 9, 12, 11, 9],
	destaque: [
		["parte", "2"],
		["rolo", "de", "lona"],
		["levi's"],
		["levi", "strauss"],
		["300", "mil", "pessoas"],
		["garimpeiro"],
		["resistentes"],
		["1873", "calças"],
		["1", "bilhão"],
		["estilistas", "mundo", "inteiro"],
		["yves", "saint-laurent"],
		["jeans"],
		["pedido", "certo"],
		["salva", "comenta"],
	],
});
