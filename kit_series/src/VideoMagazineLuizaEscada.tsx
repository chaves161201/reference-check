import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoMagazineLuiza} from "./EscadaMundoMagazineLuiza";
import voz from "./data/escada_magazineluiza_p.json";

// Escada, Magazine Luiza (22/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (40 frases).
// total = última fala (77,49 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 81,29 -> 81,5 s.
export const FPS_ESCADA_MAGAZINELUIZA = 30;
export const TOTAL_ESCADA_MAGAZINELUIZA = 81.5 * FPS_ESCADA_MAGAZINELUIZA;

export const EscadaMagazineLuiza = criarVideo({
	voz,
	mp3: "voz/escada_magazineluiza_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoMagazineLuiza,
	palavrasPorFrase: [4, 6, 6, 6, 8, 5, 6, 5, 7, 6, 7, 5, 5, 7, 4, 7, 7, 7, 4, 6, 3, 5, 7, 7, 6, 5, 5, 7, 4, 5, 6, 7, 8, 5, 6, 5, 8, 7, 5, 3],
	destaque: [
		["empresa"], ["40", "bilhões"], ["final"], ["conto"], ["tudo"], ["crescer"], ["nobres"], ["caro"],
		["barato"], ["ninguém", "compete"], ["ninguém", "quer"], ["problema"], ["pequeno"], ["tira"], ["vendedor"], ["catálogo", "computador"],
		["escolhe"], ["vazia", "vende"], ["desconfia"], ["verdade"], ["esconde"], ["concorrência"], ["barato"], ["loucura"],
		["barato"], ["dúvida"], ["nacional"], ["repete"], ["barato"], ["vitrine"], ["multiplica"], ["brasil"],
		["ninguém", "viu"], ["época"], ["2", "bilhões"], ["2025"], ["40", "bilhões"], ["ninguém"], ["criar"], ["magazine", "luiza"],
	],
	total: 81.5,
	card: 3,
});
