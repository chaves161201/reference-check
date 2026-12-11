import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {Cartao, CardAnonima, Etq, com, comCtaOpcoes} from "./cenasKit";
import {QUADROS_VICTORIASSECRET} from "./cenasVictoriasSecret";
import {Cena, Nuvem, PELE, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 80, versão 2 (11/12/2026): história com tensão e ilustração específica por cena.
// Nada de nome de marca, de fundador nem do estado da sede em nenhum frame (a cena final de opções é a única exceção).

const N = COR.navy;
const SW = 6;

export const EXEC = {pele: PELE, cabelo: "#3A2A20", roupa: "#2F3E55", detalhe: "#E8553D"};
export const EMPRES = {pele: "#E0B088", cabelo: "#7A7A86", roupa: "#5B4636", detalhe: "#E8553D"};
export const HOMEM = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#C9B58A", detalhe: "#6A6A8E"};
export const CLIENTE = (roupa: string, cabelo = "#4A2F1C") => ({pele: PELE, cabelo, roupa, detalhe: "#fff"});

// ---------- peças ----------

export const Sutia: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#E36FA0"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -56 -4 Q -80 -60 -56 -90 M 56 -4 Q 80 -60 56 -90" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />
		<path d="M -64 0 Q -66 -50 -10 -40 Q -12 8 -64 0 Z" fill={cor} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M 64 0 Q 66 -50 10 -40 Q 12 8 64 0 Z" fill={cor} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M -10 -40 Q 0 -28 10 -40" fill="none" stroke={N} strokeWidth={5} />
		<path d="M -50 -14 Q -36 -26 -22 -16 M 50 -14 Q 36 -26 22 -16" fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
	</g>
);

export const Cabide: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#E36FA0"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M 0 -150 Q 0 -190 30 -190 Q 52 -190 52 -166" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />
		<path d="M 0 -150 L -92 -96 L 92 -96 Z" fill="none" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<Sutia x={0} y={-30} s={1.05} cor={cor} />
	</g>
);

export const SacolaCompras: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#E36FA0"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -18 -62 Q -18 -92 0 -92 Q 18 -92 18 -62" fill="none" stroke={N} strokeWidth={5} />
		<rect x={-36} y={-64} width={72} height={64} rx={4} fill={cor} stroke={N} strokeWidth={5} />
		<rect x={-36} y={-64} width={72} height={14} fill="#fff" opacity={0.35} />
	</g>
);

export const BigBen: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -40 0 L -40 -240 L -52 -240 L -52 -270 L 0 -380 L 52 -270 L 52 -240 L 40 -240 L 40 0 Z" fill="#D9B986" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<circle cx={0} cy={-200} r={32} fill="#fff" stroke={N} strokeWidth={5} />
		<path d="M 0 -200 L 0 -222 M 0 -200 L 14 -194" stroke={N} strokeWidth={4} strokeLinecap="round" />
		{[-130, -80, -30].map((yy) => (
			<rect key={yy} x={-14} y={yy} width={28} height={32} rx={14} fill="#8A6A4A" stroke={N} strokeWidth={3} />
		))}
	</g>
);

const Onibus: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-110} y={-130} width={220} height={120} rx={14} fill="#D6362B" stroke={N} strokeWidth={SW} />
		<rect x={-100} y={-118} width={42} height={36} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={-48} y={-118} width={42} height={36} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={4} y={-118} width={42} height={36} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={56} y={-118} width={42} height={36} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={-100} y={-70} width={200} height={40} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<circle cx={-62} cy={-8} r={20} fill={N} />
		<circle cx={62} cy={-8} r={20} fill={N} />
		<circle cx={-62} cy={-8} r={8} fill="#ccc" />
		<circle cx={62} cy={-8} r={8} fill="#ccc" />
	</g>
);

