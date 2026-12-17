import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoHarley} from "./EscadaMundoHarley";
import voz from "./data/escada_harley_p.json";

// Escada, Harley-Davidson / Vaughn Beals (17/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (39 frases).
// total = última fala (76,468 s, com 6 pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 80,268 -> 80,5 s.
export const FPS_ESCADA_HARLEY = 30;
export const TOTAL_ESCADA_HARLEY = 80.5 * FPS_ESCADA_HARLEY;

export const PPF_HARLEY = [4, 6, 6, 6, 5, 4, 6, 4, 4, 4, 5, 6, 6, 6, 6, 5, 5, 6, 8, 8, 5, 7, 5, 8, 6, 5, 4, 6, 6, 7, 4, 7, 7, 7, 9, 6, 7, 6, 7];

export const EscadaHarley = criarVideo({
	voz,
	mp3: "voz/escada_harley_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoHarley,
	palavrasPorFrase: PPF_HARLEY,
	destaque: [
		["empresa"], ["45", "bilhões"], ["final"], ["conto"], ["fábrica"], ["concorrentes"], ["baratas"], ["defeito"], ["óleo"], ["barulho"],
		["fiéis"], ["poço"], ["fechada"], ["motoqueiros"], ["estrada"], ["pesquisa"], ["cliente"], ["customizado"], ["jogo"], ["querem"],
		["dúvida"], ["fábrica"], ["engenheiros"], ["cliente"], ["chassi"], ["chamas"], ["cromadas"], ["fábrica"], ["clube"], ["moto"],
		["anuidade"], ["colecionador"], ["membros"], ["anuidade"], ["receita"], ["fatura"], ["bilhões"], ["encontros"], ["harley-davidson"],
	],
	total: 80.5,
	card: 3,
});
