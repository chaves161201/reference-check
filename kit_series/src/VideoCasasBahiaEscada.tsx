import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoCasasBahia} from "./EscadaMundoCasasBahia";
import voz from "./data/escada_casasbahia_p.json";

// Escada, Casas Bahia (20/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (40 frases).
// total = última fala (84,629 s, com pausas de 0,5 s nos pontos de virada) + 0,5 + 0,3 + 3 (card) = 88,429 -> 88,5 s.
export const FPS_ESCADA_CASASBAHIA = 30;
export const TOTAL_ESCADA_CASASBAHIA = 88.5 * FPS_ESCADA_CASASBAHIA;

export const EscadaCasasBahia = criarVideo({
	voz,
	mp3: "voz/escada_casasbahia_p.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoCasasBahia,
	palavrasPorFrase: [4, 6, 6, 6, 7, 6, 7, 7, 6, 6, 6, 7, 7, 6, 8, 6, 7, 6, 5, 7, 7, 6, 8, 7, 5, 5, 5, 6, 6, 5, 6, 7, 7, 6, 7, 7, 6, 7, 8, 8],
	destaque: [
		["empresa"], ["30", "bilhões"], ["final"], ["conto"], ["brasil"], ["guerra"], ["mascate"], ["lojista"],
		["atende"], ["nordestinos"], ["costas"], ["quer"], ["repara"], ["atrasa"], ["setenta"], ["pagam"],
		["tinha"], ["lojinha"], ["cadastrados"], ["endereço"], ["dedo"], ["rua"], ["mundo"], ["cheia"],
		["dúvida"], ["rede"], ["propaganda"], ["invadem"], ["fila"], ["vizinhos"], ["anúncio"], ["propaganda"],
		["outra"], ["bairro"], ["pobreza"], ["para"], ["2025"], ["30", "bilhões"], ["ninguém"], ["bahia"],
	],
	total: 88.5,
	card: 3,
});