export const Loja: React.FC<{x: number; y: number; w?: number; toldo: string; fechada?: boolean}> = ({x, y, w = 150, toldo, fechada}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={0} y={40} width={w} height={210} fill="#E8E0D0" stroke={N} strokeWidth={SW} />
		<path d={`M -8 40 L ${w + 8} 40 L ${w + 14} 90 L -14 90 Z`} fill={toldo} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<rect x={16} y={110} width={w - 32} height={100} fill={fechada ? "#8E96A8" : "#BFE6F2"} stroke={N} strokeWidth={5} />
		{fechada && (
			<>
				<path d={`M 16 110 L ${w - 16} 210 M ${w - 16} 110 L 16 210`} stroke="#6E4527" strokeWidth={10} />
				<rect x={w / 2 - 38} y={150} width={76} height={36} fill="#fff" stroke={N} strokeWidth={4} transform={`rotate(-8 ${w / 2} 168)`} />
				<text x={w / 2} y={178} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={22} fill={COR.coral} transform={`rotate(-8 ${w / 2} 168)`}>
					FECHADO
				</text>
			</>
		)}
		<rect x={w / 2 - 14} y={212} width={28} height={38} fill="#8A5A3C" stroke={N} strokeWidth={4} />
	</g>
);

export const Bandeira: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<line x1={0} y1={0} x2={0} y2={-260} stroke={N} strokeWidth={8} />
		<rect x={0} y={-260} width={170} height={110} fill="#fff" stroke={N} strokeWidth={4} />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<rect key={i} x={0} y={-260 + i * 18.4} width={170} height={9.2} fill="#D6362B" />
		))}
		<rect x={0} y={-260} width={74} height={60} fill="#2B4A8B" />
		{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={10 + c * 17} cy={-248 + r * 16} r={3} fill="#fff" />))}
		<rect x={0} y={-260} width={170} height={110} fill="none" stroke={N} strokeWidth={4} />
	</g>
);

// ---------- cenas ----------

// 2. Todo mundo jurava que essa marca era britânica. Era mentira, e a empresa deixava.
export const CenaBritanica: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{[
				{x: 560, w: 200, h: 330, c: "#B8B8CC"},
				{x: 780, w: 260, h: 420, c: "#9AA3C7"},
			].map((b, i) => (
				<g key={i}>
					<rect x={b.x} y={1000 - b.h} width={b.w} height={b.h} fill={b.c} stroke={N} strokeWidth={SW} />
					{Array.from({length: 4}).map((_, r) =>
						Array.from({length: 2}).map((__, c) => <rect key={`${r}${c}`} x={b.x + 30 + c * (b.w / 2 - 10)} y={1000 - b.h + 40 + r * 70} width={50} height={40} fill="#FFE9A8" stroke={N} strokeWidth={3} />),
					)}
				</g>
			))}
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#C9C9D6" />
			<rect x={0} y={996} width={W} height={10} fill={N} />
			<rect x={0} y={1140} width={W} height={60} fill="#B2B2C4" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1190} s={1.0} tipo="mae" expr="sonhando" {...CLIENTE("#9C7CD1")} tipoCabelo="coque" bracoD={[84, -235]} frente={<SacolaCompras x={84} y={-190} cor="#F4A6B8" />} cabecaRot={-6} />
			<Pontos de={[340, 640]} para={[420, 540]} />
			<Nuvem cx={560} cy={470} rx={440} ry={150} />
			<BigBen x={380} y={620} s={0.62} />
			<Onibus x={700} y={590} s={0.85} />
			<g transform="translate(870 410)">
				<line x1={0} y1={0} x2={0} y2={150} stroke={N} strokeWidth={6} />
				<rect x={0} y={0} width={110} height={70} fill="#2B4A8B" stroke={N} strokeWidth={4} />
				<path d="M 0 0 L 110 70 M 110 0 L 0 70" stroke="#fff" strokeWidth={12} />
				<path d="M 0 0 L 110 70 M 110 0 L 0 70" stroke="#D6362B" strokeWidth={5} />
				<path d="M 55 0 L 55 70 M 0 35 L 110 35" stroke="#fff" strokeWidth={22} />
				<path d="M 55 0 L 55 70 M 0 35 L 110 35" stroke="#D6362B" strokeWidth={12} />
			</g>
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 520,
				top: 800,
				transform: "rotate(-9deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "4px 28px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				letterSpacing: 5,
				color: COR.coral,
				background: "rgba(255,246,227,0.9)",
			}}
		>
			MENTIRA
		</div>
	</Cena>
);

