import {criarVideo} from "./VideoGen";
import {comCtaOpcoes} from "./cenasKit";
import {BASE_MELITTA_V2, OPCOES_MELITTA, MARIDO} from "./cenasMelittaV2";
import voz from "./data/anonima_melitta.json";
import vozTT from "./data/anonima_melitta_tt.json";

// Melitta (história 76), Instagram, modelo novo (12/12/2026): hook direto na aposta, categoria
// escondida, sem as 3 opções. total = último fim (52,57 s) + 0,5 + 0,3 + 3 (card) = 56,37 -> 56,5 s.
export const FPS_MELITTA = 30;
export const TOTAL_MELITTA = 56.5 * FPS_MELITTA;

export const AnonimaMelittaV2 = criarVideo({
	voz,
	mp3: "voz/anonima_melitta.mp3",
	quadros: BASE_MELITTA_V2,
	palavrasPorFrase: [6, 17, 17, 10, 13, 6, 20, 12, 9, 11, 2, 16, 5, 9],
	destaque: [
		["chato"],
		["toda", "cozinha", "do", "planeta"],
		["cidade", "alemã"],
		["igual"],
		["todo", "santo", "dia"],
		["motivo"],
		["pano", "reaproveitado"],
		["papel"],
		["uma", "vez", "só"],
		["aprovou"],
		["1908"],
		["40", "maiores", "alemanha"],
		["75"],
		["comenta"],
	],
	total: 56.5,
	card: 3,
});

const PALAVRAS = [6, 17, 17, 10, 13, 6, 20, 12, 9, 11, 2, 16, 5];
const DESTAQUE = [
	["chato"],
	["toda", "cozinha", "do", "planeta"],
	["cidade", "alemã"],
	["igual"],
	["todo", "santo", "dia"],
	["motivo"],
	["pano", "reaproveitado"],
	["papel"],
	["uma", "vez", "só"],
	["aprovou"],
	["1908"],
	["40", "maiores", "alemanha"],
	["75"],
];

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
// card = 62 - (último fim da voz _tt, 53,75 s + 0,5 + 0,3) = 7,45 -> 7 s.
export const AnonimaMelittaV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_melitta_tt.mp3",
	quadros: comCtaOpcoes(BASE_MELITTA_V2, OPCOES_MELITTA, "parte2", {camisaCor: MARIDO.roupa, peleCor: MARIDO.pele, cabeloCor: MARIDO.cabelo}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 7,
});
