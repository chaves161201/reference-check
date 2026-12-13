import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, comCtaOpcoes, Aviao} from "./cenasKit";
import {QUADROS_BARBIE} from "./cenasBarbie";
import {Cena, Nuvem, PELE, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 100 (Howard Schultz / Starbucks / Hammarplast). Versão 2 (12/12/2026): história com tensão
// e ilustração específica por cena. Nunca mostrar o nome da empresa, do produto, da fabricante anterior nem do
// gerente em nenhum frame (a cena das 3 opções, etapa 4A, é a única exceção).

const N = COR.navy;
const SW = 6;

export const GERENTE = {pele: PELE, cabelo: "#2B1B17", roupa: "#2F3E55", detalhe: COR.amarelo};
export const DONO = {pele: "#C98F63", cabelo: "#6B4226", roupa: "#8A5A3C", detalhe: "#F2A33A"};
export const ESPOSA = {pele: PELE, cabelo: "#4A2F1C", roupa: "#9C7CD1", detalhe: "#fff"};

// Cafeteira manual (pour-over): carafe de vidro com coleira de madeira e cone filtro, sem marca nem texto.
export const Percolador: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -40 0 L -40 -40 Q -40 -70 -10 -74 L -10 -140 L 10 -140 L 10 -74 Q 40 -70 40 -40 L 40 0 Z" fill="#DCEFF7" stroke={N} strokeWidth={SW - 1} strokeLinejoin="round" />
		<rect x={-14} y={-150} width={28} height={16} rx={4} fill="#8A5A3C" stroke={N} strokeWidth={4} />
		<path d="M -22 -150 L 0 -186 L 22 -150 Z" fill="#6E4527" stroke={N} strokeWidth={4} strokeLinejoin="round" />
		<ellipse cx={0} cy={-18} rx={26} ry={10} fill="#5A3A24" opacity={0.75} />
	</g>
);

// Saco de estopa (formato de embalagem, não de rosto): corpo cilíndrico, topo amarrado com corda,
// trama diagonal de tecido e grãos derramados ao LADO do saco (nunca no meio, para não virar "rosto").
export const SacoCafe: React.FC<{x: number; y: number; s?: number; pais: string; rot?: number}> = ({x, y, s = 1, pais, rot = 0}) => {
	const cid = `sacoclip-${pais.replace(/[^a-z0-9]/gi, "")}`;
	return (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-58} y={-96} width={116} height={166} rx={26} fill="#C9A66B" stroke={N} strokeWidth={SW - 1} />
		<path d="M -22 -96 Q 0 -138 22 -96 Z" fill="#C9A66B" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<ellipse cx={0} cy={-96} rx={24} ry={9} fill="none" stroke={N} strokeWidth={5} />
		<g stroke="#A8824E" strokeWidth={2.5} opacity={0.55} clipPath={`url(#${cid})`}>
			<clipPath id={cid}>
				<rect x={-58} y={-96} width={116} height={166} rx={26} />
			</clipPath>
			{[-140, -100, -60, -20, 20, 60, 100, 140].map((o, i) => (
				<line key={i} x1={o - 60} y1={-100} x2={o + 60} y2={80} />
			))}
		</g>
		<g transform="translate(78 24)">
			<ellipse cx={0} cy={0} rx={10} ry={7} fill="#5A3A24" />
			<ellipse cx={18} cy={10} rx={10} ry={7} fill="#5A3A24" />
			<ellipse cx={-6} cy={16} rx={10} ry={7} fill="#5A3A24" />
		</g>
		<g transform="translate(0 100) rotate(-4)">
			<rect x={-70} y={-24} width={140} height={48} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
			<text x={0} y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill={N}>
				{pais}
			</text>
		</g>
	</g>
	);
};

// Xícara com vapor, para o café "preparado à mão".
export const XicaraVapor: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -46 0 L 46 0 L 36 50 Q 30 66 0 66 Q -30 66 -36 50 Z" fill="#fff" stroke={N} strokeWidth={SW - 1} strokeLinejoin="round" />
		<ellipse cx={0} cy={0} rx={46} ry={14} fill="#5A3A24" stroke={N} strokeWidth={SW - 1} />
		<path d="M 40 10 Q 70 14 68 36 Q 66 54 42 50" fill="none" stroke={N} strokeWidth={8} />
		<path d="M -14 -24 Q -24 -50 -8 -70 M 14 -24 Q 4 -50 20 -70" fill="none" stroke="#C9C9D6" strokeWidth={7} strokeLinecap="round" />
	</g>
);