// 3. Anos 1980. As mulheres entravam no mercado, mas queriam poder sem perder a feminilidade.
export const CenaDilema80: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			{/* janela com skyline */}
			<rect x={560} y={440} width={420} height={340} rx={8} fill="#BFE6F2" stroke={N} strokeWidth={SW + 2} />
			<g fill="#7C8DB5" stroke={N} strokeWidth={3}>
				<rect x={590} y={620} width={60} height={160} />
				<rect x={660} y={560} width={70} height={220} />
				<rect x={740} y={600} width={60} height={180} />
				<rect x={810} y={520} width={80} height={260} />
				<rect x={900} y={640} width={60} height={140} />
			</g>
			<line x1={770} y1={440} x2={770} y2={780} stroke={N} strokeWidth={SW} />
			<rect x={0} y={960} width={W} height={H - 960} fill="#9AA3C7" />
			<rect x={0} y={950} width={W} height={16} fill={N} />
			{/* computador de tubo */}
			<g transform="translate(110 740)">
				<rect x={0} y={0} width={190} height={150} rx={14} fill="#E8E0D0" stroke={N} strokeWidth={SW} />
				<rect x={20} y={18} width={150} height={100} rx={8} fill="#2A3A55" stroke={N} strokeWidth={4} />
				<path d="M 34 44 L 90 44 M 34 66 L 130 66 M 34 88 L 70 88" stroke="#7FD1C7" strokeWidth={5} />
				<rect x={60} y={150} width={70} height={26} fill="#E8E0D0" stroke={N} strokeWidth={5} />
			</g>
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1190}
				s={1.08}
				tipo="mae"
				expr="neutro"
				{...EXEC}
				tipoCabelo="curto"
				bracoE={[-190, -400]}
				bracoD={[190, -400]}
				frente={
					<g>
						{/* ombreiras */}
						<path d="M -64 -388 L -118 -372 L -98 -340 L -58 -358 Z" fill="#2F3E55" stroke={N} strokeWidth={5} strokeLinejoin="round" />
						<path d="M 64 -388 L 118 -372 L 98 -340 L 58 -358 Z" fill="#2F3E55" stroke={N} strokeWidth={5} strokeLinejoin="round" />
						{/* batom na mão esquerda */}
						<g transform="translate(-190 -400) rotate(-12)">
							<rect x={-14} y={-76} width={28} height={52} rx={5} fill="#D6362B" stroke={N} strokeWidth={4} />
							<rect x={-20} y={-30} width={40} height={64} rx={6} fill="#FFE135" stroke={N} strokeWidth={5} />
						</g>
						{/* maleta na mão direita */}
						<g transform="translate(190 -400)">
							<path d="M -24 30 Q -24 0 0 0 Q 24 0 24 30" fill="none" stroke={N} strokeWidth={6} />
							<rect x={-64} y={26} width={128} height={90} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
							<rect x={-10} y={58} width={20} height={14} fill={COR.amarelo} stroke={N} strokeWidth={3} />
						</g>
					</g>
				}
			/>
		</Svg>
		<Etq x={30} y={430} texto="Anos 1980" cor={COR.amarelo} rot={-3} fonte={64} />
		<Etq x={40} y={650} texto="feminilidade" cor="#F4A6B8" rot={-4} fonte={50} />
		<Etq x={770} y={900} texto="poder" cor={COR.turquesa} rot={3} fonte={60} />
	</Cena>
);

// 4. Um empresário viu ali uma chance. Em 1982, comprou uma rede falida de seis lojas.
export const CenaSeisLojas: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={950} width={W} height={H - 950} fill="#B5B5C2" />
			<rect x={0} y={944} width={W} height={10} fill={N} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<Loja key={i} x={20 + i * 170} y={720} w={150} toldo={["#9AA3C7", "#B0B0BC", "#9AA3C7", "#B0B0BC", "#9AA3C7", "#B0B0BC"][i]} fechada />
			))}
			{/* teias */}
			<g stroke="#8E96A8" strokeWidth={3} fill="none">
				<path d="M 20 760 L 90 760 M 20 760 L 70 830 M 20 760 L 20 850" />
				<path d="M 1060 760 L 990 760 M 1060 760 L 1010 830" />
			</g>
			{/* lâmpada de ideia */}
			<g transform="translate(800 520)">
				{[0, 1, 2, 3, 4, 5, 6].map((i) => {
					const a = -Math.PI + (i / 6) * Math.PI;
					return <line key={i} x1={Math.cos(a) * 78} y1={Math.sin(a) * 78} x2={Math.cos(a) * 112} y2={Math.sin(a) * 112} stroke={COR.amarelo} strokeWidth={9} strokeLinecap="round" />;
				})}
				<circle cx={0} cy={0} r={56} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
				<rect x={-26} y={50} width={52} height={36} rx={6} fill="#C8C8D8" stroke={N} strokeWidth={5} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={640} y={1190} s={1.0} tipo="pai" expr="feliz" {...EMPRES} tipoCabelo="homem" bracoE={[-84, -240]} bracoD={[200, -420]} />
		</Svg>
		<Etq x={60} y={420} texto="1982" cor={COR.amarelo} rot={-4} fonte={90} />
		<Etq x={60} y={600} texto="6 lojas" cor="#fff" rot={3} fonte={64} />
	</Cena>
);

