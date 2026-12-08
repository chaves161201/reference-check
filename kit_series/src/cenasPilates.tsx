import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, BandeiraEUA, Piso} from "./cenasHistoria";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Original | Pilates (história 122). Um quadro por frase do roteiro.

const PILATES = {camisaCor: "#3B6EA5", cabeloCor: "#2B1B17", peleCor: "#F2C6A0"} as const;
const FERIDO1 = {camisaCor: "#B8B8CC", cabeloCor: "#6B3F2A", peleCor: "#F2C6A0"} as const;
const FERIDO2 = {camisaCor: "#B8B8CC", cabeloCor: "#1E1410", peleCor: "#B97A56"} as const;

// ---------- fundos e objetos ----------

const FundoCampo: React.FC<{noite?: boolean}> = ({noite = false}) => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill={noite ? "#C9CFE6" : "#E4ECF7"} />
		{/* barracas */}
		<polygon points="60,820 260,470 460,820" fill="#B9A67A" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		<polygon points="215,820 260,640 305,820" fill="#8E7D56" stroke={COR.navy} strokeWidth={6} strokeLinejoin="round" />
		<polygon points="520,820 740,430 960,820" fill="#C7B488" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		<polygon points="695,820 740,610 785,820" fill="#8E7D56" stroke={COR.navy} strokeWidth={6} strokeLinejoin="round" />
		{/* cerca */}
		<rect x={0} y={820} width={W} height={H - 820} fill="#B89A6B" />
		<rect x={0} y={820} width={W} height={14} fill="#8E7448" />
		{[0, 1, 2, 3, 4, 5, 6].map((i) => (
			<rect key={i} x={20 + i * 170} y={690} width={16} height={190} fill="#5B4630" />
		))}
		<path d="M0 730 L1080 730 M0 780 L1080 780" stroke="#3A3A4A" strokeWidth={5} />
		{Array.from({length: 14}).map((_, i) => (
			<path key={i} d={`M${30 + i * 78} 722 l12 16 M${30 + i * 78} 738 l12 -16`} stroke="#3A3A4A" strokeWidth={4} />
		))}
	</svg>
);

const FundoEnfermaria: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#EFE9DC" />
		{Array.from({length: 9}).map((_, i) => (
			<rect key={i} x={i * 120 + 20} y={330} width={70} height={560} fill="#E4DCC8" />
		))}
		<rect x={0} y={880} width={W} height={H - 880} fill="#A8946C" />
		{Array.from({length: 6}).map((_, i) => (
			<rect key={i} x={0} y={960 + i * 110} width={W} height={4} fill="#94805A" />
		))}
	</svg>
);

// Maca simples: estrutura, colchão, cobertor e, opcionalmente, um paciente deitado (cabeça com atadura).
const Maca: React.FC<{x: number; y: number; w: number; paciente?: boolean; pele?: string; cabelo?: string}> = ({x, y, w, paciente = true, pele = "#F2C6A0", cabelo = "#6B3F2A"}) => (
	<svg width={w} height={w * 0.5} viewBox="0 0 500 250" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		<rect x={30} y={150} width={14} height={90} fill="#6E6E84" stroke={COR.navy} strokeWidth={5} />
		<rect x={456} y={150} width={14} height={90} fill="#6E6E84" stroke={COR.navy} strokeWidth={5} />
		<rect x={10} y={130} width={480} height={34} rx={14} fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} />
		{paciente && (
			<g>
				<ellipse cx={90} cy={104} rx={62} ry={28} fill="#fff" stroke={COR.navy} strokeWidth={6} />
				<circle cx={96} cy={78} r={46} fill={pele} stroke={COR.navy} strokeWidth={6} />
				<path d="M56 60 Q96 18 138 60 L138 66 L56 66 Z" fill={cabelo} />
				<rect x={52} y={58} width={90} height={18} fill="#fff" stroke={COR.navy} strokeWidth={4} />
				<circle cx={80} cy={96} r={5} fill={COR.navy} />
				<circle cx={112} cy={96} r={5} fill={COR.navy} />
				<path d="M82 112 Q96 106 110 112" stroke={COR.navy} strokeWidth={4} fill="none" strokeLinecap="round" />
				<path d="M150 120 Q260 70 480 112 L480 138 L150 138 Z" fill="#9BB7D4" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
			</g>
		)}
	</svg>
);

