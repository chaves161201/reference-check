import {criarVideo} from "./VideoGen";
import {BASE_POSTIT_V3} from "./cenasPostitV3";
import voz from "./data/anonima_postit.json";

// Post-it (história 59), Instagram, modelo novo (14/12/2026): hook direto, sem opções, CTA direto.
// total = último fim (55,08 s) + 0,5 + 0,3 + 3 (card) = 58,88 -> 59 s.
export const FPS_POSTIT = 30;
export const TOTAL_POSTIT = 59 * FPS_POSTIT;

export const AnonimaPostit = criarVideo({
	voz,
	mp3: "voz/anonima_postit.mp3",
	quadros: BASE_POSTIT_V3,
	palavrasPorFrase: [7, 11, 17, 6, 9, 19, 7, 8, 15, 12, 8, 7, 14, 12, 9],
	destaque: [["11", "anos"], ["1968"], ["cola", "fraca"], ["jogar", "fora"], ["não", "cola"], ["colegas"], ["esqueceu"], ["1979"], ["chão"], ["leve"], ["lembrou"], ["amostra"], ["nasceu"], ["dois"], ["comenta"]],
	total: 59,
	card: 3,
});
