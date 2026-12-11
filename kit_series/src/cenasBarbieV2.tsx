import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Legenda, Marca, Palco} from "./cenas";
import {CardAnonima, Cartao, Etq, com, comCtaOpcoes} from "./cenasKit";
import {QUADROS_BARBIE} from "./cenasBarbie";
import {Cabeca, Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 94, versão 2 (11/12/2026): história contada com tensão e ilustração específica por cena.
// Pessoas desenhadas em src/pessoasV2.tsx (mãe, menina, pai). Nada de nome de boneca, empresa ou marca em nenhum frame.

const N = COR.navy;
const SW = 6;
export const PELE = "#F2C6A0";
export const MAE_V = {pele: PELE, cabelo: "#4A2F1C", roupa: "#C9432E", detalhe: "#FFE135"};
export const MENINA_V = {pele: PELE, cabelo: "#2B1B17", roupa: "#FFE135", detalhe: "#E8553D"};
export const PAI_V = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#E8553D"};

// Nas capas, a arte da cena é reaproveitada sem a marca d'água nem a tira de legenda.
export const SemChrome = React.createContext(false);

export const Cena: React.FC<{fundo?: string; children: React.ReactNode}> = ({fundo = "#FFE9C7", children}) => {
	const sem = React.useContext(SemChrome);
	return (
		<Palco fundo={fundo}>
			{children}
			{!sem && <Marca />}
			{!sem && <Legenda destaque="" />}
		</Palco>
	);
};

export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		{children}
	</svg>
);

// ---------- peças ----------

// Boneca adulta de moda genérica (rabo de cavalo, vestido). Origem: centro dos pés. Altura ~300 * s.
export const BonecaA: React.FC<{x: number; y: number; s?: number; vestido?: string; cabelo?: string}> = ({x, y, s = 1, vestido = "#3B8FD9", cabelo = "#6B4226"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-15} y={-70} width={12} height={70} fill={PELE} stroke={N} strokeWidth={4} />
		<rect x={3} y={-70} width={12} height={70} fill={PELE} stroke={N} strokeWidth={4} />
		<path d="M -62 -66 Q -18 -120 -14 -190 L 14 -190 Q 18 -120 62 -66 Q 0 -50 -62 -66 Z" fill={vestido} stroke={N} strokeWidth={4} strokeLinejoin="round" />
		<rect x={-8} y={-206} width={16} height={20} fill={PELE} stroke={N} strokeWidth={4} />
		<path d="M -14 -190 L -44 -150" stroke={N} strokeWidth={14} strokeLinecap="round" />
		<path d="M -14 -190 L -44 -150" stroke={PELE} strokeWidth={7} strokeLinecap="round" />
		<path d="M 14 -190 L 44 -150" stroke={N} strokeWidth={14} strokeLinecap="round" />
		<path d="M 14 -190 L 44 -150" stroke={PELE} strokeWidth={7} strokeLinecap="round" />
		<path d="M 18 -250 Q 66 -250 60 -190 Q 52 -214 30 -222 Z" fill={cabelo} stroke={N} strokeWidth={4} strokeLinejoin="round" />
		<circle cx={0} cy={-236} r={32} fill={PELE} stroke={N} strokeWidth={4} />
		<path d="M -33 -234 Q -34 -270 0 -270 Q 34 -270 33 -234 Q 14 -252 -12 -250 Q -28 -248 -33 -234 Z" fill={cabelo} stroke={N} strokeWidth={4} strokeLinejoin="round" />
		<circle cx={-11} cy={-234} r={3.5} fill={N} />
		<circle cx={11} cy={-234} r={3.5} fill={N} />
		<path d="M -8 -222 Q 0 -214 8 -222" stroke={COR.coral} strokeWidth={3.5} fill="none" strokeLinecap="round" />
	</g>
);

