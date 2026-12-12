import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, FundoBiblioteca} from "./cenas";
import {CardAnonima, Cartao, Etq, com, comCtaOpcoes} from "./cenasKit";
import {QUADROS_BARBIE} from "./cenasBarbie";
import {Cena, Nuvem, PELE, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 65 (Root Glass Company / Coca-Cola, a garrafa). Versão 2 (12/12/2026): história com tensão
// e ilustração específica por cena. Nunca mostrar o nome da empresa, do produto, da fábrica de vidro nem do
// presidente em nenhum frame (a cena das 3 opções, etapa 4A, é a única exceção). A garrafa pode aparecer como
// FORMA (bojuda, com gomos), sem rótulo nem logotipo.

const N = COR.navy;
const SW = 6;

export const PRESIDENTE = {pele: "#E0B088", cabelo: "#7A7A86", roupa: "#2F3E55", detalhe: "#FFE135"};
export const ASSISTENTE = {pele: PELE, cabelo: "#2B1B17", roupa: "#6A6A8E", detalhe: "#fff"};
export const DESIGNER = {pele: PELE, cabelo: "#4A2F1C", roupa: "#9C7CD1", detalhe: "#FFE135"};
export const CLIENTE_REP = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#E8553D"};

// Garrafa sem rótulo: bojuda, com gomos verticais (a forma que a história descreve), nunca com texto nem logo.
export const GarrafaAnonima: React.FC<{x: number; y: number; s?: number; vidro?: string; brilho?: boolean}> = ({x, y, s = 1, vidro = "#BFE6F2", brilho = true}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path
			d="M -42 0 L -42 -150 C -42 -172 -30 -178 -27 -196 C -24 -212 -40 -216 -40 -232 C -40 -254 -22 -268 -17 -288 L -17 -344 L 17 -344 L 17 -288 C 22 -268 40 -254 40 -232 C 40 -216 24 -212 27 -196 C 30 -178 42 -172 42 -150 L 42 0 Z"
			fill={vidro}
			stroke={N}
			strokeWidth={SW}
			strokeLinejoin="round"
		/>
		{/* gomos verticais (o traço que o cacau inspirou), na faixa do corpo */}
		{[-24, -8, 8, 24].map((gx, i) => (
			<line key={i} x1={gx} y1={-10} x2={gx} y2={-140} stroke={N} strokeWidth={3} opacity={0.35} />
		))}
		{brilho && <path d="M -34 -20 L -34 -140 C -34 -158 -24 -168 -21 -184" fill="none" stroke="#fff" strokeWidth={8} opacity={0.55} strokeLinecap="round" />}
	</g>
);

// Vagem de cacau (o desenho que o assistente trouxe por engano).
export const Cacau: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M 0 -90 Q 44 -70 40 0 Q 36 70 0 90 Q -36 70 -40 0 Q -44 -70 0 -90 Z" fill="#8A5A3C" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		{[-50, 0, 50].map((yy, i) => (
			<path key={i} d={`M -34 ${yy} Q 0 ${yy - 16} 34 ${yy}`} fill="none" stroke="#6E4527" strokeWidth={4} />
		))}
	</g>
);

// Folha de coca + noz de cola (o desenho certo que ele deveria ter trazido).
export const PlantaCerta: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M 0 -70 Q 40 -50 34 0 Q 30 44 0 70 Q -30 44 -34 0 Q -40 -50 0 -70 Z" fill="#4E9A6B" stroke={N} strokeWidth={4} strokeLinejoin="round" />
		<line x1={0} y1={-60} x2={0} y2={60} stroke="#3C7A54" strokeWidth={3} />
		<circle cx={18} cy={30} r={22} fill="#B5651D" stroke={N} strokeWidth={4} />
		<circle cx={-18} cy={30} r={22} fill="#B5651D" stroke={N} strokeWidth={4} />
	</g>
);

