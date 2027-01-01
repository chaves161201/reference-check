import {criarVideo} from "./VideoGen";
import {comCtaOpcoes} from "./cenasKit";
import {BASE_RODIZIO, OPCOES_RODIZIO, DONO} from "./cenasRodizio";
import voz from "./data/anonima_rodizio.json";
import vozTT from "./data/anonima_rodizio_tt.json";

// Fogo de Chão / rodízio (história 64), Instagram, modelo novo (12/12/2026): hook direto na aposta,
// categoria escondida, sem as 3 opções. Narração ajustada para 54,094 s (fator 1,08 aplicado na
// etapa 3); total = 54,094 + 0,5 + 0,3 + 3 (card) = 57,894 -> 58 s.
export const FPS_RODIZIO = 30;
export const TOTAL_RODIZIO = 58 * FPS_RODIZIO;

const PALAVRAS = [6, 5, 18, 7, 9, 6, 15, 9, 10, 15, 8, 16, 15, 15, 9, 12];
const DESTAQUE = [
	["hábito", "do", "mundo"],
	["propósito"],
	["caos", "total"],
	["1965"],
	["sempre", "cheio"],
	["trocando", "tudo"],
	["conta"],
	["confusão", "virava", "rotina"],
	["nada", "mudava"],
	["loucura"],
	["abraçá-lo"],
	["preço", "fixo"],
	["todas", "as", "mesas"],
	["adoraram", "a", "novidade"],
	["quatro", "cantos", "do", "país"],
	["ganhou", "o", "mundo", "inteiro"],
];

export const AnonimaRodizio = criarVideo({
	voz,
	mp3: "voz/anonima_rodizio.mp3",
	quadros: BASE_RODIZIO,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!". Narração _tt termina em
// 55,26 s; card = 62 - (55,26 + 0,5 + 0,3) = 5,94 -> 5,5 s.
export const AnonimaRodizioTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_rodizio_tt.mp3",
	quadros: comCtaOpcoes(BASE_RODIZIO, OPCOES_RODIZIO, "parte2", {camisaCor: DONO.roupa, peleCor: DONO.pele, cabeloCor: DONO.cabelo}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 5.5,
});