// Boneca bebê em manta. Origem: centro.
const BoneBebe: React.FC<{x: number; y: number; s?: number; manta?: string; rot?: number}> = ({x, y, s = 1, manta = "#F4A6B8", rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<ellipse cx={0} cy={26} rx={52} ry={34} fill={manta} stroke={N} strokeWidth={5} />
		<circle cx={0} cy={-18} r={30} fill={PELE} stroke={N} strokeWidth={5} />
		<path d="M -26 -28 Q 0 -52 26 -28 Q 8 -36 -26 -28 Z" fill="#A8683B" stroke={N} strokeWidth={3} />
		<circle cx={-10} cy={-16} r={3.5} fill={N} />
		<circle cx={10} cy={-16} r={3.5} fill={N} />
		<path d="M -6 -4 Q 0 2 6 -4" stroke={N} strokeWidth={3} fill="none" strokeLinecap="round" />
		<path d="M -40 14 Q 0 50 40 14" stroke={N} strokeWidth={3} fill="none" />
	</g>
);

// Mulher recortada de revista (papel). Origem: pés.
export const Recorte: React.FC<{x: number; y: number; s?: number; vestido: string; rot?: number}> = ({x, y, s = 1, vestido, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -12 -150 L 12 -150 L 20 -100 L 70 0 L -70 0 L -20 -100 Z" fill={vestido} stroke="#fff" strokeWidth={9} strokeLinejoin="round" />
		<circle cx={0} cy={-174} r={24} fill={PELE} stroke="#fff" strokeWidth={9} />
		<path d="M -24 -176 Q 0 -212 24 -176 Q 12 -188 -24 -176 Z" fill="#6B4226" />
		<path d="M -12 -150 L 12 -150 L 20 -100 L 70 0 L -70 0 L -20 -100 Z" fill={vestido} stroke={N} strokeWidth={3} strokeLinejoin="round" />
		<circle cx={0} cy={-174} r={24} fill={PELE} stroke={N} strokeWidth={3} />
		<path d="M -24 -176 Q 0 -212 24 -176 Q 12 -188 -24 -176 Z" fill="#6B4226" stroke={N} strokeWidth={3} />
	</g>
);

// Mulher adulta pequena, para dentro de balões de pensamento. Acessório define quem ela é.
const MulherPensada: React.FC<{x: number; y: number; s?: number; roupa: string; acessorio: "maleta" | "jaleco" | "gala"}> = ({x, y, s = 1, roupa, acessorio}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-16} y={-60} width={12} height={60} fill={PELE} stroke={N} strokeWidth={4} />
		<rect x={4} y={-60} width={12} height={60} fill={PELE} stroke={N} strokeWidth={4} />
		{acessorio === "gala" ? (
			<path d="M -26 -150 L 26 -150 L 30 -110 L 78 0 L -78 0 L -30 -110 Z" fill={roupa} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		) : (
			<path d="M -30 -150 L 30 -150 L 34 -56 L -34 -56 Z" fill={roupa} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		)}
		{acessorio === "jaleco" && <path d="M -10 -150 L 0 -80 L 10 -150" fill="#fff" stroke={N} strokeWidth={4} />}
		<circle cx={0} cy={-184} r={28} fill={PELE} stroke={N} strokeWidth={5} />
		<path d="M -30 -180 Q -32 -222 0 -222 Q 32 -222 30 -180 Q 14 -202 -12 -200 Q -26 -196 -30 -180 Z" fill="#2B1B17" stroke={N} strokeWidth={4} strokeLinejoin="round" />
		{acessorio === "jaleco" && (
			<g fill="none" stroke={N} strokeWidth={3.5}>
				<circle cx={-11} cy={-182} r={9} />
				<circle cx={11} cy={-182} r={9} />
				<path d="M -2 -182 L 2 -182" />
			</g>
		)}
		{acessorio !== "jaleco" && (
			<>
				<circle cx={-10} cy={-182} r={3.5} fill={N} />
				<circle cx={10} cy={-182} r={3.5} fill={N} />
			</>
		)}
		<path d="M -8 -170 Q 0 -163 8 -170" stroke={COR.coral} strokeWidth={3.5} fill="none" strokeLinecap="round" />
		{acessorio === "maleta" && (
			<g>
				<rect x={30} y={-92} width={44} height={34} rx={6} fill="#8A5A3C" stroke={N} strokeWidth={4} />
				<path d="M 44 -92 Q 52 -110 60 -92" fill="none" stroke={N} strokeWidth={4} />
			</g>
		)}
		<path d="M -30 -146 L -52 -96" stroke={N} strokeWidth={10} strokeLinecap="round" />
		<path d="M 30 -146 L 52 -96" stroke={N} strokeWidth={10} strokeLinecap="round" />
	</g>
);

export const Nuvem: React.FC<{cx: number; cy: number; rx: number; ry: number; fundo?: string}> = ({cx, cy, rx, ry, fundo = "#fff"}) => (
	<g>
		{[
			[-0.55, 0.1, 0.5],
			[-0.2, -0.5, 0.55],
			[0.3, -0.45, 0.55],
			[0.6, 0.05, 0.5],
			[0.1, 0.4, 0.55],
			[-0.35, 0.4, 0.45],
		].map(([a, b, c], i) => (
			<ellipse key={i} cx={cx + a * rx} cy={cy + b * ry} rx={c * rx} ry={c * ry} fill={fundo} stroke={N} strokeWidth={SW} />
		))}
		<ellipse cx={cx} cy={cy} rx={rx * 0.85} ry={ry * 0.85} fill={fundo} />
	</g>
);

export const Pontos: React.FC<{de: [number, number]; para: [number, number]}> = ({de, para}) => (
	<g fill="#fff" stroke={N} strokeWidth={SW - 1}>
		<circle cx={de[0] + (para[0] - de[0]) * 0.15} cy={de[1] + (para[1] - de[1]) * 0.15} r={11} />
		<circle cx={de[0] + (para[0] - de[0]) * 0.5} cy={de[1] + (para[1] - de[1]) * 0.5} r={17} />
		<circle cx={de[0] + (para[0] - de[0]) * 0.85} cy={de[1] + (para[1] - de[1]) * 0.85} r={23} />
	</g>
);

const Janela: React.FC<{x: number; y: number; w: number; h: number; cortina?: string}> = ({x, y, w, h, cortina = "#E8553D"}) => (
	<g>
		<rect x={x} y={y} width={w} height={h} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={SW + 2} />
		<line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke={N} strokeWidth={SW} />
		<line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke={N} strokeWidth={SW} />
		<path d={`M ${x - 24} ${y - 14} L ${x + w * 0.3} ${y - 14} Q ${x + w * 0.12} ${y + h * 0.5} ${x + w * 0.3} ${y + h + 20} L ${x - 24} ${y + h + 20} Z`} fill={cortina} stroke={N} strokeWidth={SW} />
		<path d={`M ${x + w + 24} ${y - 14} L ${x + w * 0.7} ${y - 14} Q ${x + w * 0.88} ${y + h * 0.5} ${x + w * 0.7} ${y + h + 20} L ${x + w + 24} ${y + h + 20} Z`} fill={cortina} stroke={N} strokeWidth={SW} />
	</g>
);

export const SalaFundo: React.FC<{tapete?: string}> = ({tapete = "#C9432E"}) => (
	<Svg>
		<rect width={W} height={H} fill="#FFE9C7" />
		{Array.from({length: 11}).map((_, i) => (
			<rect key={i} x={i * 100} y={380} width={50} height={560} fill="#FFDDAA" opacity={0.6} />
		))}
		<rect x={0} y={930} width={W} height={20} fill="#D9B986" stroke={N} strokeWidth={4} />
		<rect x={0} y={950} width={W} height={H - 950} fill="#C99A62" />
		{Array.from({length: 4}).map((_, i) => (
			<line key={i} x1={0} y1={1030 + i * 90} x2={W} y2={1030 + i * 90} stroke="#A87A48" strokeWidth={4} />
		))}
		<Janela x={640} y={470} w={270} h={300} />
		<ellipse cx={440} cy={1120} rx={440} ry={92} fill={tapete} stroke={N} strokeWidth={SW} />
		<ellipse cx={440} cy={1120} rx={380} ry={66} fill="none" stroke="#FFE135" strokeWidth={8} strokeDasharray="22 14" />
	</Svg>
);

// ---------- cenas ----------

// 2. Uma ideia que o marido engavetou por ser cara demais.
const CenaGavetaV2: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#A9BEC6" />
			{/* teias de aranha no canto */}
			<g stroke="#9AA9B3" strokeWidth={3} fill="none">
				<path d="M 40 420 L 260 420 M 40 420 L 200 560 M 40 420 L 40 640 M 40 420 L 110 600" />
				<path d="M 100 420 Q 100 470 40 500 M 170 420 Q 160 500 40 560" />
			</g>
			{/* cômoda */}
			<rect x={150} y={780} width={780} height={400} rx={14} fill="#B9824F" stroke={N} strokeWidth={SW + 2} />
			<rect x={176} y={880} width={728} height={132} rx={10} fill="#C99461" stroke={N} strokeWidth={SW} />
			<rect x={176} y={1030} width={728} height={120} rx={10} fill="#C99461" stroke={N} strokeWidth={SW} />
			<circle cx={540} cy={946} r={18} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			<circle cx={540} cy={1090} r={18} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			{/* gaveta de cima aberta, com o projeto dentro */}
			<path d="M 190 800 L 890 800 L 930 880 L 150 880 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={150} y={880} width={780} height={0} />
			<rect x={176} y={800} width={728} height={14} fill="#6E4527" />
			{/* papel do projeto saindo da gaveta */}
			<g transform="rotate(-4 540 700)">
				<rect x={310} y={520} width={460} height={330} rx={8} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
				<BonecaA x={540} y={810} s={0.9} vestido="#9C7CD1" />
				{[0, 1, 2].map((i) => (
					<line key={i} x1={600 + i * 0} y1={610 + i * 40} x2={720} y2={610 + i * 40} stroke={N} strokeWidth={3} strokeDasharray="10 8" />
				))}
				<path d="M 330 620 L 410 620 M 330 660 L 390 660" stroke={N} strokeWidth={3} strokeDasharray="10 8" />
			</g>
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 120,
				top: 440,
				transform: "rotate(-12deg)",
				border: `14px solid ${COR.coral}`,
				borderRadius: 18,
				padding: "6px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 112,
				letterSpacing: 5,
				color: COR.coral,
				background: "rgba(255,246,227,0.82)",
				whiteSpace: "nowrap",
			}}
		>
			CARO DEMAIS
		</div>
	</Cena>
);