const Fabrica: React.FC<{escuro?: boolean}> = ({escuro}) => (
	<Svg>
		<rect width={W} height={H} fill={escuro ? "#2A2F45" : "#D8E6EA"} />
		<rect x={0} y={1000} width={W} height={H - 1000} fill={escuro ? "#1C2033" : "#9AA3C7"} />
		<rect x={0} y={994} width={W} height={10} fill={N} />
		<rect x={60} y={760} width={960} height={250} fill={escuro ? "#3A4060" : "#B9C4D6"} stroke={N} strokeWidth={SW + 2} />
		{[0, 1, 2, 3].map((i) => (
			<path key={i} d={`M ${60 + i * 245} 760 L ${60 + i * 245} 700 L ${305 + i * 245} 760 Z`} fill={escuro ? "#3A4060" : "#B9C4D6"} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		))}
		{[110, 260, 820, 940].map((x, i) => (
			<g key={i}>
				<rect x={x} y={620} width={56} height={150} fill="#C95A47" stroke={N} strokeWidth={SW} />
				<rect x={x - 8} y={612} width={72} height={16} fill={N} />
				<circle cx={x + 28} cy={576 - (i % 2) * 14} r={28} fill="#fff" opacity={0.75} />
				<circle cx={x + 56} cy={534 - (i % 2) * 14} r={36} fill="#fff" opacity={0.6} />
			</g>
		))}
	</Svg>
);

// ---------- cenas ----------

// 2. A garrafa mais famosa do mundo nasceu de um erro de biblioteca.
export const CenaTeaser: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<path d="M 540 760 L 330 1200 L 750 1200 Z" fill="#3B4066" opacity={0.6} />
			<ellipse cx={540} cy={1180} rx={340} ry={40} fill="#1C2033" />
		</Svg>
		<Svg>
			<ellipse cx={540} cy={980} rx={260} ry={60} fill="#FFF6C8" opacity={0.35} />
		</Svg>
		<Svg>
			<GarrafaAnonima x={540} y={1150} s={1.3} vidro="#DCEFF7" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 140,
				top: 420,
				transform: "rotate(-9deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "4px 26px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 80,
				letterSpacing: 4,
				color: COR.coral,
				background: "rgba(255,246,227,0.92)",
			}}
		>
			ERRO DE BIBLIOTECA
		</div>
	</Cena>
);

// 3. Em 1917, nos Estados Unidos, uma fabricante de bebidas enfrentava 153 concorrentes vendendo garrafas parecidas.
export const CenaConcorrentes: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
			{Array.from({length: 3}).map((_, r) =>
				Array.from({length: 6}).map((__, c) => <GarrafaAnonima key={`${r}-${c}`} x={110 + c * 180} y={1080 + r * 10 - r * 0} s={0.5} vidro={r === 1 && c === 3 ? "#F4A6B8" : "#BFE6F2"} brilho={false} />),
			)}
		</Svg>
		<Etq x={60} y={430} texto="1917, EUA" cor={COR.amarelo} rot={-3} fonte={70} />
		<Cartao x={620} y={560} w={380} topo="CONCORRENTES" num="153" base="GARRAFAS PARECIDAS" numFonte={130} baseFonte={34} />
	</Cena>
);

// 4. O presidente da empresa queria algo impossível de confundir:
export const CenaPresidenteQuer: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#B8A98C" />
			<rect x={0} y={994} width={W} height={10} fill={N} />
			{/* mesa de escritório */}
			<rect x={120} y={960} width={840} height={60} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={700} y={880} width={160} height={90} rx={8} fill="#FFF6E3" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			<Pessoa x={400} y={1190} s={1.08} tipo="pai" expr="bravo" {...PRESIDENTE} oculos bracoD={[200, -380]} bracoE={[-84, -260]} />
			<Pontos de={[600, 760]} para={[720, 640]} />
			<Nuvem cx={820} cy={530} rx={220} ry={120} />
		</Svg>
		<Svg>
			<path d="M 740 610 Q 820 560 900 610 M 740 610 Q 820 650 900 610" stroke={N} strokeWidth={10} fill="none" />
			<text x={820} y={620} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={N}>
				?
			</text>
		</Svg>
		<Etq x={70} y={440} texto="o presidente" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

// 5. uma garrafa reconhecível até no escuro.
export const CenaEscuro: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={860} cy={480} r={70} fill="#E8E4D0" opacity={0.9} />
			<circle cx={780} cy={460} r={60} fill="#171A2E" />
			{Array.from({length: 18}).map((_, i) => (
				<circle key={i} cx={(i * 131) % W} cy={(i * 277) % 900} r={3} fill="#fff" opacity={0.5} />
			))}
			<ellipse cx={540} cy={1180} rx={340} ry={36} fill="#000" opacity={0.4} />
		</Svg>
		<Svg>
			<ellipse cx={540} cy={1020} rx={220} ry={260} fill="#FFF6C8" opacity={0.18} />
		</Svg>
		<Svg>
			<GarrafaAnonima x={540} y={1120} s={1.7} vidro="#8FD1E8" brilho />
		</Svg>
		<Etq x={70} y={430} texto="até no escuro" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 6. Encomendou o design a uma fábrica de vidro, em Indiana.
