import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoLamborghini} from "./EscadaMundoLamborghini";
import voz from "./data/escada_lamborghini_p.json";

// Escada, Lamborghini (25/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (37 frases).
// total = última fala (80,93 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 84,73 -> 85 s.
export const FPS_LAMBO_ESCADA = 30;
export const TOTAL_LAMBO_ESCADA = 85 * FPS_LAMBO_ESCADA;
export const PPF_LAMBO = [
	4, 7, 6, 6, 6, 7, 7, 6, 6, 5, 5, 7, 7, 8, 6, 6, 6, 6, 6, 6, 7, 8, 8, 8, 7, 5, 7, 5, 7, 7, 6, 7, 9, 6, 8, 7, 7,
];

export const EscadaLamborghini = criarVideo({
	voz,
	mp3: "voz/escada_lamborghini_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoLamborghini,
	palavrasPorFrase: PPF_LAMBO,
	destaque: [
		["marca"], ["3", "bilhões"], ["final"], ["conto"],
		["tratores"], ["prospera"], ["esportivo", "luxo"], ["embreagem", "defeito"], ["reclamar"], ["horas"], ["ninguém"], ["ninguém", "ouviu"],
		["promete"], ["melhor"], ["oficina"], ["engenheiros", "rival"], ["salário"], ["vingança"],
		["pronto"], ["mundo"], ["rival"], ["compara"], ["vencer"], ["devia", "existir"],
		["respeito"], ["dúvida"], ["marca"], ["fábrica", "verdade"],
		["ousado"], ["touro"], ["supera"], ["colecionadores"], ["crescer"],
		["2025", "recorde"], ["3", "bilhões"], ["atendido"], ["lamborghini"],
	],
	total: 85,
	card: 3,
});
