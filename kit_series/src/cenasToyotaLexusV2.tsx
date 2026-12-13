import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Carro, Etq, com, comCtaOpcoes} from "./cenasKit";
import {QUADROS_BARBIE} from "./cenasBarbie";
import {Cena, MAE_V, PAI_V, PELE, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 147 (Toyota/Lexus), versão 2 (padrão 11/12/2026): tensão + ilustração específica.
// A marca, o modelo e as montadoras citadas no .md NUNCA aparecem na Parte 1 (nem em frame, nem na legenda),
// exceto na cena e na legenda das 3 opções (etapa 4A).

const N = COR.navy;
const SW = 6;
export const EXEC_M = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#2F3E55", detalhe: "#fff"};
export const EXEC_F = {pele: PELE, cabelo: "#4A2F1C", roupa: "#9C7CD1", detalhe: "#FFE135"};

// ---------- peças ----------

const MolduraEspelho: React.FC<{x: number; y: number; w: number; corCarro: string}> = ({x, y, w, corCarro}) => (
	<g transform={`translate(${x} ${y})`}>
		<ellipse cx={0} cy={0} rx={w / 2 + 26} ry={w / 2 + 70} fill="#E8D9A8" stroke={N} strokeWidth={SW} />
		<ellipse cx={0} cy={0} rx={w / 2} ry={w / 2 + 44} fill="#EAF6FB" stroke={N} strokeWidth={4} />
		<g transform={`translate(${-w / 2} ${-((w * 220) / 400) / 2 + 20})`}>
			<Carro w={w} cor={corCarro} />
		</g>
	</g>
);

const Mala: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-60} y={-60} width={120} height={80} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<path d="M -30 -60 Q 0 -96 30 -60" fill="none" stroke={N} strokeWidth={8} />
		<rect x={-16} y={-34} width={32} height={10} rx={4} fill={COR.amarelo} stroke={N} strokeWidth={3} />
	</g>
);

const Palmeira: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M 0 0 Q 14 -200 -6 -360" fill="none" stroke="#8A5A3C" strokeWidth={22} strokeLinecap="round" />
		<path d="M -6 -360 Q -70 -390 -130 -350 M -6 -360 Q 60 -394 120 -344 M -6 -360 Q -40 -430 -100 -440 M -6 -360 Q 30 -430 90 -444 M -6 -360 L -4 -440" fill="none" stroke="#2DAF8A" strokeWidth={16} strokeLinecap="round" />
	</g>
);

const TacoGolfe: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<path d="M 0 0 L -16 -220" stroke={N} strokeWidth={10} strokeLinecap="round" />
		<path d="M -16 -220 L 20 -236 L 22 -202 Z" fill="#C9432E" stroke={N} strokeWidth={5} strokeLinejoin="round" />
	</g>
);

const SacolaCompras: React.FC<{x: number; y: number; cor?: string; s?: number}> = ({x, y, cor = COR.coral, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -50 -10 L -58 -140 L 58 -140 L 50 -10 Z" fill={cor} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<path d="M -30 -140 Q -30 -180 0 -180 Q 30 -180 30 -140" fill="none" stroke={N} strokeWidth={8} />
		<rect x={-30} y={-96} width={60} height={10} fill="#fff" opacity={0.85} />
	</g>
);

const Balanca: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-8} y={-220} width={16} height={220} fill={N} />
		<circle cx={0} cy={-230} r={14} fill={COR.amarelo} stroke={N} strokeWidth={5} />
		<path d="M -230 -150 L 230 -150" stroke={N} strokeWidth={14} strokeLinecap="round" />
		{/* prato esquerdo, mais baixo: IMAGEM */}
		<path d="M -300 -60 L -160 -60 L -230 10 Z" fill="none" stroke={N} strokeWidth={8} strokeLinejoin="round" />
		<line x1={-230} y1={-150} x2={-300} y2={-60} stroke={N} strokeWidth={5} />
		<line x1={-230} y1={-150} x2={-160} y2={-60} stroke={N} strokeWidth={5} />
		<ellipse cx={-230} cy={30} rx={110} ry={30} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
		{/* prato direito, mais alto: MOTOR */}
		<path d="M 150 -230 L 290 -230 L 220 -170 Z" fill="none" stroke={N} strokeWidth={8} strokeLinejoin="round" />
		<line x1={230} y1={-150} x2={150} y2={-230} stroke={N} strokeWidth={5} />
		<line x1={230} y1={-150} x2={290} y2={-230} stroke={N} strokeWidth={5} />
		<ellipse cx={220} cy={-190} rx={90} ry={24} fill="#B8B8CC" stroke={N} strokeWidth={SW} />
	</g>
);

