import {criarVideo} from "./VideoGen";
import {QUADROS_TOYOTALEXUS_P2V2} from "./cenasToyotaLexusP2V2";
import voz from "./data/parte2_toyotalexus.json";

export const Parte2ToyotaLexusV2 = criarVideo({
	voz,
	mp3: "voz/parte2_toyotalexus.mp3",
	quadros: QUADROS_TOYOTALEXUS_P2V2,
	palavrasPorFrase: [18, 6, 11, 7, 15, 11, 9, 17, 16, 11, 13, 6, 9],
	destaque: [
		["parte", "2", "califórnia"],
		["toyota", "lexus"],
		["4", "etapas"],
		["concorrência", "rico"],
		["zero", "nova"],
		["2", "carros"],
		["mercedes", "bmw"],
		["car", "driver"],
		["venceu"],
		["perfeição"],
		["motor", "melhor"],
		["imagem"],
		["salva", "comenta"],
	],
});
