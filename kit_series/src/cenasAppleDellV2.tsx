import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import {Cena, Nuvem, PELE, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 141 (Steve Jobs / Apple / Michael Dell). Parte 1 (modelo novo, 12/12/2026):
// hook direto na aposta (etiqueta na tela, não falada), categoria escondida (nunca "computador",
// "tecnologia", "iMac", "iPod", "iTunes", "iPhone"), nada identificável em tela, SEM as 3 opções
// no Instagram. Nunca revela Apple, Dell, Steve Jobs nem Michael Dell na Parte 1.

const N = COR.navy;
const SW = 6;

export const EMPRESARIO = {pele: "#E0B088", cabelo: "#8C8C8C", roupa: "#14142B", detalhe: COR.coral};
export const FUNDADOR = {pele: PELE, cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"};
export const JORNALISTA = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: COR.turquesa, detalhe: "#fff"};

// Prédio genérico da empresa rival (sem nome nem logo). As rachaduras somem quando `bem` é true.
export const PredioRival: React.FC<{x: number; y: number; w?: number; h?: number; bem?: boolean}> = ({x, y, w = 280, h = 560, bem = false}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={0} y={-h} width={w} height={h} fill={bem ? "#2F8F83" : "#8A93AE"} stroke={N} strokeWidth={SW} />
		{Array.from({length: 4}).map((_, r) =>
			Array.from({length: 3}).map((__, k) => <rect key={`${r}${k}`} x={22 + k * (w / 3.3)} y={-h + 36 + r * (h / 4.6)} width={w / 3.3 - 18} height={h / 4.6 - 22} fill={bem ? "#DFF3EF" : "#E8F4FF"} />),
		)}
		{!bem && (
			<>
				<path d={`M ${w * 0.2} ${-h * 0.7} L ${w * 0.35} ${-h * 0.3} L ${w * 0.15} ${-h * 0.15}`} stroke={N} strokeWidth={4} fill="none" />
				<path d={`M ${w * 0.7} ${-h * 0.5} L ${w * 0.6} ${-h * 0.2}`} stroke={N} strokeWidth={4} fill="none" />
			</>
		)}
	</g>
);

// Cartão de "produto" genérico (nunca um ícone de telefone, tocador de música ou computador específico).
export const Componente: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#fff"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-70} y={-90} width={140} height={180} rx={24} fill={cor} stroke={N} strokeWidth={SW} />
		<circle cx={0} cy={0} r={26} fill={COR.turquesa} stroke={N} strokeWidth={4} />
	</g>
);

// Bola de cristal com rachadura (previsão que deu errado).
const BolaCristal: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={0} cy={60} rx={90} ry={22} fill="#C9A96E" stroke={N} strokeWidth={SW} />
		<circle cx={0} cy={-20} r={120} fill="#E4E7F7" stroke={N} strokeWidth={SW} opacity={0.9} />
		<path d="M -60 -90 L -10 -10 L -40 40" stroke="#fff" strokeWidth={6} fill="none" opacity={0.8} />
		<path d="M -36 -70 L 30 10 L 70 70" stroke={COR.coral} strokeWidth={6} fill="none" />
	</g>
);

// ---------- cenas ----------

// 1. Um empresário decretou a morte da empresa rival. (hook)
const CenaHookBase: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<PredioRival x={660} y={1180} />
			<Pessoa x={300} y={1300} s={1.05} tipo="pai" expr="bravo" {...EMPRESARIO} oculos bracoD={[110, -420]} bracoE={[-90, -260]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 640,
				top: 560,
				transform: "rotate(-9deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "6px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 90,
				letterSpacing: 4,
				color: COR.coral,
				background: "rgba(255,246,227,0.92)",
			}}
		>
			ACABOU
		</div>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar as 2 empresas" cor={COR.amarelo} rot={-2} fonte={36} />}
	</Cena>
);
export const CenaHook: React.FC = () => <CenaHookBase />;
export const CenaHookCapa: React.FC = () => <CenaHookBase hook={false} />;

// 2. Disse que, se fosse o dono dela, fecharia tudo.
const CenaFecharTudo: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<PredioRival x={660} y={1180} />
			<rect x={700} y={900} width={200} height={60} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 660,
				top: 900,
				width: 200,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 42,
				color: COR.coral,
				letterSpacing: 2,
			}}
		>
			FECHADO
		</div>
		<Etq x={70} y={430} texto="fecharia tudo" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 3. Era 1996, e a rival vivia mal das pernas.