// 5. Só que eram lojas feitas para homens comprarem.
const CenaLojaHomens: React.FC = () => (
	<Cena fundo="#E8E0D0">
		<Svg>
			<rect width={W} height={H} fill="#E8E0D0" />
			<rect x={0} y={400} width={W} height={560} fill="#D9CDB3" />
			{/* prateleiras com caixas bege */}
			{[0, 1].map((r) => (
				<g key={r}>
					<rect x={40} y={560 + r * 210} width={1000} height={16} fill="#8A5A3C" stroke={N} strokeWidth={4} />
					{Array.from({length: 8}).map((_, i) => (
						<rect key={i} x={70 + i * 122} y={460 + r * 210} width={96} height={100} fill="#C9B58A" stroke={N} strokeWidth={4} />
					))}
				</g>
			))}
			<rect x={0} y={960} width={W} height={H - 960} fill="#9C8B6B" />
			<rect x={0} y={950} width={W} height={14} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={290} y={1190} s={1.05} tipo="pai" expr="triste" {...HOMEM} bracoD={[200, -420]} bracoE={[-84, -240]} frente={<Cabide x={200} y={-300} s={0.9} />} />
			<Pessoa x={790} y={1190} s={0.95} tipo="pai" expr="surpreso" {...HOMEM} roupa="#6A6A8E" detalhe="#D6362B" bracoE={[-190, -330]} bracoD={[84, -240]} frente={<Sutia x={-190} y={-290} s={0.9} cor="#9C7CD1" />} />
			{/* gotas de suor */}
			<g fill="#BFE6F2" stroke={N} strokeWidth={3}>
				<path d="M 380 700 q -14 26 0 36 q 14 -10 0 -36 Z" />
				<path d="M 700 740 q -14 26 0 36 q 14 -10 0 -36 Z" />
			</g>
		</Svg>
		<Etq x={110} y={410} texto="só para eles" cor="#fff" rot={-3} fonte={44} />
	</Cena>
);

// 6. Ele virou o jogo e passou a vender para elas.
export const CenaParaElas: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			{/* fachada rosa com toldo e porta aberta */}
			<rect x={80} y={500} width={920} height={500} fill="#FFE9C7" stroke={N} strokeWidth={SW + 2} />
			<path d="M 50 520 L 1030 520 L 1060 640 L 20 640 Z" fill="#E36FA0" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
			{Array.from({length: 7}).map((_, i) => (
				<path key={i} d={`M ${20 + i * 148} 640 Q ${60 + i * 148} 690 ${100 + i * 148} 640`} fill="#E36FA0" stroke={N} strokeWidth={SW} />
			))}
			<rect x={420} y={700} width={240} height={300} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={440} y={720} width={200} height={280} fill="#FFD6E8" stroke={N} strokeWidth={5} />
			<rect x={130} y={720} width={230} height={200} rx={8} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
			<rect x={720} y={720} width={230} height={200} rx={8} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
			<Sutia x={245} y={850} s={1.3} cor="#E36FA0" />
			<Sutia x={835} y={850} s={1.3} cor="#9C7CD1" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#C9C9D6" />
			<rect x={0} y={996} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={170} y={1190} s={0.98} tipo="pai" expr="feliz" {...EMPRES} tipoCabelo="homem" bracoD={[210, -330]} bracoE={[-84, -240]} />
			<Pessoa x={740} y={1190} s={0.95} tipo="mae" expr="feliz" {...CLIENTE("#2F8F83")} tipoCabelo="rabo" bracoD={[84, -235]} bracoE={[-84, -235]} frente={<SacolaCompras x={84} y={-190} cor="#E36FA0" />} />
			<Pessoa x={940} y={1190} s={0.8} tipo="mae" expr="feliz" {...CLIENTE("#E8553D", "#D9A441")} tipoCabelo="ondas" bracoD={[84, -235]} bracoE={[-84, -235]} frente={<SacolaCompras x={-84} y={-190} cor="#9C7CD1" />} />
		</Svg>
		<Etq x={290} y={410} texto="agora, para elas" cor={COR.amarelo} rot={-2} fonte={64} />
	</Cena>
);