export const Prancheta: React.FC<{x: number; y: number; esboco?: boolean}> = ({x, y, esboco = false}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-220} y={-320} width={440} height={320} fill="#fff" stroke={N} strokeWidth={SW + 2} />
		{esboco ? (
			<g stroke={N} strokeWidth={4} fill="none" strokeDasharray="10 8">
				<path d="M -170 -60 L -170 -160 Q -170 -220 -90 -220 L 90 -220 Q 170 -220 170 -160 L 170 -60 Z" />
				<circle cx={-100} cy={-60} r={30} />
				<circle cx={100} cy={-60} r={30} />
			</g>
		) : (
			<g transform="translate(0 -40) scale(0.9)">
				<Carro w={380} cor={COR.turquesa} />
			</g>
		)}
	</g>
);

export const Pedestal: React.FC<{x: number; y: number; numero: string; cor: string; alto?: boolean}> = ({x, y, numero, cor, alto}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-90} y={0} width={180} height={alto ? 160 : 90} fill={cor} stroke={N} strokeWidth={SW} />
		<text x={0} y={alto ? 100 : 60} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={70} fill="#fff">
			{numero}
		</text>
	</g>
);

// ---------- cenas ----------

// 2. Uma montadora de carros baratos decidiu vencer os próprios espelhos que escolheu copiar.
const CenaEspelhosV2: React.FC = () => (
	<Cena fundo="#2E2E4A">
		<Svg>
			<rect width={W} height={H} fill="#2E2E4A" />
			<ellipse cx={540} cy={1160} rx={700} ry={120} fill="#1E1E33" />
			<path d="M 540 460 L 420 1160 L 660 1160 Z" fill="#FFF6C8" opacity={0.18} />
		</Svg>
		<Svg>
			<MolduraEspelho x={310} y={820} w={300} corCarro="#B8B8CC" />
			<MolduraEspelho x={780} y={820} w={300} corCarro="#D9CBA3" />
			<g transform="translate(267 1300)">
				<Carro w={546} cor={COR.coral} />
			</g>
		</Svg>
		<Estrela x={90} y={520} s={70} />
		<Estrela x={950} y={560} s={60} />
	</Cena>
);

// 3. Início dos anos 1980, nos Estados Unidos.
const CenaEstadosUnidosV2: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={960} width={W} height={H - 960} fill="#B9BEC8" />
			<rect x={0} y={954} width={W} height={10} fill={N} />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={60 + i * 200} y={1300} width={160} height={10} fill="#fff" opacity={0.85} />
			))}
			{[0, 1, 2].map((i) => (
				<g key={i} transform={`translate(${160 + i * 340} 900)`}>
					<Carro w={260} cor={[COR.coral, "#3B8FD9", COR.amarelo][i]} />
				</g>
			))}
			{/* seta de vendas subindo */}
			<path d="M 760 760 L 830 640 L 900 700 L 990 500" fill="none" stroke={COR.navy} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
			<path d="M 940 500 L 990 500 L 990 550" fill="none" stroke={COR.navy} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
		<Etq x={70} y={430} texto="EUA, 1980" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 4. Vendia cada vez mais, mas carregava a imagem de carro pequeno e econômico.
