import {criarVideo} from "./VideoGen";
import {QUADROS_IPOD_P2} from "./cenasIpodP2";
import voz from "./data/parte2_ipod.json";

// Apple / Steve Jobs / iPod (história 32), Parte 2. Narração em 53,452 s (dentro do alvo 52-56,5 s,
// sem precisar de ajuste de velocidade). card = 62 - (53,452 + 0,5 + 0,3) = 7,748 -> 7,5 s (passa um
// pouco do teto de 7 s da Parte 1 TikTok; decisão conservadora registrada no REVISAO.md, pois a 2ª
// geração de voz já tinha sido usada para acertar o piso de 51 s e uma 3ª geração não é permitida).
export const FPS_IPOD_P2 = 30;
export const TOTAL_IPOD_P2 = 62 * FPS_IPOD_P2;

export const Parte2Ipod = criarVideo({
	voz,
	mp3: "voz/parte2_ipod.mp3",
	quadros: QUADROS_IPOD_P2,
	total: 62,
	card: 7.5,
	palavrasPorFrase: [8, 6, 11, 10, 11, 7, 11, 11, 7, 9, 18, 14, 12, 9, 9],
	destaque: [
		["virou", "ouro"],
		["apple"],
		["imac"],
		["cd", "disquete"],
		["ignorado", "completamente"],
		["steve", "jobs"],
		["computador"],
		["walkman", "do", "século", "21"],
		["ipod"],
		["computer"],
		["450", "milhões"],
		["2011"],
		["rodinha", "giratória"],
		["reclamaram", "de", "um", "produto"],
		["salva", "comenta"],
	],
});
