import {criarVideo} from "./VideoGen";
import {QUADROS_APPLEDELL_P2V2} from "./cenasAppleDellP2V2";
import voz from "./data/parte2_appledell.json";

// Parte 2 (TikTok) | Apple / Michael Dell / Steve Jobs. Último fim do json: 51,967 s.
export const Parte2AppleDellV2 = criarVideo({
	voz,
	mp3: "voz/parte2_appledell.mp3",
	quadros: QUADROS_APPLEDELL_P2V2,
	palavrasPorFrase: [11, 9, 15, 8, 12, 11, 17, 14, 14, 13, 9, 13, 12, 9],
	destaque: [
		["morte"],
		["michael", "dell"],
		["acionistas"],
		["jobs"],
		["imac", "ipod", "itunes"],
		["iphone"],
		["dez", "anos"],
		["valiosas"],
		["comunicado"],
		["futuro"],
		["vale", "mais"],
		["confirmou"],
		["irônicas"],
		["salva", "comenta"],
	],
});
