import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import {Cena, Nuvem, PELE, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 142 (Sadia / Transbrasil / Família Fontana). Parte 1 (modelo novo, 12/12/2026):
// hook direto na aposta (etiqueta na tela, não falado), categoria escondida (nunca "carne", "frios",
// "linguiça", "toucinho"), nada identificável em tela, SEM as 3 opções no Instagram.

const N = COR.navy;
const SW = 6;

export const DONO = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"};
export const CLIENTE = {pele: PELE, cabelo: "#4A2F1C", roupa: COR.coral, detalhe: "#FFE135"};

// ---------- peças específicas desta história ----------

// Fábrica genérica (sem nome nem logotipo): galpão com telhado, chaminé com fumaça.
export const Fabrica: React.FC<{x: number; y: number; s?: number; fumaca?: boolean}> = ({x, y, s = 1, fumaca = true}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-220} y={-10} width={440} height={240} fill="#B9C4D6" stroke={N} strokeWidth={SW + 2} />
		<path d="M -240 -10 L 0 -170 L 240 -10 Z" fill="#8A93AE" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
		{[0, 1, 2].map((i) => (
			<rect key={i} x={-170 + i * 140} y={70} width={90} height={110} fill="#E8F4FF" stroke={N} strokeWidth={4} />
		))}
		<rect x={120} y={-230} width={54} height={230} fill="#8A93AE" stroke={N} strokeWidth={SW} />
		{fumaca && (
			<>
				<circle cx={147} cy={-250} r={26} fill="#C9C9D6" opacity={0.85} />
				<circle cx={175} cy={-300} r={34} fill="#D6D6E0" opacity={0.7} />
				<circle cx={140} cy={-330} r={30} fill="#E0E0E8" opacity={0.55} />
			</>
		)}
	</g>
);

// Caixote de madeira genérico (produto não identificado).
export const Caixote: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-55} y={-55} width={110} height={110} fill="#C79A5E" stroke={N} strokeWidth={SW} />
		<line x1={-55} y1={-10} x2={55} y2={-10} stroke={N} strokeWidth={5} />
		<line x1={-20} y1={-55} x2={-20} y2={55} stroke={N} strokeWidth={5} />
		<line x1={20} y1={-55} x2={20} y2={55} stroke={N} strokeWidth={5} />
	</g>
);

// Pino de localização genérico.
export const Pino: React.FC<{x: number; y: number; cor?: string}> = ({x, y, cor = COR.coral}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d="M 0 0 C -46 -70 -46 -130 0 -130 C 46 -130 46 -70 0 0 Z" fill={cor} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<circle cx={0} cy={-100} r={22} fill="#fff" stroke={N} strokeWidth={4} />
	</g>
);

// Avião de hélice genérico (DC-3), maior que o Aviao padrão, visto de lado.
export const AviaoHelice: React.FC<{x?: number; y?: number; s?: number; espelhar?: boolean}> = ({x = 540, y = 760, s = 1, espelhar}) => (
	<g transform={`translate(${x} ${y}) scale(${(espelhar ? -1 : 1) * s} ${s})`}>
		<path d="M -280 10 L 240 10 L 170 -40 L -200 -40 Z" fill="#E8E4D0" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<path d="M -40 -40 L 10 -190 L 50 -190 L 60 -40 Z" fill="#D9D4BE" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<path d="M 170 -40 L 230 -150 L 260 -150 L 240 -40 Z" fill="#D9D4BE" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<circle cx={-180} cy={-15} r={16} fill={N} />
		<circle cx={-110} cy={-15} r={16} fill={N} />
		<circle cx={-40} cy={-15} r={16} fill={N} />
		<circle cx={30} cy={-15} r={16} fill={N} />
		<circle cx={100} cy={-15} r={16} fill={N} />
	</g>
);

// ---------- cenas ----------

// 1. Uma fábrica criou a própria companhia aérea.
const CenaHookBase: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1020} width={W} height={H - 1020} fill="#9AA3C7" />
			<rect x={0} y={1014} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Fabrica x={540} y={1090} s={1.1} />
			<AviaoHelice x={760} y={560} s={0.62} />
		</Svg>
		{hook && <Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
export const CenaHook: React.FC = () => <CenaHookBase />;
export const CenaHookCapa: React.FC = () => <CenaHookBase hook={false} />;

// 2. Quase ninguém imaginava qual era o motivo: um problema de entrega.
const CenaMotivoMisterio: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			{Array.from({length: 14}).map((_, i) => (
				<circle key={i} cx={(i * 211) % W} cy={420 + ((i * 137) % 500)} r={3} fill="#fff" opacity={0.55} />
			))}
		</Svg>
		<Svg>
			<Caixote x={540} y={900} s={1.6} />
			<text x={540} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={220} fill={COR.coral}>
				?
			</text>
		</Svg>
		<Etq x={110} y={430} texto="um problema de entrega" cor={COR.amarelo} rot={-3} fonte={46} />
	</Cena>
);