// 7. Funcionários treinados, decoração sofisticada, perfume no ar e Vivaldi e Bach no som.
const CenaExperiencia: React.FC = () => (
	<Cena fundo="#F2D6E4">
		<Svg>
			<rect width={W} height={H} fill="#F2D6E4" />
			{/* papel de parede com listras */}
			{Array.from({length: 11}).map((_, i) => (
				<rect key={i} x={i * 100} y={400} width={50} height={560} fill="#EBC3D8" />
			))}
			<rect x={0} y={960} width={W} height={H - 960} fill="#7A3B52" />
			<rect x={0} y={950} width={W} height={14} fill={N} />
			{/* lustre */}
			<line x1={540} y1={400} x2={540} y2={490} stroke={N} strokeWidth={6} />
			<path d="M 400 560 Q 540 480 680 560 L 640 590 Q 540 540 440 590 Z" fill={COR.amarelo} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			{[410, 480, 540, 600, 670].map((x, i) => (
				<g key={i}>
					<line x1={x} y1={590} x2={x} y2={640} stroke={N} strokeWidth={4} />
					<circle cx={x} cy={650} r={12} fill="#FFF6C8" stroke={N} strokeWidth={4} />
				</g>
			))}
			{/* quadros na parede */}
			<rect x={120} y={450} width={150} height={190} fill="#FFF6E3" stroke={N} strokeWidth={6} />
			<circle cx={195} cy={545} r={44} fill="#BFE6F2" stroke={N} strokeWidth={4} />
			<rect x={810} y={450} width={150} height={190} fill="#FFF6E3" stroke={N} strokeWidth={6} />
			<path d="M 830 620 Q 880 500 940 620 Z" fill="#E8B26C" stroke={N} strokeWidth={4} />
			{/* sofá de veludo */}
			<rect x={90} y={880} width={380} height={170} rx={26} fill="#B3478A" stroke={N} strokeWidth={SW + 1} />
			<rect x={60} y={940} width={80} height={130} rx={22} fill="#C45A9C" stroke={N} strokeWidth={SW} />
			<rect x={420} y={940} width={80} height={130} rx={22} fill="#C45A9C" stroke={N} strokeWidth={SW} />
			{/* perfume com névoa */}
			<g transform="translate(560 1010)">
				<ellipse cx={20} cy={-100} rx={110} ry={40} fill="#fff" opacity={0.55} />
				<ellipse cx={90} cy={-150} rx={80} ry={30} fill="#fff" opacity={0.45} />
				<rect x={-50} y={-70} width={100} height={130} rx={18} fill="#CDBFF0" stroke={N} strokeWidth={SW} />
				<rect x={-18} y={-110} width={36} height={44} fill="#E8B26C" stroke={N} strokeWidth={5} />
				<rect x={-34} y={-124} width={52} height={20} rx={6} fill={N} />
				<path d="M -38 -90 L -80 -110" stroke={N} strokeWidth={6} strokeLinecap="round" />
			</g>
			{/* notas musicais */}
			{[
				{x: 700, y: 760, s: 1},
				{x: 780, y: 690, s: 1.25},
				{x: 860, y: 780, s: 0.9},
			].map((n, i) => (
				<g key={i} transform={`translate(${n.x} ${n.y}) scale(${n.s})`}>
					<circle cx={0} cy={50} r={17} fill={N} />
					<rect x={14} y={-30} width={6} height={80} fill={N} />
					<path d="M 20 -30 Q 50 -26 56 6" fill="none" stroke={N} strokeWidth={6} />
				</g>
			))}
		</Svg>
		<Svg>
			<Pessoa x={880} y={1190} s={0.95} tipo="mae" expr="feliz" pele={PELE} cabelo="#2B1B17" roupa="#F4A6B8" detalhe="#fff" tipoCabelo="coque" bracoE={[-84, -250]} bracoD={[160, -380]} />
		</Svg>
		<Etq x={480} y={420} texto="Vivaldi e Bach" cor={COR.amarelo} rot={3} fonte={58} />
	</Cena>
);

