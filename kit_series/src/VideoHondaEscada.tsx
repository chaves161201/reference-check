import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoHonda} from "./EscadaMundoHonda";
import voz from "./data/escada_honda_p.json";

// Escada, Honda (24/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (36 frases).
// total = última fala (77,4 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 81,2 -> 81,5 s.
export const FPS_HONDA_ESCADA = 30;
export const TOTAL_HONDA_ESCADA = 81.5 * FPS_HONDA_ESCADA;
export const PPF_HONDA = [
	4, 8, 6, 6, 6, 5, 7, 7, 7, 7, 7, 6, 5, 6, 6, 6, 6, 8, 6, 6, 6, 6, 7, 5, 5, 4, 5, 6, 8, 6, 7, 8, 5, 6, 8, 7,
];

export const EscadaHonda = criarVideo({
	voz,
	mp3: "voz/escada_honda_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoHonda,
	palavrasPorFrase: PPF_HONDA,
	destaque: [
		["empresa"], ["500", "milhões"], ["final"], ["conto"],
		["grandes"], ["1959"], ["péssima"], ["caras", "defeito"], ["embreagem", "vaza"], ["pedido"], ["ninguém", "queria"],
		["pequenas"], ["circular"], ["cinquentinhas"], ["repara"], ["representante"], ["cinquentinhas"], ["não", "podia"],
		["aposta", "errado"], ["catálogo"], ["diversão"], ["divertindo"], ["ninguém", "esperava"],
		["vende"], ["dúvida"], ["americanos"], ["pequeno"],
		["quatro", "anos"], ["metade", "mercado"], ["fabricado"], ["história"], ["mundo"],
		["hoje"], ["500", "milhões"], ["proibido"], ["honda"],
	],
	total: 81.5,
	card: 3,
});