// 3. Anos 1950, no Sul do Brasil. A fábrica precisava abastecer São Paulo com seus produtos.
const CenaRotaSulSP: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<path d="M 260 1150 Q 540 780 820 650" fill="none" stroke={N} strokeWidth={8} strokeDasharray="20 16" />
		</Svg>
		<Svg>
			<Pino x={260} y={1150} cor={COR.turquesa} />
			<Pino x={820} y={650} cor={COR.coral} />
			<Fabrica x={260} y={1060} s={0.55} fumaca={false} />
		</Svg>
		<Etq x={60} y={430} texto="1950, Sul do Brasil" cor={COR.amarelo} rot={-3} fonte={54} />
		<Etq x={620} y={500} texto="São Paulo" cor="#fff" rot={3} fonte={40} />
	</Cena>
);

// 4. As estradas eram péssimas, sem caminhões frigoríficos, e tudo chegava estragado.
const CenaEstradaRuim: React.FC = () => (
	<Cena fundo="#CDB68A">
		<Svg>
			<rect width={W} height={H} fill="#CDB68A" />
			<path d="M 0 1100 Q 300 1020 540 1090 T 1080 1060 L 1080 1920 L 0 1920 Z" fill="#9C8560" stroke={N} strokeWidth={SW + 2} />
			<path d="M 120 1140 Q 300 1080 420 1140 T 700 1100 T 960 1130" fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="34 26" opacity={0.6} />
			<ellipse cx={400} cy={1180} rx={70} ry={26} fill="#6E6048" />
			<ellipse cx={760} cy={1210} rx={90} ry={30} fill="#6E6048" />
		</Svg>
		<Svg>
			{/* caminhão inclinado num buraco, com a caçamba aberta */}
			<g transform="translate(560 1130) rotate(-9)">
				<rect x={-150} y={-120} width={300} height={130} fill="#B9C4D6" stroke={N} strokeWidth={SW + 2} />
				<rect x={-230} y={-90} width={90} height={100} fill="#8A93AE" stroke={N} strokeWidth={SW + 2} />
				<rect x={-200} y={-150} width={50} height={60} fill="#CFE9F5" stroke={N} strokeWidth={5} />
				<circle cx={-170} cy={30} r={44} fill={N} />
				<circle cx={120} cy={30} r={44} fill={N} />
			</g>
			<Caixote x={740} y={990} s={0.9} rot={18} />
			<Caixote x={820} y={1050} s={0.7} rot={-10} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 150,
				top: 560,
				transform: "rotate(-12deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "4px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				letterSpacing: 6,
				color: COR.coral,
				background: "rgba(255,246,227,0.9)",
			}}
		>
			ESTRAGADO
		</div>
	</Cena>
);

// 5. Os clientes do Sudeste reclamavam da qualidade, e a fábrica perdia dinheiro a cada entrega estragada.
const CenaClienteReclama: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={1.0} tipo="mae" expr="bravo" {...CLIENTE} bracoE={[-70, -260]} bracoD={[110, -420]} frente={<Caixote x={110} y={-420} s={0.5} rot={-8} />} />
			<Pontos de={[500, 760]} para={[380, 620]} />
			<Nuvem cx={240} cy={520} rx={210} ry={120} />
			<text x={240} y={555} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral}>
				-$
			</text>
		</Svg>
		<Etq x={60} y={1050} texto="reclamação" cor="#fff" rot={-3} fonte={46} />
	</Cena>
);

// 6. O dono da fábrica olhou para o mapa e teve uma ideia ousada: ir pelo ar.
export const CenaDonoIdeia: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#B8A98C" />
			<rect x={0} y={1034} width={W} height={10} fill={N} />
			<rect x={300} y={960} width={480} height={110} fill="#F2E6CE" stroke={N} strokeWidth={SW} />
			<path d="M 340 980 Q 420 1010 500 985 T 660 990 T 760 970" fill="none" stroke={COR.coral} strokeWidth={5} />
		</Svg>
		<Svg>
			<Pessoa x={560} y={1190} s={1.0} tipo="pai" expr="pensativo" {...DONO} oculos bracoD={[80, -380]} bracoE={[-80, -380]} />
			<Pontos de={[620, 760]} para={[760, 620]} />
			<Nuvem cx={850} cy={500} rx={190} ry={120} />
			<AviaoHelice x={850} y={500} s={0.4} />
		</Svg>
		<Etq x={60} y={430} texto="e se fosse pelo ar?" cor={COR.amarelo} rot={-2} fonte={52} />
	</Cena>
);

