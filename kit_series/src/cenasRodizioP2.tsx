import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {DONO, ATENDENTE1, ATENDENTE2, CLIENTE1, CLIENTE2} from "./cenasRodizio";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Albino Ongaratto / rodízio / Fogo de Chão (história 64). Aqui o nome da pessoa,
// da empresa e do sistema PODEM aparecer. Mesmo padrão de qualidade da Parte 1: história com tensão
// e ilustração específica por cena, pessoas de pessoasV2.

const N = COR.navy;
const SW = 6;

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

// 1. Parte 2. Lembra do erro que virou hábito do mundo inteiro?
const CenaRecapRodizio: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1280} s={1.1} tipo="pai" expr="pensativo" {...DONO} bracoD={[160, -420]} bracoE={[-80, -260]} />
			<ellipse cx={680} cy={620} rx={190} ry={150} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<div style={{position: "absolute", left: 600, top: 540, fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral}}>?</div>
	</Cena>
);

// 2. Era o rodízio.
const CenaRevelacaoRodizio: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<Cartao x={130} y={700} w={820} topo="ERA O" num="RODÍZIO" base="" numFonte={140} baseFonte={1} />
	</Cena>
);

// 3. Tudo começou em 1965, numa churrascaria de Albino Ongaratto, em Jacupiranga, no Vale do Ribeira.
const CenaChurrascariaAlbino: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B58C5A" />
			<rect x={300} y={780} width={480} height={420} fill="#E8D2A8" stroke={N} strokeWidth={SW} />
			<path d="M 270 790 L 540 610 L 810 790 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={460} y={980} width={160} height={220} fill="#6E4527" stroke={N} strokeWidth={5} />
		</Svg>
		<div style={{position: "absolute", left: 300, top: 840, width: 480, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 36, color: COR.navy, letterSpacing: 1}}>ALBINO ONGARATTO</div>
		<Etq x={60} y={430} texto="Jacupiranga, 1965" cor={COR.amarelo} rot={-2} fonte={38} />
	</Cena>
);

// 4. Cansado de ouvir reclamação atrás de reclamação, Albino teve a ideia numa noite comum.
const CenaReclamacaoAlbino: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={880} cy={460} r={64} fill="#E8E4D0" opacity={0.85} />
		</Svg>
		<Svg>
			<Pessoa x={380} y={1200} s={1.05} tipo="pai" expr="triste" {...DONO} bracoD={[200, -360]} bracoE={[-70, -260]} />
			<Pessoa x={760} y={1200} s={0.95} tipo="mae" expr="bravo" {...CLIENTE1} bracoE={[-200, -360]} bracoD={[70, -260]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 520,
				top: 560,
				background: "#fff",
				border: `6px solid ${COR.coral}`,
				borderRadius: 14,
				padding: "10px 24px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 34,
				color: COR.coral,
				transform: "rotate(-6deg)",
			}}
		>
			RECLAMAÇÃO!
		</div>
	</Cena>
);

const Swap: React.FC<{de: string; para: string}> = ({de, para}) => (
	<Cena fundo="#FFE9C7">
		<Cartao x={90} y={680} w={420} topo="PEDIU" num={de} base="" numFonte={84} baseFonte={1} />
		<Cartao x={570} y={680} w={420} topo="RECEBEU" num={para} base="" numFonte={84} baseFonte={1} />
		<svg width={140} height={120} viewBox="0 0 70 60" style={{position: "absolute", left: 500, top: 760}}>
			<path d="M4 30 L60 30 M42 12 L66 30 L42 48" fill="none" stroke={N} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	</Cena>
);
// 5. Quem pedia picanha recebia filé.
const CenaSwapPicanha: React.FC = () => <Swap de="PICANHA" para="FILÉ" />;
// 6. Quem pedia linguiça recebia peixe.
const CenaSwapLinguica: React.FC = () => <Swap de="LINGUIÇA" para="PEIXE" />;
// 7. Quem pedia cupim recebia costela.
const CenaSwapCupim: React.FC = () => <Swap de="CUPIM" para="COSTELA" />;

