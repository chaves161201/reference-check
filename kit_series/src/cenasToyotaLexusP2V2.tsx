import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, Cartao, Carro, CtaOriginal, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {CenaLagunaCasaV2, EXEC_F, EXEC_M, Pedestal} from "./cenasToyotaLexusV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Toyota/Lexus, história 147. Mesmo padrão da Parte 1: tensão + ilustração específica.
// Aqui o nome da montadora (Toyota), da marca (Lexus) e das rivais citadas no .md PODEM aparecer.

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

const Faixa: React.FC<{texto: string; cor?: string; top?: number; fonte?: number}> = ({texto, cor = COR.navy, top = 440, fonte = 108}) => (
	<div
		style={{
			position: "absolute",
			left: 60,
			right: 60,
			top,
			transform: "rotate(-3deg)",
			background: "#fff",
			border: `10px solid ${cor}`,
			borderRadius: 26,
			padding: "14px 20px",
			textAlign: "center",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: fonte,
			color: cor,
			textTransform: "uppercase",
			lineHeight: 1.08,
		}}
	>
		{texto}
	</div>
);

const Lupa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle cx={0} cy={0} r={70} fill="none" stroke={N} strokeWidth={16} />
		<line x1={50} y1={50} x2={110} y2={110} stroke={N} strokeWidth={20} strokeLinecap="round" />
	</g>
);

const NumeroCirculo: React.FC<{x: number; y: number; n: string; cor?: string}> = ({x, y, n, cor = COR.amarelo}) => (
	<div
		style={{
			position: "absolute",
			left: x,
			top: y,
			width: 110,
			height: 110,
			borderRadius: 55,
			background: cor,
			border: `7px solid ${N}`,
			color: N,
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 70,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
		}}
	>
		{n}
	</div>
);

// ---------- cenas ----------

// 1. Parte 2. Lembra da montadora que desmontou os rivais peça por peça e viveu como rica na Califórnia?
const CenaLembreteP2: React.FC = () => <CenaLagunaCasaV2 />;

// 2. Era a Toyota, criando o Lexus.
const CenaRevelacaoP2: React.FC = () => (
	<Cena fundo="#2E2E4A">
		<Svg>
			<rect width={W} height={H} fill="#2E2E4A" />
			{Array.from({length: 18}).map((_, i) => {
				const a = (i / 18) * Math.PI * 2;
				return <path key={i} d={`M 540 820 L ${540 + Math.cos(a) * 1100} ${820 + Math.sin(a) * 1100} L ${540 + Math.cos(a + 0.1) * 1100} ${820 + Math.sin(a + 0.1) * 1100} Z`} fill={i % 2 ? "#FFD9A0" : "#3A3A5E"} opacity={0.5} />;
			})}
			<g transform="translate(330 1040)">
				<Carro w={420} cor={"#B8B8CC"} />
			</g>
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: "#fff", letterSpacing: 4}}>TOYOTA</div>
		<svg width={120} height={120} viewBox="0 0 120 120" style={{position: "absolute", left: 480, top: 680}}>
			<path d="M20 60 L100 60 M70 30 L100 60 L70 90" fill="none" stroke={COR.amarelo} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 790, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 170, color: COR.amarelo, letterSpacing: 4}}>LEXUS</div>
	</Cena>
);

// 3. Nos anos 1980, a equipe seguiu um plano de 4 etapas:
export const CenaPlanoP2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Faixa texto="Plano em 4 etapas" cor={COR.navy} top={540} fonte={92} />
		{["1", "2", "3", "4"].map((n, i) => (
			<NumeroCirculo key={n} x={140 + i * 210} y={800} n={n} cor={[COR.amarelo, COR.coral, COR.turquesa, "#9C7CD1"][i]} />
		))}
		<Etq x={60} y={420} texto="1980" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 4a. estudar a concorrência, entender o cliente rico,
const CenaEtapas12P2: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<g transform="translate(560 1010)">
				<Carro w={360} cor={"#B8B8CC"} />
			</g>
			<Lupa x={330} y={850} s={1.1} />
		</Svg>
		<NumeroCirculo x={110} y={500} n="1" cor={COR.amarelo} />
		<Svg>
			<Pessoa x={850} y={1230} s={0.95} tipo="mae" expr="feliz" {...EXEC_F} bracoE={[-84, -300]} bracoD={[60, -260]} />
		</Svg>
		<NumeroCirculo x={760} y={500} n="2" cor={COR.coral} />
	</Cena>
);

