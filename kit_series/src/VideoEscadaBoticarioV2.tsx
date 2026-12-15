import React from "react";
import {criarVideo} from "./VideoGen";
import {CardAnonima} from "./cenasKit";
import {MundoEscada} from "./EscadaMundo";
import voz from "./data/escada_boticario_v2b.json";

// Escada V2, O Boticário (15/12/2026): mundo contínuo, 1 frase = 1 movimento de câmera (41 frases).
// total = última fala (81,4 s, com pausas de 0,8 a 1 s nos pontos de virada) + 0,3 + 3 (card) = 84,7 -> 85 s.
export const FPS_ESCADA2 = 30;
export const TOTAL_ESCADA2 = 85.0 * FPS_ESCADA2;

export const EscadaBoticarioV2 = criarVideo({
	voz,
	mp3: "voz/escada_boticario_v2b.mp3",
	quadros: [{n: 1, tempo: "", titulo: "Card final", texto: "Chuta a Empresa", Cena: CardAnonima as React.FC}],
	mundo: MundoEscada,
	palavrasPorFrase: [4, 6, 6, 6, 6, 7, 6, 5, 5, 6, 6, 7, 5, 5, 7, 6, 7, 8, 8, 5, 5, 5, 4, 7, 5, 5, 5, 5, 4, 4, 5, 6, 6, 7, 5, 4, 4, 6, 8, 7, 7],
	destaque: [
		["empresa"], ["40", "bilhões"], ["final"], ["conto"], ["bioquímica"], ["farmácia"], ["curitiba"], ["caros"], ["aluga"], ["ladeira"],
		["barato"], ["ninguém", "quer"], ["observando"], ["ladeira"], ["subir"], ["esperar"], ["vitrine"], ["própria"], ["vende"], ["ladeira"],
		["certo"], ["ruim"], ["aeroporto"], ["perfume"], ["impossível"], ["tudo"], ["dúvida"], ["brasil"], ["propaganda"], ["comissárias"],
		["cidades"], ["anúncio"], ["voa"], ["procura"], ["convites"], ["franquias"], ["franquia"], ["2025"], ["38", "bilhões"], ["ninguém"], ["boticário"],
	],
	total: 85.0,
	card: 3,
});
