export const FPS = 30;

type Frase = {texto: string; destaque: string[]; quadro: number};

const FRASES: Frase[] = [
	{quadro: 1, texto: "Existe um nome de sorvete que não significa absolutamente nada em dinamarquês.", destaque: ["absolutamente", "nada"]},
	{quadro: 1, texto: "E essa marca virou sinônimo de sorvete premium no mundo inteiro.", destaque: ["premium"]},
	{quadro: 2, texto: "Tudo começou em Nova York, nos Estados Unidos, no início dos anos mil novecentos e sessenta.", destaque: ["nova", "york"]},
	{quadro: 2, texto: "Um fabricante de sorvete e a família dele faziam sorvetes de qualidade altíssima havia trinta anos.", destaque: ["altíssima", "trinta", "anos"]},
	{quadro: 3, texto: "Mas ninguém ligava.", destaque: ["ninguém"]},
	{quadro: 3, texto: "O motivo era simples: o sorvete era americano.", destaque: ["americano"]},
	{quadro: 4, texto: "Naquela época, as pessoas acreditavam que o melhor sorvete do mundo era o dinamarquês.", destaque: ["dinamarquês"]},
	{quadro: 5, texto: "Quando descobriam a origem do produto, os clientes reagiam com decepção.", destaque: ["decepção"]},
	{quadro: 5, texto: "Puxa, jurava que era dinamarquês.", destaque: ["dinamarquês"]},
	{quadro: 5, texto: "Essa frase virou o maior problema do negócio.", destaque: ["maior", "problema"]},
	{quadro: 6, texto: "Ele não tentou combater o preconceito.", destaque: ["não", "tentou", "combater"]},
	{quadro: 6, texto: "Em vez disso, aproveitou-se dele.", destaque: ["aproveitou-se"]},
	{quadro: 7, texto: "Ele foi até uma biblioteca para pesquisar o idioma dinamarquês.", destaque: ["biblioteca"]},
	{quadro: 7, texto: "E criou uma palavra que soasse escandinava.", destaque: ["escandinava"]},
	{quadro: 8, texto: "Só que essa palavra não significava nada.", destaque: ["nada"]},
	{quadro: 8, texto: "Era completamente inventada, nem em dinamarquês, nem em nenhum outro idioma.", destaque: ["inventada"]},
	{quadro: 9, texto: "Mas ela soava exatamente como os consumidores imaginavam que deveria soar.", destaque: ["exatamente"]},
	{quadro: 10, texto: "Em mil novecentos e sessenta e um, nascia a grife dos sorvetes finos.", destaque: ["sorvetes", "finos"]},
	{quadro: 11, texto: "Hoje, ela é vendida em mais de cinquenta países.", destaque: ["cinquenta", "países"]},
	{quadro: 12, texto: "E você provavelmente já viu essa marca no freezer de um supermercado.", destaque: ["freezer"]},
	{quadro: 13, texto: "Um nome não precisa ter ligação com a origem do produto.", destaque: ["origem"]},
	{quadro: 13, texto: "As sandálias Havaianas não são produzidas no Havaí.", destaque: ["havaianas"]},
	{quadro: 13, texto: "As Lojas Americanas são brasileiras.", destaque: ["brasileiras"]},
	{quadro: 13, texto: "E a cerveja Antarctica não vem do continente gelado.", destaque: ["antarctica"]},
];

const LEAD = 0.5;
const SEG_PALAVRA = 0.28;
const PAUSA = 0.25;
const CTA_SEG = 2.0;
const CARD_SEG = 4.5;

const norm = (w: string) => w.toLowerCase().replace(/[.,:;!?]/g, "");

export type Palavra = {texto: string; ini: number; destaque: boolean};
export type FraseT = {quadro: number; ini: number; fim: number; chunks: Palavra[][]};

let t = LEAD;
export const FRASES_T: FraseT[] = FRASES.map((f) => {
	const ws = f.texto.split(" ");
	const pesos = ws.map((w) => norm(w).length + 2);
	const total = pesos.reduce((a, b) => a + b, 0);
	const dur = ws.length * SEG_PALAVRA;
	let acc = 0;
	const palavras: Palavra[] = ws.map((w, i) => {
		const p = {texto: w, ini: t + (acc / total) * dur, destaque: f.destaque.includes(norm(w))};
		acc += pesos[i];
		return p;
	});
	const n = Math.ceil(ws.length / 6);
	const tam = Math.ceil(ws.length / n);
	const chunks = Array.from({length: n}, (_, k) => palavras.slice(k * tam, (k + 1) * tam));
	const r = {quadro: f.quadro, ini: t, fim: t + dur, chunks};
	t += dur + PAUSA;
	return r;
});

export const FIM_NARRACAO = FRASES_T[FRASES_T.length - 1].fim;
export const FIM_LEGENDA = FIM_NARRACAO + 0.5;

export type CenaT = {n: number; from: number; dur: number};

const iniQuadro = (n: number) => (n === 1 ? 0 : FRASES_T.find((f) => f.quadro === n)!.ini - PAUSA / 2);

const marcas: number[] = [];
for (let n = 1; n <= 13; n++) marcas.push(iniQuadro(n));
marcas.push(FIM_LEGENDA);
marcas.push(FIM_LEGENDA + CTA_SEG);
marcas.push(FIM_LEGENDA + CTA_SEG + CARD_SEG);

export const CENAS_T: CenaT[] = Array.from({length: 15}, (_, i) => ({
	n: i + 1,
	from: Math.round(marcas[i] * FPS),
	dur: Math.round(marcas[i + 1] * FPS) - Math.round(marcas[i] * FPS),
}));

export const TOTAL_FRAMES = Math.round(marcas[15] * FPS);
