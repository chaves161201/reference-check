import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoLacoste} from "./EscadaMundoLacoste";
import voz from "./data/escada_lacoste_p.json";

// Escada, Lacoste (21/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (37 frases).
// total = última fala (80,23 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 84,03 -> 84,5 s.
export const FPS_ESCADA_LACOSTE = 30;
export const TOTAL_ESCADA_LACOSTE = 84.5 * FPS_ESCADA_LACOSTE;

export const EscadaLacoste = criarVideo({
	voz,
	mp3: "voz/escada_lacoste_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoLacoste,
	palavrasPorFrase: [4, 6, 6, 6, 5, 7, 4, 5, 6, 6, 6, 6, 7, 6, 5, 6, 7, 8, 5, 5, 5, 6, 5, 7, 6, 6, 6, 7, 7, 8, 6, 6, 7, 7, 9, 8, 7],
	destaque: [
		["marca"], ["3", "euros"], ["final"], ["conto"], ["tenista"], ["1926"], ["linho"], ["colarinho"], ["sufoca"], ["desempenho"],
		["decide"], ["sufoca"], ["quadra"], ["curta"], ["vaia"], ["aplaude"], ["jornalistas"], ["escândalo"], ["reclamação"], ["dúvida"],
		["cena"], ["confecção"], ["fãs"], ["graça"], ["procura"], ["propõe"], ["aceita"], ["tudo"], ["ataca"], ["apelido"],
		["marca"], ["identidade"], ["símbolo"], ["sinônimo"], ["euros"], ["quadra"], ["lacoste"],
	],
	total: 84.5,
	card: 3,
});