const CenaEconomicoV2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#D9B986" />
			<g transform="translate(84 850)">
				<Carro w={672} cor={COR.coral} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={900} y={1220} s={1.0} tipo="pai" expr="neutro" {...PAI_V} bracoE={[-220, -340]} bracoD={[60, -260]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 120,
				top: 470,
				transform: "rotate(-10deg)",
				border: `14px solid ${COR.coral}`,
				borderRadius: 18,
				padding: "6px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				letterSpacing: 5,
				color: COR.coral,
				background: "rgba(255,246,227,0.85)",
				whiteSpace: "nowrap",
			}}
		>
			ECONÔMICO
		</div>
	</Cena>
);

// 5. Entrar no luxo, contra marcas alemãs consagradas, parecia impossível.
const CenaImpossivelV2: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#9AA3C7" />
			<g transform="translate(300 940) scale(2.0)">
				<Carro w={420} cor={"#B8B8CC"} />
			</g>
			<g transform="translate(760 940) scale(2.0)">
				<Carro w={420} cor={"#8A8FA8"} />
			</g>
			<g transform="translate(540 1230) scale(1.1)">
				<Carro w={380} cor={COR.coral} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={150} y={1230} s={0.7} tipo="pai" expr="bravo" {...PAI_V} oculos bracoD={[80, -320]} bracoE={[-60, -260]} />
			<Pessoa x={940} y={1230} s={0.7} tipo="mae" expr="triste" {...MAE_V} bracoD={[40, -280]} bracoE={[-40, -280]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 140,
				top: 440,
				transform: "rotate(-8deg)",
				border: `14px solid ${COR.navy}`,
				borderRadius: 18,
				padding: "6px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 118,
				letterSpacing: 5,
				color: COR.navy,
				background: "rgba(255,255,255,0.88)",
				whiteSpace: "nowrap",
			}}
		>
			IMPOSSÍVEL
		</div>
	</Cena>
);

// 6. A equipe comprou os rivais mais admirados e desmontou cada um peça por peça.
const CenaDesmontagemV2: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			{Array.from({length: 11}).map((_, i) => (
				<rect key={i} x={i * 100} y={380} width={50} height={560} fill="#D6DAF0" />
			))}
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#8A8FA8" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
			{/* carro, sem uma das rodas */}
			<g transform="translate(35 774)">
				<Carro w={630} cor={"#B8B8CC"} />
			</g>
			{/* linha tracejada da roda removida até o lugar vazio */}
			<path d="M 160 1050 L 300 1200" stroke={N} strokeWidth={4} strokeDasharray="10 8" fill="none" />
			{/* roda removida ao lado, no chão */}
			<circle cx={330} cy={1240} r={58} fill={N} />
			<circle cx={330} cy={1240} r={24} fill="#B8B8CC" />
			{/* parafusos soltos no chão */}
			{[0, 1, 2].map((i) => (
				<circle key={i} cx={450 + i * 40} cy={1290} r={10} fill="#8A5A3C" stroke={N} strokeWidth={3} />
			))}
		</Svg>
		<Svg>
			<Pessoa
				x={900}
				y={1230}
				s={0.95}
				tipo="pai"
				expr="pensativo"
				{...EXEC_M}
				oculos
				bracoD={[-40, -420]}
				bracoE={[-60, -260]}
				frente={
					<g transform="translate(-40 -430) rotate(-20)">
						<path d="M 0 0 L 70 -24 M 0 0 L 70 24" stroke={N} strokeWidth={10} strokeLinecap="round" />
						<circle cx={-14} cy={-14} r={16} fill="none" stroke={COR.coral} strokeWidth={8} />
					</g>
				}
			/>
		</Svg>
	</Cena>
);