export const CenaFabricaVidro: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Fabrica />
		<Svg>
			<Pessoa x={260} y={1190} s={0.72} tipo="pai" expr="neutro" {...PRESIDENTE} oculos bracoD={[150, -300]} bracoE={[-60, -240]} frente={<g transform="translate(150 -320)"><rect x={-40} y={-26} width={80} height={56} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} /></g>} />
			<Pessoa x={520} y={1190} s={0.72} tipo="mae" expr="surpreso" {...DESIGNER} tipoCabelo="coque" bracoE={[-150, -300]} bracoD={[70, -240]} />
		</Svg>
		<Etq x={60} y={440} texto="Indiana, 1917" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 7. A fábrica decidiu basear o formato nas plantas que davam nome à bebida.
export const CenaPlantasNome: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={980} width={W} height={H - 980} fill="#B58C5A" />
			<rect x={0} y={972} width={W} height={10} fill={N} />
			{/* prancheta inclinada */}
			<path d="M 300 1180 L 400 680 L 820 680 L 780 1180 Z" fill="#fff" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
		</Svg>
		<Svg>
			<g transform="translate(470 820)">
				<PlantaCerta x={-90} y={0} s={1.3} />
				<PlantaCerta x={90} y={0} s={1.3} />
			</g>
			<Pessoa x={560} y={1190} s={1.0} tipo="mae" expr="pensativo" {...DESIGNER} tipoCabelo="coque" bracoE={[-60, -300]} bracoD={[200, -500]} frente={<g transform="translate(200 -500) rotate(-20)"><rect x={-10} y={-70} width={20} height={70} rx={4} fill="#8A5A3C" stroke={N} strokeWidth={4} /></g>} />
		</Svg>
		<Etq x={60} y={430} texto="as plantas do nome" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 8. Só que ninguém sabia como essas plantas eram.
export const CenaNinguemSabia: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={980} width={W} height={H - 980} fill="#B58C5A" />
			<rect x={0} y={972} width={W} height={10} fill={N} />
			<path d="M 300 1180 L 400 680 L 820 680 L 780 1180 Z" fill="#fff" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
			{/* silhuetas vazias das plantas, com "?" */}
			<g transform="translate(560 900)" fill="none" stroke={N} strokeWidth={5} strokeDasharray="10 10">
				<ellipse cx={-90} cy={0} rx={50} ry={74} />
				<ellipse cx={90} cy={0} rx={50} ry={74} />
			</g>
			<text x={470} y={920} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
				?
			</text>
			<text x={650} y={920} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
				?
			</text>
		</Svg>
		<Svg>
			<Pessoa x={300} y={1190} s={0.86} tipo="pai" expr="triste" {...PRESIDENTE} oculos bracoD={[180, -330]} bracoE={[-70, -240]} />
			<Pessoa x={820} y={1190} s={0.8} tipo="mae" expr="triste" {...DESIGNER} tipoCabelo="coque" bracoD={[70, -240]} bracoE={[-180, -330]} />
		</Svg>
	</Cena>
);

// 9. Mandaram um assistente pesquisar na biblioteca da cidade.
export const CenaAssistenteVai: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{/* fachada clássica da biblioteca */}
			<rect x={200} y={620} width={680} height={460} fill="#E8D9C0" stroke={N} strokeWidth={SW + 2} />
			<path d="M 180 640 L 540 440 L 900 640 Z" fill="#D9B986" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={260 + i * 112} y={660} width={40} height={300} fill="#FFF6E3" stroke={N} strokeWidth={5} />
			))}
			<rect x={480} y={900} width={120} height={180} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={0} y={1080} width={W} height={H - 1080} fill="#B5B5C2" />
			<rect x={0} y={1074} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={820} y={1190} s={0.86} tipo="pai" expr="neutro" {...ASSISTENTE} bracoD={[-120, -350]} bracoE={[60, -240]} frente={<g transform="translate(-120 -350)"><rect x={-18} y={-26} width={36} height={52} rx={4} fill="#8A5A3C" stroke={N} strokeWidth={4} /></g>} />
		</Svg>
		<Etq x={60} y={440} texto="o assistente" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 10. Ele não entendia nada de botânica e voltou com o desenho errado:
