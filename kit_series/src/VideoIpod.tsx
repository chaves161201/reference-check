import {criarVideo} from "./VideoGen";
import {BASE_IPOD, OPCOES_IPOD} from "./cenasIpod";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import voz from "./data/anonima_ipod.json";
import vozTT from "./data/anonima_ipod_tt.json";

// Apple / Steve Jobs / iPod (história 32), Instagram, modelo novo (12/12/2026): hook direto na
// aposta, categoria escondida, sem as 3 opções (CTA direto). total = último fim (53,916 s) + 0,5 + 0,3 + 3 (card)
// = 57,716 s -> 58 s.
export const FPS_IPOD = 30;
export const TOTAL_IPOD = 58 * FPS_IPOD;

const PALAVRAS = [5, 4, 9, 8, 5, 9, 9, 8, 9, 7, 10, 10, 9, 7, 11, 18];
const DESTAQUE = [
	["erro", "simples"],
	["ouro"],
	["sucesso"],
	["nada"],
	["pessoalmente"],
	["música"],
	["editor", "de", "música"],
	["viria", "depois", "disso"],
	["locomover", "ouvindo"],
	["não", "existia"],
	["walkman", "do", "século", "21"],
	["outubro", "de", "2001"],
	["170", "milhões"],
	["70%", "do", "mercado", "mundial"],
	["33%"],
	["276", "milhões", "de", "dólares"],
];

export const AnonimaIpod = criarVideo({
	voz,
	mp3: "voz/anonima_ipod.mp3",
	quadros: BASE_IPOD,
	palavrasPorFrase: [...PALAVRAS, 9],
	destaque: [...DESTAQUE, ["comenta"]],
	total: 58,
	card: 3,
});

// TikTok (Parte 1): mesmo vídeo, CTA trocado pelas 3 opções + "Parte 2!".
export const AnonimaIpodTT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_ipod_tt.mp3",
	quadros: comCtaOpcoes(BASE_IPOD, OPCOES_IPOD, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [...PALAVRAS, 5, 6],
	destaque: [...DESTAQUE, ["comenta"], ["parte", "2"]],
	total: 62,
	card: 5,
});