// 8. Ele não vendia lingerie. Vendia sonho.
export const CenaSonho: React.FC = () => (
	<Cena fundo="#CDBFF0">
		<Svg>
			<rect width={W} height={H} fill="#CDBFF0" />
			<circle cx={540} cy={820} r={420} fill="#DCD2F6" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#8F7AC4" />
			<rect x={0} y={992} width={W} height={12} fill={N} />
			<Nuvem cx={540} cy={560} rx={400} ry={150} />
			{/* lua, estrelas, coração, presente dentro do balão */}
			<path d="M 340 520 Q 300 440 380 410 Q 330 470 390 540 Q 350 560 340 520 Z" fill={COR.amarelo} stroke={N} strokeWidth={5} />
			<path d="M 540 600 C 470 550 470 500 510 495 C 530 493 540 510 540 510 C 540 510 550 493 570 495 C 610 500 610 550 540 600 Z" fill="#E8553D" stroke={N} strokeWidth={5} strokeLinejoin="round" />
			<g transform="translate(720 490)">
				<rect x={-50} y={0} width={100} height={76} fill="#E36FA0" stroke={N} strokeWidth={5} />
				<rect x={-10} y={0} width={20} height={76} fill={COR.amarelo} stroke={N} strokeWidth={4} />
				<rect x={-58} y={-18} width={116} height={24} fill={COR.amarelo} stroke={N} strokeWidth={5} />
				<path d="M 0 -18 Q -34 -58 -42 -28 Q -30 -16 0 -18 M 0 -18 Q 34 -58 42 -28 Q 30 -16 0 -18" fill="#E36FA0" stroke={N} strokeWidth={5} />
			</g>
			<Pontos de={[540, 920]} para={[540, 720]} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.05} tipo="mae" expr="sonhando" {...CLIENTE("#E36FA0")} tipoCabelo="ondas" bracoE={[-70, -300]} bracoD={[70, -300]} cabecaRot={-5} />
		</Svg>
		<Estrela x={110} y={420} s={80} />
		<Estrela x={900} y={450} s={70} />
		<Estrela x={140} y={850} s={60} />
		<Estrela x={900} y={860} s={64} />
		<Etq x={290} y={1040} texto="vendia sonho" cor={COR.amarelo} rot={-2} fonte={66} />
	</Cena>
);

// 9. Até o charme britânico era invenção. A sede sempre foi nos Estados Unidos.
export const CenaInvencao: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{/* prédio comum com bandeira dos EUA ao fundo */}
			<rect x={560} y={560} width={460} height={540} fill="#B8B8CC" stroke={N} strokeWidth={SW + 1} />
			{Array.from({length: 5}).map((_, r) =>
				Array.from({length: 3}).map((__, c) => <rect key={`${r}${c}`} x={595 + c * 140} y={600 + r * 96} width={90} height={60} fill="#FFE9A8" stroke={N} strokeWidth={4} />),
			)}
			<rect x={0} y={1100} width={W} height={H - 1100} fill="#9AA3C7" />
			<rect x={0} y={1094} width={W} height={10} fill={N} />
			<Bandeira x={950} y={560} s={1.2} />
			{/* Big Ben de papelão, visto de lado, com escoras */}
			<g transform="translate(300 1100)">
				<path d="M -80 0 L -80 -420 L -100 -420 L -100 -480 L 0 -700 L 100 -480 L 100 -420 L 80 -420 L 80 0 Z" fill="#D9B986" stroke={N} strokeWidth={SW + 1} strokeLinejoin="round" />
				<circle cx={0} cy={-360} r={58} fill="#fff" stroke={N} strokeWidth={6} />
				<path d="M 0 -360 L 0 -404 M 0 -360 L 28 -348" stroke={N} strokeWidth={6} strokeLinecap="round" />
				{[-250, -160, -70].map((yy) => (
					<rect key={yy} x={-26} y={yy} width={52} height={60} rx={26} fill="#8A6A4A" stroke={N} strokeWidth={4} />
				))}
				{/* escoras de madeira */}
				<path d="M 80 -300 L 220 0 M 80 -120 L 160 0" stroke="#8A5A3C" strokeWidth={18} strokeLinecap="round" />
				<path d="M 80 -300 L 220 0 M 80 -120 L 160 0" stroke={N} strokeWidth={4} strokeLinecap="round" opacity={0.4} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={0.72} tipo="pai" expr="feliz" {...EMPRES} tipoCabelo="homem" bracoE={[-190, -330]} bracoD={[84, -240]} />
		</Svg>
		<Etq x={560} y={420} texto="invenção" cor={COR.amarelo} rot={-3} fonte={72} />
	</Cena>
);