// Balança de dois pratos: metáfora do risco (emprego estável x rede desconhecida).
const Balanca: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-8} y={-230} width={16} height={230} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<ellipse cx={0} cy={6} rx={60} ry={16} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<line x1={-220} y1={-200} x2={220} y2={-200} stroke={N} strokeWidth={10} />
		<line x1={-200} y1={-200} x2={-200} y2={-90} stroke={N} strokeWidth={5} />
		<line x1={200} y1={-200} x2={200} y2={-90} stroke={N} strokeWidth={5} />
		<path d="M -270 -90 Q -200 -40 -130 -90 Z" fill="#3B8FD9" stroke={N} strokeWidth={SW - 1} strokeLinejoin="round" />
		<path d="M 130 -90 Q 200 -150 270 -90 Z" fill="#E8553D" stroke={N} strokeWidth={SW - 1} strokeLinejoin="round" />
	</g>
);

const FundoEscritorioKitchen: React.FC = () => (
	<Svg>
		<rect width={W} height={H} fill="#E4E7F7" />
		<rect x={0} y={1000} width={W} height={H - 1000} fill="#B8A98C" />
		<rect x={0} y={994} width={W} height={10} fill={N} />
		{/* estante com utensílios de cozinha (panelas, cafeteiras) */}
		<rect x={40} y={480} width={300} height={440} fill="#D6DAF0" stroke={N} strokeWidth={SW} />
		{[0, 1, 2].map((i) => <line key={i} x1={40} y1={620 + i * 100} x2={340} y2={620 + i * 100} stroke="#9AA3C7" strokeWidth={4} />)}
		{[560, 660, 760].map((yy, i) => <circle key={i} cx={100 + i * 90} cy={yy} r={30} fill="#9AA3C7" stroke={N} strokeWidth={4} />)}
		{/* mesa de escritório */}
		<rect x={400} y={960} width={640} height={60} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<rect x={700} y={880} width={200} height={90} rx={8} fill="#FFF6E3" stroke={N} strokeWidth={5} />
	</Svg>
);

// ---------- cenas ----------

// 2. Uma rede de só 4 lojas comprava mais cafeteiras do que uma gigante do varejo americano.
export const CenaContraste: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1130} width={W} height={H - 1130} fill="#9AA3C7" />
			<rect x={0} y={1124} width={W} height={10} fill={N} />
			{/* loja pequena, 4 lojas */}
			<rect x={70} y={860} width={290} height={270} fill="#FFE9C7" stroke={N} strokeWidth={SW + 2} />
			<path d="M 50 870 L 215 760 L 380 870 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={170} y={1010} width={90} height={120} fill="#6E4527" stroke={N} strokeWidth={5} />
			{/* gigante do varejo: prédio alto de muitos andares */}
			<rect x={640} y={420} width={360} height={710} fill="#B9C4D6" stroke={N} strokeWidth={SW + 2} />
			{Array.from({length: 5}).map((_, r) =>
				Array.from({length: 3}).map((__, c) => <rect key={`${r}-${c}`} x={672 + c * 100} y={460 + r * 120} width={70} height={76} fill="#E8F4FF" stroke={N} strokeWidth={3} />),
			)}
		</Svg>
		<Svg>
			{/* pilha alta de cafeteiras na loja pequena */}
			{[0, 1, 2, 3, 4, 5].map((i) => <Percolador key={i} x={140 + (i % 3) * 70} y={850 - Math.floor(i / 3) * 95} s={0.5} />)}
			{/* pilha curta na gigante */}
			{[0, 1].map((i) => <Percolador key={i} x={760 + i * 70} y={1100} s={0.5} />)}
		</Svg>
		<Etq x={70} y={500} texto="4 lojas" cor={COR.amarelo} rot={-3} fonte={58} />
		<Etq x={600} y={340} texto="gigante do varejo" cor="#fff" rot={3} fonte={34} />
	</Cena>
);

// 3. Início dos anos 1980, um gerente de uma fabricante de utensílios de cozinha via aquele número.
export const CenaGerenteVe: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoEscritorioKitchen />
		<Svg>
			<Pessoa x={700} y={1190} s={1.05} tipo="pai" expr="pensativo" {...GERENTE} oculos bracoD={[160, -420]} bracoE={[-70, -260]} />
		</Svg>
		<Etq x={60} y={430} texto="início dos anos 1980" cor={COR.amarelo} rot={-3} fonte={46} />
	</Cena>
);