// 7. Depois, alugou uma casa num bairro badalado da Califórnia e viveu lá como os ricos que queria conquistar.
export const CenaLagunaCasaV2: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<circle cx={880} cy={480} r={90} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#9AD1A0" />
			<rect x={0} y={1034} width={W} height={10} fill={N} />
			{/* casa de praia estilo Laguna Beach */}
			<rect x={260} y={700} width={560} height={340} fill="#FFF6E3" stroke={N} strokeWidth={SW + 2} />
			<path d="M 220 710 L 540 540 L 860 710 Z" fill="#E8553D" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={420} y={820} width={120} height={220} fill="#8A5A3C" stroke={N} strokeWidth={5} />
			<rect x={300} y={760} width={110} height={110} fill="#BFE6F2" stroke={N} strokeWidth={5} />
			<rect x={610} y={760} width={110} height={110} fill="#BFE6F2" stroke={N} strokeWidth={5} />
			<ellipse cx={540} cy={1050} rx={360} ry={50} fill="#7FD1C7" stroke={N} strokeWidth={SW} />
		</Svg>
		<Palmeira x={130} y={1060} s={0.9} />
		<Palmeira x={960} y={1060} s={0.75} />
		<Svg>
			<Mala x={660} y={1250} s={1.1} />
			<Pessoa x={540} y={1250} s={0.95} tipo="mae" expr="surpreso" {...EXEC_F} chapeu="#C9432E" bracoE={[-84, -250]} bracoD={[84, -300]} />
		</Svg>
		<Etq x={60} y={430} texto="Califórnia" cor={COR.amarelo} rot={-3} fonte={76} />
	</Cena>
);

// 8. Shoppings de luxo, clubes de golfe.
const CenaGolfeShoppingV2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1140} width={W} height={H - 1140} fill="#9AD1A0" />
			<rect x={0} y={1134} width={W} height={10} fill={N} />
			<circle cx={790} cy={1160} r={16} fill="#fff" stroke={N} strokeWidth={4} />
			{/* vitrine de loja de luxo */}
			<rect x={70} y={560} width={420} height={420} rx={10} fill="#F7C6CF" stroke={N} strokeWidth={SW + 2} />
			<rect x={110} y={600} width={340} height={300} rx={8} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
		</Svg>
		<TacoGolfe x={700} y={1180} rot={18} />
		<Svg>
			<Pessoa x={700} y={1210} s={0.95} tipo="pai" expr="feliz" {...EXEC_M} roupa="#FFE135" detalhe="#fff" bracoD={[20, -420]} bracoE={[-60, -260]} />
			<Pessoa x={330} y={1230} s={0.95} tipo="mae" expr="feliz" {...EXEC_F} bracoE={[-90, -260]} bracoD={[20, -220]} frente={<SacolaCompras x={20} y={-230} s={0.9} cor={COR.coral} />} />
		</Svg>
	</Cena>
);

