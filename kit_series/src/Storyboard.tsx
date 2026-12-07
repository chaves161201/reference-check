import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, H, useOswald, W} from "./base";
import {CenaBiblioteca, CenaSorveteria, CenaSupermercado} from "./cenas";
import {
	Cena1961,
	CenaCard,
	CenaCTA,
	CenaDecisao,
	CenaGancho,
	CenaGlobo,
	CenaInventada,
	CenaLicao,
	CenaNinguemLigava,
	CenaNovaYork,
	CenaSonho,
	CenaSoouCerto,
} from "./cenasHistoria";

export type Quadro = {
	n: number;
	tempo: string;
	titulo: string;
	texto: string;
	Cena: React.FC;
};

export const QUADROS: Quadro[] = [
	{n: 1, tempo: "0 s", titulo: "Gancho", texto: "Existe um nome de sorvete que não significa absolutamente nada em dinamarquês. E essa marca virou sinônimo de sorvete premium no mundo inteiro.", Cena: CenaGancho},
	{n: 2, tempo: "7 s", titulo: "Nova York, anos 60", texto: "Tudo começou em Nova York, nos Estados Unidos, no início dos anos mil novecentos e sessenta. Um fabricante de sorvete e a família dele faziam sorvetes de qualidade altíssima havia trinta anos.", Cena: CenaNovaYork},
	{n: 3, tempo: "17 s", titulo: "Ninguém ligava", texto: "Mas ninguém ligava. O motivo era simples: o sorvete era americano.", Cena: CenaNinguemLigava},
	{n: 4, tempo: "20 s", titulo: "O sonho", texto: "Naquela época, as pessoas acreditavam que o melhor sorvete do mundo era o dinamarquês.", Cena: CenaSonho},
	{n: 5, tempo: "25 s", titulo: "Decepção", texto: "Quando descobriam a origem do produto, os clientes reagiam com decepção. Puxa, jurava que era dinamarquês. Essa frase virou o maior problema do negócio.", Cena: CenaSorveteria},
	{n: 6, tempo: "32 s", titulo: "Decisão", texto: "Ele não tentou combater o preconceito. Em vez disso, aproveitou-se dele.", Cena: CenaDecisao},
	{n: 7, tempo: "36 s", titulo: "Biblioteca", texto: "Ele foi até uma biblioteca para pesquisar o idioma dinamarquês. E criou uma palavra que soasse escandinava.", Cena: CenaBiblioteca},
	{n: 8, tempo: "41 s", titulo: "Palavra inventada", texto: "Só que essa palavra não significava nada. Era completamente inventada, nem em dinamarquês, nem em nenhum outro idioma.", Cena: CenaInventada},
	{n: 9, tempo: "46 s", titulo: "Soou certo", texto: "Mas ela soava exatamente como os consumidores imaginavam que deveria soar.", Cena: CenaSoouCerto},
	{n: 10, tempo: "50 s", titulo: "O lançamento", texto: "Em mil novecentos e sessenta e um, nascia a grife dos sorvetes finos.", Cena: Cena1961},
	{n: 11, tempo: "54 s", titulo: "Mundo afora", texto: "Hoje, ela é vendida em mais de cinquenta países.", Cena: CenaGlobo},
	{n: 12, tempo: "57 s", titulo: "No supermercado", texto: "E você provavelmente já viu essa marca no freezer de um supermercado.", Cena: CenaSupermercado},
	{n: 13, tempo: "60 s", titulo: "A lição", texto: "Um nome não precisa ter ligação com a origem do produto. As sandálias Havaianas não são produzidas no Havaí. As Lojas Americanas são brasileiras. E a cerveja Antarctica não vem do continente gelado.", Cena: CenaLicao},
	{n: 14, tempo: "71 s", titulo: "CTA", texto: "Qual empresa é essa? (aparece em destaque na tela)", Cena: CenaCTA},
	{n: 15, tempo: "72 s", titulo: "Card final", texto: "Oportunidades Disfarçadas, Você sabe qual é? (4,5 s)", Cena: CenaCard},
];

