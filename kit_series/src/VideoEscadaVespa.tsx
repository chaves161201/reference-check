import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoVespa} from "./EscadaMundoVespa";
import voz from "./data/escada_vespa_p.json";

// Escada, Vespa (15/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (40 frases).
// total = última fala (79,2 s, com pausas de 0,5 s nos pontos de virada) + 0,3 + 0,5 + 3 (card) = 83,0 s.
export const FPS_ESCADA_VESPA = 30;
export const TOTAL_ESCADA_VESPA = 83.0 * FPS_ESCADA_VESPA;

export const PPF_VESPA = [4, 7, 6, 6, 8, 4, 6, 5, 8, 4, 6, 5, 5, 6, 5, 7, 5, 6, 6, 5, 7, 4, 7, 6, 5, 7, 5, 7, 7, 5, 5, 6, 4, 7, 8, 6, 7, 8, 7, 7];

export const EscadaVespa = criarVideo({
	voz,
	mp3: "voz/escada_vespa_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoVespa,
	palavrasPorFrase: PPF_VESPA,
	destaque: [
		["veículo"], ["19", "milhões"], ["final"], ["conto"], ["fábrica", "militares"], ["guerra"], ["aeronáutica", "encomendar"], ["contrato"], ["crise", "abastecimento"], ["dinheiro"],
		["encomendas"], ["engenheiros"], ["novo"], ["barato", "econômico", "fácil"], ["qualquer"], ["pedido"], ["motos"], ["pesadas", "manobrar"], ["pneu"], ["corrente"],
		["engenheiro", "aviões"], ["projetista"], ["foge"], ["avantajado", "cintura"], ["design"], ["projeto"], ["comentário", "casual"], ["nome"], ["ninguém", "planejou"], ["pronto"],
		["dúvida"], ["mundo"], ["revista"], ["time", "italiano"], ["biga", "romana"], ["aprovação"], ["sucesso"], ["2021", "19", "milhões"], ["contrato"], ["vespa"],
	],
	total: 83.0,
	card: 3,
});