const CenaAno1996: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9C8560" />
		</Svg>
		<Svg>
			<PredioRival x={660} y={1180} />
			<path d="M 250 1000 L 400 1080 L 550 950 L 700 1100" fill="none" stroke={COR.coral} strokeWidth={10} strokeLinecap="round" />
			<path d="M 650 1050 L 700 1100 L 650 1130 Z" fill={COR.coral} />
		</Svg>
		<Etq x={70} y={430} texto="1996" cor={COR.amarelo} rot={-3} fonte={90} />
	</Cena>
);

// 4. Ninguém apostava um centavo na volta por cima.
const CenaNinguemApostava: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			{[300, 540, 780].map((cx, i) => (
				<g key={i}>
					<circle cx={cx} cy={820} r={56} fill="#fff" stroke={N} strokeWidth={SW} />
					<text x={cx} y={845} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={56} fill={COR.coral}>
						¢
					</text>
				</g>
			))}
			<Pessoa x={540} y={1300} s={1.05} tipo="mae" expr="neutro" pele={JORNALISTA.pele} cabelo={JORNALISTA.cabelo} roupa={JORNALISTA.roupa} detalhe={JORNALISTA.detalhe} bracoD={[90, -300]} bracoE={[-90, -300]} />
		</Svg>
		<Etq x={70} y={430} texto="ninguém apostava" cor={COR.amarelo} rot={-2} fonte={50} />
	</Cena>
);

// 5. Um jornalista perguntou o que ele faria no lugar do concorrente.
const CenaEntrevista: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={340} y={1310} s={1.05} tipo="mae" expr="neutro" {...JORNALISTA} bracoD={[120, -480]} frente={<rect x={100} y={-500} width={18} height={140} fill="#333" />} />
			<circle cx={468} cy={960} r={30} fill="#333" />
			<Pessoa x={760} y={1310} s={1.1} tipo="pai" expr="bravo" {...EMPRESARIO} oculos bracoD={[90, -420]} bracoE={[-90, -420]} />
		</Svg>
		<Etq x={70} y={430} texto="um jornalista perguntou" cor={COR.amarelo} rot={-2} fonte={42} />
	</Cena>
);

// 6. A resposta foi direta: eu fecharia a empresa e devolveria o dinheiro para os acionistas.
const CenaRespostaDireta: React.FC = () => (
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
				fontSize: 54,
				lineHeight: 1.25,
				color: COR.navy,
				textAlign: "center",
			}}
		>
			"Eu fecharia a empresa e devolveria o dinheiro para os acionistas."
		</div>
	</Cena>
);

// 7. A declaração correu o mundo.
const CenaCorreuMundo: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 16}).map((_, i) => (
				<circle key={i} cx={(i * 191) % W} cy={420 + ((i * 157) % 600)} r={3} fill="#fff" opacity={0.55} />
			))}
		</Svg>
		<Svg>
			<circle cx={540} cy={900} r={260} fill="#2A2F45" stroke={N} strokeWidth={SW} />
			<path d="M 340 760 Q 540 680 740 760 Q 620 900 740 1040 Q 540 1120 340 1040 Q 460 900 340 760 Z" fill="#3A4060" />
		</Svg>
		<Nuvem cx={240} cy={560} rx={150} ry={90} />
		<Nuvem cx={840} cy={560} rx={150} ry={90} />
		<text x={240} y={590} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={70} fill={COR.coral}>
			!
		</text>
		<text x={840} y={590} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={70} fill={COR.coral}>
			!
		</text>
	</Cena>
);

// 8. Jornais e sites repetiram a frase por semanas.
const CenaJornaisRepetem: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			{[[-10, 820, 0.95], [8, 920, 1.05], [-6, 1020, 1]].map(([rot, y, s], i) => (
				<g key={i} transform={`translate(540 ${y}) rotate(${rot}) scale(${s})`}>
					<rect x={-300} y={-70} width={600} height={140} fill="#fff" stroke={N} strokeWidth={SW} />
					<line x1={-270} y1={-30} x2={270} y2={-30} stroke={N} strokeWidth={6} />
					<line x1={-270} y1={0} x2={150} y2={0} stroke="#B8B8CC" strokeWidth={5} />
					<line x1={-270} y1={30} x2={200} y2={30} stroke="#B8B8CC" strokeWidth={5} />
				</g>
			))}
		</Svg>
		<Etq x={70} y={430} texto="semanas" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 9. O que ele não sabia é que o fundador da rival negociava, em segredo, a própria volta.