export const CenaBibliotecaConfuso: React.FC = () => (
	<Cena fundo="#6B4A3A">
		<FundoBiblioteca />
		<Svg>
			<Pessoa x={500} y={1190} s={1.0} tipo="pai" expr="surpreso" {...ASSISTENTE} bracoD={[160, -500]} bracoE={[-70, -240]} frente={<g transform="translate(160 -500) rotate(10)"><rect x={-70} y={-50} width={140} height={100} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} /><Cacau x={0} y={-5} s={0.5} /></g>} />
			<Pontos de={[560, 700]} para={[680, 600]} />
			<Nuvem cx={800} cy={520} rx={160} ry={100} />
			<text x={800} y={540} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={80} fill={COR.coral}>
				?
			</text>
		</Svg>
		<Etq x={60} y={440} texto="botânica? nada." cor="#fff" rot={-3} fonte={46} />
	</Cena>
);

// 11. um cacau, no lugar da planta certa.
export const CenaCacauErrado: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={120} y={560} width={400} height={480} rx={14} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<rect x={560} y={560} width={400} height={480} rx={14} fill="#fff" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			<Cacau x={320} y={850} s={1.5} />
			<PlantaCerta x={760} y={850} s={1.5} />
			<g>
				<line x1={660} y1={600} x2={860} y2={1000} stroke={COR.coral} strokeWidth={16} strokeLinecap="round" />
				<line x1={860} y1={600} x2={660} y2={1000} stroke={COR.coral} strokeWidth={16} strokeLinecap="round" />
			</g>
		</Svg>
		<Etq x={160} y={1070} texto="o que ele trouxe" cor={COR.amarelo} rot={-2} fonte={42} />
		<Etq x={600} y={1070} texto="o que era certo" cor="#fff" rot={2} fonte={42} />
	</Cena>
);

// 12. O designer usou aquele desenho mesmo assim, bojudo e cheio de gomos.
export const CenaDesignerUsa: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={980} width={W} height={H - 980} fill="#B58C5A" />
			<rect x={0} y={972} width={W} height={10} fill={N} />
			<path d="M 260 1180 L 360 640 L 820 640 L 760 1180 Z" fill="#fff" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
			<Cacau x={330} y={780} s={0.6} />
		</Svg>
		<Svg>
			<GarrafaAnonima x={650} y={1000} s={1.15} vidro="#DCEFF7" />
		</Svg>
		<Svg>
			<path d="M 440 780 Q 540 760 600 820" fill="none" stroke={COR.coral} strokeWidth={6} strokeDasharray="10 8" />
			<Pessoa x={540} y={1190} s={0.92} tipo="mae" expr="feliz" {...DESIGNER} tipoCabelo="coque" bracoE={[-220, -460]} bracoD={[90, -340]} />
		</Svg>
		<Etq x={60} y={430} texto="bojudo, com gomos" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 13. O cliente e os donos aprovaram.
export const CenaAprovado: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#B8A98C" />
			<rect x={0} y={994} width={W} height={10} fill={N} />
			<rect x={150} y={940} width={780} height={60} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={430} y={870} width={220} height={70} rx={8} fill="#FFF6E3" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			<GarrafaAnonima x={540} y={870} s={0.55} vidro="#BFE6F2" />
		</Svg>
		<Svg>
			<Pessoa x={230} y={1190} s={0.8} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoE={[-70, -250]} bracoD={[200, -480]} />
			<Pessoa x={870} y={1190} s={0.8} tipo="pai" expr="feliz" {...CLIENTE_REP} bracoD={[70, -250]} bracoE={[-200, -480]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 300,
				top: 620,
				transform: "rotate(-10deg)",
				border: `12px solid ${COR.turquesa}`,
				borderRadius: 16,
				padding: "4px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				letterSpacing: 6,
				color: COR.turquesa,
				background: "rgba(255,246,227,0.9)",
			}}
		>
			APROVADO
		</div>
	</Cena>
);

