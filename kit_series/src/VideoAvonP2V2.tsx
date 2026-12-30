import {criarVideo} from "./VideoGen";
import {QUADROS_AVON_P2} from "./cenasAvonP2V2";
import voz from "./data/parte2_avon.json";

// Parte 2 (TikTok) da história 09 (Avon). Voz ajustada (fator 0,92) para 53,204 s.
// total e card usam o padrão (62 s / 4,5 s), igual à Parte 2 do Monopoly.
export const Parte2Avon = criarVideo({
	voz,
	mp3: "voz/parte2_avon.mp3",
	quadros: QUADROS_AVON_P2,
	palavrasPorFrase: [14, 14, 7, 14, 13, 5, 14, 5, 9, 10, 15, 19, 9],
	destaque: [
		["livros", "frasco"],
		["david", "mcconnell", "avon"],
		["perfume"],
		["maiores", "cosméticos"],
		["350", "mil"],
		["mudou", "bastante"],
		["2025", "vendeu"],
		["europa", "áfrica", "ásia"],
		["américa", "latina"],
		["dezenas", "região"],
		["encolher"],
		["gigantes", "mudam"],
		["salva", "comenta"],
	],
});