const CenaSegredo: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={300} y={700} width={480} height={520} fill="#0C0E1A" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1180} s={1.0} tipo="pai" expr="pensativo" pele={FUNDADOR.pele} cabelo={FUNDADOR.cabelo} roupa="#0C0E1A" detalhe="#2A2F45" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 170,
				top: 560,
				transform: "rotate(-8deg)",
				border: `12px solid ${COR.turquesa}`,
				borderRadius: 16,
				padding: "6px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 86,
				letterSpacing: 6,
				color: COR.turquesa,
				background: "rgba(23,26,46,0.9)",
			}}
		>
			SEGREDO
		</div>
	</Cena>
);

// 10. Ele voltou e, nos anos seguintes, lançou uma linha de produtos que todo mundo queria ter.
const CenaLancaProdutos: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B58C5A" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1310} s={1.05} tipo="pai" expr="feliz" {...FUNDADOR} bracoD={[110, -520]} bracoE={[-90, -420]} />
			<Componente x={620} y={1060} s={0.9} cor="#fff" />
			<Componente x={770} y={1120} s={0.75} cor={COR.amarelo} />
			<Componente x={880} y={1020} s={0.6} cor={COR.turquesa} />
		</Svg>
		<Etq x={70} y={430} texto="todo mundo queria" cor={COR.amarelo} rot={-2} fonte={48} />
	</Cena>
);

// 11. A empresa saiu do buraco e disparou.
const CenaDisparou: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<ellipse cx={540} cy={1250} rx={320} ry={90} fill="#8A93AE" />
		</Svg>
		<Svg>
			<PredioRival x={660} y={1250} bem />
			<path d="M 540 1150 L 540 560" stroke={COR.coral} strokeWidth={14} strokeLinecap="round" markerEnd="url(#arrow)" />
			<path d="M 480 660 L 540 540 L 600 660 Z" fill={COR.coral} />
		</Svg>
		<Etq x={70} y={430} texto="disparou" cor={COR.amarelo} rot={-3} fonte={72} />
	</Cena>
);

// 12. Dez anos depois, ela já valia mais do que a rival.
const CenaValiaMais: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1250} width={W} height={H - 1250} fill="#B8A98C" />
		</Svg>
		<Svg>
			<rect x={320} y={850} width={160} height={400} fill="#8A93AE" stroke={N} strokeWidth={SW} />
			<rect x={600} y={650} width={160} height={600} fill={COR.turquesa} stroke={N} strokeWidth={SW} />
		</Svg>
		<Etq x={60} y={430} texto="10 anos depois" cor={COR.amarelo} rot={-2} fonte={52} />
	</Cena>
);

// 13. Foi quando ele mandou um comunicado para todos os funcionários.
const CenaComunicado: React.FC = () => (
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
		<Etq x={70} y={430} texto="comunicado" cor={COR.amarelo} rot={-3} fonte={58} />
	</Cena>
);

// 14. Parece que ele não é bom em prever o futuro: nossa empresa hoje vale mais do que a dele.
const CenaCitacaoFinal: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Svg>
			<BolaCristal x={540} y={620} s={0.85} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 110,
				top: 980,
				width: 860,
				boxSizing: "border-box",
				background: "#fff",
				border: `8px solid ${COR.navy}`,
				borderRadius: 34,
				padding: "24px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 44,
				lineHeight: 1.25,
				color: COR.navy,
				textAlign: "center",
			}}
		>
			"Parece que ele não é bom em prever o futuro: nossa empresa hoje vale mais do que a dele."
		</div>
	</Cena>
);

const CenaCtaDiretoAppleDell: React.FC = () => <CtaDireto tipo="fabricante" camisaCor={FUNDADOR.roupa} />;