// 7. Em 1952, alugou um DC-3 e passou a entregar tudo fresco, 3 vezes por dia.
const CenaAlugaDC3: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1150} width={W} height={H - 1150} fill="#9AA3C7" />
			<rect x={0} y={1144} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<AviaoHelice x={540} y={760} s={1.0} />
			<Caixote x={760} y={1080} s={0.7} />
			<Caixote x={850} y={1080} s={0.7} rot={6} />
			<Caixote x={310} y={1080} s={0.7} rot={-6} />
		</Svg>
		<Etq x={70} y={430} texto="1952" cor={COR.amarelo} rot={-3} fonte={80} />
		<Cartao x={620} y={460} w={370} topo="VIAGENS/DIA" num="3" base="PRODUTO FRESCO" numFonte={120} baseFonte={32} />
	</Cena>
);

// 8. O trajeto todo durava 2 horas e meia.
const CenaDuasHorasMeia: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<path d="M 220 1200 Q 540 820 860 700" fill="none" stroke={N} strokeWidth={8} strokeDasharray="20 16" />
			<Pino x={220} y={1200} cor={COR.turquesa} />
			<Pino x={860} y={700} cor={COR.coral} />
		</Svg>
		<Svg>
			<circle cx={540} cy={560} r={170} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<line x1={540} y1={560} x2={540} y2={450} stroke={N} strokeWidth={10} strokeLinecap="round" />
			<line x1={540} y1={560} x2={610} y2={590} stroke={N} strokeWidth={10} strokeLinecap="round" />
			{Array.from({length: 12}).map((_, i) => {
				const a = (i / 12) * Math.PI * 2;
				return <circle key={i} cx={540 + Math.cos(a) * 150} cy={560 + Math.sin(a) * 150} r={6} fill={N} />;
			})}
		</Svg>
		<Etq x={760} y={420} texto="2h30" cor={COR.amarelo} rot={3} fonte={64} />
	</Cena>
);

// 9. 2 anos depois, já eram 3 aviões fazendo esse trajeto todos os dias.
const CenaTresAvioes: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
			<rect x={0} y={1194} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<AviaoHelice x={330} y={940} s={0.55} />
			<AviaoHelice x={620} y={760} s={0.7} />
			<AviaoHelice x={880} y={940} s={0.55} espelhar />
		</Svg>
		<Etq x={70} y={430} texto="1954" cor={COR.amarelo} rot={-3} fonte={80} />
	</Cena>
);

// 10. Deu tão certo que viraram uma companhia aérea de verdade.
const CenaViraCompanhia: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1080} width={W} height={H - 1080} fill="#B58C5A" />
			<rect x={0} y={1074} width={W} height={10} fill={N} />
			<path d="M 540 1070 L 480 950 L 600 950 Z" fill="#D9D4BE" opacity={0.6} />
			<AviaoHelice x={540} y={900} s={0.95} />
		</Svg>
		<Estrela x={180} y={560} s={64} />
		<Estrela x={900} y={540} s={50} />
		<div
			style={{
				position: "absolute",
				left: 190,
				top: 480,
				transform: "rotate(-8deg)",
				border: `12px solid ${COR.turquesa}`,
				borderRadius: 16,
				padding: "4px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 92,
				letterSpacing: 6,
				color: COR.turquesa,
				background: "rgba(255,246,227,0.92)",
			}}
		>
			COMPANHIA AÉREA
		</div>
	</Cena>
);

// 11. Quando as estradas melhoraram, a empresa virou negócio de passageiros, voando até Nova York e Londres.
const CenaPassageirosNYLondres: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 18}).map((_, i) => (
				<circle key={i} cx={(i * 131) % W} cy={(i * 277) % 900} r={3} fill="#fff" opacity={0.5} />
			))}
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#2A2F45" />
		</Svg>
		<Svg>
			<path d="M 100 1100 L 980 1100" stroke={COR.amarelo} strokeWidth={5} strokeDasharray="14 12" opacity={0.6} />
			<AviaoHelice x={540} y={960} s={0.85} />
			{[-180, -100, -20, 60, 140].map((dx, i) => (
				<circle key={i} cx={540 + dx} cy={935} r={14} fill="#CFE9F5" stroke={N} strokeWidth={3} />
			))}
			<Pino x={220} y={1100} cor={COR.coral} />
			<Pino x={860} y={1100} cor={COR.turquesa} />
		</Svg>
		<Etq x={110} y={1130} texto="Nova York" cor="#fff" rot={-3} fonte={38} />
		<Etq x={700} y={1130} texto="Londres" cor="#fff" rot={3} fonte={38} />
	</Cena>
);