const Lampada: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<svg width={s} height={s * 1.3} viewBox="0 0 120 156" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		{[-50, -25, 0, 25, 50].map((a) => (
			<line
				key={a}
				x1={60 + Math.sin((a * Math.PI) / 90) * 62}
				y1={58 - Math.cos((a * Math.PI) / 90) * 62}
				x2={60 + Math.sin((a * Math.PI) / 90) * 92}
				y2={58 - Math.cos((a * Math.PI) / 90) * 92}
				stroke={COR.navy}
				strokeWidth={7}
				strokeLinecap="round"
			/>
		))}
		<circle cx={60} cy={62} r={44} fill={COR.amarelo} stroke={COR.navy} strokeWidth={7} />
		<rect x={42} y={102} width={36} height={30} rx={8} fill="#B8B8CC" stroke={COR.navy} strokeWidth={6} />
		<rect x={48} y={134} width={24} height={14} rx={6} fill="#8E8EA3" stroke={COR.navy} strokeWidth={5} />
	</svg>
);

// Aparelho improvisado sobre a maca: armação, molas e cordas.
const Aparelho: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
	<svg width={w} height={w * 0.75} viewBox="0 0 400 300" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		<rect x={20} y={10} width={360} height={20} rx={8} fill="#8E7448" stroke={COR.navy} strokeWidth={7} />
		<rect x={20} y={10} width={20} height={280} fill="#8E7448" stroke={COR.navy} strokeWidth={7} />
		<rect x={360} y={10} width={20} height={280} fill="#8E7448" stroke={COR.navy} strokeWidth={7} />
		{[110, 290].map((cx) => (
			<g key={cx}>
				<path
					d={`M${cx} 30 l-18 16 l36 16 l-36 16 l36 16 l-36 16 l36 16 l-18 12`}
					fill="none"
					stroke="#6E6E84"
					strokeWidth={9}
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
				<circle cx={cx} cy={206} r={30} fill="#C7B488" stroke={COR.navy} strokeWidth={7} />
			</g>
		))}
		<path d="M110 236 Q200 280 290 236" fill="none" stroke={COR.navy} strokeWidth={9} strokeLinecap="round" />
	</svg>
);

const Selo: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<svg width={s} height={s} viewBox="0 0 200 200" style={{position: "absolute", left: x, top: y}}>
		<circle cx={100} cy={100} r={92} fill={COR.turquesa} stroke={COR.navy} strokeWidth={10} />
		<path d="M52 104 L88 140 L150 62" fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

// ---------- quadros ----------

