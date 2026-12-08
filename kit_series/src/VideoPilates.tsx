import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_PILATES} from "./cenasPilates";
import voz from "./data/original_pilates.json";

export const FPS_PILATES = FPS_GEN;
export const TOTAL_PILATES = TOTAL_GEN;

export const OriginalPilates = criarVideo({
	voz,
	mp3: "voz/original_pilates.mp3",
	quadros: QUADROS_PILATES,
	palavrasPorFrase: [14, 16, 14, 10, 4, 16, 16, 10, 10, 12, 10, 9],
	destaque: [
		["pilates", "prisioneiros"],
		["1914", "alemão"],
		["deitados"],
		["imobilidade"],
		["diferente"],
		["braços"],
		["materiais", "campo"],
		["recuperaram"],
		["1926", "pilates"],
		["atores", "mundo"],
		["maca"],
		["salva", "comenta"],
	],
});
