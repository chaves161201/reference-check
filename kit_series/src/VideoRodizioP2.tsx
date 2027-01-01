import {criarVideo} from "./VideoGen";
import {QUADROS_RODIZIO_P2} from "./cenasRodizioP2";
import voz from "./data/parte2_rodizio.json";

// Parte 2 (TikTok) | Fogo de Chão / rodízio (história 64). Narração termina em 54,4 s (dentro de
// 52-56,5 s, sem ajuste de velocidade); card final fixo de 4,5 s.
export const Parte2Rodizio = criarVideo({
	voz,
	mp3: "voz/parte2_rodizio.mp3",
	quadros: QUADROS_RODIZIO_P2,
	palavrasPorFrase: [11, 3, 15, 14, 5, 5, 5, 10, 10, 17, 7, 12, 14, 13, 9],
	destaque: [
		["inteiro"],
		["rodízio"],
		["albino", "ongaratto"],
		["reclamação", "atrás", "de", "reclamação"],
		["filé"],
		["peixe"],
		["costela"],
		["quantos", "pratos", "quisesse"],
		["crescendo"],
		["fogo", "de", "chão"],
		["14", "unidades"],
		["mais", "de", "90", "lojas"],
		["1", "bilhão", "e", "100", "milhões", "de", "dólares"],
		["copiados", "da", "gastronomia", "mundial"],
		["salva", "comenta"],
	],
	total: 62,
	card: 4.5,
});