const CenaGancho: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
			<circle cx={540} cy={900} r={340} fill="#FFF0B8" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 40,
				right: 40,
				top: 420,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 210,
				lineHeight: 1,
				letterSpacing: 8,
				textTransform: "uppercase",
				color: COR.amarelo,
				WebkitTextStroke: `20px ${COR.navy}`,
				paintOrder: "stroke fill",
				textShadow: `0 10px 0 ${COR.navy}`,
			}}
		>
			Pilates
		</div>
		<Maca x={230} y={800} w={620} />
		<Estrela x={110} y={640} s={90} />
		<Estrela x={900} y={580} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPreso: React.FC = () => (
	<Palco fundo="#E4ECF7">
		<FundoCampo />
		<Pos x={540} pesY={1120} largura={420}>
			<Personagem tipo="cliente" expr="triste" largura={420} {...PILATES} />
		</Pos>
		{/* grades na frente */}
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			{Array.from({length: 9}).map((_, i) => (
				<rect key={i} x={50 + i * 120} y={420} width={22} height={760} fill="#4A4A5E" stroke={COR.navy} strokeWidth={4} />
			))}
			<rect x={30} y={420} width={1030} height={22} fill="#4A4A5E" stroke={COR.navy} strokeWidth={4} />
			<rect x={30} y={1160} width={1030} height={22} fill="#4A4A5E" stroke={COR.navy} strokeWidth={4} />
		</svg>
		<Cartao x={70} y={470} w={270} topo="EM" num="1914" base="PRESO" numFonte={110} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFeridos: React.FC = () => (
	<Palco fundo="#EFE9DC">
		<FundoEnfermaria />
		<Maca x={40} y={900} w={520} pele="#F2C6A0" cabelo="#6B3F2A" />
		<Maca x={540} y={900} w={520} pele="#B97A56" cabelo="#1E1410" />
		<Pos x={540} pesY={880} largura={330}>
			<Personagem tipo="cliente" expr="triste" largura={330} {...PILATES} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaImobilidade: React.FC = () => (
	<Palco fundo="#EFE9DC">
		<FundoEnfermaria />
		<Maca x={420} y={960} w={600} />
		<Pos x={250} pesY={1180} largura={400}>
			<Personagem tipo="cliente" expr="pensando" largura={400} {...PILATES} />
		</Pos>
		<Etq x={170} y={410} texto="Imobilidade" cor={COR.coral} rot={-4} fonte={100} />
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<circle cx={720} cy={720} r={110} fill="none" stroke={COR.navy} strokeWidth={16} />
			<line x1={642} y1={642} x2={798} y2={798} stroke={COR.navy} strokeWidth={16} strokeLinecap="round" />
		</svg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAlgoDiferente: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFD9A0" />
			<Piso y={1190} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Pos x={540} pesY={1235} largura={470}>
			<Personagem tipo="cliente" expr="surpreso" bracoAlto largura={470} {...PILATES} />
		</Pos>
		<Lampada x={690} y={400} s={170} />
		<Estrela x={120} y={540} s={90} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaExercicio: React.FC = () => (
	<Palco fundo="#EFE9DC">
		<FundoEnfermaria />
		<Pos x={770} pesY={1130} largura={340}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={340} {...FERIDO1} />
		</Pos>
		{/* maca na frente do paciente (esconde as pernas) */}
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<rect x={150} y={1000} width={760} height={120} rx={22} fill="#9BB7D4" stroke={COR.navy} strokeWidth={8} />
			<rect x={120} y={1100} width={820} height={40} rx={16} fill="#B8B8CC" stroke={COR.navy} strokeWidth={8} />
			<rect x={170} y={1130} width={16} height={90} fill="#6E6E84" stroke={COR.navy} strokeWidth={5} />
			<rect x={874} y={1130} width={16} height={90} fill="#6E6E84" stroke={COR.navy} strokeWidth={5} />
		</svg>
		<Etq x={90} y={440} texto="Pernas paradas" cor="#fff" rot={-3} fonte={48} />
		<Etq x={90} y={560} texto="Braços treinando" cor={COR.amarelo} rot={3} fonte={48} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAparelho: React.FC = () => (
	<Palco fundo="#EFE9DC">
		<FundoEnfermaria />
		<Aparelho x={170} y={520} w={740} />
		<Maca x={230} y={880} w={620} />
		<Etq x={170} y={430} texto="Feito com o que tinha" cor={COR.amarelo} rot={-2} fonte={60} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFuncionou: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#BFE6F2" />
			<Piso y={1190} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		{[
			{x: 220, l: 340, c: FERIDO1, e: false},
			{x: 540, l: 380, c: PILATES, e: true},
			{x: 860, l: 340, c: FERIDO2, e: false},
		].map((a, i) => (
			<Pos key={i} x={a.x} pesY={1235} largura={a.l}>
				<Personagem tipo="cliente" expr="feliz" bracoAlto espelhar={a.e} largura={a.l} {...a.c} camisaCor={i === 1 ? "#3B6EA5" : "#2E8B57"} />
			</Pos>
		))}
		<Selo x={420} y={420} s={240} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaEstudio: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<rect x={0} y={420} width={W} height={560} fill="#BFD4F0" />
			{[40, 170, 780, 910].map((x, i) => (
				<rect key={x} x={x} y={500 + (i % 2) * 70} width={110} height={480 - (i % 2) * 70} fill="#A9C2E8" />
			))}
			<rect x={0} y={980} width={W} height={H - 980} fill="#8E93A8" />
			{/* prédio do estúdio */}
			<rect x={290} y={520} width={500} height={460} rx={10} fill="#FFE9C7" stroke={COR.navy} strokeWidth={8} />
			<rect x={330} y={800} width={180} height={180} fill="#BFE6F2" stroke={COR.navy} strokeWidth={7} />
			<rect x={560} y={800} width={190} height={180} fill="#8A6B4A" stroke={COR.navy} strokeWidth={7} />
			<rect x={330} y={560} width={420} height={100} rx={10} fill={COR.navy} />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 330,
				width: 420,
				top: 575,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 62,
				letterSpacing: 4,
				lineHeight: 1.05,
				color: COR.amarelo,
				textTransform: "uppercase",
			}}
		>
			Studio Pilates
		</div>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<BandeiraEUA x={770} y={410} w={200} />
		</svg>
		<Cartao x={60} y={430} w={250} topo="EM" num="1926" base="NOVA YORK" numFonte={100} baseFonte={34} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPublico: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#FFD9A0" />
			<Piso y={1190} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		{[
			{x: 220, l: 340, cam: "#E27D9A", cab: "#6B3F2A", pele: "#F2C6A0", e: false, t: "Bailarinos"},
			{x: 540, l: 380, cam: "#2E8B57", cab: "#1E1410", pele: "#B97A56", e: true, t: "Atletas"},
			{x: 860, l: 340, cam: "#7B5EA7", cab: "#2B1B17", pele: "#F2C6A0", e: false, t: "Atores"},
		].map((a, i) => (
			<React.Fragment key={i}>
				<Pos x={a.x} pesY={1235} largura={a.l}>
					<Personagem tipo="cliente" expr="feliz" espelhar={a.e} largura={a.l} camisaCor={a.cam} cabeloCor={a.cab} peleCor={a.pele} />
				</Pos>
				<Etq x={a.x - 130} y={560 + (i % 2) * 70} texto={a.t} cor={i === 1 ? COR.amarelo : "#fff"} rot={i === 0 ? -3 : i === 1 ? 2 : -2} fonte={48} />
			</React.Fragment>
		))}
		<Estrela x={110} y={430} s={80} />
		<Estrela x={900} y={440} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFecho: React.FC = () => (
	<Palco fundo="#E4ECF7">
		<FundoCampo />
		<Maca x={470} y={860} w={560} />
		<Aparelho x={470} y={500} w={560} />
		<Pos x={260} pesY={1180} largura={420}>
			<Personagem tipo="cliente" expr="feliz" largura={420} {...PILATES} />
		</Pos>
		<Estrela x={110} y={470} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor="#3B6EA5" />;
const CenaCard: React.FC = () => <CardOriginal nome="Pilates" fonte={230} />;

export const QUADROS_PILATES: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Você vai se surpreender como o Pilates nasceu num campo de prisioneiros de guerra.", Cena: com({antes: "Como o ", destaque: "Pilates", depois: " nasceu num campo de prisioneiros"}, CenaGancho)},
	{n: 2, tempo: "6 s", titulo: "Preso em 1914", texto: "Em 1914, Joseph Pilates, boxeador alemão na Inglaterra, foi preso na guerra só por ser alemão.", Cena: com({antes: "Preso só por ser ", destaque: "alemão"}, CenaPreso)},
	{n: 3, tempo: "12 s", titulo: "Os feridos", texto: "No campo, ele via feridos amputados, sem assistência, deitados o tempo todo nas macas.", Cena: com({antes: "Feridos ", destaque: "deitados", depois: " o tempo todo"}, CenaFeridos)},
	{n: 4, tempo: "18 s", titulo: "A imobilidade", texto: "Para ele, o que atrapalhava a recuperação era a imobilidade.", Cena: com({antes: "O problema era a ", destaque: "imobilidade"}, CenaImobilidade)},
	{n: 5, tempo: "22 s", titulo: "A ideia", texto: "Ele fez algo diferente.", Cena: com({antes: "Ele fez algo ", destaque: "diferente"}, CenaAlgoDiferente)},
	{n: 6, tempo: "24 s", titulo: "Exercícios", texto: "Usando o que sabia de medicina, improvisou exercícios: quem não mexia as pernas treinava os braços.", Cena: com({antes: "Quem não mexia as pernas treinava os ", destaque: "braços"}, CenaExercicio)},
	{n: 7, tempo: "30 s", titulo: "Aparelhos", texto: "Com materiais do próprio campo, montou aparelhos que treinavam os músculos no espaço de uma maca.", Cena: com({antes: "Aparelhos feitos com ", destaque: "materiais do campo"}, CenaAparelho)},
	{n: 8, tempo: "36 s", titulo: "Funcionou", texto: "Funcionou: os prisioneiros se recuperaram bem, mesmo sem assistência médica.", Cena: com({antes: "Os prisioneiros se ", destaque: "recuperaram bem"}, CenaFuncionou)},
	{n: 9, tempo: "41 s", titulo: "1926", texto: "Em 1926, ele abriu o Studio Pilates, em Nova York.", Cena: com({antes: "Em ", destaque: "1926", depois: ", o Studio Pilates"}, CenaEstudio)},
	{n: 10, tempo: "46 s", titulo: "O mundo", texto: "Vieram bailarinos, atletas e atores, e o método se espalhou pelo mundo.", Cena: com({antes: "Bailarinos, atletas e ", destaque: "atores"}, CenaPublico)},
	{n: 11, tempo: "51 s", titulo: "O fecho", texto: "E tudo começou numa maca de um campo de prisioneiros.", Cena: com({antes: "Tudo começou numa ", destaque: "maca"}, CenaFecho)},
	{n: 12, tempo: "53 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 13, tempo: "57,5 s", titulo: "Card final", texto: "Pilates, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
