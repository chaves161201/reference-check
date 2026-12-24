import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Cena, Nuvem, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {Componente, EMPRESARIO, FUNDADOR, PredioRival} from "./cenasAppleDellV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Apple / Michael Dell / Steve Jobs (história 141). Aqui o nome da empresa, dos produtos
// e das pessoas PODEM aparecer. Mesmo padrão de qualidade da Parte 1: história com tensão e ilustração
// específica por cena, pessoas de pessoasV2.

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

// 1. Parte 2. Lembra do empresário que decretou a morte do rival?
const CenaRecap: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
		</Svg>
		<Svg>
			<PredioRival x={660} y={1180} />
			<Pessoa x={300} y={1300} s={1.05} tipo="pai" expr="bravo" {...EMPRESARIO} oculos bracoD={[110, -420]} bracoE={[-90, -260]} />
		</Svg>
	</Cena>
);

// 2. Era Michael Dell, falando sobre a Apple, em 1996.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<Cartao x={130} y={600} w={340} topo="EMPRESÁRIO" num="MICHAEL DELL" base="" numFonte={64} baseFonte={1} />
		<Cartao x={520} y={800} w={430} topo="A RIVAL ERA" num="APPLE" base="1996" numFonte={120} baseFonte={40} />
	</Cena>
);

// 3. Foi ele quem disse: eu fecharia a empresa e devolveria o dinheiro para os acionistas.
const CenaCitacaoDell: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Svg>
			<Pessoa x={340} y={1310} s={1.15} tipo="pai" expr="bravo" {...EMPRESARIO} oculos bracoD={[100, -460]} bracoE={[-100, -460]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 110,
				top: 440,
				width: 860,
				boxSizing: "border-box",
				background: "#fff",
				border: `8px solid ${COR.navy}`,
				borderRadius: 34,
				padding: "26px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 50,
				lineHeight: 1.25,
				color: COR.navy,
				textAlign: "center",
			}}
		>
			"Eu fecharia a empresa e devolveria o dinheiro para os acionistas."
		</div>
		<div style={{position: "absolute", left: 110, top: 860, width: 860, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 34, color: COR.turquesa, letterSpacing: 2}}>
			MICHAEL DELL, 1996
		</div>
	</Cena>
);

// 4. Quem voltou para reconstruir tudo foi Steve Jobs.
const CenaRevelaJobs: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.15} tipo="pai" expr="feliz" {...FUNDADOR} bracoD={[110, -540]} bracoE={[-90, -420]} />
		</Svg>
		<Cartao x={190} y={480} w={700} topo="O FUNDADOR" num="STEVE JOBS" base="" numFonte={100} baseFonte={1} />
	</Cena>
);

// 5. Ele relançou a empresa com o iMac, o iPod e o iTunes.
const CenaProdutosNomeados: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Componente x={300} y={1120} s={0.95} cor="#fff" />
			<Componente x={560} y={1160} s={0.8} cor={COR.amarelo} />
			<Componente x={800} y={1100} s={0.7} cor={COR.turquesa} />
		</Svg>
		<Etq x={190} y={1300} texto="iMac" cor="#fff" rot={-2} fonte={40} />
		<Etq x={470} y={1340} texto="iPod" cor="#fff" rot={2} fonte={40} />
		<Etq x={740} y={1270} texto="iTunes" cor="#fff" rot={-2} fonte={40} />
	</Cena>
);

// 6. Anos depois, veio o iPhone, e a Apple decolou de vez.
const CenaIphoneDecola: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 14}).map((_, i) => (
				<circle key={i} cx={(i * 211) % W} cy={420 + ((i * 137) % 700)} r={3} fill="#fff" opacity={0.55} />
			))}
		</Svg>
		<Svg>
			<Componente x={540} y={1000} s={1.3} cor="#fff" />
			<path d="M 540 850 L 540 480" stroke={COR.coral} strokeWidth={14} strokeLinecap="round" />
			<path d="M 480 580 L 540 460 L 600 580 Z" fill={COR.coral} />
		</Svg>
		<Etq x={420} y={1120} texto="iPhone" cor={COR.amarelo} rot={-2} fonte={54} />
	</Cena>
);

