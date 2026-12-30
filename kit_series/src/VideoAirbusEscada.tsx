import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoAirbus, PPF_AIRBUS} from "./EscadaMundoAirbus";
import voz from "./data/escada_airbus_p.json";

// Escada, Airbus (30/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (41 frases).
// total = última fala (81,33 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 85,13 -> 85,5 s.
export const FPS_AIRBUS_ESCADA = 30;
export const TOTAL_AIRBUS_ESCADA = 85.5 * FPS_AIRBUS_ESCADA;

export const EscadaAirbus = criarVideo({
	voz,
	mp3: "voz/escada_airbus_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoAirbus,
	palavrasPorFrase: PPF_AIRBUS,
	destaque: [
		["empresa"], ["70", "bilhoes"], ["final"], ["conto"], ["avioes"], ["gigante"], ["90"], ["vizinho"], ["pequeno"], ["gigante"], ["errado"],
		["orgulho"], ["rivais"], ["brigar"], ["unir", "forcas"], ["paises"], ["mesa"], ["improvavel"],
		["escala"], ["duvida"], ["empresa"], ["controle"],
		["1970"], ["sociedade"], ["fabrica"], ["escala"], ["virou", "empresa"],
		["inova"], ["modernos"], ["europa"], ["reconquista"], ["reconquista"],
		["ali"], ["oceano"], ["americanos"], ["gigante"], ["unidos"],
		["2024"], ["70", "bilhoes"], ["rivais"], ["airbus"],
	],
	total: 85.5,
	card: 3,
});
