import {criarVideo, FPS_GEN, TOTAL_GEN} from "./VideoGen";
import {QUADROS_LOCALIZA} from "./cenasLocaliza";
import voz from "./data/anonima_localiza.json";

export const FPS_LOCALIZA = FPS_GEN;
export const TOTAL_LOCALIZA = TOTAL_GEN;

const PALAVRAS = [7, 15, 14, 15, 14, 13, 14, 17, 12, 11, 13, 9];
const DESTAQUE = [
	["dessa", "empresa"],
	["office-boy", "locadora"],
	["tabela", "preços"],
	["negócio", "desses"],
	["1973", "locadora"],
	["crise", "petróleo"],
	["dispararam", "diferenciais"],
	["24", "7"],
	["aluguel", "hora"],
	["6", "500"],
	["maior", "américa"],
	["comenta"],
];

export const AnonimaLocaliza = criarVideo({voz, mp3: "voz/anonima_localiza.mp3", quadros: QUADROS_LOCALIZA, palavrasPorFrase: PALAVRAS, destaque: DESTAQUE});

// Versão TikTok (AnonimaLocalizaTT) é adicionada na etapa 5, depois que o clipe de CTA for gerado
// (precisa de src/data/anonima_localiza_tt.json, que só existe depois do script cta_tiktok.mjs).
