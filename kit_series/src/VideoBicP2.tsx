import {criarVideo} from "./VideoGen";
import {QUADROS_BIC_P2} from "./cenasBicP2";
import voz from "./data/parte2_bic.json";

export const Parte2Bic = criarVideo({
	voz,
	mp3: "voz/parte2_bic.mp3",
	quadros: QUADROS_BIC_P2,
	palavrasPorFrase: [15, 10, 12, 14, 4, 9, 6, 15, 14, 11, 6, 5, 14, 15, 9],
	destaque: [
		["parte", "2"],
		["lászló", "biró", "bic", "cristal"],
		["cilindro", "rotativa"],
		["bolinha", "aço"],
		["caneta", "esferográfica"],
		["hungria"],
		["argentina"],
		["budapeste"],
		["marcel", "bich"],
		["h"],
		["1950"],
		["sumiu"],
		["mundo"],
		["crédito"],
		["salva", "comenta"],
	],
});
