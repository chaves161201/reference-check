import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoNatura, PPF_NATURA} from "./EscadaMundoNatura";
import voz from "./data/escada_natura_p.json";

// Escada, Natura (28/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (35 frases).
// total = última fala (73,41 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 77,21 -> 77,5 s.
export const FPS_NATURA_ESCADA = 30;
export const TOTAL_NATURA_ESCADA = 77.5 * FPS_NATURA_ESCADA;

export const EscadaNatura = criarVideo({
	voz,
	mp3: "voz/escada_natura_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoNatura,
	palavrasPorFrase: PPF_NATURA,
	destaque: [
		["empresa"], ["22", "bilhões"], ["final"], ["conto"], ["lojinha"], ["funcionários"], ["marcas", "dominam"], ["verba"], ["placa"], ["consultoria"],
		["dicas"], ["produtos"], ["vende"], ["certo", "ponto"], ["diferente"], ["lojas"], ["casas"], ["vendedoras"], ["consultoras"], ["bairro"], ["loja"],
		["tudo"], ["dúvida"], ["brasil"], ["nova"], ["treina"], ["bairro", "novo"], ["2", "mil"], ["cidades"], ["crescer"], ["país"],
		["2025"], ["22", "bilhões"], ["palavra"], ["natura"],
	],
	total: 77.5,
	card: 3,
});