// 4b. desenvolver um carro do zero e resolver o problema de imagem com uma marca nova.
const CenaEtapas34P2: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={100} y={700} width={360} height={280} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<g stroke={N} strokeWidth={4} fill="none" strokeDasharray="10 8">
				<path d="M 180 900 L 180 820 Q 180 780 240 780 L 340 780 Q 380 780 380 820 L 380 900 Z" />
			</g>
		</Svg>
		<NumeroCirculo x={130} y={610} n="3" cor={COR.turquesa} />
		<svg width={260} height={260} viewBox="0 0 260 260" style={{position: "absolute", left: 620, top: 740}}>
			<circle cx={130} cy={130} r={120} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<path d="M 130 60 L 150 110 L 205 110 L 162 142 L 178 196 L 130 164 L 82 196 L 98 142 L 55 110 L 110 110 Z" fill={COR.amarelo} stroke={N} strokeWidth={4} strokeLinejoin="round" />
		</svg>
		<NumeroCirculo x={650} y={620} n="4" cor="#9C7CD1" />
	</Cena>
);

// 5. Os alvos escolhidos foram os 2 carros mais respeitados do segmento:
const CenaAlvosP2: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<Pedestal x={330} y={1240} numero="?" cor="#B8B8CC" alto />
			<Pedestal x={760} y={1240} numero="?" cor="#8A8FA8" alto />
		</Svg>
		<Faixa texto="Os 2 alvos" cor={COR.navy} top={480} fonte={100} />
	</Cena>
);

// 6. o Mercedes S Class e o BMW 7 Series.
const CenaRivaisP2: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<g transform="translate(140 1080)">
				<Carro w={380} cor="#B8B8CC" />
			</g>
			<g transform="translate(560 1080)">
				<Carro w={380} cor="#8A8FA8" />
			</g>
		</Svg>
		<Cartao x={90} y={430} w={420} topo="ALVO 1" num="MERCEDES" base="S CLASS" numFonte={76} baseFonte={40} />
		<Cartao x={550} y={430} w={420} topo="ALVO 2" num="BMW" base="7 SERIES" numFonte={88} baseFonte={40} />
	</Cena>
);

// 7. 6 anos depois, a revista Car and Driver testou o Lexus LS 400 contra esses mesmos carros.
const CenaRevistaP2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		{/* capa de revista */}
		<div
			style={{
				position: "absolute",
				left: 240,
				top: 500,
				width: 600,
				height: 760,
				background: "#fff",
				border: `8px solid ${N}`,
				borderRadius: 10,
				boxShadow: "0 14px 22px rgba(0,0,0,0.3)",
			}}
		>
			<div style={{background: COR.coral, color: "#fff", fontFamily: FONTE, fontWeight: 700, fontSize: 56, textAlign: "center", padding: "14px 0"}}>CAR AND DRIVER</div>
			<Svg>
				<g transform="translate(320 1050) scale(0.9)">
					<Carro w={420} cor={COR.turquesa} />
				</g>
			</Svg>
			<div style={{position: "absolute", left: 0, right: 0, bottom: 30, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 44, color: N}}>LEXUS LS 400</div>
		</div>
		<Etq x={70} y={430} texto="6 anos depois" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 8. O Lexus venceu em cada categoria avaliada, incluindo o BMW 735i e o Mercedes 420 SEL.
const CenaVenceuP2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => {
				const a = (i / 16) * Math.PI * 2;
				return <path key={i} d={`M 540 900 L ${540 + Math.cos(a) * 1200} ${900 + Math.sin(a) * 1200} L ${540 + Math.cos(a + 0.12) * 1200} ${900 + Math.sin(a + 0.12) * 1200} Z`} fill="#FFD36E" opacity={0.5} />;
			})}
			<Pedestal x={260} y={1300} numero="2" cor="#B8B8CC" />
			<Pedestal x={820} y={1300} numero="3" cor="#8A8FA8" />
			<Pedestal x={540} y={1240} numero="1" cor={COR.amarelo} alto />
			<g transform="translate(260 1230) scale(0.85)">
				<Carro w={300} cor="#B8B8CC" />
			</g>
			<g transform="translate(820 1230) scale(0.85)">
				<Carro w={300} cor="#8A8FA8" />
			</g>
			<g transform="translate(540 1070) scale(1.05)">
				<Carro w={340} cor={COR.turquesa} />
			</g>
		</Svg>
		<Cartao x={150} y={420} w={780} topo="VENCEU" num="BMW 735i" base="MERCEDES 420 SEL" numFonte={88} baseFonte={48} />
	</Cena>
);

// 9. O slogan da marca nova dizia: a inabalável busca da perfeição.
const CenaSloganP2: React.FC = () => (
	<Cena fundo="#2E2E4A">
		<Svg>
			<rect width={W} height={H} fill="#2E2E4A" />
		</Svg>
		<Estrela x={110} y={560} s={70} />
		<Estrela x={930} y={620} s={60} />
		<div
			style={{
				position: "absolute",
				left: 70,
				right: 70,
				top: 760,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 86,
				letterSpacing: 2,
				color: COR.amarelo,
				textTransform: "uppercase",
				lineHeight: 1.15,
			}}
		>
			"A inabalável busca da perfeição."
		</div>
	</Cena>
);

