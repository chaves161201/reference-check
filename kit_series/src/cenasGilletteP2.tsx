import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Svg, Nuvem, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {GILLETTE, PAINTER, Rolha} from "./cenasGillette";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Gillette / King Camp Gillette (história 73). Mesmo padrão de qualidade da
// Parte 1: história com tensão, ilustração específica por cena com pessoasV2. Aqui o nome do
// protagonista, do amigo, da empresa e o produto (lâmina de barbear) PODEM aparecer.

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

// Ícone genérico de lâmina de barbear (dois sulcos num cabo), só aparece na Parte 2.
export const IconeLamina: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-110} y={-30} width={220} height={60} rx={10} fill="#fff" stroke={N} strokeWidth={8} />
		<line x1={-70} y1={-30} x2={-70} y2={30} stroke={N} strokeWidth={5} />
		<line x1={0} y1={-30} x2={0} y2={30} stroke={N} strokeWidth={5} />
		<line x1={70} y1={-30} x2={70} y2={30} stroke={N} strokeWidth={5} />
		<rect x={-26} y={30} width={52} height={130} rx={12} fill="#6E4527" stroke={N} strokeWidth={8} />
	</g>
);

// 1. Parte 2. Lembra do vendedor de rolhas que tinha medo do futuro?
export const CenaRecapGillette: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#2A2F45" />
		</Svg>
		<Svg>
			{[300, 400, 500].map((x, i) => (
				<Rolha key={i} x={x} y={1080} s={0.8} />
			))}
			<Pontos de={[760, 1000]} para={[760, 760]} />
			<Nuvem cx={740} cy={580} rx={240} ry={140} />
			<text x={740} y={610} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral}>
				?
			</text>
			<Pessoa x={600} y={1310} s={1.05} tipo="pai" expr="pensativo" {...GILLETTE} bracoE={[-70, -260]} bracoD={[60, -300]} />
		</Svg>
	</Cena>
);