// 14. Ninguém notou o engano.
export const CenaNinguemNotou: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#B8A98C" />
			<rect x={0} y={994} width={W} height={10} fill={N} />
			{/* o esboço do cacau esquecido no canto, de costas para a comemoração */}
			<g transform="rotate(-6 150 820)" opacity={0.85}>
				<rect x={70} y={720} width={160} height={200} fill="#FFF6E3" stroke={N} strokeWidth={5} />
				<Cacau x={150} y={830} s={0.45} />
			</g>
			<circle cx={840} cy={820} r={90} fill={COR.amarelo} opacity={0.5} />
		</Svg>
		<Svg>
			<Pessoa x={560} y={1190} s={0.85} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoD={[160, -420]} bracoE={[-160, -420]} espelhar={false} />
			<Pessoa x={820} y={1190} s={0.78} tipo="mae" expr="feliz" {...DESIGNER} tipoCabelo="coque" bracoD={[120, -400]} bracoE={[-80, -260]} />
		</Svg>
		<Etq x={70} y={760} texto="esquecido" cor="#fff" rot={-6} fonte={46} />
	</Cena>
);

// 15. Hoje a garrafa é um dos ícones mais famosos do design.
export const CenaIcone: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{/* pedestal de museu com cordão de veludo */}
			<rect x={340} y={1040} width={400} height={140} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<rect x={280} y={1180} width={520} height={30} fill="#D9B986" stroke={N} strokeWidth={5} />
			{[260, 820].map((x, i) => (
				<g key={i}>
					<circle cx={x} cy={1120} r={14} fill="#D9B986" stroke={N} strokeWidth={4} />
					<path d={i === 0 ? "M 260 1120 Q 540 1200 820 1120" : ""} fill="none" stroke={COR.coral} strokeWidth={6} />
				</g>
			))}
		</Svg>
		<Svg>
			<GarrafaAnonima x={540} y={1040} s={1.6} vidro="#F5F0E0" brilho />
		</Svg>
		<Cartao x={140} y={430} w={400} topo="ÍCONE" num="DO DESIGN" base="HOJE" numFonte={64} baseFonte={40} />
		<Estrela x={900} y={480} s={70} />
		<Estrela x={920} y={720} s={50} />
	</Cena>
);

// 16. Virou obra de arte pop, exposta num museu de Nova York.
export const CenaMuseu: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1150} width={W} height={H - 1150} fill="#CFCFD8" />
			<rect x={0} y={1144} width={W} height={10} fill={N} />
			{/* quadro na parede com a garrafa estilizada (pop art, sem nome) */}
			<rect x={220} y={420} width={640} height={700} fill="#F3D9EC" stroke={N} strokeWidth={SW + 2} />
			<rect x={260} y={460} width={280} height={300} fill={COR.turquesa} opacity={0.6} />
			<rect x={540} y={460} width={280} height={300} fill={COR.coral} opacity={0.6} />
			<rect x={260} y={760} width={280} height={300} fill={COR.amarelo} opacity={0.6} />
			<rect x={540} y={760} width={280} height={300} fill="#9C7CD1" opacity={0.6} />
		</Svg>
		<Svg>
			<GarrafaAnonima x={540} y={1130} s={1.0} vidro="#1C1C2B" brilho={false} />
		</Svg>
		<Svg>
			<Pessoa x={850} y={1190} s={0.66} tipo="mae" expr="surpreso" pele={PELE} cabelo="#2B1B17" roupa="#2F8F83" detalhe="#fff" tipoCabelo="curto" bracoE={[-70, -250]} bracoD={[70, -250]} />
			<Pessoa x={160} y={1190} s={0.66} tipo="pai" expr="surpreso" pele="#E0B088" cabelo="#2B1B17" roupa="#6A6A8E" detalhe="#fff" bracoE={[-70, -250]} bracoD={[70, -250]} />
		</Svg>
		<Etq x={620} y={1060} texto="Nova York" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

const CenaCtaV2: React.FC = () => null;

const gancho = QUADROS_BARBIE[0].Cena;