const FW = 360;
const FH = 640;
const ESC = FW / W;

export const Moldura: React.FC<{q: Quadro}> = ({q}) => (
	<div style={{width: FW, fontFamily: FONTE, color: COR.navy}}>
		<div
			style={{
				width: FW,
				height: FH,
				position: "relative",
				overflow: "hidden",
				borderRadius: 14,
				outline: `4px solid ${COR.navy}`,
				background: "#fff",
			}}
		>
			<div
				style={{
					position: "absolute",
					left: 0,
					top: 0,
					width: W,
					height: H,
					transform: `scale(${ESC})`,
					transformOrigin: "top left",
				}}
			>
				<q.Cena />
			</div>
		</div>
		<div style={{marginTop: 16, display: "flex", alignItems: "baseline", gap: 12}}>
			<div
				style={{
					background: COR.navy,
					color: COR.amarelo,
					fontSize: 30,
					fontWeight: 700,
					padding: "2px 14px",
					borderRadius: 20,
				}}
			>
				{q.n}
			</div>
			<div style={{fontSize: 30, fontWeight: 700, textTransform: "uppercase"}}>{q.titulo}</div>
			<div style={{fontSize: 24, fontWeight: 400, color: COR.coral, marginLeft: "auto"}}>{q.tempo}</div>
		</div>
		<div style={{marginTop: 8, fontSize: 21, fontWeight: 300, lineHeight: 1.25}}>{q.texto}</div>
	</div>
);

export const Prancha: React.FC<{parte: string; quadros: Quadro[]; extra?: React.ReactNode; titulo?: string}> = ({
	parte,
	quadros,
	extra,
	titulo = "Anônima ep. 1",
}) => {
	useOswald();
	return (
		<AbsoluteFill style={{background: "#FFF6E3", fontFamily: FONTE}}>
			<div
				style={{
					position: "absolute",
					top: 40,
					left: 40,
					right: 40,
					display: "flex",
					alignItems: "baseline",
					gap: 24,
					color: COR.navy,
				}}
			>
				<div style={{fontSize: 64, fontWeight: 700, letterSpacing: 3}}>STORYBOARD</div>
				<div style={{fontSize: 34, fontWeight: 400}}>{titulo} · {parte}</div>
			</div>
			<div
				style={{
					position: "absolute",
					top: 150,
					left: 40,
					right: 40,
					display: "grid",
					gridTemplateColumns: `repeat(4, ${FW}px)`,
					columnGap: 40,
					rowGap: 50,
				}}
			>
				{quadros.map((q) => (
					<Moldura key={q.n} q={q} />
				))}
				{extra}
			</div>
		</AbsoluteFill>
	);
};

export const PranchaA: React.FC = () => <Prancha parte="parte 1 de 2" quadros={QUADROS.slice(0, 8)} />;

const Notas: React.FC = () => (
	<div
		style={{
			width: FW,
			height: FH,
			boxSizing: "border-box",
			background: COR.navy,
			color: COR.branco,
			borderRadius: 14,
			padding: 28,
			fontFamily: FONTE,
			fontSize: 26,
			fontWeight: 300,
			lineHeight: 1.35,
		}}
	>
		<div style={{fontSize: 40, fontWeight: 700, color: COR.amarelo, marginBottom: 14}}>NOTAS</div>
		<div>228 palavras de narração.</div>
		<div>Narração termina perto de 71 s, vídeo total perto de 76 s (tempos estimados).</div>
		<div style={{marginTop: 14}}>Nenhum quadro mostra o nome da marca.</div>
		<div style={{marginTop: 14, color: COR.amarelo}}>
			Quadro 13 cita três outras marcas: a confirmar.
		</div>
	</div>
);

export const PranchaB: React.FC = () => (
	<Prancha parte="parte 2 de 2" quadros={QUADROS.slice(8)} extra={<Notas />} />
);
