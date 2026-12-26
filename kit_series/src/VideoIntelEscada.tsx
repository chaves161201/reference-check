import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoIntel} from "./EscadaMundoIntel";
import voz from "./data/escada_intel_p.json";

// Escada, Intel (26/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (42 frases).
// total = última fala (82,08 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 85,88 -> 86 s.
export const FPS_INTEL_ESCADA = 30;
export const TOTAL_INTEL_ESCADA = 86 * FPS_INTEL_ESCADA;
export const PPF_INTEL = [
	4, 7, 6, 6, 7, 6, 5, 6, 6, 6, 6, 6, 6, 6, 5, 6, 5, 5, 6, 5, 6, 5, 7, 5, 7, 6, 7, 6, 6, 5, 7, 5, 7, 7, 7, 7, 5, 7, 5, 6, 8, 7,
];

export const EscadaIntel = criarVideo({
	voz,
	mp3: "voz/escada_intel_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoIntel,
	palavrasPorFrase: PPF_INTEL,
	destaque: [
		["criar", "empresa"], ["50", "bilhões"], ["final"], ["conto"],
		["empresa", "chips"], ["memória"], ["japão"], ["preço", "qualidade"], ["despencam"], ["vale", "morte"],
		["sócio"], ["saída"], ["pergunta", "estranha"], ["trocassem", "estranho"], ["faria"], ["pergunta", "estranho"],
		["pestanejar"], ["tiraria"], ["porta", "sai"], ["pensa"], ["volta", "porta"], ["porta", "giratória"],
		["estranho"], ["dúvida"], ["abandonar", "famoso"],
		["decide"], ["fecha", "memória"], ["troca", "máquinas"], ["chip", "novo"], ["pequeno", "rápido"], ["adeus", "antigo"],
		["etiqueta"], ["computador", "chip"], ["mundo"], ["quase", "todo"], ["japoneses", "memória"], ["longe"], ["etiqueta", "canto"],
		["2025", "faturou"], ["52", "bilhões"], ["pergunta", "estranho"], ["intel"],
	],
	total: 86,
	card: 3,
});
