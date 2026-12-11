import {criarVideo, FPS_GEN, TOTAL_30} from "./VideoGen";
import {QUADROS_ITUNES} from "./cenasItunes";
import {QUADROS_LOCALIZA} from "./cenasLocaliza";
import {QUADROS_BARBIE} from "./cenasBarbie";
import {QUADROS_VICTORIASSECRET} from "./cenasVictoriasSecret";
import vozItunes from "./data/anonima_itunes_30.json";
import vozLocaliza from "./data/anonima_localiza_30.json";
import vozBarbie from "./data/anonima_barbie_30.json";
import vozVictoriasSecret from "./data/anonima_victoriassecret_30.json";

// Versões de 30 s do Reels Anônima (teste de 10/12/2026). O TikTok continua com 62 s.
// Mesmo cenário e mesmas cenas da versão longa; só ficam as frases essenciais e o card final dura 3 s.
export const FPS_30 = FPS_GEN;
export {TOTAL_30};

const so = (quadros: typeof QUADROS_ITUNES, ns: number[]) => ns.map((n) => quadros.find((q) => q.n === n)!);

export const AnonimaItunes30 = criarVideo({
	voz: vozItunes,
	mp3: "voz/anonima_itunes_30.mp3",
	quadros: so(QUADROS_ITUNES, [1, 3, 5, 8, 10, 11, 12, 13]),
	palavrasPorFrase: [7, 14, 10, 15, 7, 14, 9],
	destaque: [["dessa", "empresa"], ["20%", "5%"], ["napster", "continuou"], ["fora", "radical"], ["99", "centavos"], ["2003", "milhão"], ["comenta"]],
	total: 30,
	card: 3,
});

export const AnonimaLocaliza30 = criarVideo({
	voz: vozLocaliza,
	mp3: "voz/anonima_localiza_30.mp3",
	quadros: so(QUADROS_LOCALIZA, [1, 4, 6, 8, 9, 10, 12, 13]),
	palavrasPorFrase: [7, 22, 14, 7, 12, 11, 9],
	destaque: [["dessa", "empresa"], ["office-boy", "negócio"], ["1973", "petróleo"], ["24", "dia"], ["aluguel", "hora"], ["500", "carros"], ["comenta"]],
	total: 30,
	card: 3,
});

export const AnonimaBarbie30 = criarVideo({
	voz: vozBarbie,
	mp3: "voz/anonima_barbie_30.mp3",
	quadros: so(QUADROS_BARBIE, [1, 3, 5, 6, 7, 9, 11, 12, 13]),
	palavrasPorFrase: [7, 21, 8, 8, 11, 5, 9, 9],
	destaque: [["dessa", "empresa"], ["10", "bonecas"], ["boneca", "adulto"], ["caro", "engavetou"], ["vitrine", "europa"], ["1959"], ["1", "bilhão"], ["comenta"]],
	total: 30,
	card: 3,
});

export const AnonimaVictoriasSecret30 = criarVideo({
	voz: vozVictoriasSecret,
	mp3: "voz/anonima_victoriassecret_30.mp3",
	quadros: so(QUADROS_VICTORIASSECRET, [1, 3, 5, 6, 8, 10, 12, 13]),
	palavrasPorFrase: [7, 14, 13, 11, 14, 15, 9],
	destaque: [["dessa", "empresa"], ["1982", "falida"], ["homens", "mulher"], ["sedução", "perfume"], ["europeia", "unidos"], ["7", "800"], ["comenta"]],
	total: 30,
	card: 3,
});
