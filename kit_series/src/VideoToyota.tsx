import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_TOYOTA} from "./cenasToyota";
import voz from "./data/anonima_toyota.json";

export const FPS_TOYOTA = FPS_GEN;
export const TOTAL_TOYOTA = TOTAL_GEN;

export const AnonimaToyota = criarVideo({
	voz,
	mp3: "voz/anonima_toyota.mp3",
	quadros: QUADROS_TOYOTA,
	palavrasPorFrase: [7, 16, 13, 4, 19, 3, 17, 11, 21, 11, 18, 9],
	destaque: [
		["dessa", "empresa"],
		["1959", "taxistas"],
		["tremia", "óleo"],
		["chacota"],
		["abandonar"],
		["discordou"],
		["excepcional"],
		["autópsia"],
		["confiança"],
		["novos", "modelos"],
		["1967", "38", "mil"],
		["comenta"],
	],
});
