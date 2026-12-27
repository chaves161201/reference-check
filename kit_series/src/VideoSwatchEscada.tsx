import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoSwatch, PPF_SWATCH} from "./EscadaMundoSwatch";
import voz from "./data/escada_swatch_p.json";

// Escada, Swatch (27/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (37 frases).
// total = última fala (76,37 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 80,17 -> 80,5 s.
export const FPS_SWATCH_ESCADA = 30;
export const TOTAL_SWATCH_ESCADA = 80.5 * FPS_SWATCH_ESCADA;

export const EscadaSwatch = criarVideo({
	voz,
	mp3: "voz/escada_swatch_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoSwatch,
	palavrasPorFrase: PPF_SWATCH,
	destaque: [
		["empresa"], ["7", "francos"], ["final"], ["conto"], ["fábrica"], ["durar"], ["japão"], ["precisos"], ["terços"], ["emprego"],
		["poço"], ["rival"], ["relógio"], ["91", "51"], ["plástico"], ["barato"], ["fusão"], ["bastava"], ["certa"], ["moda"],
		["cores", "coleções"], ["coleção"], ["moda"], ["fábrica"], ["dúvida"], ["querer"], ["colecionável"], ["artistas"], ["pessoas"], ["fila"],
		["corrida"], ["1992"], ["seu"], ["7"], ["suíços"], ["poço"], ["swatch"],
	],
	total: 80.5,
	card: 3,
});