// 7. Isso levou dez anos inteiros de trabalho, e a virada não aconteceu da noite para o dia.
export const CenaDezAnos: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
		</Svg>
		<Svg>
			<circle cx={540} cy={760} r={220} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<line x1={540} y1={760} x2={540} y2={600} stroke={N} strokeWidth={12} strokeLinecap="round" />
			<line x1={540} y1={760} x2={660} y2={800} stroke={N} strokeWidth={12} strokeLinecap="round" />
			{Array.from({length: 12}).map((_, i) => {
				const a = (i / 12) * Math.PI * 2;
				return <circle key={i} cx={540 + Math.cos(a) * 190} cy={760 + Math.sin(a) * 190} r={7} fill={N} />;
			})}
		</Svg>
		<Etq x={60} y={430} texto="10 anos de trabalho" cor={COR.amarelo} rot={-2} fonte={48} />
	</Cena>
);

// 8. A Apple não só se recuperou: virou uma das empresas mais valiosas do mundo.
const CenaMaisValiosa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Estrela x={540} y={600} s={160} />
		<Estrela x={200} y={520} s={56} />
		<Estrela x={880} y={520} s={56} />
		<Cartao x={180} y={660} w={720} topo="A APPLE VIROU" num="GIGANTE" base="UMA DAS MAIS VALIOSAS DO MUNDO" numFonte={110} baseFonte={34} />
	</Cena>
);

// 9. Dez anos depois da provocação, Jobs mandou o comunicado inteiro, com nome e tudo.
const CenaComunicadoCompleto: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.1} tipo="pai" expr="feliz" {...FUNDADOR} bracoD={[100, -480]} frente={<rect x={70} y={-500} width={120} height={160} fill="#fff" stroke={N} strokeWidth={4} />} />
			<Pontos de={[540, 760]} para={[300, 560]} />
			<Pontos de={[540, 760]} para={[780, 560]} />
			<rect x={220} y={480} width={160} height={120} fill="#fff" stroke={N} strokeWidth={5} />
			<rect x={700} y={480} width={160} height={120} fill="#fff" stroke={N} strokeWidth={5} />
		</Svg>
		<Etq x={70} y={430} texto="comunicado interno" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 10/11. Pessoal, parece que o Michael Dell não é bom em prever o futuro. / Nossa empresa hoje vale mais do que a dele.
const CenaCitacaoJobs: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 100,
				top: 560,
				width: 880,
				boxSizing: "border-box",
				background: "#fff",
				border: `8px solid ${COR.navy}`,
				borderRadius: 34,
				padding: "30px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 46,
				lineHeight: 1.3,
				color: COR.navy,
				textAlign: "center",
			}}
		>
			"Pessoal, parece que o Michael Dell não é bom em prever o futuro. Nossa empresa hoje vale mais do que a dele."
		</div>
		<div style={{position: "absolute", left: 100, top: 1060, width: 880, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 34, color: COR.turquesa, letterSpacing: 2}}>
			STEVE JOBS, 2006
		</div>
	</Cena>
);

// 12. Jobs nunca confirmou se guardou rancor por dez anos, mas claramente não esqueceu.
const CenaNuncaConfirmou: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.2} tipo="pai" expr="pensativo" {...FUNDADOR} bracoD={[90, -400]} bracoE={[-90, -400]} />
		</Svg>
		<Etq x={70} y={430} texto="nunca confirmou" cor={COR.amarelo} rot={-2} fonte={52} />
	</Cena>
);

// 13. A história virou uma das provocações mais irônicas do mundo da tecnologia.
const CenaIronia: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
		</Svg>
		<Cartao x={150} y={700} w={370} topo="EMPRESÁRIO" num="DELL" base="" numFonte={90} baseFonte={1} />
		<Cartao x={560} y={700} w={370} topo="FUNDADOR" num="APPLE" base="" numFonte={90} baseFonte={1} />
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 480,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				color: COR.coral,
				textTransform: "uppercase",
			}}
		>
			ironia
		</div>
	</Cena>
);