// 4. Não conseguia explicar aquilo.
export const CenaNaoExplica: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#B8A98C" />
			<rect x={0} y={1034} width={W} height={10} fill={N} />
			<rect x={300} y={880} width={480} height={160} rx={10} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
			<text x={540} y={980} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={74} fill={N}>
				? ? ?
			</text>
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="surpreso" {...GERENTE} oculos bracoD={[160, -420]} bracoE={[-160, -420]} />
			<Pontos de={[620, 700]} para={[720, 560]} />
			<Nuvem cx={850} cy={480} rx={190} ry={110} />
		</Svg>
		<text x={850} y={500} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={96} fill={COR.coral}>
			?
		</text>
	</Cena>
);

// 5. Deixar um cargo estável por uma rede desconhecida de só 4 lojas seria arriscado.
export const CenaRisco: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
			<Balanca x={540} y={1180} />
		</Svg>
		<Etq x={160} y={520} texto="emprego estável" cor="#fff" rot={-3} fonte={34} />
		<Etq x={660} y={470} texto="rede de 4 lojas" cor={COR.amarelo} rot={3} fonte={34} />
		<div
			style={{
				position: "absolute",
				left: 190,
				top: 760,
				transform: "rotate(-9deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "4px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 100,
				letterSpacing: 5,
				color: COR.coral,
				background: "rgba(255,246,227,0.9)",
			}}
		>
			ARRISCADO
		</div>
	</Cena>
);

// 6. Ainda assim, pegou um avião até Seattle para ver com os próprios olhos.
export const CenaVooSeattle: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{[[280, 620], [720, 500], [480, 860]].map(([cx, cy], i) => (
				<g key={i}>
					<ellipse cx={cx} cy={cy} rx={120} ry={46} fill="#fff" opacity={0.9} />
					<ellipse cx={cx - 70} cy={cy + 10} rx={80} ry={36} fill="#fff" opacity={0.9} />
					<ellipse cx={cx + 70} cy={cy + 6} rx={80} ry={36} fill="#fff" opacity={0.9} />
				</g>
			))}
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#6E8F6E" />
			<rect x={0} y={1274} width={W} height={10} fill={N} />
		</Svg>
		<Aviao x={420} y={940} />
		<Etq x={620} y={1120} texto="Seattle" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 7. Entrou na loja e parou.
export const CenaEntrouParou: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<rect x={220} y={520} width={640} height={700} rx={10} fill="#3B3F5C" stroke={N} strokeWidth={SW + 2} />
			<rect x={300} y={700} width={480} height={500} fill="#5A3A24" opacity={0.85} />
			<ellipse cx={540} cy={1180} rx={340} ry={40} fill="#1C2033" />
			<ellipse cx={540} cy={950} rx={260} ry={120} fill="#FFD36E" opacity={0.3} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.15} tipo="pai" expr="surpreso" {...GERENTE} oculos bracoD={[160, -420]} bracoE={[-160, -420]} />
		</Svg>
	</Cena>
);