// 3. Hoje, mais de 1 bilhão de unidades vendidas.
export const CenaBilhao: React.FC<{topo?: string}> = ({topo = "HOJE"}) => {
	const cores = ["#E8553D", "#3B8FD9", "#9C7CD1", "#2DAF8A", "#F2A33A", "#E36FA0"];
	return (
		<Cena fundo="#FFE9C7">
			<Svg>
				<rect width={W} height={H} fill="#FFE9C7" />
				{Array.from({length: 16}).map((_, i) => {
					const a = (i / 16) * Math.PI * 2;
					return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1100} ${760 + Math.sin(a) * 1100} L ${540 + Math.cos(a + 0.12) * 1100} ${760 + Math.sin(a + 0.12) * 1100} Z`} fill="#FFD36E" opacity={0.55} />;
				})}
				{Array.from({length: 3}).map((_, r) =>
					Array.from({length: 7 - (r % 2)}).map((__, c) => (
						<g key={`${r}-${c}`}>
							<BonecaA x={110 + c * 140 + (r % 2) * 70} y={1000 + r * 78} s={0.48} vestido={cores[(r * 3 + c) % cores.length]} cabelo={["#6B4226", "#2B1B17", "#D9A441"][(r + c) % 3]} />
						</g>
					)),
				)}
			</Svg>
			<Cartao x={150} y={470} w={780} topo={topo} num="+1 BILHÃO" base="UNIDADES VENDIDAS" numFonte={150} baseFonte={46} />
			<Estrela x={90} y={470} s={90} />
			<Estrela x={930} y={540} s={80} />
		</Cena>
	);
};

// 4. Anos 1950, Los Angeles. Toda menina brincava de boneca bebê,
const CenaMeninasBebe: React.FC = () => {
	const meninas: {x: number; roupa: string; cabelo: string; tc: "rabo" | "ondas" | "curto"; manta: string; rot: number}[] = [
		{x: 230, roupa: "#F4A6B8", cabelo: "#6B4226", tc: "rabo", manta: "#BFE6F2", rot: -10},
		{x: 540, roupa: "#7FD1C7", cabelo: "#D9A441", tc: "ondas", manta: "#FFE135", rot: 8},
		{x: 850, roupa: "#C9A0E8", cabelo: "#2B1B17", tc: "curto", manta: "#F4A6B8", rot: -6},
	];
	return (
		<Cena fundo="#BFE6F2">
			<Svg>
				<rect width={W} height={H} fill="#BFE6F2" />
				<circle cx={880} cy={520} r={90} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
				{/* casas pastel */}
				{[
					{x: 20, c: "#F4A6B8"},
					{x: 380, c: "#FFE9C7"},
					{x: 730, c: "#BDE8C9"},
				].map((h, i) => (
					<g key={i}>
						<rect x={h.x} y={640} width={310} height={330} fill={h.c} stroke={N} strokeWidth={SW} />
						<path d={`M ${h.x - 20} 650 L ${h.x + 155} 530 L ${h.x + 330} 650 Z`} fill={i === 1 ? "#E8553D" : "#8A5A3C"} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
						<rect x={h.x + 40} y={700} width={90} height={110} fill="#BFE6F2" stroke={N} strokeWidth={5} />
						<rect x={h.x + 190} y={760} width={80} height={210} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					</g>
				))}
				{/* palmeiras (Los Angeles) */}
				{[330, 700, 1030].map((x, i) => (
					<g key={i}>
						<path d={`M ${x} 1000 Q ${x + 14} 800 ${x - 6} 590`} fill="none" stroke="#8A5A3C" strokeWidth={22} strokeLinecap="round" />
						<path d={`M ${x - 6} 590 Q ${x - 70} 560 ${x - 130} 600 M ${x - 6} 590 Q ${x + 60} 556 ${x + 120} 596 M ${x - 6} 590 Q ${x - 40} 520 ${x - 100} 510 M ${x - 6} 590 Q ${x + 30} 520 ${x + 90} 506 M ${x - 6} 590 L ${x - 4} 510`} fill="none" stroke="#2DAF8A" strokeWidth={14} strokeLinecap="round" />
					</g>
				))}
				<rect x={0} y={960} width={W} height={H - 960} fill="#9AD1A0" />
				<rect x={0} y={1010} width={W} height={H - 1010} fill="#CFCFCF" />
				<rect x={0} y={1010} width={W} height={8} fill={N} />
				{Array.from({length: 12}).map((_, i) => (
					<rect key={i} x={i * 100} y={1110} width={50} height={8} fill="#fff" />
				))}
			</Svg>
			<Etq x={300} y={420} texto="Los Angeles, 1950" cor={COR.amarelo} rot={-3} fonte={64} />
			<Svg>
				{meninas.map((m, i) => (
					<Pessoa
						key={i}
						x={m.x}
						y={1180}
						s={0.78}
						tipo="menina"
						expr="feliz"
						pele={i === 2 ? "#C98F63" : PELE}
						cabelo={m.cabelo}
						tipoCabelo={m.tc}
						roupa={m.roupa}
						detalhe="#fff"
						bracoE={[-30, -250]}
						bracoD={[30, -250]}
						frente={<BoneBebe x={0} y={-262} s={1.1} manta={m.manta} rot={m.rot} />}
					/>
				))}
			</Svg>
		</Cena>
	);
};

// 5. menos uma, de 10 anos, que recortava mulheres adultas das revistas.
const CenaRecortando: React.FC = () => (
	<Cena>
		<SalaFundo />
		<Svg>
			{/* boneca bebê largada de lado */}
			<BoneBebe x={110} y={1170} s={0.9} rot={80} />
			{/* revistas espalhadas */}
			<g transform="rotate(-8 700 1130)">
				<rect x={600} y={1070} width={230} height={150} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
				<rect x={620} y={1088} width={90} height={26} fill={COR.coral} />
				<rect x={620} y={1126} width={190} height={8} fill="#C8C8D8" />
				<rect x={620} y={1146} width={150} height={8} fill="#C8C8D8" />
			</g>
			<Recorte x={820} y={1190} s={0.7} vestido="#9C7CD1" rot={14} />
			<Recorte x={235} y={1210} s={0.55} vestido="#2DAF8A" rot={-24} />
			{/* menina sentada recortando */}
			<Pessoa
				x={450}
				y={1150}
				s={1.2}
				tipo="menina"
				sentada
				expr="sonhando"
				{...MENINA_V}
				bracoE={[-130, -250]}
				bracoD={[104, -330]}
				frente={
					<g>
						{/* revista no colo */}
						<g transform="rotate(-6 -20 -190)">
							<rect x={-190} y={-260} width={170} height={130} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
							<rect x={-172} y={-246} width={64} height={22} fill={COR.coral} />
						</g>
						{/* recorte erguido na mão */}
						<Recorte x={118} y={-340} s={0.3} vestido="#E36FA0" />
						{/* tesoura */}
						<g transform="translate(70 -330) rotate(-30)">
							<path d="M 0 0 L 70 -22 M 0 0 L 70 22" stroke={N} strokeWidth={8} strokeLinecap="round" />
							<circle cx={-12} cy={-10} r={13} fill="none" stroke={COR.coral} strokeWidth={7} />
							<circle cx={-12} cy={10} r={13} fill="none" stroke={COR.coral} strokeWidth={7} />
						</g>
					</g>
				}
			/>
		</Svg>
		<Etq x={640} y={440} texto="10 anos" cor={COR.amarelo} rot={4} fonte={72} />
	</Cena>
);

// 6a. A mãe entendeu: a filha não queria brincar de ser mãe.
export const CenaMaeEntendeu: React.FC = () => (
	<Cena>
		<SalaFundo />
		<Svg>
			<Recorte x={160} y={1210} s={0.55} vestido="#2DAF8A" rot={-20} />
			<Pessoa x={300} y={1160} s={0.85} tipo="menina" sentada expr="feliz" {...MENINA_V} bracoE={[-110, -230]} bracoD={[100, -260]} frente={<Recorte x={116} y={-270} s={0.3} vestido="#E36FA0" />} />
			<Pessoa x={790} y={1190} s={1.05} tipo="mae" expr="surpreso" {...MAE_V} bracoD={[84, -300]} bracoE={[-60, -300]} />
			{/* balão de pensamento: boneca bebê riscada */}
			<Pontos de={[760, 640]} para={[610, 560]} />
			<Nuvem cx={480} cy={500} rx={210} ry={110} />
			<BoneBebe x={480} y={500} s={1.15} />
			<g stroke={COR.coral} strokeWidth={22} strokeLinecap="round">
				<line x1={370} y1={420} x2={590} y2={590} />
				<line x1={590} y1={420} x2={370} y2={590} />
			</g>
		</Svg>
	</Cena>
);

// 6b. Queria brincar de ser quem seria quando crescesse.
const CenaQuemSeria: React.FC = () => (
	<Cena>
		<SalaFundo tapete="#3B8FD9" />
		<Svg>
			<Pessoa x={540} y={1170} s={1.15} tipo="menina" sentada expr="sonhando" {...MENINA_V} bracoE={[-120, -190]} bracoD={[120, -190]} cabecaRot={-6} />
			<Pontos de={[560, 640]} para={[610, 540]} />
			<Nuvem cx={540} cy={440} rx={430} ry={150} />
			<MulherPensada x={290} y={540} s={0.82} roupa="#2F8F83" acessorio="maleta" />
			<MulherPensada x={540} y={540} s={0.82} roupa="#E8553D" acessorio="jaleco" />
			<MulherPensada x={800} y={540} s={0.82} roupa="#9C7CD1" acessorio="gala" />
		</Svg>
	</Cena>
);

// 7. Ela decidiu criar uma boneca com corpo de mulher adulta.
const CenaProjetando: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={960} width={W} height={20} fill="#8DBFA0" stroke={N} strokeWidth={4} />
			<rect x={0} y={980} width={W} height={H - 980} fill="#B58C5A" />
			{/* esboços pregados na parede */}
			{[
				{x: 70, y: 470, r: -5},
				{x: 270, y: 440, r: 4},
			].map((e, i) => (
				<g key={i} transform={`rotate(${e.r} ${e.x + 70} ${e.y + 90})`}>
					<rect x={e.x} y={e.y} width={150} height={190} fill="#FFF6E3" stroke={N} strokeWidth={5} />
					<circle cx={e.x + 75} cy={e.y + 10} r={9} fill={COR.coral} stroke={N} strokeWidth={3} />
					<BonecaA x={e.x + 75} y={e.y + 172} s={0.38} vestido={["#9C7CD1", "#E8553D"][i]} />
				</g>
			))}
			{/* cavalete com o desenho grande */}
			<path d="M 640 1180 L 740 700 M 940 1180 L 840 700 M 790 1180 L 790 700" stroke={N} strokeWidth={14} strokeLinecap="round" />
			<rect x={600} y={440} width={380} height={520} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<BonecaA x={790} y={900} s={1.4} vestido="#3B8FD9" />
			{/* linhas de medida */}
			<g stroke={COR.coral} strokeWidth={4} fill="none">
				<path d="M 650 500 L 650 905 M 640 500 L 660 500 M 640 905 L 660 905" />
				<path d="M 700 690 L 880 690" strokeDasharray="12 10" />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={1.05} tipo="mae" expr="feliz" {...MAE_V} bracoD={[190, -420]} bracoE={[-84, -240]} />
		</Svg>
		<Etq x={620} y={1040} texto="corpo de mulher" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 8. Mas ficou caro demais, e o marido mandou engavetar.
export const CenaMaridoNegou: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			{Array.from({length: 11}).map((_, i) => (
				<rect key={i} x={i * 100} y={380} width={50} height={560} fill="#D6DAF0" />
			))}
			<rect x={0} y={950} width={W} height={H - 950} fill="#9AA3C7" />
			<rect x={0} y={940} width={W} height={16} fill={N} />
			{/* cômoda com gaveta aberta */}
			<rect x={600} y={820} width={400} height={370} rx={12} fill="#B9824F" stroke={N} strokeWidth={SW + 2} />
			<path d="M 620 840 L 980 840 L 1010 910 L 590 910 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={620} y={930} width={360} height={110} rx={8} fill="#C99461" stroke={N} strokeWidth={5} />
			<rect x={620} y={1056} width={360} height={110} rx={8} fill="#C99461" stroke={N} strokeWidth={5} />
			<circle cx={800} cy={985} r={14} fill={COR.amarelo} stroke={N} strokeWidth={4} />
			<circle cx={800} cy={1111} r={14} fill={COR.amarelo} stroke={N} strokeWidth={4} />
			{/* esboço sendo enfiado na gaveta */}
			<g transform="rotate(-10 700 800)">
				<rect x={650} y={640} width={190} height={250} fill="#FFF6E3" stroke={N} strokeWidth={5} />
				<BonecaA x={745} y={850} s={0.55} vestido="#3B8FD9" />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={250} y={1190} s={1.08} tipo="pai" expr="bravo" {...PAI_V} oculos bracoD={[300, -330]} bracoE={[-84, -240]} />
			<Pessoa x={560} y={1190} s={0.8} tipo="mae" expr="triste" {...MAE_V} bracoD={[40, -280]} bracoE={[-40, -280]} />
		</Svg>
		{/* etiqueta de preço pendurada */}
		<div style={{position: "absolute", left: 300, top: 410, transform: "rotate(-6deg)", background: "#fff", border: `8px solid ${N}`, borderRadius: 28, padding: "10px 34px", fontFamily: FONTE, fontWeight: 700, fontSize: 130, color: COR.coral, letterSpacing: 4}}>
			CARO!
		</div>
	</Cena>
);

// 9. Em 1956, na Suíça, parou diante de uma vitrine.
export const CenaSuica: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{/* Alpes */}
			<path d="M -20 700 L 160 480 L 260 590 L 400 400 L 560 640 L 700 470 L 860 640 L 1100 450 L 1100 760 L -20 760 Z" fill="#8FA5C7" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<path d="M 400 400 L 340 470 L 380 455 L 410 490 L 440 455 L 470 480 Z" fill="#fff" stroke={N} strokeWidth={4} strokeLinejoin="round" />
			<path d="M 700 470 L 650 530 L 690 515 L 715 545 L 745 515 L 770 535 Z" fill="#fff" stroke={N} strokeWidth={4} strokeLinejoin="round" />
			<path d="M 160 480 L 120 535 L 150 525 L 170 550 L 195 525 L 215 540 Z" fill="#fff" stroke={N} strokeWidth={4} strokeLinejoin="round" />
			<rect x={0} y={760} width={W} height={430} fill="#E8D9C0" />
			<rect x={0} y={1130} width={W} height={H - 1130} fill="#B5B5C2" />
			<rect x={0} y={1126} width={W} height={8} fill={N} />
			{/* chalés */}
			<g>
				<rect x={-20} y={700} width={280} height={430} fill="#F4D7A1" stroke={N} strokeWidth={SW} />
				<path d="M -40 710 L 120 590 L 280 710 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				<rect x={40} y={780} width={90} height={110} fill="#BFE6F2" stroke={N} strokeWidth={5} />
				<rect x={30} y={890} width={110} height={30} fill="#8A5A3C" stroke={N} strokeWidth={4} />
				{[44, 70, 96, 122].map((x, i) => (
					<circle key={i} cx={x} cy={884} r={10} fill={["#E8553D", "#E36FA0", "#E8553D", "#FFE135"][i]} stroke={N} strokeWidth={3} />
				))}
			</g>
			{/* loja com vitrine */}
			<rect x={520} y={640} width={560} height={490} fill="#F7C6CF" stroke={N} strokeWidth={SW + 2} />
			<path d="M 500 660 L 1100 660 L 1100 740 L 500 740 Z" fill="#E8553D" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<path key={i} d={`M ${500 + i * 100} 660 L ${550 + i * 100} 660 L ${550 + i * 100} 740 L ${500 + i * 100} 740 Z`} fill="#fff" opacity={0.9} />
			))}
			<rect x={560} y={770} width={330} height={290} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={SW + 2} />
			<path d="M 590 1040 L 700 790 M 650 1040 L 780 790" stroke="#fff" strokeWidth={14} opacity={0.6} strokeLinecap="round" />
			<rect x={920} y={820} width={110} height={310} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			{/* bonecos de longe na vitrine (ainda desfocados, mistério) */}
			<BonecaA x={700} y={1052} s={0.62} vestido="#3B8FD9" />
			{/* bandeira da Suíça */}
			<line x1={470} y1={470} x2={470} y2={760} stroke={N} strokeWidth={8} />
			<rect x={474} y={470} width={120} height={120} fill="#E32D2D" stroke={N} strokeWidth={5} />
			<path d="M 512 490 L 556 490 L 556 508 L 574 508 L 574 552 L 556 552 L 556 570 L 512 570 L 512 552 L 494 552 L 494 508 L 512 508 Z" fill="#fff" />
		</Svg>
		<Svg>
			{/* mala */}
			<rect x={70} y={1100} width={120} height={80} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<path d="M 100 1100 Q 130 1060 160 1100" fill="none" stroke={N} strokeWidth={6} />
			<Pessoa x={330} y={1190} s={1.02} tipo="mae" expr="surpreso" {...MAE_V} roupa="#2F8F83" detalhe="#FFE135" chapeu="#C9432E" bracoE={[-84, -250]} bracoD={[84, -300]} cabecaRot={8} />
		</Svg>
		<Etq x={60} y={420} texto="Suíça, 1956" cor={COR.amarelo} rot={-3} fonte={76} />
	</Cena>
);

// 10. Lá estava, pronta, a boneca que só existia na sua cabeça.
export const CenaVitrineBoneca: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			{/* moldura da vitrine */}
			<rect x={70} y={420} width={940} height={790} rx={20} fill="#2E2E4A" stroke={N} strokeWidth={SW + 2} />
			<rect x={110} y={460} width={860} height={710} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
			{/* holofote */}
			<path d="M 620 460 L 460 1100 L 780 1100 Z" fill="#FFF6C8" opacity={0.7} />
			<rect x={420} y={1100} width={400} height={50} fill="#9C7CD1" stroke={N} strokeWidth={SW} />
			<ellipse cx={620} cy={1100} rx={200} ry={30} fill="#B79CE0" stroke={N} strokeWidth={SW} />
			<BonecaA x={620} y={1090} s={1.9} vestido="#3B8FD9" />
			{/* outros brinquedos ao fundo da vitrine */}
			<rect x={140} y={900} width={170} height={150} rx={8} fill="#FFE135" stroke={N} strokeWidth={5} />
			<circle cx={225} cy={850} r={50} fill="#8A5A3C" stroke={N} strokeWidth={5} />
			<rect x={860} y={960} width={100} height={110} rx={8} fill="#7FD1C7" stroke={N} strokeWidth={5} />
			{/* reflexo no vidro */}
			<path d="M 140 480 L 330 480 L 170 1150 L 140 1150 Z" fill="#fff" opacity={0.45} />
			<path d="M 370 480 L 400 480 L 240 1150 L 210 1150 Z" fill="#fff" opacity={0.45} />
		</Svg>
		<Svg>
			{/* rosto da mãe, espantada, ao lado do vidro */}
			<Cabeca cx={190} cy={1010} r={135} pele={PELE} cabelo="#4A2F1C" tipo="ondas" expr="surpreso" chapeu="#C9432E" />
			<path d="M 80 1160 Q 190 1100 300 1160 L 330 1220 L 50 1220 Z" fill="#2F8F83" stroke={N} strokeWidth={SW} />
		</Svg>
		<Etq x={560} y={380} texto="pronta!" cor={COR.amarelo} rot={-4} fonte={72} />
	</Cena>
);

// 11a. Voltou, usou aquela boneca como referência e lançou a sua em 1959,
export const CenaReferenciaV2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={940} width={W} height={H - 940} fill="#C99A62" />
			<rect x={0} y={930} width={W} height={16} fill={N} />
			{/* calendário 1959 na parede */}
			<g transform="rotate(-3 220 540)">
				<rect x={90} y={420} width={260} height={270} rx={12} fill="#fff" stroke={N} strokeWidth={SW + 2} />
				<rect x={90} y={420} width={260} height={72} rx={12} fill={COR.coral} stroke={N} strokeWidth={SW + 2} />
				<circle cx={140} cy={420} r={11} fill="#fff" stroke={N} strokeWidth={4} />
				<circle cx={300} cy={420} r={11} fill="#fff" stroke={N} strokeWidth={4} />
				<text x={220} y={640} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={136} fill={N}>
					1959
				</text>
			</g>
			{/* bancada */}
			<rect x={40} y={900} width={600} height={46} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={80} y={946} width={30} height={244} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={560} y={946} width={30} height={244} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			{/* protótipos novos na bancada */}
			<BonecaA x={170} y={900} s={0.78} vestido="#E8553D" cabelo="#2B1B17" />
			<BonecaA x={320} y={900} s={0.78} vestido="#9C7CD1" cabelo="#D9A441" />
			<BonecaA x={470} y={900} s={0.78} vestido="#2DAF8A" />
			{/* tecidos */}
			<rect x={540} y={860} width={90} height={40} fill="#F4A6B8" stroke={N} strokeWidth={4} />
		</Svg>
		<Svg>
			<Pessoa x={850} y={1190} s={1.02} tipo="mae" expr="feliz" {...MAE_V} bracoE={[-84, -250]} bracoD={[-150, -400]} frente={<BonecaA x={-206} y={-405} s={0.62} vestido="#3B8FD9" />} />
		</Svg>
		<Etq x={470} y={480} texto="a boneca da Suíça" cor={COR.amarelo} rot={-3} fonte={46} />
	</Cena>
);

// 11b. numa feira de brinquedos em Nova York.
export const CenaFeiraNY: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			{/* skyline */}
			<g fill="#7C8DB5" stroke={N} strokeWidth={SW - 1}>
				<rect x={20} y={620} width={110} height={360} />
				<rect x={150} y={540} width={100} height={440} />
				<path d="M 280 980 L 280 640 L 330 640 L 330 560 L 360 560 L 360 480 L 372 400 L 384 480 L 414 480 L 414 560 L 444 560 L 444 640 L 494 640 L 494 980 Z" />
				<rect x={520} y={600} width={130} height={380} />
				<rect x={670} y={660} width={110} height={320} />
				<rect x={800} y={560} width={120} height={420} />
				<rect x={940} y={640} width={140} height={340} />
			</g>
			{/* faixa */}
			<path d="M 0 440 Q 540 500 1080 440 L 1080 540 Q 540 600 0 540 Z" fill={COR.coral} stroke={N} strokeWidth={SW} />
			<text x={540} y={535} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={64} fill="#fff" letterSpacing={6}>
				FEIRA DE BRINQUEDOS
			</text>
			<rect x={0} y={980} width={W} height={H - 980} fill="#D9C7A5" />
			<rect x={0} y={974} width={W} height={10} fill={N} />
			{/* estandes laterais */}
			{[
				{x: 20, c: "#3B8FD9"},
				{x: 760, c: "#2DAF8A"},
			].map((b, i) => (
				<g key={i}>
					<path d={`M ${b.x} 700 L ${b.x + 300} 700 L ${b.x + 330} 780 L ${b.x - 30} 780 Z`} fill={b.c} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
					{[0, 1, 2].map((k) => (
						<path key={k} d={`M ${b.x + k * 100} 700 L ${b.x + 50 + k * 100} 700 L ${b.x + 55 + k * 100} 780 L ${b.x + k * 100 + 5} 780 Z`} fill="#fff" opacity={0.85} />
					))}
					<rect x={b.x + 10} y={780} width={280} height={210} fill="#fff" stroke={N} strokeWidth={SW} />
					<rect x={b.x + 40} y={880} width={70} height={90} fill={COR.coral} stroke={N} strokeWidth={4} />
					<rect x={b.x + 150} y={900} width={100} height={70} fill={COR.amarelo} stroke={N} strokeWidth={4} />
					<circle cx={b.x + 75} cy={850} r={22} fill="#8A5A3C" stroke={N} strokeWidth={4} />
				</g>
			))}
			{/* estande central com a boneca no pedestal */}
			<path d="M 330 740 L 750 740 L 790 840 L 290 840 Z" fill={COR.coral} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			{[0, 1, 2, 3, 4].map((k) => (
				<path key={k} d={`M ${330 + k * 84} 740 L ${372 + k * 84} 740 L ${382 + k * 84} 840 L ${340 + k * 84} 840 Z`} fill="#fff" opacity={0.9} />
			))}
			<rect x={420} y={960} width={240} height={30} fill="#9C7CD1" stroke={N} strokeWidth={SW} />
			<BonecaA x={540} y={960} s={1.3} vestido="#3B8FD9" />
			<Estrela x={420} y={820} s={50} />
			<Estrela x={640} y={800} s={50} />
		</Svg>
		<Svg>
			{/* compradores */}
			{[
				{x: 110, s: 0.5, r: "#6A6A8E"},
				{x: 740, s: 0.5, r: "#8A5A3C"},
				{x: 850, s: 0.46, r: "#2F3E55"},
				{x: 960, s: 0.52, r: "#6A6A8E"},
			].map((p, i) => (
				<Pessoa key={i} x={p.x} y={1180} s={p.s} tipo="pai" expr="surpreso" pele={PAI_V.pele} cabelo="#2B1B17" roupa={p.r} detalhe={COR.coral} bracoD={[100, -300]} bracoE={[-84, -240]} />
			))}
			<Pessoa x={330} y={1190} s={0.66} tipo="mae" expr="feliz" {...MAE_V} bracoE={[-84, -250]} bracoD={[190, -380]} />
		</Svg>
		<Etq x={30} y={640} texto="Nova York, 1959" cor={COR.amarelo} rot={-2} fonte={52} />
	</Cena>
);

// 12. A pequena fábrica de casinhas de madeira do casal virou uma gigante dos brinquedos.
export const CenaGigante: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			{/* ANTES: oficina pequena */}
			<rect x={0} y={700} width={W} height={490} fill="#B5C5A8" />
			<rect x={0} y={696} width={W} height={8} fill={N} />
			<g transform="translate(0 -60)">
				<rect x={90} y={580} width={260} height={176} fill="#C99461" stroke={N} strokeWidth={SW} />
				{[0, 1, 2, 3].map((i) => (
					<line key={i} x1={90} y1={622 + i * 38} x2={350} y2={622 + i * 38} stroke="#A87A48" strokeWidth={3} />
				))}
				<path d="M 70 590 L 220 490 L 370 590 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				<rect x={150} y={650} width={60} height={106} fill="#6E4527" stroke={N} strokeWidth={4} />
				<rect x={246} y={640} width={70} height={60} fill="#BFE6F2" stroke={N} strokeWidth={4} />
				{/* casinha de madeira em miniatura na frente */}
				<rect x={420} y={690} width={90} height={66} fill="#E8B26C" stroke={N} strokeWidth={5} />
				<path d="M 408 695 L 465 640 L 522 695 Z" fill={COR.coral} stroke={N} strokeWidth={5} strokeLinejoin="round" />
				<rect x={450} y={720} width={28} height={36} fill="#6E4527" />
				<rect x={540} y={700} width={90} height={56} fill="#E8B26C" stroke={N} strokeWidth={5} />
				<path d="M 528 705 L 585 655 L 642 705 Z" fill="#3B8FD9" stroke={N} strokeWidth={5} strokeLinejoin="round" />
			</g>
			<Pessoa x={820} y={696} s={0.5} tipo="pai" expr="neutro" {...PAI_V} oculos />
			<Pessoa x={940} y={696} s={0.5} tipo="mae" expr="neutro" {...MAE_V} />
			{/* seta para baixo */}
			<path d="M 540 745 L 540 825 M 500 795 L 540 837 L 580 795" stroke={N} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
			<path d="M 540 745 L 540 825 M 500 795 L 540 837 L 580 795" stroke={COR.amarelo} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" />
			{/* DEPOIS: fábrica gigante */}
			<rect x={0} y={1180} width={W} height={10} fill={N} />
			<rect x={0} y={1186} width={W} height={H - 1186} fill="#7C8DB5" />
			<rect x={50} y={930} width={980} height={250} fill="#9AA3C7" stroke={N} strokeWidth={SW + 2} />
			{[0, 1, 2, 3].map((i) => (
				<path key={i} d={`M ${50 + i * 245} 930 L ${50 + i * 245} 870 L ${295 + i * 245} 930 Z`} fill="#7C8DB5" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			))}
			{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
				<rect key={i} x={90 + i * 118} y={970} width={80} height={70} fill="#FFE9A8" stroke={N} strokeWidth={4} />
			))}
			<rect x={420} y={1060} width={240} height={120} fill="#5D6A94" stroke={N} strokeWidth={SW} />
			<line x1={540} y1={1060} x2={540} y2={1180} stroke={N} strokeWidth={5} />
			{/* chaminés com fumaça */}
			{[110, 260, 820, 940].map((x, i) => (
				<g key={i}>
					<rect x={x} y={850} width={56} height={90} fill="#C95A47" stroke={N} strokeWidth={SW} />
					<rect x={x - 8} y={842} width={72} height={18} fill={N} />
					<circle cx={x + 28} cy={806 - (i % 2) * 14} r={30} fill="#fff" stroke={N} strokeWidth={5} />
					<circle cx={x + 60} cy={764 - (i % 2) * 14} r={38} fill="#fff" stroke={N} strokeWidth={5} />
				</g>
			))}
			{/* esteira com bonecas saindo */}
			<rect x={0} y={1150} width={W} height={26} fill="#4A4A66" stroke={N} strokeWidth={4} />
			{Array.from({length: 9}).map((_, i) => (
				<BonecaA key={i} x={70 + i * 120} y={1150} s={0.3} vestido={["#3B8FD9", "#E8553D", "#9C7CD1", "#2DAF8A"][i % 4]} />
			))}
		</Svg>
		<Etq x={70} y={440} texto="Antes" cor="#fff" rot={-3} fonte={60} />
		<Etq x={640} y={740} texto="Depois" cor={COR.amarelo} rot={3} fonte={60} />
	</Cena>
);

const CenaCtaV2: React.FC = () => null;

const gancho = QUADROS_BARBIE[0].Cena;

export const BASE_BARBIE_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: gancho},
	{n: 2, tempo: "2,6 s", titulo: "Ideia engavetada", texto: "Uma ideia que o marido engavetou por ser cara demais.", Cena: com({antes: "O marido engavetou por ser ", destaque: "cara demais"}, CenaGavetaV2)},
	{n: 3, tempo: "5,4 s", titulo: "1 bilhão", texto: "Hoje, mais de 1 bilhão de unidades vendidas.", Cena: com({antes: "Hoje, mais de ", destaque: "1 bilhão"}, CenaBilhao)},
	{n: 4, tempo: "8 s", titulo: "Meninas com bebês", texto: "Anos 1950, Los Angeles. Toda menina brincava de boneca bebê,", Cena: com({antes: "Anos 1950, ", destaque: "Los Angeles"}, CenaMeninasBebe)},
	{n: 5, tempo: "12,9 s", titulo: "Recortando", texto: "menos uma, de 10 anos, que recortava mulheres adultas das revistas.", Cena: com({antes: "Menos uma, de ", destaque: "10 anos"}, CenaRecortando)},
	{n: 6, tempo: "17 s", titulo: "A mãe entendeu", texto: "A mãe entendeu: a filha não queria brincar de ser mãe.", Cena: com({antes: "A mãe ", destaque: "entendeu"}, CenaMaeEntendeu)},
	{n: 7, tempo: "20 s", titulo: "Quem seria", texto: "Queria brincar de ser quem seria quando crescesse.", Cena: com({antes: "Quem seria quando ", destaque: "crescesse"}, CenaQuemSeria)},
	{n: 8, tempo: "23 s", titulo: "Projetando", texto: "Ela decidiu criar uma boneca com corpo de mulher adulta.", Cena: com({antes: "Boneca com corpo de ", destaque: "mulher adulta"}, CenaProjetando)},
	{n: 9, tempo: "26 s", titulo: "Marido nega", texto: "Mas ficou caro demais, e o marido mandou engavetar.", Cena: com({antes: "O marido mandou ", destaque: "engavetar"}, CenaMaridoNegou)},
	{n: 10, tempo: "29,6 s", titulo: "Suíça", texto: "Em 1956, na Suíça, parou diante de uma vitrine.", Cena: com({antes: "Em 1956, na ", destaque: "Suíça"}, CenaSuica)},
	{n: 11, tempo: "34 s", titulo: "A vitrine", texto: "Lá estava, pronta, a boneca que só existia na sua cabeça.", Cena: com({antes: "A boneca que só existia na ", destaque: "sua cabeça"}, CenaVitrineBoneca)},
	{n: 12, tempo: "37,8 s", titulo: "Referência", texto: "Voltou, usou aquela boneca como referência e lançou a sua em 1959,", Cena: com({antes: "Lançou a sua em ", destaque: "1959"}, CenaReferenciaV2)},
	{n: 13, tempo: "41,5 s", titulo: "Feira em Nova York", texto: "numa feira de brinquedos em Nova York.", Cena: com({antes: "Feira de brinquedos em ", destaque: "Nova York"}, CenaFeiraNY)},
	{n: 14, tempo: "45,7 s", titulo: "Gigante", texto: "A pequena fábrica de casinhas de madeira do casal virou uma gigante dos brinquedos.", Cena: com({antes: "Virou uma ", destaque: "gigante"}, CenaGigante)},
	{n: 15, tempo: "50,2 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaV2},
	{n: 16, tempo: "53 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (regra de 11/12/2026): a certa + 2 bonecas famosas.
export const OPCOES_BARBIE: [string, string, string] = ["Bratz", "Barbie", "Susi"];
export const QUADROS_BARBIE_V2: Quadro[] = comCtaOpcoes(BASE_BARBIE_V2, OPCOES_BARBIE, "direct");