export const BASE_COCACOLA: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: gancho},
	{n: 2, tempo: "2,2 s", titulo: "Teaser", texto: "A garrafa mais famosa do mundo nasceu de um erro de biblioteca.", Cena: com({antes: "Nasceu de um ", destaque: "erro de biblioteca"}, CenaTeaser)},
	{n: 3, tempo: "4,9 s", titulo: "153 concorrentes", texto: "Em 1917, nos Estados Unidos, uma fabricante de bebidas enfrentava 153 concorrentes vendendo garrafas parecidas.", Cena: com({antes: "Enfrentava ", destaque: "153 concorrentes"}, CenaConcorrentes)},
	{n: 4, tempo: "9,5 s", titulo: "O presidente quer", texto: "O presidente da empresa queria algo impossível de confundir:", Cena: com({antes: "Queria algo ", destaque: "impossível de confundir"}, CenaPresidenteQuer)},
	{n: 5, tempo: "11,4 s", titulo: "No escuro", texto: "uma garrafa reconhecível até no escuro.", Cena: com({antes: "Reconhecível até no ", destaque: "escuro"}, CenaEscuro)},
	{n: 6, tempo: "12,8 s", titulo: "Fábrica de vidro", texto: "Encomendou o design a uma fábrica de vidro, em Indiana.", Cena: com({antes: "Uma fábrica de vidro, em ", destaque: "Indiana"}, CenaFabricaVidro)},
	{n: 7, tempo: "14,7 s", titulo: "As plantas do nome", texto: "A fábrica decidiu basear o formato nas plantas que davam nome à bebida.", Cena: com({antes: "Nas ", destaque: "plantas que davam nome à bebida"}, CenaPlantasNome)},
	{n: 8, tempo: "17,4 s", titulo: "Ninguém sabia", texto: "Só que ninguém sabia como essas plantas eram.", Cena: com({antes: "Ninguém ", destaque: "sabia"}, CenaNinguemSabia)},
	{n: 9, tempo: "19,1 s", titulo: "Mandam o assistente", texto: "Mandaram um assistente pesquisar na biblioteca da cidade.", Cena: com({antes: "Pesquisar na ", destaque: "biblioteca"}, CenaAssistenteVai)},
	{n: 10, tempo: "21,2 s", titulo: "Confuso na biblioteca", texto: "Ele não entendia nada de botânica e voltou com o desenho errado:", Cena: com({antes: "Não entendia nada de ", destaque: "botânica"}, CenaBibliotecaConfuso)},
	{n: 11, tempo: "24,2 s", titulo: "Cacau x planta certa", texto: "um cacau, no lugar da planta certa.", Cena: com({antes: "Um ", destaque: "cacau"}, CenaCacauErrado)},
	{n: 12, tempo: "25,7 s", titulo: "Designer usa mesmo assim", texto: "O designer usou aquele desenho mesmo assim, bojudo e cheio de gomos.", Cena: com({antes: "Bojudo e cheio de ", destaque: "gomos"}, CenaDesignerUsa)},
	{n: 13, tempo: "28,2 s", titulo: "Aprovado", texto: "O cliente e os donos aprovaram.", Cena: com({antes: "Aprovaram ", destaque: "sem perceber"}, CenaAprovado)},
	{n: 14, tempo: "29,7 s", titulo: "Ninguém notou", texto: "Ninguém notou o engano.", Cena: com({antes: "Ninguém notou o ", destaque: "engano"}, CenaNinguemNotou)},
	{n: 15, tempo: "30,6 s", titulo: "Ícone do design", texto: "Hoje a garrafa é um dos ícones mais famosos do design.", Cena: com({antes: "Um dos ", destaque: "ícones mais famosos"}, CenaIcone)},
	{n: 16, tempo: "33 s", titulo: "Museu em NY", texto: "Virou obra de arte pop, exposta num museu de Nova York.", Cena: com({antes: "Obra de arte pop, em ", destaque: "Nova York"}, CenaMuseu)},
	{n: 17, tempo: "35,7 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaV2},
	{n: 18, tempo: "38,6 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (regra de 11/12/2026): a certa (Coca-Cola) + 2 refrigerantes conhecidos no Brasil. A posição alterna
// em relação às últimas histórias (80 = A, 94 = B); aqui fica em C. Registro completo em REVISAO.md.
export const OPCOES_COCACOLA: [string, string, string] = ["Pepsi", "Guaraná Antarctica", "Coca-Cola"];
export const QUADROS_COCACOLA_V2: Quadro[] = comCtaOpcoes(BASE_COCACOLA, OPCOES_COCACOLA, "direct");
