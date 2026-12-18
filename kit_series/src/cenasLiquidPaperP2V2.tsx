import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {Cena, Svg} from "./cenasBarbieV2";
import {CenaVergonha, CenaMisturaTintaCola, Maquina, FundoMesa, Garrafinha, Cofrinho, BETTE, COLEGA_A, COLEGA_B, EXECUTIVO} from "./cenasLiquidPaperV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | história 82 (Bette Graham / Liquid Paper). Aqui o nome da empresa, do produto e das
// pessoas PODEM aparecer. Reaproveita cenas da Parte 1 só nos recaps; o restante é ilustração nova.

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

// 1. Parte 2. (recapitula a cena da vergonha da Parte 1, sem o gancho)
const CenaRecapVergonha: React.FC = () => <CenaVergonha hook={false} />;

// 2. Lembra da secretária que inventou um jeito de esconder os próprios erros com uma mistura caseira?
const CenaRecapMistura: React.FC = () => <CenaMisturaTintaCola />;

// 3. Era o Liquid Paper.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 760 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${760 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${760 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1300} width={W} height={H - 1300} fill="#E8C99A" />
			<rect x={0} y={1292} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Garrafinha x={540} y={1120} s={4.2} />
			<Estrela x={190} y={760} s={70} />
			<Estrela x={900} y={820} s={60} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 420,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 104,
				letterSpacing: 2,
				color: COR.amarelo,
				WebkitTextStroke: `12px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			Liquid Paper
		</div>
	</Cena>
);

// 4. Ela se chamava Bette Graham, secretária em Dallas, no começo dos anos 1950.
const CenaBetteGraham: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<FundoMesa />
		<Svg>
			<Maquina x={780} y={1700} s={0.8} />
			<Pessoa x={360} y={1760} s={1.15} tipo="mae" expr="neutro" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
		<Etq x={60} y={440} texto="Bette Graham" cor={COR.amarelo} rot={-3} fonte={56} />
		<Etq x={620} y={500} texto="Dallas, 1950" cor="#fff" rot={3} fonte={36} />
	</Cena>
);

// 5. Fez a primeira mistura sozinha, só para não precisar refazer um documento inteiro outra vez.
const CenaSozinhaNoite: React.FC = () => (
	<Cena fundo="#1C1C3A">
		<Svg>
			<rect width={W} height={H} fill="#1C1C3A" />
			<circle cx={840} cy={480} r={34} fill="#FFE9A0" opacity={0.85} />
			<rect x={0} y={1300} width={W} height={H - 1300} fill="#2E2E42" />
		</Svg>
		<Svg>
			<ellipse cx={540} cy={1360} rx={90} ry={28} fill="#fff" stroke={N} strokeWidth={5} />
			<Pessoa x={540} y={1760} s={1.1} tipo="mae" expr="pensativo" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-30, -300]} bracoD={[30, -300]} />
		</Svg>
		<Etq x={60} y={440} texto="sozinha, de noite" cor={COR.amarelo} rot={-3} fonte={38} />
	</Cena>
);

// 6. Quando as colegas começaram a pedir emprestado, ela enxergou ali mais do que um truque de escritório.
const CenaEnxergouNegocio: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoMesa />
		<Svg>
			<Garrafinha x={540} y={1360} s={1.4} />
			<Pessoa x={320} y={1740} s={0.9} tipo="mae" expr="feliz" {...COLEGA_A} tipoCabelo={COLEGA_A.tc} bracoD={[160, -420]} bracoE={[-60, -260]} />
			<Pessoa x={780} y={1740} s={0.9} tipo="mae" expr="feliz" {...COLEGA_B} tipoCabelo={COLEGA_B.tc} bracoE={[-160, -420]} bracoD={[60, -260]} />
			<circle cx={540} cy={680} r={44} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			<text x={540} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={56} fill={N}>
				$
			</text>
		</Svg>
		<Etq x={60} y={440} texto="mais que um truque" cor={COR.amarelo} rot={-3} fonte={38} />
	</Cena>
);

// 7. Em 1956, juntou as economias e fundou a própria empresa, a Mistake Out Company.
const CenaMistakeOutCompany: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={220} y={1080} width={640} height={300} fill="#D9B986" stroke={N} strokeWidth={SW} />
			<path d="M 200 1080 L 540 920 L 880 1080 Z" fill="#8A4B2B" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={320} y={1000} width={440} height={110} rx={10} fill="#fff" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			<Cofrinho x={260} y={1440} s={0.9} />
			<Pessoa x={820} y={1660} s={0.9} tipo="mae" expr="feliz" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
		<div style={{position: "absolute", left: 320, top: 1010, width: 440, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 40, lineHeight: 1.15, textTransform: "uppercase"}}>Mistake Out Company</div>
		<Etq x={60} y={440} texto="1956" cor={COR.amarelo} rot={-3} fonte={76} />
	</Cena>
);

// 8. No começo, era tudo manual: misturava o líquido, enchia os frascos, colava o rótulo e selava com as próprias mãos.
const CenaFabricacaoManual: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#9AD1A0" />
			<rect x={120} y={960} width={840} height={300} rx={14} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Garrafinha x={300} y={1180} s={0.8} />
			<Garrafinha x={460} y={1180} s={0.8} />
			<Garrafinha x={620} y={1180} s={0.8} />
			<Garrafinha x={780} y={1180} s={0.8} />
			<Pessoa x={540} y={1700} s={1.0} tipo="mae" expr="neutro" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-100, -480]} bracoD={[100, -480]} />
		</Svg>
		<Etq x={60} y={440} texto="tudo manual" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 9. Rapidamente, o produto virou a amiga número um das secretárias.
const CenaAmigaNumeroUm: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#7FBEE0" />
		</Svg>
		<Cartao x={140} y={420} w={800} topo="RESULTADO" num="Nº 1" base="amiga das secretárias" numFonte={140} baseFonte={38} />
		<Svg>
			<Pessoa x={260} y={1480} s={0.72} tipo="mae" expr="feliz" {...COLEGA_A} tipoCabelo={COLEGA_A.tc} bracoE={[-40, -220]} bracoD={[40, -220]} />
			<Pessoa x={450} y={1500} s={0.72} tipo="mae" expr="feliz" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-40, -220]} bracoD={[40, -220]} />
			<Pessoa x={650} y={1480} s={0.72} tipo="mae" expr="feliz" {...COLEGA_B} tipoCabelo={COLEGA_B.tc} bracoE={[-40, -220]} bracoD={[40, -220]} />
			<Estrela x={170} y={1080} s={54} />
			<Estrela x={900} y={1100} s={50} />
		</Svg>
	</Cena>
);

// 10. Em 1979, Bette vendeu a empresa inteira para a gigante Gillette, por 47 milhões e meio de dólares.
const CenaVendaGillette: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#D9B986" />
		</Svg>
		<Cartao x={140} y={400} w={800} topo="VENDIDA PARA A GILLETTE" num="US$ 47,5 MI" base="em 1979" numFonte={82} baseFonte={34} />
		<Svg>
			<Pessoa x={360} y={1680} s={1.0} tipo="mae" expr="feliz" {...BETTE} tipoCabelo={BETTE.tc} bracoD={[160, -420]} bracoE={[-60, -260]} />
			<Pessoa x={720} y={1700} s={1.05} tipo="pai" expr="feliz" {...EXECUTIVO} bracoE={[-160, -420]} bracoD={[60, -260]} />
		</Svg>
	</Cena>
);

// 11. Tudo isso porque uma secretária só queria, no fim das contas, sair mais cedo do trabalho.
const CenaSaiuMaisCedo: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<rect x={0} y={1440} width={W} height={H - 1440} fill="#9AA3C7" />
			<rect x={420} y={1040} width={240} height={340} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1760} s={1.1} tipo="mae" expr="feliz" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-100, -260]} bracoD={[100, -260]} />
		</Svg>
		<div style={{position: "absolute", left: 420, top: 1060, width: 240, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 46, lineHeight: 1.1}}>SAIU CEDO</div>
	</Cena>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="Liquid Paper" fonte={150} />;

export const QUADROS_LIQUIDPAPER_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2.", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecapVergonha))},
	{n: 2, tempo: "1,2 s", titulo: "Lembra?", texto: "Lembra da secretária que inventou um jeito de esconder os próprios erros com uma mistura caseira?", Cena: com({antes: "Inventou um jeito de ", destaque: "esconder os próprios erros"}, p2(CenaRecapMistura))},
	{n: 3, tempo: "6,5 s", titulo: "Revelação", texto: "Era o Liquid Paper.", Cena: com({antes: "Era o ", destaque: "Liquid Paper"}, p2(CenaRevelacao))},
	{n: 4, tempo: "9 s", titulo: "Bette Graham", texto: "Ela se chamava Bette Graham, secretária em Dallas, no começo dos anos 1950.", Cena: com({antes: "Ela se chamava ", destaque: "Bette Graham"}, p2(CenaBetteGraham))},
	{n: 5, tempo: "14 s", titulo: "Sozinha", texto: "Fez a primeira mistura sozinha, só para não precisar refazer um documento inteiro outra vez.", Cena: com({antes: "Fez a primeira mistura ", destaque: "sozinha"}, p2(CenaSozinhaNoite))},
	{n: 6, tempo: "19,5 s", titulo: "Enxergou negócio", texto: "Quando as colegas começaram a pedir emprestado, ela enxergou ali mais do que um truque de escritório.", Cena: com({antes: "Ela ", destaque: "enxergou ali mais do que um truque de escritório"}, p2(CenaEnxergouNegocio))},
	{n: 7, tempo: "25,5 s", titulo: "Mistake Out Company", texto: "Em 1956, juntou as economias e fundou a própria empresa, a Mistake Out Company.", Cena: com({antes: "Fundou a própria empresa, a ", destaque: "Mistake Out Company"}, p2(CenaMistakeOutCompany))},
	{n: 8, tempo: "30,5 s", titulo: "Fabricação manual", texto: "No começo, era tudo manual: misturava o líquido, enchia os frascos um a um, colava o rótulo e selava com as próprias mãos.", Cena: com({antes: "No começo, era tudo ", destaque: "manual"}, p2(CenaFabricacaoManual))},
	{n: 9, tempo: "38 s", titulo: "Amiga número um", texto: "Rapidamente, o produto virou a amiga número um das secretárias.", Cena: com({antes: "Virou a amiga número um das ", destaque: "secretárias"}, p2(CenaAmigaNumeroUm))},
	{n: 10, tempo: "42 s", titulo: "Venda", texto: "Em 1979, Bette vendeu a empresa inteira para a gigante Gillette, por 47 milhões e meio de dólares.", Cena: com({antes: "Vendeu a empresa inteira para a gigante ", destaque: "Gillette"}, p2(CenaVendaGillette))},
	{n: 11, tempo: "48,5 s", titulo: "Saiu mais cedo", texto: "Tudo isso porque uma secretária só queria, no fim das contas, sair mais cedo do trabalho.", Cena: com({antes: "Só queria, no fim das contas, ", destaque: "sair mais cedo do trabalho"}, p2(CenaSaiuMaisCedo))},
	{n: 12, tempo: "55 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 13, tempo: "58 s", titulo: "Card final", texto: "Liquid Paper, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