// 9. Descobriram algo que mudou tudo: para aquele público, a imagem pesava mais que o motor.
export const CenaVirada: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 18}).map((_, i) => {
				const a = (i / 18) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1200} ${760 + Math.sin(a) * 1200} L ${540 + Math.cos(a + 0.1) * 1200} ${760 + Math.sin(a + 0.1) * 1200} Z`} fill="#FFD36E" opacity={0.5} />;
			})}
		</Svg>
		<Svg>
			<Balanca x={540} y={1000} />
		</Svg>
		<Etq x={250} y={1150} texto="IMAGEM" cor={COR.coral} rot={-4} fonte={48} />
		<Etq x={700} y={700} texto="MOTOR" cor="#fff" rot={3} fonte={40} />
		<Svg>
			<Pessoa x={540} y={1230} s={1.1} tipo="pai" expr="surpreso" {...EXEC_M} oculos bracoE={[-130, -480]} bracoD={[130, -480]} />
		</Svg>
	</Cena>
);

// 10. Resolveram construir um carro do zero, sem nada da marca antiga.
const CenaDoZeroV2: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B58C5A" />
			<Prancheta x={540} y={1240} esboco />
		</Svg>
		<Svg>
			<Pessoa x={820} y={1230} s={1.05} tipo="mae" expr="pensativo" {...EXEC_F} bracoE={[-84, -330]} bracoD={[60, -420]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 140,
				top: 420,
				transform: "rotate(-6deg)",
				border: `14px solid ${COR.navy}`,
				borderRadius: 18,
				padding: "6px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 118,
				letterSpacing: 5,
				color: COR.navy,
				background: "rgba(255,255,255,0.88)",
				whiteSpace: "nowrap",
			}}
		>
			DO ZERO
		</div>
	</Cena>
);

// 11. Batizado com um nome novo e a promessa de perfeição.
const CenaNomeNovoV2: React.FC = () => (
	<Cena fundo="#2E2E4A">
		<Svg>
			<rect width={W} height={H} fill="#2E2E4A" />
			{Array.from({length: 16}).map((_, i) => {
				const a = (i / 16) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1200} ${760 + Math.sin(a) * 1200} L ${540 + Math.cos(a + 0.12) * 1200} ${760 + Math.sin(a + 0.12) * 1200} Z`} fill="#3A3A5E" opacity={0.6} />;
			})}
		</Svg>
		{/* selo/crachá em branco, sem marca: só uma forma oval com brilho */}
		<svg width={560} height={560} viewBox="0 0 560 560" style={{position: "absolute", left: 260, top: 500}}>
			<circle cx={280} cy={280} r={260} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<circle cx={280} cy={280} r={200} fill="none" stroke={COR.amarelo} strokeWidth={10} strokeDasharray="18 14" />
			<path d="M 280 160 L 310 250 L 400 250 L 328 304 L 354 394 L 280 338 L 206 394 L 232 304 L 160 250 L 250 250 Z" fill={COR.amarelo} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		</svg>
		<Estrela x={110} y={560} s={70} />
		<Estrela x={930} y={620} s={60} />
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 1100,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 92,
				letterSpacing: 6,
				color: COR.amarelo,
				textTransform: "uppercase",
			}}
		>
			Perfeição
		</div>
	</Cena>
);

// 12. 6 anos depois, em 1989, o lançamento foi testado contra os próprios carros escolhidos como alvo.
const CenaTeste1989V2: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
			<g transform="translate(260 1080) scale(1.1)">
				<Carro w={320} cor={COR.turquesa} />
			</g>
			<g transform="translate(560 1100) scale(0.95)">
				<Carro w={300} cor={"#B8B8CC"} />
			</g>
			<g transform="translate(850 1100) scale(0.95)">
				<Carro w={300} cor={"#8A8FA8"} />
			</g>
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1230}
				s={1.0}
				tipo="pai"
				expr="neutro"
				{...EXEC_M}
				oculos
				bracoD={[80, -430]}
				bracoE={[-84, -260]}
				frente={
					<g transform="translate(80 -440)">
						<rect x={-50} y={-70} width={100} height={130} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
						<rect x={-34} y={-50} width={68} height={10} fill={COR.coral} />
						<rect x={-34} y={-24} width={68} height={6} fill="#C8C8D8" />
						<rect x={-34} y={-4} width={68} height={6} fill="#C8C8D8" />
					</g>
				}
			/>
		</Svg>
		<Etq x={60} y={420} texto="1989" cor={COR.amarelo} rot={-3} fonte={86} />
	</Cena>
);

// 13. E venceu em cada categoria avaliada.
const CenaVencedorV2: React.FC = () => (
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
		<Cartao x={150} y={440} w={780} topo="RESULTADO" num="1º LUGAR" base="EM CADA CATEGORIA" numFonte={128} baseFonte={42} />
		<Estrela x={90} y={700} s={80} />
		<Estrela x={940} y={760} s={70} />
	</Cena>
);

// ---------- montagem ----------

const gancho = QUADROS_BARBIE[0].Cena;
const CenaCtaV2: React.FC = () => null;

