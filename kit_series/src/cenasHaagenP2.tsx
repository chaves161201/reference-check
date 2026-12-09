import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Balcao, CenaSupermercado, Estrela, FundoBiblioteca, FundoSorveteria, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, BandeiraDK, BandeiraEUA, ConeSvg, Piso} from "./cenasHistoria";
import {CardOriginal, CtaOriginal, Etq, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Häagen-Dazs (história 18). Recap rápido + revela a marca + conta o que a Parte 1 não contou.
// Aqui o nome da marca e do fundador PODEM aparecer (a Parte 1 já foi o "adivinha").

const Selo: React.FC<{top?: number; left?: number}> = ({top = 324, left = 660}) => (
	<div style={{position: "absolute", left, top}}>
		<Etq x={0} y={0} texto="Parte 2" cor={COR.amarelo} rot={2} fonte={46} />
	</div>
);

const p2 = (C: React.FC, top?: number, left?: number): React.FC => {
	const W2: React.FC = () => (
		<>
			<C />
			<Selo top={top} left={left} />
		</>
	);
	return W2;
};

const Cone: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<g transform={`translate(${x},${y}) scale(${s})`}>
			<ConeSvg x={0} y={0} />
		</g>
	</svg>
);

const Texto: React.FC<{y: number; t: string; size: number; cor?: string; trac?: number}> = ({y, t, size, cor = COR.amarelo, trac = 3}) => (
	<div
		style={{
			position: "absolute",
			left: 0,
			right: 0,
			top: y,
			textAlign: "center",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: size,
			lineHeight: 1,
			letterSpacing: trac,
			color: cor,
			WebkitTextStroke: `14px ${COR.navy}`,
			paintOrder: "stroke fill",
			textShadow: `0 10px 0 ${COR.navy}`,
		}}
	>
		{t}
	</div>
);