const CenaCtaApple: React.FC = () => <CtaOriginal tipo="fabricante" camisaCor={FUNDADOR.roupa} />;
const CenaCardApple: React.FC = () => <CardOriginal nome="APPLE" fonte={220} />;

export const QUADROS_APPLEDELL_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Lembrete", texto: "Parte 2. Lembra do empresário que decretou a morte do rival?", Cena: com({antes: "Decretou a ", destaque: "morte do rival"}, p2(CenaRecap))},
	{n: 2, tempo: "4,1 s", titulo: "Revelação", texto: "Era Michael Dell, falando sobre a Apple, em 1996.", Cena: com({antes: "Era ", destaque: "Michael Dell"}, p2(CenaRevelacao))},
	{n: 3, tempo: "7,4 s", titulo: "Citação Dell", texto: "Foi ele quem disse: eu fecharia a empresa e devolveria o dinheiro para os acionistas.", Cena: com({antes: "O dinheiro para os ", destaque: "acionistas"}, p2(CenaCitacaoDell))},
	{n: 4, tempo: "13,4 s", titulo: "Jobs", texto: "Quem voltou para reconstruir tudo foi Steve Jobs.", Cena: com({antes: "Foi ", destaque: "Steve Jobs"}, p2(CenaRevelaJobs))},
	{n: 5, tempo: "16,2 s", titulo: "Produtos", texto: "Ele relançou a empresa com o iMac, o iPod e o iTunes.", Cena: com({antes: "Com o ", destaque: "iMac, o iPod e o iTunes"}, p2(CenaProdutosNomeados))},
	{n: 6, tempo: "20,5 s", titulo: "iPhone", texto: "Anos depois, veio o iPhone, e a Apple decolou de vez.", Cena: com({antes: "Veio o ", destaque: "iPhone"}, p2(CenaIphoneDecola))},
	{n: 7, tempo: "24,5 s", titulo: "Dez anos", texto: "Isso levou dez anos inteiros de trabalho, e a virada não aconteceu da noite para o dia.", Cena: com({antes: "Levou ", destaque: "dez anos"}, p2(CenaDezAnos))},
	{n: 8, tempo: "30,6 s", titulo: "Mais valiosa", texto: "A Apple não só se recuperou: virou uma das empresas mais valiosas do mundo.", Cena: com({antes: "Virou uma das ", destaque: "mais valiosas do mundo"}, p2(CenaMaisValiosa))},
	{n: 9, tempo: "35,2 s", titulo: "Comunicado", texto: "Dez anos depois da provocação, Jobs mandou o comunicado inteiro, com nome e tudo.", Cena: com({antes: "Mandou o ", destaque: "comunicado inteiro"}, p2(CenaComunicadoCompleto))},
	{n: 10, tempo: "40,4 s", titulo: "Citação Jobs 1", texto: "Pessoal, parece que o Michael Dell não é bom em prever o futuro.", Cena: com({antes: "Não é bom em prever o ", destaque: "futuro"}, p2(CenaCitacaoJobs))},
	{n: 11, tempo: "44,8 s", titulo: "Citação Jobs 2", texto: "Nossa empresa hoje vale mais do que a dele.", Cena: com({antes: "Nossa empresa hoje ", destaque: "vale mais"}, p2(CenaCitacaoJobs))},
	{n: 12, tempo: "47,8 s", titulo: "Nunca confirmou", texto: "Jobs nunca confirmou se guardou rancor por dez anos, mas claramente não esqueceu.", Cena: com({antes: "Nunca ", destaque: "confirmou"}, p2(CenaNuncaConfirmou))},
	{n: 13, tempo: "52,5 s", titulo: "Ironia", texto: "A história virou uma das provocações mais irônicas do mundo da tecnologia.", Cena: com({antes: "Uma das provocações mais ", destaque: "irônicas"}, p2(CenaIronia))},
	{n: 14, tempo: "56,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaApple},
	{n: 15, tempo: "59,8 s", titulo: "Card final", texto: "Apple, Chuta a Empresa (4,5 s)", Cena: CenaCardApple},
];
