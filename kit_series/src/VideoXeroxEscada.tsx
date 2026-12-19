import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoXerox} from "./EscadaMundoXerox";
import voz from "./data/escada_xerox_p.json";

// Escada, Xerox (19/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (36 frases).
// total = última fala (84,491 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 88,291 -> 88,5 s.
export const FPS_ESCADA_XEROX = 30;
export const TOTAL_ESCADA_XEROX = 88.5 * FPS_ESCADA_XEROX;

export const EscadaXerox = criarVideo({
	voz,
	mp3: "voz/escada_xerox_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoXerox,
	palavrasPorFrase: [4, 7, 6, 6, 6, 5, 7, 5, 6, 7, 6, 8, 7, 6, 8, 6, 7, 7, 6, 7, 7, 8, 5, 5, 5, 7, 7, 7, 8, 7, 6, 8, 6, 11, 8, 7],
	destaque: [
		["empresa"], ["7", "bilhões"], ["final"], ["conto"], ["física"], ["economia"], ["eletrônicos"], ["patentes"],
		["cansa"], ["copiar", "documentos"], ["carbono"], ["repetir"], ["inventar"], ["decide"], ["biblioteca"], ["química"],
		["experimentos"], ["pesquisa"], ["anos"], ["máquina"], ["copia"], ["vindo"], ["pronto"], ["dúvida"], ["comprar"],
		["grandes", "empresas"], ["investir"], ["não"], ["derruba"], ["pequena", "firma"], ["esquisita"], ["aposta"],
		["trocou", "nome"], ["bilhões"], ["nasceu"], ["xerox"],
	],
	total: 88.5,
	card: 3,
});