export const BASE_APPLEDELL_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Um empresário decretou a morte da empresa rival.", Cena: com({antes: "Decretou a ", destaque: "morte"}, CenaHook)},
	{n: 2, tempo: "3 s", titulo: "Fecharia tudo", texto: "Disse que, se fosse o dono dela, fecharia tudo.", Cena: com({antes: "Disse que ", destaque: "fecharia tudo"}, CenaFecharTudo)},
	{n: 3, tempo: "6,3 s", titulo: "1996", texto: "Era 1996, e a rival vivia mal das pernas, com as vendas caindo mês após mês.", Cena: com({antes: "Era ", destaque: "1996"}, CenaAno1996)},
	{n: 4, tempo: "11 s", titulo: "Ninguém apostava", texto: "Ninguém apostava um centavo na volta por cima.", Cena: com({antes: "Ninguém apostava um ", destaque: "centavo"}, CenaNinguemApostava)},
	{n: 5, tempo: "13,8 s", titulo: "Jornalista", texto: "Um jornalista perguntou o que ele faria no lugar do concorrente.", Cena: com({antes: "Um ", destaque: "jornalista"}, CenaEntrevista)},
	{n: 6, tempo: "17,8 s", titulo: "A resposta", texto: "A resposta foi direta: eu fecharia a empresa e devolveria o dinheiro para os acionistas.", Cena: com({antes: "O dinheiro para os ", destaque: "acionistas"}, CenaRespostaDireta)},
	{n: 7, tempo: "24,1 s", titulo: "Correu o mundo", texto: "A declaração correu o mundo.", Cena: com({antes: "Correu o ", destaque: "mundo"}, CenaCorreuMundo)},
	{n: 8, tempo: "26,5 s", titulo: "Semanas", texto: "Jornais e sites repetiram a frase por semanas.", Cena: com({antes: "Repetiram a frase por ", destaque: "semanas"}, CenaJornaisRepetem)},
	{n: 9, tempo: "29,1 s", titulo: "Segredo", texto: "O que ele não sabia é que o fundador da rival negociava, em segredo, a própria volta.", Cena: com({antes: "Negociava, em ", destaque: "segredo"}, CenaSegredo)},
	{n: 10, tempo: "34,4 s", titulo: "Nem uma palavra", texto: "Nem uma palavra vazou para fora.", Cena: com({antes: "Nem uma palavra ", destaque: "vazou"}, CenaSegredo)},
	{n: 11, tempo: "36,2 s", titulo: "Lança produtos", texto: "Ele voltou e, nos anos seguintes, lançou uma linha de produtos que todo mundo queria ter.", Cena: com({antes: "Todo mundo ", destaque: "queria ter"}, CenaLancaProdutos)},
	{n: 12, tempo: "41,5 s", titulo: "Disparou", texto: "A empresa saiu do buraco e disparou.", Cena: com({antes: "Saiu do buraco e ", destaque: "disparou"}, CenaDisparou)},
	{n: 13, tempo: "44 s", titulo: "Valia mais", texto: "Dez anos depois, ela já valia mais do que a rival.", Cena: com({antes: "Ela já ", destaque: "valia mais"}, CenaValiaMais)},
	{n: 14, tempo: "47 s", titulo: "Comunicado", texto: "Foi quando ele mandou um comunicado para todos os funcionários.", Cena: com({antes: "Ele mandou um ", destaque: "comunicado"}, CenaComunicado)},
	{n: 15, tempo: "49,9 s", titulo: "Citação final", texto: "Parece que ele não é bom em prever o futuro: nossa empresa hoje vale mais do que a dele.", Cena: com({antes: "Não é bom em prever o ", destaque: "futuro"}, CenaCitacaoFinal)},
	{n: 16, tempo: "53,6 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoAppleDell},
	{n: 17, tempo: "56,4 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para o TikTok nesta história: regra de 12/12/2026 tirou as opções do Instagram).
// A pergunta do CTA é sobre a empresa que quase fechou e voltou por cima (a "rival" da narração) - a Apple.
// Mesmo setor (gigantes de tecnologia conhecidas, também com altos e baixos famosos), certa misturada com 2 parecidas.
// Posição da certa alternada da entrada anterior (Sadia, "B"): aqui "C".
export const OPCOES_APPLEDELL_V2: [string, string, string] = ["Microsoft", "IBM", "Apple"];
