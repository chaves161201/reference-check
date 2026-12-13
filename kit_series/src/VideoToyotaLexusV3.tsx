import {criarVideo} from "./VideoGen";
import {BASE_TOYOTALEXUS_V3} from "./cenasToyotaLexusV3";
import voz from "./data/anonima_toyotalexus_v3.json";

// Toyota/Lexus, versão 3 (13/12/2026, Instagram): hook direto, categoria escondida (nenhum carro na tela), sem opções.
// total = último fim (54,57 s) + 0,5 + 0,3 + 3 = 58,4 -> 58,5 s.
export const FPS_TOYOTALEXUS_V3 = 30;
export const TOTAL_TOYOTALEXUS_V3 = 58.5 * FPS_TOYOTALEXUS_V3;

export const AnonimaToyotaLexusV3 = criarVideo({
	voz,
	mp3: "voz/anonima_toyotalexus_v3.mp3",
	quadros: BASE_TOYOTALEXUS_V3,
	palavrasPorFrase: [7, 7, 12, 9, 14, 21, 12, 15, 10, 13, 5, 15, 6, 9],
	destaque: [
		["barata"],
		["1980"],
		["econômico"],
		["impossível"],
		["peça"],
		["califórnia"],
		["golfe"],
		["desempenho"],
		["zero"],
		["perfeição"],
		["6", "anos"],
		["1989"],
		["venceu"],
		["comenta"],
	],
	total: 58.5,
	card: 3,
});
