import {criarVideo} from "./VideoGen";
import {BASE_APPLEDELL_V2} from "./cenasAppleDellV2";
import voz from "./data/anonima_appledell.json";

// Apple / Dell / Steve Jobs, Instagram (modelo novo, 12/12/2026): hook direto na aposta, categoria escondida, sem as 3 opções.
// total = último fim (51,084 s) + 0,5 + 0,3 + 3 = 54,884 -> 55 s.
export const FPS_APPLEDELL_V2 = 30;
export const TOTAL_APPLEDELL_V2 = 55 * FPS_APPLEDELL_V2;

export const AnonimaAppleDellV2 = criarVideo({
	voz,
	mp3: "voz/anonima_appledell.mp3",
	quadros: BASE_APPLEDELL_V2,
	palavrasPorFrase: [8, 9, 9, 8, 11, 15, 5, 8, 17, 16, 7, 11, 10, 19, 9],
	destaque: [
		["morte"],
		["fecharia", "tudo"],
		["1996"],
		["centavo"],
		["jornalista"],
		["acionistas"],
		["mundo"],
		["semanas"],
		["segredo"],
		["queria", "ter"],
		["disparou"],
		["valia", "mais"],
		["comunicado"],
		["futuro"],
		["comenta"],
	],
	total: 55,
	card: 3,
});

// Parte 1 do TikTok (etapa 5) é acrescentada depois, neste mesmo arquivo, quando a voz _tt existir.
