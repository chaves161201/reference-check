import {criarVideo} from "./VideoGen";
import {BASE_MELITTA_V2} from "./cenasMelittaV2";
import voz from "./data/anonima_melitta.json";

// Melitta (história 76), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. total = último fim (52,57 s) + 0,5 + 0,3 + 3 (card) = 56,37 -> 56,5 s.
export const FPS_MELITTA = 30;
export const TOTAL_MELITTA = 56.5 * FPS_MELITTA;

export const AnonimaMelittaV2 = criarVideo({
	voz,
	mp3: "voz/anonima_melitta.mp3",
	quadros: BASE_MELITTA_V2,
	palavrasPorFrase: [6, 17, 17, 10, 13, 6, 20, 12, 9, 11, 2, 16, 5, 9],
	destaque: [
		["chato"],
		["toda", "cozinha", "do", "planeta"],
		["cidade", "alemã"],
		["igual"],
		["todo", "santo", "dia"],
		["motivo"],
		["pano", "reaproveitado"],
		["papel"],
		["uma", "vez", "só"],
		["aprovou"],
		["1908"],
		["40", "maiores", "alemanha"],
		["75"],
		["comenta"],
	],
	total: 56.5,
	card: 3,
});