// 8. Pagando um valor fixo, dava pra repetir quantos pratos quisesse.
const CenaValorFixoRepete: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
		</Svg>
		<Cartao x={150} y={560} w={780} topo="VALOR FIXO" num="À VONTADE" base="" numFonte={90} baseFonte={1} />
		<Svg>
			{[0, 1, 2].map((i) => (
				<circle key={i} cx={360 + i * 180} cy={1050} r={56} fill={[COR.coral, COR.turquesa, COR.amarelo][i]} stroke={N} strokeWidth={6} />
			))}
		</Svg>
	</Cena>
);

// 9. A ideia que nasceu pra resolver uma bagunça seguiu crescendo. (usada na capa da Parte 2, sem nome da empresa)
export const CenaSeguiuCrescendo: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={820} r={420} fill="#9BDDD4" />
		</Svg>
		<Svg>
			<path d="M 260 1100 L 460 900 L 640 1000 L 860 700" fill="none" stroke={N} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
			<path d="M 800 660 L 860 700 L 820 760" fill="none" stroke={N} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
	</Cena>
);

// 10. Anos depois, a rede Fogo de Chão adotou o rodízio e o levou para os Estados Unidos.
const CenaFogoDeChaoEUA: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B8A98C" />
		</Svg>
		<div style={{position: "absolute", left: 140, top: 560, width: 800, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 86, color: COR.navy, letterSpacing: 2}}>FOGO DE CHÃO</div>
		<svg width={220} height={220} viewBox="0 0 200 200" style={{position: "absolute", left: 180, top: 900}}>
			<path d="M10 100 L190 20 L150 180 L100 130 Z" fill="#fff" stroke={N} strokeWidth={8} strokeLinejoin="round" />
			<path d="M100 130 L190 20 L80 112" fill="#DDEFEC" stroke={N} strokeWidth={8} strokeLinejoin="round" />
		</svg>
		<Svg>
			{/* bandeira genérica listrada (sem desenho exato da bandeira americana) representando "fora do Brasil" */}
			<rect x={660} y={880} width={220} height={140} fill="#fff" stroke={N} strokeWidth={6} />
			{[0, 1, 2, 3].map((i) => <rect key={i} x={660} y={880 + i * 35} width={220} height={17} fill={COR.coral} />)}
			<rect x={660} y={880} width={90} height={70} fill={COR.navy} />
		</Svg>
	</Cena>
);

// 11. Chegou a ter 14 unidades por lá.
const CenaChegouATer14: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={150} y={660} w={780} topo="CHEGOU A TER" num="14" base="UNIDADES POR LÁ" numFonte={150} baseFonte={40} />
	</Cena>
);

// 12. Hoje, em 2026, são mais de 90 lojas só nos Estados Unidos.
const CenaHoje2026: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Cartao x={150} y={660} w={780} topo="HOJE, EM 2026" num="90+" base="LOJAS NOS EUA" numFonte={150} baseFonte={40} />
		<Estrela x={180} y={560} s={0.8} />
		<Estrela x={900} y={560} s={0.9} />
	</Cena>
);

// 13. Em 2023, a empresa foi vendida por 1 bilhão e 100 milhões de dólares.
const CenaVenda2023: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={120} y={660} w={840} topo="VENDIDA EM 2023 POR" num="US$ 1,1 BI" base="" numFonte={110} baseFonte={1} />
	</Cena>
);

// 14. Um erro de atendimento virou um dos hábitos mais copiados da gastronomia mundial.
const CenaLicaoRodizio: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 100,
				top: 700,
				width: 880,
				boxSizing: "border-box",
				background: "#fff",
				border: `8px solid ${COR.navy}`,
				borderRadius: 34,
				padding: "30px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 52,
				lineHeight: 1.3,
				color: COR.navy,
				textAlign: "center",
			}}
		>
			"Um erro de atendimento virou um dos hábitos mais copiados da gastronomia mundial."
		</div>
	</Cena>
);

const CenaCtaRodizioP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={DONO.roupa} peleCor={DONO.pele} cabeloCor={DONO.cabelo} />;
const CenaCardRodizioP2: React.FC = () => <CardOriginal nome="FOGO DE CHÃO" fonte={150} />;

export {ATENDENTE1, ATENDENTE2, CLIENTE2};