// 10. A lição ficou: para vencer um mercado novo, não bastava um motor melhor,
const CenaLicao1P2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<g transform="translate(330 1080)">
				<Carro w={380} cor={"#B8B8CC"} />
			</g>
			<g stroke={COR.coral} strokeWidth={22} strokeLinecap="round">
				<line x1={740} y1={760} x2={860} y2={880} />
				<line x1={860} y1={760} x2={740} y2={880} />
			</g>
			<circle cx={800} cy={820} r={90} fill="none" stroke={N} strokeWidth={8} />
		</Svg>
		<Svg>
			<Pessoa x={900} y={1230} s={0.9} tipo="pai" expr="pensativo" {...EXEC_M} oculos bracoE={[-84, -260]} bracoD={[60, -260]} />
		</Svg>
		<Faixa texto="Não bastava o motor" cor={COR.coral} top={420} fonte={72} />
	</Cena>
);

// 11. era preciso mudar a própria imagem.
const CenaLicao2P2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<ellipse cx={540} cy={900} rx={250} ry={340} fill="#EAF6FB" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<svg width={180} height={180} viewBox="0 0 180 180" style={{position: "absolute", left: 450, top: 780}}>
			<circle cx={90} cy={90} r={80} fill={COR.turquesa} stroke={N} strokeWidth={8} />
			<path d="M 55 92 L 80 118 L 130 62" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<Faixa texto="Era a imagem" cor={COR.navy} top={450} fonte={92} />
	</Cena>
);

// ---------- montagem ----------

export const BASE_TOYOTALEXUS_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Lembrete", texto: "Parte 2. Lembra da montadora que desmontou os rivais peça por peça e viveu como rica na Califórnia?", Cena: com({antes: "Lembra da montadora que viveu como rica na ", destaque: "Califórnia"}, p2(CenaLembreteP2))},
	{n: 2, tempo: "7 s", titulo: "Revelação", texto: "Era a Toyota, criando o Lexus.", Cena: com({antes: "Era a ", destaque: "Toyota, criando o Lexus"}, p2(CenaRevelacaoP2))},
	{n: 3, tempo: "9,2 s", titulo: "Plano", texto: "Nos anos 1980, a equipe seguiu um plano de 4 etapas:", Cena: com({antes: "Um plano de ", destaque: "4 etapas"}, p2(CenaPlanoP2))},
	{n: 4, tempo: "13 s", titulo: "Etapas 1 e 2", texto: "estudar a concorrência, entender o cliente rico,", Cena: p2(CenaEtapas12P2)},
	{n: 5, tempo: "15,6 s", titulo: "Etapas 3 e 4", texto: "desenvolver um carro do zero e resolver o problema de imagem com uma marca nova.", Cena: com({antes: "Resolver o problema de imagem com uma ", destaque: "marca nova"}, p2(CenaEtapas34P2))},
	{n: 6, tempo: "21,6 s", titulo: "Os alvos", texto: "Os alvos escolhidos foram os 2 carros mais respeitados do segmento:", Cena: com({antes: "Os ", destaque: "2 carros"}, p2(CenaAlvosP2))},
	{n: 7, tempo: "25,6 s", titulo: "Rivais", texto: "o Mercedes S Class e o BMW 7 Series.", Cena: com({antes: "", destaque: "Mercedes"}, p2(CenaRivaisP2))},
	{n: 8, tempo: "29 s", titulo: "A revista", texto: "6 anos depois, a revista Car and Driver testou o Lexus LS 400 contra esses mesmos carros.", Cena: com({antes: "A revista ", destaque: "Car and Driver"}, p2(CenaRevistaP2))},
	{n: 9, tempo: "35 s", titulo: "Venceu", texto: "O Lexus venceu em cada categoria avaliada, incluindo o BMW 735i e o Mercedes 420 SEL.", Cena: com({antes: "O Lexus ", destaque: "venceu"}, p2(CenaVenceuP2))},
	{n: 10, tempo: "41 s", titulo: "Slogan", texto: "O slogan da marca nova dizia: a inabalável busca da perfeição.", Cena: com({antes: "O slogan dizia: ", destaque: "perfeição"}, p2(CenaSloganP2))},
	{n: 11, tempo: "45,6 s", titulo: "Lição 1", texto: "A lição ficou: para vencer um mercado novo, não bastava um motor melhor,", Cena: com({antes: "Não bastava um ", destaque: "motor melhor"}, p2(CenaLicao1P2))},
	{n: 12, tempo: "49,8 s", titulo: "Lição 2", texto: "era preciso mudar a própria imagem.", Cena: com({antes: "Era preciso mudar a própria ", destaque: "imagem"}, p2(CenaLicao2P2))},
	{n: 13, tempo: "51,8 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CtaOriginal},
	{n: 14, tempo: "55,5 s", titulo: "Card final", texto: "Toyota Lexus, Chuta a Empresa (4,5 s)", Cena: () => <CardOriginal nome="Toyota Lexus" fonte={150} />},
];

export const QUADROS_TOYOTALEXUS_P2V2 = BASE_TOYOTALEXUS_P2V2;