// 2. Era King Camp Gillette, e o produto era a lâmina de barbear descartável.
const CenaRevelacaoGillette: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#E8C99A" />
			<rect x={0} y={1194} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1310} s={1.05} tipo="pai" expr="feliz" {...GILLETTE} bracoD={[110, -480]} bracoE={[-60, -260]} />
			<IconeLamina x={720} y={880} s={0.95} rot={-8} />
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 92, letterSpacing: 1, color: COR.amarelo, WebkitTextStroke: `10px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			King Camp
			<br />
			Gillette
		</div>
		<Etq x={580} y={1040} texto="lâmina descartável" cor="#fff" rot={-3} fonte={40} />
	</Cena>
);

// 3. O amigo que deu o conselho se chamava William Painter.
const CenaNomePainter: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#8DBFA0" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.1} tipo="pai" expr="feliz" {...PAINTER} chapeu="#2B1B17" bracoD={[100, -480]} bracoE={[-80, -260]} />
		</Svg>
		<Etq x={160} y={460} texto="William Painter" cor={COR.amarelo} rot={-3} fonte={58} />
	</Cena>
);

// 4. Ele disse: "Para ganhar dinheiro sem parar, crie algo que o freguês use e jogue fora."
const CenaCitacaoCompleta: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1} tipo="pai" expr="feliz" {...PAINTER} chapeu="#2B1B17" bracoD={[90, -460]} bracoE={[-70, -260]} />
			<Pessoa x={760} y={1310} s={1} tipo="pai" expr="pensativo" {...GILLETTE} bracoE={[-70, -260]} bracoD={[60, -260]} />
		</Svg>
		<Balao x={50} y={400} w={660}>
			"Crie algo que o freguês use e jogue fora"
		</Balao>
	</Cena>
);

// 5. Achou a ideia absurda, mas não conseguia esquecê-la.
const CenaAbsurda: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1320} s={1.3} tipo="pai" expr="surpreso" {...GILLETTE} bracoD={[100, -480]} bracoE={[-100, -300]} />
		</Svg>
		<div style={{position: "absolute", left: 100, top: 440, transform: "rotate(-6deg)", background: "#fff", border: `8px solid ${N}`, borderRadius: 24, padding: "10px 28px", fontFamily: FONTE, fontWeight: 700, fontSize: 80, color: COR.coral}}>
			ABSURDO?!
		</div>
	</Cena>
);

// 6. King usava uma navalha comum, que perdia o fio com facilidade e sempre pedia reparo.
const CenaNavalhaRevelada: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			<g transform="translate(540 740) rotate(-18)">
				<rect x={-16} y={-150} width={32} height={300} rx={8} fill="#fff" stroke={N} strokeWidth={SW} />
				<rect x={-26} y={110} width={52} height={60} rx={8} fill="#6E4527" stroke={N} strokeWidth={5} />
			</g>
			<Pessoa x={540} y={1320} s={1.05} tipo="pai" expr="bravo" {...GILLETTE} bracoE={[-90, -300]} bracoD={[80, -280]} />
		</Svg>
		<Etq x={70} y={430} texto="navalha comum" cor="#fff" rot={-3} fonte={52} />
		<div style={{position: "absolute", left: 650, top: 540, transform: "rotate(8deg)", background: "#fff", border: `8px solid ${N}`, borderRadius: 24, padding: "10px 24px", fontFamily: FONTE, fontWeight: 700, fontSize: 48, color: COR.coral}}>
			PEDIA REPARO
		</div>
	</Cena>
);

// 7. Mas o corte na pele mudou de vez sua forma de pensar.
const CenaMudouPensar: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.4} tipo="pai" expr="surpreso" {...GILLETTE} bracoD={[110, -520]} bracoE={[-100, -400]} />
			<circle cx={620} cy={800} r={9} fill={COR.coral} />
		</Svg>
		<text x={760} y={480} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={140} fill={COR.amarelo} stroke={N} strokeWidth={6}>
			!
		</text>
		<Estrela x={820} y={420} s={1} />
		<Estrela x={240} y={520} s={0.8} />
	</Cena>
);

// 8. Ainda sangrando, esboçou um aparelho pequeno, fácil de manusear e seguro, com lâmina de aço fina e descartável.
const CenaEsbocoRevelado: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={280} y={960} width={520} height={360} fill="#fff" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			<IconeLamina x={540} y={1120} s={0.8} />
			<Pessoa x={540} y={1340} s={1.05} tipo="pai" expr="pensativo" {...GILLETTE} bracoD={[0, -300]} bracoE={[-90, -300]} />
			<circle cx={600} cy={900} r={8} fill={COR.coral} />
		</Svg>
		<Etq x={60} y={440} texto="lâmina de aço fina" cor="#fff" rot={-3} fonte={42} />
	</Cena>
);

// 9. Mais de 100 anos depois, em 2005, a Procter e Gamble comprou a Gillette por 57 bilhões de dólares.
const CenaProcterGamble: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={640} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={560} w={780} topo="EM 2005" num="US$ 57 BI" base="A PROCTER & GAMBLE COMPROU A GILLETTE" numFonte={110} baseFonte={34} />
		<Estrela x={110} y={500} s={1} />
		<Estrela x={920} y={470} s={1.1} />
	</Cena>
);

// 10. Mais de um século depois, a marca criada a partir daquele corte segue firme.
const CenaSeguefirme: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<IconeLamina x={540} y={960} s={1.1} />
			<Pessoa x={300} y={1320} s={0.95} tipo="mae" expr="feliz" pele="#F2C6A0" cabelo="#D9A441" roupa={COR.turquesa} detalhe="#fff" bracoE={[-60, -260]} bracoD={[60, -230]} />
			<Pessoa x={780} y={1320} s={0.95} tipo="menina" expr="feliz" pele="#C78A5E" cabelo="#1C1C1C" roupa={COR.coral} detalhe={COR.amarelo} bracoE={[-60, -230]} bracoD={[60, -260]} />
		</Svg>
		<Etq x={60} y={430} texto="segue firme" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 11. Está no dia a dia de milhões de pessoas.
const CenaMilhoesPessoas: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
		</Svg>
		<Svg>
			<Pessoa x={220} y={1320} s={0.8} tipo="pai" expr="feliz" pele="#C78A5E" cabelo="#1C1C1C" roupa="#6A6A8E" detalhe="#fff" bracoE={[-50, -230]} bracoD={[50, -230]} />
			<Pessoa x={440} y={1320} s={0.8} tipo="mae" expr="feliz" pele="#F2C6A0" cabelo="#D9A441" roupa={COR.turquesa} detalhe="#fff" bracoE={[-50, -230]} bracoD={[50, -230]} />
			<Pessoa x={660} y={1320} s={0.8} tipo="pai" expr="feliz" {...GILLETTE} bracoE={[-50, -230]} bracoD={[50, -230]} />
			<Pessoa x={880} y={1320} s={0.8} tipo="menina" expr="feliz" pele="#E0B088" cabelo="#2B1B17" roupa={COR.amarelo} detalhe={COR.coral} bracoE={[-50, -230]} bracoD={[50, -230]} />
		</Svg>
		<Etq x={200} y={440} texto="milhões de pessoas" cor="#fff" rot={-3} fonte={46} />
	</Cena>
);

const CenaCtaGillette2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={GILLETTE.roupa} peleCor={GILLETTE.pele} cabeloCor={GILLETTE.cabelo} />;
const CenaCardGillette2: React.FC = () => <CardOriginal nome="GILLETTE" fonte={190} />;

export {CenaRecapGillette as CenaCapaParte2Gillette};

export const QUADROS_GILLETTE_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do vendedor de rolhas que tinha medo do futuro?", Cena: com({antes: "Lembra do vendedor de rolhas que tinha ", destaque: "medo do futuro"}, p2(CenaRecapGillette))},
	{n: 2, tempo: "4,1 s", titulo: "Revelação", texto: "Era King Camp Gillette, e o produto era a lâmina de barbear descartável.", Cena: com({antes: "Era ", destaque: "King Camp Gillette"}, p2(CenaRevelacaoGillette))},
	{n: 3, tempo: "8,1 s", titulo: "William Painter", texto: "O amigo que deu o conselho se chamava William Painter.", Cena: com({antes: "Se chamava ", destaque: "William Painter"}, p2(CenaNomePainter))},
	{n: 4, tempo: "10,7 s", titulo: "Citação completa", texto: 'Ele disse: "Para ganhar dinheiro sem parar, crie algo que o freguês use e jogue fora."', Cena: com({antes: "Crie algo que o freguês use e ", destaque: "jogue fora"}, p2(CenaCitacaoCompleta))},
	{n: 5, tempo: "15,2 s", titulo: "Absurda", texto: "Achou a ideia absurda, mas não conseguia esquecê-la.", Cena: com({antes: "Achou a ideia ", destaque: "absurda"}, p2(CenaAbsurda))},
	{n: 6, tempo: "18,2 s", titulo: "Navalha", texto: "King usava uma navalha comum, que perdia o fio com facilidade e sempre pedia reparo.", Cena: com({antes: "King usava uma ", destaque: "navalha comum"}, p2(CenaNavalhaRevelada))},
	{n: 7, tempo: "24,5 s", titulo: "Mudou de pensar", texto: "Mas o corte na pele mudou de vez sua forma de pensar.", Cena: com({antes: "O ", destaque: "corte"}, p2(CenaMudouPensar))},
	{n: 8, tempo: "27,9 s", titulo: "Esboço revelado", texto: "Ainda sangrando, esboçou um aparelho pequeno, fácil de manusear e seguro, com lâmina de aço fina e descartável.", Cena: com({antes: "Com ", destaque: "lâmina de aço"}, p2(CenaEsbocoRevelado))},
	{n: 9, tempo: "33,9 s", titulo: "Procter & Gamble", texto: "Mais de 100 anos depois, em 2005, a Procter e Gamble comprou a Gillette por 57 bilhões de dólares.", Cena: com({antes: "A Procter e Gamble comprou a Gillette por ", destaque: "57 bilhões"}, p2(CenaProcterGamble))},
	{n: 10, tempo: "40,9 s", titulo: "Segue firme", texto: "Mais de um século depois, a marca criada a partir daquele corte segue firme.", Cena: com({antes: "Daquele corte ", destaque: "segue firme"}, p2(CenaSeguefirme))},
	{n: 11, tempo: "45,5 s", titulo: "Milhões de pessoas", texto: "Está no dia a dia de milhões de pessoas.", Cena: com({antes: "No dia a dia de ", destaque: "milhões de pessoas"}, p2(CenaMilhoesPessoas))},
	{n: 12, tempo: "48,3 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaGillette2},
	{n: 13, tempo: "51,8 s", titulo: "Card final", texto: "Gillette, Chuta a Empresa", Cena: CenaCardGillette2},
];