// 10. Suas clientes compravam pelo menos dez vezes por ano. A média do setor era duas.
const CenaDezVezes: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 10}).map((_, i) => (
				<rect key={i} x={i * 120} y={400} width={60} height={760} fill="#FFDDAA" opacity={0.6} />
			))}
			<rect x={0} y={1150} width={W} height={H - 1150} fill="#C99A62" />
			<rect x={0} y={1144} width={W} height={12} fill={N} />
			{/* pilha de sacolas: elas, 10 */}
			{Array.from({length: 10}).map((_, i) => (
				<SacolaCompras key={i} x={760} y={1140 - i * 66} s={1.35} cor={["#E36FA0", "#9C7CD1", "#2DAF8A", "#F2A33A", "#3B8FD9"][i % 5]} />
			))}
			{/* pilha do setor: 2 */}
			{Array.from({length: 2}).map((_, i) => (
				<SacolaCompras key={i} x={300} y={1140 - i * 66} s={1.35} cor={["#B8B8CC", "#9AA3C7"][i]} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={530} y={1190} s={0.8} tipo="mae" expr="feliz" {...CLIENTE("#E36FA0")} tipoCabelo="rabo" bracoD={[84, -235]} bracoE={[-84, -235]} frente={<SacolaCompras x={84} y={-190} cor="#2DAF8A" />} />
		</Svg>
		<Etq x={170} y={940} texto="setor: 2" cor="#fff" rot={-3} fonte={60} />
		<Etq x={180} y={520} texto="ela: 10 por ano" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 11. De 7 milhões de dólares para 1 bilhão e 800 milhões em dez anos.
export const CenaCrescimento: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1150} width={W} height={H - 1150} fill="#9AA3C7" />
			<rect x={0} y={1144} width={W} height={12} fill={N} />
			{/* barra pequena 1982 */}
			<rect x={140} y={1090} width={250} height={60} fill="#B8B8CC" stroke={N} strokeWidth={SW + 1} />
			{/* barra grande dez anos depois */}
			<rect x={600} y={590} width={300} height={560} fill="#2DAF8A" stroke={N} strokeWidth={SW + 1} />
			{Array.from({length: 6}).map((_, i) => (
				<rect key={i} x={620} y={620 + i * 90} width={260} height={10} fill="#fff" opacity={0.3} />
			))}
			{/* seta subindo */}
			<path d="M 420 1050 Q 520 900 600 640 M 560 640 L 604 612 L 612 664" fill="none" stroke={N} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
			<path d="M 420 1050 Q 520 900 600 640 M 560 640 L 604 612 L 612 664" fill="none" stroke={COR.amarelo} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
			{/* moedas */}
			{[0, 1, 2].map((i) => (
				<g key={i}>
					<ellipse cx={760 + i * 60 - 60} cy={560 - (i % 2) * 40} rx={42} ry={16} fill={COR.amarelo} stroke={N} strokeWidth={5} />
				</g>
			))}
			<rect x={1000} y={1090} width={0} height={0} />
		</Svg>
		<Etq x={170} y={1165} texto="1982" cor="#fff" rot={-3} fonte={52} />
		<Etq x={110} y={960} texto="US$ 7 mi" cor={COR.amarelo} rot={-3} fonte={64} />
		<Etq x={560} y={420} texto="US$ 1,8 bi" cor={COR.amarelo} rot={3} fonte={84} />
		<Etq x={640} y={1180} texto="dez anos depois" cor="#fff" rot={0} fonte={44} />
	</Cena>
);

// 12. Hoje, passa de 6 bilhões e meio de dólares por ano.
const CenaHoje2: React.FC = () => {
	const cores = ["#E36FA0", "#9C7CD1", "#2DAF8A", "#F2A33A", "#3B8FD9", "#E8553D"];
	return (
		<Cena fundo="#FFE9C7">
			<Svg>
				<rect width={W} height={H} fill="#FFE9C7" />
				{Array.from({length: 16}).map((_, i) => {
					const a = (i / 16) * Math.PI * 2;
					return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1100} ${760 + Math.sin(a) * 1100} L ${540 + Math.cos(a + 0.12) * 1100} ${760 + Math.sin(a + 0.12) * 1100} Z`} fill="#FFD36E" opacity={0.55} />;
				})}
				{Array.from({length: 3}).map((_, r) =>
					Array.from({length: 8 - (r % 2)}).map((__, c) => <SacolaCompras key={`${r}-${c}`} x={90 + c * 128 + (r % 2) * 64} y={1060 + r * 70} s={0.75} cor={cores[(r * 3 + c) % cores.length]} />),
				)}
			</Svg>
			<Cartao x={110} y={470} w={860} topo="HOJE" num="+US$ 6,5 BI" base="POR ANO" numFonte={150} baseFonte={46} />
			<Estrela x={70} y={470} s={90} />
			<Estrela x={950} y={540} s={80} />
		</Cena>
	);
};

const gancho = QUADROS_VICTORIASSECRET[0].Cena;

export const BASE_VS_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: gancho},
	{n: 2, tempo: "3 s", titulo: "Britânica", texto: "Todo mundo jurava que essa marca era britânica. Era mentira, e a empresa deixava.", Cena: com({antes: "Era ", destaque: "mentira"}, CenaBritanica)},
	{n: 3, tempo: "8,3 s", titulo: "Dilema", texto: "Anos 1980. As mulheres entravam no mercado, mas queriam poder sem perder a feminilidade.", Cena: com({antes: "Poder sem perder a ", destaque: "feminilidade"}, CenaDilema80)},
	{n: 4, tempo: "15 s", titulo: "Seis lojas", texto: "Um empresário viu ali uma chance. Em 1982, comprou uma rede falida de seis lojas.", Cena: com({antes: "Rede falida de ", destaque: "seis lojas"}, CenaSeisLojas)},
	{n: 5, tempo: "21 s", titulo: "Para homens", texto: "Só que eram lojas feitas para homens comprarem.", Cena: com({antes: "Feitas para ", destaque: "homens"}, CenaLojaHomens)},
	{n: 6, tempo: "24 s", titulo: "Virou o jogo", texto: "Ele virou o jogo e passou a vender para elas.", Cena: com({antes: "Passou a vender para ", destaque: "elas"}, CenaParaElas)},
	{n: 7, tempo: "26,3 s", titulo: "Experiência", texto: "Funcionários treinados, decoração sofisticada, perfume no ar e Vivaldi e Bach no som.", Cena: com({antes: "Vivaldi e ", destaque: "Bach"}, CenaExperiencia)},
	{n: 8, tempo: "31,9 s", titulo: "Sonho", texto: "Ele não vendia lingerie. Vendia sonho.", Cena: com({antes: "Vendia ", destaque: "sonho"}, CenaSonho)},
	{n: 9, tempo: "34,7 s", titulo: "Invenção", texto: "Até o charme britânico era invenção. A sede sempre foi nos Estados Unidos.", Cena: com({antes: "A sede sempre foi nos ", destaque: "Estados Unidos"}, CenaInvencao)},
	{n: 10, tempo: "39 s", titulo: "Dez vezes", texto: "Suas clientes compravam pelo menos dez vezes por ano. A média do setor era duas.", Cena: com({antes: "Pelo menos ", destaque: "dez vezes"}, CenaDezVezes)},
	{n: 11, tempo: "43,9 s", titulo: "Crescimento", texto: "De 7 milhões de dólares para 1 bilhão e 800 milhões em dez anos.", Cena: com({antes: "Em ", destaque: "dez anos"}, CenaCrescimento)},
	{n: 12, tempo: "47,7 s", titulo: "Hoje", texto: "Hoje, passa de 6 bilhões e meio de dólares por ano.", Cena: com({antes: "Hoje, passa de ", destaque: "6 bilhões e meio"}, CenaHoje2)},
	{n: 13, tempo: "50,7 s", titulo: "CTA", texto: "Comenta A, B ou C que eu te conto a resposta no direct.", Cena: () => null},
	{n: 14, tempo: "54,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções: a certa + 2 marcas de lingerie conhecidas no Brasil.
export const OPCOES_VS: [string, string, string] = ["Victoria's Secret", "Hope", "Duloren"];
export const QUADROS_VS_V2: Quadro[] = comCtaOpcoes(BASE_VS_V2, OPCOES_VS, "direct");
