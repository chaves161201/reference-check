import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoJacuzzi} from "./EscadaMundoJacuzzi";
import voz from "./data/escada_jacuzzi_p.json";

// Escada, Jacuzzi (23/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (36 frases).
// total = última fala (70,58 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 74,38 -> 74,5 s.
export const FPS_JACUZZI_ESCADA = 30;
export const TOTAL_JACUZZI_ESCADA = 74.5 * FPS_JACUZZI_ESCADA;
export const PPF_JACUZZI = [
	4, 7, 6, 6, 5, 5, 6, 6, 6, 7, 7, 9, 6, 8, 6, 6, 7, 5, 6, 7, 4, 6, 5, 8, 5, 7, 7, 7, 6, 7, 9, 7, 5, 6, 8, 7,
];

export const EscadaJacuzzi = criarVideo({
	voz,
	mp3: "voz/escada_jacuzzi_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoJacuzzi,
	palavrasPorFrase: PPF_JACUZZI,
	destaque: [
		["empresa"], ["paises"], ["final"], ["conto"],
		["familia"], ["helices"], ["irrigacao"], ["artrite"], ["hidroterapia"], ["cara"], ["decide"], ["cura"],
		["bombas"], ["banheira"], ["forca"], ["jatos"], ["dor"], ["musculos"], ["esperava"], ["tratamento"],
		["melhorou"], ["resolveu"], ["duvida"], ["vender"],
		["alem"], ["verdade"], ["fabrica"], ["hoteis"], ["spas"], ["casas"], ["luxo"], ["negocio"],
		["marca"], ["paises"], ["aliviar"], ["jacuzzi"],
	],
	total: 74.5,
	card: 3,
});
