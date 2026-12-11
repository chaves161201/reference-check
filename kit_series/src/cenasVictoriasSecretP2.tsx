import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {EMP, Globo, Laco, MapaEUA, Presente, Vitrines} from "./cenasVictoriasSecret";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Leslie Wexner / Victoria's Secret (história 80). Aqui o nome da empresa, do empresário
// e do estado da sede PODEM aparecer (a Parte 1 já foi o "adivinha").

const Selo: React.FC<{top?: number}> = ({top = 324}) => (
	<div style={{position: "absolute", left: 660, top}}>
		<Etq x={0} y={0} texto="Parte 2" cor={COR.amarelo} rot={2} fonte={46} />
	</div>
);

const p2 = (C: React.FC, top?: number): React.FC => {
	const W2: React.FC = () => (
		<>
			<C />
			<Selo top={top} />
		</>
	);
	return W2;
};

const CenaRecap: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<Piso y={1300} cor="#B8E2F5" linha="#A6D4EA" />
		</Bg>
		<Globo x={380} y={560} r={170} />
		<Etq x={110} y={450} texto="Lembra?" cor={COR.amarelo} rot={-3} fonte={96} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaRevela: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Bg>
			<circle cx={540} cy={820} r={460} fill="#F9C6D6" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 60,
				right: 60,
				top: 420,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 120,
				lineHeight: 1.05,
				letterSpacing: 2,
				color: COR.coral,
				WebkitTextStroke: `10px ${COR.navy}`,
				paintOrder: "stroke fill",
				textShadow: `0 8px 0 ${COR.navy}`,
			}}
		>
			VICTORIA&apos;S SECRET
		</div>
		<Etq x={300} y={740} texto="Leslie Wexner" cor="#fff" rot={-3} fonte={64} />
		<Laco x={420} y={900} s={1.1} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaOhio: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<Piso y={1300} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<MapaEUA x={330} y={500} w={420} />
		<Etq x={290} y={1030} texto="Ohio, EUA" cor={COR.amarelo} rot={-2} fonte={62} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCompra82: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<Piso y={1170} cor="#C9C9D6" linha="#B5B5C4" />
		</Bg>
		<Vitrines x={170} y={520} w={740} n={6} />
		<Cartao x={720} y={760} w={320} topo="EM 1982" num="6" base="LOJAS QUASE FALINDO" numFonte={150} baseFonte={30} />
		<Pos x={210} pesY={1180} largura={340}>
			<Personagem tipo="fabricante" expr="pensando" largura={340} {...EMP} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSignificado: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#F9C6D6" />
		</Bg>
		<Etq x={110} y={500} texto="Roupa íntima" cor="#fff" rot={-3} fonte={64} />
		<svg width={140} height={140} viewBox="0 0 140 140" style={{position: "absolute", left: 470, top: 700}}>
			<path d="M20 70 L120 70 M90 40 L120 70 L90 100" fill="none" stroke={COR.navy} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<Etq x={560} y={900} texto="Sonho e sedução" cor={COR.amarelo} rot={2} fonte={64} />
		<Laco x={120} y={1020} s={1.0} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFrequencia10: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
		</Bg>
		<Cartao x={150} y={620} w={700} topo="CLIENTES COMPRAVAM" num="10x" base="POR ANO" numFonte={180} baseFonte={38} />
		<Presente x={730} y={1060} s={0.8} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFrequencia2: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<Piso y={1300} cor="#C9C9D6" linha="#B5B5C4" />
		</Bg>
		<Cartao x={150} y={620} w={700} topo="RESTO DO SETOR" num="2x" base="POR ANO" numFonte={180} baseFonte={38} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCitacao: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<Piso y={1300} cor="#CFD6F0" linha="#BEC6E6" />
		</Bg>
		<Pos x={300} pesY={1235} largura={380}>
			<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={380} {...EMP} />
		</Pos>
		<Balao x={520} y={420} w={500}>
			Precisam de roupa de baixo. Desejam lingerie.
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLicao: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1300} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={120} y={580} w={700} topo="SEIS LOJAS FALIDAS" num="US$ 6,5 BI" base="HOJE" numFonte={110} baseFonte={36} />
		<svg width={220} height={220} viewBox="0 0 120 120" style={{position: "absolute", left: 700, top: 500}}>
			<path d="M10 100 L40 60 L65 80 L108 20" fill="none" stroke={COR.navy} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
			<path d="M80 20 L108 20 L108 48" fill="none" stroke={COR.navy} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<Estrela x={110} y={520} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="VICTORIA'S SECRET" fonte={120} />;

export const QUADROS_VICTORIASSECRET_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra da rede de lingerie que todo mundo achava europeia?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "4,6 s", titulo: "Revela a empresa", texto: "Era a Victoria's Secret, e o empresário era Leslie Wexner.", Cena: com({antes: "", destaque: "Victoria's Secret"}, p2(CenaRevela))},
	{n: 3, tempo: "8,1 s", titulo: "Ohio", texto: "A sede nunca esteve em Londres: sempre foi no estado americano de Ohio.", Cena: com({antes: "", destaque: "Ohio"}, p2(CenaOhio))},
	{n: 4, tempo: "13 s", titulo: "1982", texto: "Quando Wexner comprou a rede, em 1982, ela tinha só seis lojas e estava quase falindo.", Cena: com({antes: "", destaque: "seis lojas"}, p2(CenaCompra82))},
	{n: 5, tempo: "19,3 s", titulo: "Significado", texto: "Ele não mudou o produto, mudou o que o produto significava.", Cena: com({antes: "", destaque: "significava"}, p2(CenaSignificado))},
	{n: 6, tempo: "23,2 s", titulo: "10 vezes", texto: "As clientes passaram a comprar peças pelo menos 10 vezes por ano.", Cena: com({antes: "", destaque: "10 vezes"}, p2(CenaFrequencia10))},
	{n: 7, tempo: "27,4 s", titulo: "2 vezes", texto: "A média do resto do setor de roupas íntimas era de apenas 2 vezes.", Cena: com({antes: "", destaque: "2 vezes"}, p2(CenaFrequencia2))},
	{n: 8, tempo: "32,5 s", titulo: "Citação", texto: "Wexner resumiu a estratégia numa frase: as mulheres precisam de roupa de baixo, mas desejam lingerie, e ele preferia estar no negócio do que elas desejam do que no negócio do que elas precisam.", Cena: com({antes: "", destaque: "desejam"}, p2(CenaCitacao, 250))},
	{n: 9, tempo: "44,8 s", titulo: "Lição", texto: "Foi esse detalhe, entender o desejo e não só a necessidade, que transformou seis lojas falidas num império de bilhões de dólares.", Cena: com({antes: "", destaque: "império de bilhões"}, p2(CenaLicao))},
	{n: 10, tempo: "53 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 11, tempo: "57,5 s", titulo: "Card final", texto: "Victoria's Secret, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
