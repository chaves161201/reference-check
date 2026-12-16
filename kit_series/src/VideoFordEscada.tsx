import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoFord} from "./EscadaMundoFord";
import voz from "./data/escada_ford_p.json";

// Escada, Ford/Edsel/Mustang (16/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (39 frases).
// total = última fala (67,551 s, com 6 pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 71,351 -> 71,5 s.
export const FPS_ESCADA_FORD = 30;
export const TOTAL_ESCADA_FORD = 71.5 * FPS_ESCADA_FORD;

export const PPF_FORD = [4, 6, 6, 6, 4, 3, 5, 3, 4, 6, 8, 5, 4, 6, 3, 5, 5, 7, 7, 5, 7, 5, 6, 5, 4, 5, 7, 3, 7, 8, 5, 4, 5, 5, 8, 5, 7, 6, 7];

export const EscadaFord = criarVideo({
	voz,
	mp3: "voz/escada_ford_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoFord,
	palavrasPorFrase: PPF_FORD,
	destaque: [
		["empresa"], ["185", "bilhões"], ["final"], ["conto"], ["criar"], ["perfeito"], ["pesquisa", "público"], ["qualidade"], ["batiza"], ["herdeiro"],
		["falhar"], ["1957"], ["mercado"], ["costas"], ["pesquisas"], ["passado"], ["sinônimo"], ["ruim"], ["fracasso"], ["acabou"],
		["conserto"], ["pergunta"], ["erro"], ["equipe"], ["estudar"], ["descobre"], ["ouvir"], ["página"], ["novo", "zero"], ["plano"],
		["sete", "anos"], ["novo"], ["vinte", "dois"], ["primeiro", "dia"], ["queria"], ["2024"], ["185", "receita"], ["fracassado"], ["ford"],
	],
	total: 71.5,
	card: 3,
});