// 12. Chegou a ser a terceira maior companhia aérea do Brasil.
const CenaTerceiraMaior: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Estrela x={540} y={600} s={160} />
		<Estrela x={200} y={520} s={56} />
		<Estrela x={880} y={520} s={56} />
		<Cartao x={250} y={660} w={580} topo="NO BRASIL" num="3ª MAIOR" base="COMPANHIA AÉREA" numFonte={110} baseFonte={38} />
	</Cena>
);

const CenaCtaDiretoSadia: React.FC = () => <CtaDireto tipo="cliente" camisaCor={DONO.roupa} />;

export const BASE_SADIA_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Uma fábrica criou a própria companhia aérea.", Cena: com({antes: "Criou a própria ", destaque: "companhia aérea"}, CenaHook)},
	{n: 2, tempo: "2,4 s", titulo: "Mistério", texto: "Quase ninguém imaginava qual era o motivo: um problema de entrega.", Cena: com({antes: "Um ", destaque: "problema de entrega"}, CenaMotivoMisterio)},
	{n: 3, tempo: "6 s", titulo: "1950, Sul", texto: "Anos 1950, no Sul do Brasil. A fábrica precisava abastecer São Paulo com seus produtos.", Cena: com({antes: "Precisava abastecer ", destaque: "São Paulo"}, CenaRotaSulSP)},
	{n: 4, tempo: "12 s", titulo: "Estrada ruim", texto: "As estradas eram péssimas, sem caminhões frigoríficos, e tudo chegava estragado.", Cena: com({antes: "Tudo chegava ", destaque: "estragado"}, CenaEstradaRuim)},
	{n: 5, tempo: "16,6 s", titulo: "Reclamação", texto: "Os clientes do Sudeste reclamavam da qualidade, e a fábrica perdia dinheiro a cada entrega estragada.", Cena: com({antes: "A fábrica perdia ", destaque: "dinheiro"}, CenaClienteReclama)},
	{n: 6, tempo: "22,1 s", titulo: "A ideia", texto: "O dono da fábrica olhou para o mapa e teve uma ideia ousada: ir pelo ar.", Cena: com({antes: "Uma ideia ousada: ir ", destaque: "pelo ar"}, CenaDonoIdeia)},
	{n: 7, tempo: "26,4 s", titulo: "1952, DC-3", texto: "Em 1952, alugou um DC-3 e passou a entregar tudo fresco, 3 vezes por dia.", Cena: com({antes: "Alugou um ", destaque: "DC-3"}, CenaAlugaDC3)},
	{n: 8, tempo: "32,6 s", titulo: "2h30", texto: "O trajeto todo durava 2 horas e meia.", Cena: com({antes: "Durava ", destaque: "2 horas e meia"}, CenaDuasHorasMeia)},
	{n: 9, tempo: "35,4 s", titulo: "1954, 3 aviões", texto: "2 anos depois, já eram 3 aviões fazendo esse trajeto todos os dias.", Cena: com({antes: "Já eram ", destaque: "3 aviões"}, CenaTresAvioes)},
	{n: 10, tempo: "39,6 s", titulo: "Vira companhia", texto: "Deu tão certo que viraram uma companhia aérea de verdade.", Cena: com({antes: "Viraram uma ", destaque: "companhia aérea de verdade"}, CenaViraCompanhia)},
	{n: 11, tempo: "42,7 s", titulo: "Passageiros", texto: "Quando as estradas melhoraram, a empresa virou negócio de passageiros, voando até Nova York e Londres.", Cena: com({antes: "Voando até ", destaque: "Nova York e Londres"}, CenaPassageirosNYLondres)},
	{n: 12, tempo: "48 s", titulo: "3ª maior", texto: "Chegou a ser a terceira maior companhia aérea do Brasil.", Cena: com({antes: "A ", destaque: "terceira maior companhia aérea do Brasil"}, CenaTerceiraMaior)},
	{n: 13, tempo: "50,7 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoSadia},
	{n: 14, tempo: "53,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para o TikTok nesta história: regra de 12/12/2026 tirou as opções do Instagram).
// Mesmo setor (alimentos/frigoríficos de origem brasileira, marcas conhecidas), certa misturada com 2 parecidas.
export const OPCOES_SADIA_V2: [string, string, string] = ["Perdigão", "Sadia", "Seara"];