const CenaRecap: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFD9A0" />
			<Piso y={1180} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Etq x={300} y={470} texto="Lembra?" cor={COR.amarelo} rot={-3} fonte={96} />
		<Cone x={350} y={620} s={4.2} />
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<BandeiraDK x={110} y={760} w={190} />
		</svg>
		<Etq x={110} y={930} texto="Dinamarquês?" cor="#fff" rot={-3} fonte={52} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaRevela: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
			<circle cx={540} cy={900} r={340} fill="#FFF0B8" />
		</Bg>
		<Texto y={470} t="HÄAGEN-DAZS" size={150} trac={2} />
		<Cone x={400} y={720} s={4.6} />
		<Estrela x={110} y={760} s={90} />
		<Estrela x={900} y={700} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaMattus: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={770} pesY={980} largura={440}>
			<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={440} />
		</Pos>
		<Balcao />
		<Etq x={60} y={480} texto="Reuben Mattus" cor={COR.amarelo} rot={-3} fonte={66} />
		<Etq x={80} y={640} texto="Família em Nova York" cor="#fff" rot={2} fonte={48} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaProblema: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#D9F0FF" />
			<Piso y={1170} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<BandeiraEUA x={310} y={560} w={460} />
		</svg>
		<Etq x={120} y={450} texto="O maior problema" cor="#fff" rot={-3} fonte={70} />
		<Etq x={190} y={900} texto="Origem americana" cor={COR.amarelo} rot={2} fonte={76} />
		<Cone x={460} y={1000} s={1.6} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaInteresse: React.FC = () => (
	<Palco fundo="#DCE3F2">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#CFD6F0" />
			<Piso y={1180} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<BandeiraDK x={700} y={600} w={230} />
		</svg>
		<Etq x={500} y={810} texto="Queriam dinamarquês" cor={COR.amarelo} rot={3} fonte={44} />
		<Pos x={300} pesY={1190} largura={420}>
			<Personagem tipo="cliente" expr="triste" largura={420} camisaCor="#3B6EA5" />
		</Pos>
		<Balao x={80} y={430} w={460}>
			Ah, é americano...
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAproveitou: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
			<Piso y={1180} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Etq x={120} y={440} texto="Não mudou a percepção" cor="#fff" rot={-3} fonte={60} />
		<Etq x={220} y={560} texto="Aproveitou-se dela" cor={COR.amarelo} rot={2} fonte={66} />
		<Pos x={400} pesY={1190} largura={340}>
			<Personagem tipo="fabricante" expr="pensando" bracoAlto largura={340} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaNome: React.FC = () => (
	<Palco fundo="#6B4A3A">
		<FundoBiblioteca />
		<Etq x={170} y={450} texto="Nome inventado" cor="#fff" rot={-3} fonte={76} />
		<div style={{position: "absolute", left: 40, right: 40, top: 640}}>
			<Texto y={0} t="HÄAGEN-DAZS" size={140} trac={2} />
			<Texto y={190} t="= NADA" size={150} cor={COR.coral} />
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaExcecao: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#FFE98A" />
		</Bg>
		<Etq x={330} y={470} texto="Nome" cor="#fff" rot={-3} fonte={110} />
		<div style={{position: "absolute", left: 0, right: 0, top: 650, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 260, color: COR.coral, WebkitTextStroke: `12px ${COR.navy}`, paintOrder: "stroke fill", lineHeight: 1}}>≠</div>
		<Etq x={190} y={1020} texto="Procedência" cor={COR.amarelo} rot={3} fonte={100} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaExemplos: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Etq x={110} y={450} texto="Havaianas ≠ Havaí" cor="#fff" rot={-2} fonte={64} />
		<Etq x={80} y={650} texto="Lojas Americanas = Brasil" cor={COR.amarelo} rot={2} fonte={58} />
		<Etq x={110} y={850} texto="Antarctica ≠ gelo" cor="#fff" rot={-2} fonte={64} />
		<Estrela x={900} y={1000} s={80} />
		<Estrela x={130} y={1010} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFreezer: React.FC = () => (
	<>
		<CenaSupermercado />
		<Etq x={120} y={450} texto="No freezer do mercado" cor={COR.amarelo} rot={-3} fonte={58} />
	</>
);

const CenaPercepcao: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#D9F0FF" />
			<Piso y={1170} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Etq x={250} y={450} texto="Percepção" cor="#fff" rot={-3} fonte={96} />
		<div style={{position: "absolute", left: 0, right: 0, top: 590, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 220, color: COR.coral, WebkitTextStroke: `12px ${COR.navy}`, paintOrder: "stroke fill", lineHeight: 1}}>=</div>
		<Etq x={250} y={860} texto="Realidade" cor={COR.amarelo} rot={3} fonte={96} />
		<Cone x={470} y={1000} s={1.6} />
		<Estrela x={130} y={800} s={90} />
		<Estrela x={900} y={720} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="HÄAGEN-DAZS" fonte={120} />;

export const QUADROS_HAAGEN_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do sorvete dinamarquês que de dinamarquês não tinha nada?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "5 s", titulo: "Revela a marca", texto: "Era o Häagen-Dazs.", Cena: com({antes: "Era o ", destaque: "Häagen-Dazs"}, p2(CenaRevela))},
	{n: 3, tempo: "6,5 s", titulo: "Reuben Mattus", texto: "O nome dele era Reuben Mattus, e a família dele fazia sorvete em Nova York.", Cena: com({antes: "O nome dele era ", destaque: "Reuben Mattus"}, p2(CenaMattus, 324, 450))},
	{n: 4, tempo: "11,5 s", titulo: "Origem americana", texto: "O maior problema do negócio era a origem americana do sorvete.", Cena: com({antes: "O maior problema era a ", destaque: "origem americana"}, p2(CenaProblema))},
	{n: 5, tempo: "16 s", titulo: "Perdiam o interesse", texto: "As pessoas queriam sorvete dinamarquês, e quando descobriam que era americano, perdiam o interesse.", Cena: com({antes: "Perdiam o ", destaque: "interesse"}, p2(CenaInteresse))},
	{n: 6, tempo: "22,5 s", titulo: "Aproveitou", texto: "Mattus não tentou mudar essa percepção. Ele se aproveitou dela.", Cena: com({antes: "Ele se ", destaque: "aproveitou", depois: " dela"}, p2(CenaAproveitou))},
	{n: 7, tempo: "26,5 s", titulo: "Nome inventado", texto: "O nome Häagen-Dazs foi inventado numa biblioteca e não significa nada em nenhum idioma.", Cena: com({antes: "Não significa ", destaque: "nada"}, p2(CenaNome))},
	{n: 8, tempo: "32,5 s", titulo: "Não é exceção", texto: "E isso não é exceção: nomes não precisam ter ligação com a procedência do produto.", Cena: com({antes: "Nomes não precisam de ligação com a ", destaque: "procedência"}, p2(CenaExcecao))},
	{n: 9, tempo: "38 s", titulo: "Exemplos", texto: "As sandálias Havaianas não são produzidas no Havaí, as Lojas Americanas são brasileiras, e a cerveja Antarctica não vem do continente gelado.", Cena: com({antes: "", destaque: "Havaianas"}, p2(CenaExemplos))},
	{n: 10, tempo: "47 s", titulo: "Freezer", texto: "Você provavelmente já viu essa marca no freezer de um supermercado.", Cena: com({antes: "No ", destaque: "freezer", depois: " de um supermercado"}, p2(CenaFreezer))},
	{n: 11, tempo: "51 s", titulo: "Percepção", texto: "Percepção vale tanto quanto realidade, e o Häagen-Dazs provou isso.", Cena: com({antes: "", destaque: "Percepção"}, p2(CenaPercepcao))},
	{n: 12, tempo: "53 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 13, tempo: "57,5 s", titulo: "Card final", texto: "Häagen-Dazs, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