export const QUADROS_RODIZIO_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Lembrete", texto: "Parte 2. Lembra do erro que virou hábito do mundo inteiro?", Cena: com({antes: "Lembra do erro que virou hábito do mundo ", destaque: "inteiro"}, p2(CenaRecapRodizio))},
	{n: 2, tempo: "4,5 s", titulo: "Revelação", texto: "Era o rodízio.", Cena: com({antes: "Era o ", destaque: "rodízio"}, p2(CenaRevelacaoRodizio))},
	{n: 3, tempo: "6 s", titulo: "Albino Ongaratto", texto: "Tudo começou em 1965, numa churrascaria de Albino Ongaratto, em Jacupiranga, no Vale do Ribeira.", Cena: com({antes: "Numa churrascaria de ", destaque: "Albino Ongaratto"}, p2(CenaChurrascariaAlbino))},
	{n: 4, tempo: "12,3 s", titulo: "Reclamação", texto: "Cansado de ouvir reclamação atrás de reclamação, Albino teve a ideia numa noite comum.", Cena: com({antes: "Cansado de ouvir ", destaque: "reclamação atrás de reclamação"}, p2(CenaReclamacaoAlbino))},
	{n: 5, tempo: "18 s", titulo: "Picanha/filé", texto: "Quem pedia picanha recebia filé.", Cena: com({antes: "Quem pedia picanha recebia ", destaque: "filé"}, p2(CenaSwapPicanha))},
	{n: 6, tempo: "19,8 s", titulo: "Linguiça/peixe", texto: "Quem pedia linguiça recebia peixe.", Cena: com({antes: "Quem pedia linguiça recebia ", destaque: "peixe"}, p2(CenaSwapLinguica))},
	{n: 7, tempo: "21,7 s", titulo: "Cupim/costela", texto: "Quem pedia cupim recebia costela.", Cena: com({antes: "Quem pedia cupim recebia ", destaque: "costela"}, p2(CenaSwapCupim))},
	{n: 8, tempo: "23,6 s", titulo: "Valor fixo", texto: "Pagando um valor fixo, dava pra repetir quantos pratos quisesse.", Cena: com({antes: "Dava pra repetir ", destaque: "quantos pratos quisesse"}, p2(CenaValorFixoRepete))},
	{n: 9, tempo: "27,6 s", titulo: "Cresceu", texto: "A ideia que nasceu pra resolver uma bagunça seguiu crescendo.", Cena: com({antes: "A ideia que nasceu pra resolver uma bagunça seguiu ", destaque: "crescendo"}, p2(CenaSeguiuCrescendo))},
	{n: 10, tempo: "31,5 s", titulo: "Fogo de Chão, EUA", texto: "Anos depois, a rede Fogo de Chão adotou o rodízio e o levou para os Estados Unidos.", Cena: com({antes: "A rede ", destaque: "Fogo de Chão"}, p2(CenaFogoDeChaoEUA))},
	{n: 11, tempo: "38 s", titulo: "14 unidades", texto: "Chegou a ter 14 unidades por lá.", Cena: com({antes: "Chegou a ter ", destaque: "14 unidades"}, p2(CenaChegouATer14))},
	{n: 12, tempo: "40,5 s", titulo: "Hoje, 2026", texto: "Hoje, em 2026, são mais de 90 lojas só nos Estados Unidos.", Cena: com({antes: "Hoje, em 2026, são ", destaque: "mais de 90 lojas"}, p2(CenaHoje2026))},
	{n: 13, tempo: "44,8 s", titulo: "Venda 2023", texto: "Em 2023, a empresa foi vendida por 1 bilhão e 100 milhões de dólares.", Cena: com({antes: "Em 2023, a empresa foi vendida por ", destaque: "1 bilhão e 100 milhões de dólares"}, p2(CenaVenda2023))},
	{n: 14, tempo: "50,8 s", titulo: "Lição", texto: "Um erro de atendimento virou um dos hábitos mais copiados da gastronomia mundial.", Cena: com({antes: "Virou um dos hábitos mais ", destaque: "copiados da gastronomia mundial"}, p2(CenaLicaoRodizio))},
	{n: 15, tempo: "55,2 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaRodizioP2},
	{n: 16, tempo: "57,9 s", titulo: "Card final", texto: "Fogo de Chão, Chuta a Empresa (4,5 s)", Cena: CenaCardRodizioP2},
];
