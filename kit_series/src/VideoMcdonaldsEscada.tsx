import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoMcdonalds} from "./EscadaMundoMcdonalds";
import voz from "./data/escada_mcdonalds_p.json";

// Escada, McDonald's (18/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (35 frases).
// total = última fala (81,4 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 85,2 -> 85,5 s.
export const FPS_ESCADA_MCDONALDS = 30;
export const TOTAL_ESCADA_MCDONALDS = 85.5 * FPS_ESCADA_MCDONALDS;

export const EscadaMcdonalds = criarVideo({
	voz,
	mp3: "voz/escada_mcdonalds_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoMcdonalds,
	palavrasPorFrase: [4, 6, 6, 6, 6, 8, 7, 8, 8, 6, 6, 8, 7, 7, 6, 7, 7, 8, 6, 7, 7, 7, 8, 5, 5, 7, 7, 7, 6, 6, 7, 7, 8, 9, 7],
	destaque: [
		["empresa"], ["140", "bilhões"], ["final"], ["conto"], ["vendendo"], ["lanchonete", "califórnia"], ["franquear"], ["contrato", "cruel"],
		["quase", "tudo"], ["oitenta", "lojas"], ["75", "milhões"], ["quebra"], ["sócio"], ["outra", "conta"], ["alugar", "terrenos"], ["ágio"],
		["cinco", "vezes"], ["jogo"], ["avião"], ["sobrevoa"], ["escolas", "igrejas"], ["funda"], ["localização"], ["tudo"], ["dúvida"],
		["franqueado", "recusar"], ["paga"], ["preço"], ["multiplicam"], ["terrenos"], ["imobiliária"], ["2025", "mundo"], ["139", "bilhões"], ["nasceu"], ["mcdonald's"],
	],
	total: 85.5,
	card: 3,
});