export const BASE_TOYOTALEXUS_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: gancho},
	{n: 2, tempo: "2,6 s", titulo: "Espelhos", texto: "Uma montadora de carros baratos decidiu vencer os próprios espelhos que escolheu copiar.", Cena: com({antes: "Decidiu vencer os próprios ", destaque: "espelhos"}, CenaEspelhosV2)},
	{n: 3, tempo: "7,2 s", titulo: "EUA, 1980", texto: "Início dos anos 1980, nos EUA.", Cena: com({antes: "Início dos anos ", destaque: "1980"}, CenaEstadosUnidosV2)},
	{n: 4, tempo: "9,8 s", titulo: "Econômico", texto: "Vendia cada vez mais, mas carregava a imagem de carro pequeno e econômico.", Cena: com({antes: "A imagem de carro pequeno e ", destaque: "econômico"}, CenaEconomicoV2)},
	{n: 5, tempo: "14,6 s", titulo: "Impossível", texto: "Entrar no luxo, contra marcas alemãs consagradas, parecia impossível.", Cena: com({antes: "Parecia ", destaque: "impossível"}, CenaImpossivelV2)},
	{n: 6, tempo: "18,2 s", titulo: "Desmontagem", texto: "A equipe comprou os rivais mais admirados e desmontou cada um peça por peça.", Cena: com({antes: "Desmontou cada um ", destaque: "peça por peça"}, CenaDesmontagemV2)},
	{n: 7, tempo: "23 s", titulo: "Califórnia", texto: "Depois, alugou uma casa num bairro badalado da Califórnia e viveu lá como os ricos que queria conquistar.", Cena: com({antes: "Num bairro badalado da ", destaque: "Califórnia"}, CenaLagunaCasaV2)},
	{n: 8, tempo: "30 s", titulo: "Golfe e compras", texto: "Shoppings de luxo, clubes de golfe.", Cena: com({antes: "Shoppings de luxo, clubes de ", destaque: "golfe"}, CenaGolfeShoppingV2)},
	{n: 9, tempo: "32,2 s", titulo: "A virada", texto: "Descobriram algo que mudou tudo: para aquele público, a imagem pesava mais que o motor.", Cena: com({antes: "A imagem pesava mais que o ", destaque: "motor"}, CenaVirada)},
	{n: 10, tempo: "37,4 s", titulo: "Do zero", texto: "Resolveram construir um carro do zero, sem nada da marca antiga.", Cena: com({antes: "Construir um carro ", destaque: "do zero"}, CenaDoZeroV2)},
	{n: 11, tempo: "41 s", titulo: "Perfeição", texto: "Batizado com um nome novo e a promessa de perfeição.", Cena: com({antes: "A promessa de ", destaque: "perfeição"}, CenaNomeNovoV2)},
	{n: 12, tempo: "44,6 s", titulo: "1989", texto: "6 anos depois, em 1989, o lançamento foi testado contra os próprios carros escolhidos como alvo.", Cena: com({antes: "6 anos depois, em ", destaque: "1989"}, CenaTeste1989V2)},
	{n: 13, tempo: "50,8 s", titulo: "Venceu", texto: "E venceu em cada categoria avaliada.", Cena: com({antes: "E ", destaque: "venceu"}, CenaVencedorV2)},
	{n: 14, tempo: "53 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaV2},
	{n: 15, tempo: "56 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (regra de 11/12/2026): a certa (Toyota) + 2 montadoras japonesas muito conhecidas no Brasil, de fama parecida.
// Alternância de letra: a entrada anterior (Coca-Cola) teve a correta em B; aqui fica em C.
export const OPCOES_TOYOTALEXUS: [string, string, string] = ["Honda", "Nissan", "Toyota"];
export const QUADROS_TOYOTALEXUS_V2: Quadro[] = comCtaOpcoes(BASE_TOYOTALEXUS_V2, OPCOES_TOYOTALEXUS, "direct");