// 8. Grãos do Quênia, da Etiópia, de Sumatra e da Costa Rica enchiam prateleiras de madeira envelhecida.
export const CenaGraosOrigem: React.FC = () => (
	<Cena fundo="#5A3A24">
		<Svg>
			<rect width={W} height={H} fill="#5A3A24" />
			{[560, 790, 1020].map((yy, i) => (
				<rect key={i} x={40} y={yy} width={1000} height={30} fill="#8A5A3C" stroke={N} strokeWidth={4} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B5B5C2" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<SacoCafe x={200} y={760} s={0.9} pais="QUÊNIA" rot={-4} />
			<SacoCafe x={500} y={740} s={0.9} pais="ETIÓPIA" rot={3} />
			<SacoCafe x={780} y={990} s={0.9} pais="SUMATRA" rot={-3} />
			<SacoCafe x={430} y={990} s={0.9} pais="COSTA RICA" rot={4} />
		</Svg>
	</Cena>
);

// 9. Perguntou por que compravam tantas cafeteiras.
export const CenaPergunta: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#B58C5A" />
			<rect x={0} y={1034} width={W} height={10} fill={N} />
			<rect x={420} y={900} width={320} height={120} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			{[0, 1, 2, 3].map((i) => <Percolador key={i} x={450 + i * 80} y={900} s={0.55} />)}
		</Svg>
		<Svg>
			<Pessoa x={250} y={1190} s={0.95} tipo="pai" expr="pensativo" {...GERENTE} oculos bracoD={[200, -420]} bracoE={[-70, -260]} />
			<Pessoa x={820} y={1190} s={0.95} tipo="pai" expr="neutro" {...DONO} bracoE={[-200, -420]} bracoD={[70, -260]} />
			<text x={530} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
				?
			</text>
		</Svg>
	</Cena>
);

// 10. O dono respondeu: os clientes queriam o melhor café, preparado à mão.
export const CenaRespostaDono: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Percolador x={420} y={1150} s={1.3} />
			<XicaraVapor x={700} y={1180} s={1.1} />
			<Pontos de={[480, 760]} para={[600, 620]} />
			<Nuvem cx={400} cy={520} rx={260} ry={130} />
		</Svg>
		<div style={{position: "absolute", left: 180, top: 460, width: 440, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 40, lineHeight: 1.2}}>
			"O MELHOR CAFÉ,
			<br />
			PREPARADO À MÃO"
		</div>
		<Svg>
			<Pessoa x={850} y={1190} s={1.0} tipo="pai" expr="feliz" {...DONO} bracoE={[-70, -260]} bracoD={[70, -260]} />
		</Svg>
	</Cena>
);

// 11. Naquela mesma noite, ligou para a esposa: ia pedir demissão.
export const CenaLigaEsposa: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={860} cy={480} r={70} fill="#E8E4D0" opacity={0.9} />
			{Array.from({length: 16}).map((_, i) => (
				<circle key={i} cx={(i * 131) % W} cy={(i * 277) % 900} r={3} fill="#fff" opacity={0.5} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1190}
				s={1.1}
				tipo="pai"
				expr="feliz"
				{...GERENTE}
				bracoD={[60, -520]}
				bracoE={[-160, -420]}
				frente={
					<g transform="translate(60 -520) rotate(20)">
						<rect x={-18} y={-50} width={36} height={76} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
					</g>
				}
			/>
			<Nuvem cx={300} cy={560} rx={210} ry={120} />
			<Pessoa x={300} y={700} s={0.55} tipo="mae" expr="surpreso" {...ESPOSA} bracoD={[70, -240]} bracoE={[-70, -240]} />
		</Svg>
	</Cena>
);

// 12. Ele se juntou à pequena rede de Seattle.
export const CenaJuntouRede: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={150} y={700} width={780} height={420} fill="#5A3A24" stroke={N} strokeWidth={SW + 2} />
			<path d="M 120 710 L 540 500 L 960 710 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={460} y={940} width={160} height={180} fill="#6E4527" stroke={N} strokeWidth={5} />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={370} y={1190} s={0.95} tipo="pai" expr="feliz" {...GERENTE} roupa={DONO.roupa} bracoD={[200, -420]} bracoE={[-70, -260]} />
			<Pessoa x={720} y={1190} s={0.95} tipo="pai" expr="feliz" {...DONO} bracoE={[-200, -420]} bracoD={[70, -260]} />
		</Svg>
		<Etq x={60} y={440} texto="pequena rede de Seattle" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 13. Em seu auge, a empresa chegou a ter 15 mil lojas em 43 países.
export const CenaAuge: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => {
				const a = (i / 16) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1100} ${760 + Math.sin(a) * 1100} L ${540 + Math.cos(a + 0.12) * 1100} ${760 + Math.sin(a + 0.12) * 1100} Z`} fill="#FFD36E" opacity={0.5} />;
			})}
		</Svg>
		<Cartao x={150} y={470} w={780} topo="NA ÉPOCA" num="15 MIL" base="LOJAS EM 43 PAÍSES" numFonte={130} baseFonte={42} />
		<Estrela x={90} y={470} s={90} />
		<Estrela x={930} y={540} s={80} />
	</Cena>
);

// 14. Hoje, são mais de 40 mil lojas.
export const CenaHoje: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
			{/* barras comparando a época (menor) com hoje (maior) */}
			<rect x={260} y={960} width={160} height={220} fill="#9AA3C7" stroke={N} strokeWidth={SW} />
			<rect x={560} y={760} width={220} height={420} fill={COR.turquesa} stroke={N} strokeWidth={SW} />
		</Svg>
		<Etq x={240} y={880} texto="na época" cor="#fff" rot={-3} fonte={48} />
		<Etq x={560} y={680} texto="hoje" cor={COR.amarelo} rot={3} fonte={56} />
		<Cartao x={60} y={420} w={520} topo="HOJE" num="+40 MIL" base="LOJAS" numFonte={110} baseFonte={40} />
	</Cena>
);

const CenaCtaV2: React.FC = () => null;

const gancho = QUADROS_BARBIE[0].Cena;

export const BASE_STARBUCKS: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: gancho},
	{n: 2, tempo: "2,2 s", titulo: "4 lojas x gigante", texto: "Uma rede de só 4 lojas comprava mais cafeteiras do que uma gigante do varejo americano.", Cena: com({antes: "Comprava mais cafeteiras do que uma ", destaque: "gigante do varejo"}, CenaContraste)},
	{n: 3, tempo: "7,9 s", titulo: "O gerente vê o número", texto: "Início dos anos 1980, um gerente de uma fabricante de utensílios de cozinha via aquele número.", Cena: com({antes: "Início dos anos ", destaque: "1980"}, CenaGerenteVe)},
	{n: 4, tempo: "13,6 s", titulo: "Não explica", texto: "Não conseguia explicar aquilo.", Cena: com({antes: "Não conseguia ", destaque: "explicar aquilo"}, CenaNaoExplica)},
	{n: 5, tempo: "15 s", titulo: "Risco", texto: "Deixar um cargo estável por uma rede desconhecida de só 4 lojas seria arriscado.", Cena: com({antes: "Seria ", destaque: "arriscado"}, CenaRisco)},
	{n: 6, tempo: "20 s", titulo: "Voo até Seattle", texto: "Ainda assim, pegou um avião até Seattle para ver com os próprios olhos.", Cena: com({antes: "Pegou um avião até ", destaque: "Seattle"}, CenaVooSeattle)},
	{n: 7, tempo: "24,8 s", titulo: "Entrou e parou", texto: "Entrou na loja e parou.", Cena: com({antes: "Entrou na loja e ", destaque: "parou"}, CenaEntrouParou)},
	{n: 8, tempo: "26,5 s", titulo: "Grãos de 4 origens", texto: "Grãos do Quênia, da Etiópia, de Sumatra e da Costa Rica enchiam prateleiras de madeira envelhecida.", Cena: com({antes: "Prateleiras com grãos de ", destaque: "quatro continentes"}, CenaGraosOrigem)},
	{n: 9, tempo: "32,4 s", titulo: "A pergunta", texto: "Perguntou por que compravam tantas cafeteiras.", Cena: com({antes: "Por que compravam ", destaque: "tantas cafeteiras"}, CenaPergunta)},
	{n: 10, tempo: "34,7 s", titulo: "A resposta do dono", texto: "O dono respondeu: os clientes queriam o melhor café, preparado à mão.", Cena: com({antes: "Queriam o melhor café, ", destaque: "preparado à mão"}, CenaRespostaDono)},
	{n: 11, tempo: "39,4 s", titulo: "Liga para a esposa", texto: "Naquela mesma noite, ligou para a esposa: ia pedir demissão.", Cena: com({antes: "Ligou para a esposa: ia ", destaque: "pedir demissão"}, CenaLigaEsposa)},
	{n: 12, tempo: "43 s", titulo: "Junta-se à rede", texto: "Ele se juntou à pequena rede de Seattle.", Cena: com({antes: "A pequena rede de ", destaque: "Seattle"}, CenaJuntouRede)},
	{n: 13, tempo: "45,8 s", titulo: "No auge", texto: "Em seu auge, a empresa chegou a ter 15 mil lojas em 43 países.", Cena: com({antes: "Chegou a ter ", destaque: "15 mil lojas em 43 países"}, CenaAuge)},
	{n: 14, tempo: "50,5 s", titulo: "Hoje", texto: "Hoje, são mais de 40 mil lojas.", Cena: com({antes: "Hoje, são mais de ", destaque: "40 mil lojas"}, CenaHoje)},
	{n: 15, tempo: "53,1 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaV2},
	{n: 16, tempo: "55,9 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (regra de 11/12/2026): a certa (Starbucks) + 2 cafeterias conhecidas no Brasil. A posição alterna em
// relação às últimas histórias (80 = A, 94 = B, 65 = C); aqui fica em A. Registro completo em REVISAO.md.
export const OPCOES_STARBUCKS: [string, string, string] = ["Starbucks", "McCafé", "Dunkin'"];
export const QUADROS_STARBUCKS_V2: Quadro[] = comCtaOpcoes(BASE_STARBUCKS, OPCOES_STARBUCKS, "direct");
