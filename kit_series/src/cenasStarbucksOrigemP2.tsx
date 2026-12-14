import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Nuvem, Svg, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {AMIGO1, AMIGO2, AMIGA3} from "./cenasStarbucksOrigemV3";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Starbucks, os três fundadores (14/12/2026). Mesmo padrão de qualidade da Parte 1: história
// com tensão, ilustração específica por cena com pessoasV2. Aqui os nomes, a cidade e a empresa PODEM aparecer.

const N = COR.navy;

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

// Xícara simples (só pode aparecer na Parte 2; sem logotipo nem marca).
const Xicara: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -60 -40 L 60 -40 L 50 60 Q 0 90 -50 60 Z" fill="#fff" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -40 -40 Q 0 -10 40 -40" fill="#5A3A24" />
		<path d="M 60 -20 Q 100 -20 100 10 Q 100 40 60 30" fill="none" stroke={N} strokeWidth={6} />
	</g>
);

// Saco de grãos simples (só pode aparecer na Parte 2; sem marca).
const SacoGraos: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -70 -90 Q -90 0 -60 90 L 60 90 Q 90 0 70 -90 Z" fill="#8A5A3C" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<rect x={-30} y={-110} width={60} height={40} fill="#6E4527" stroke={N} strokeWidth={5} />
		{[[-20, 0], [10, 30], [-10, 50]].map(([x2, y2], i) => (
			<circle key={i} cx={x2} cy={y2} r={6} fill="#3B2314" />
		))}
	</g>
);

// 1. Parte 2. Lembra dos três amigos que abriram um point sem vontade de lucrar?
const CenaRecap: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pontos de={[540, 1000]} para={[540, 760]} />
			<Nuvem cx={540} cy={580} rx={280} ry={150} />
			<text x={540} y={610} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral}>
				?
			</text>
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={0.85} tipo="pai" expr="pensativo" {...AMIGO1} bracoD={[80, -260]} bracoE={[-40, -230]} />
			<Pessoa x={540} y={1190} s={0.85} tipo="pai" expr="pensativo" {...AMIGO2} bracoE={[-70, -260]} bracoD={[50, -230]} />
			<Pessoa x={750} y={1190} s={0.85} tipo="menina" expr="pensativo" {...AMIGA3} tipoCabelo="curto" bracoE={[-60, -260]} bracoD={[70, -230]} />
		</Svg>
	</Cena>
);

// 2. Eram Jerry Baldwin, Gordon Bowker e Zev Siegl, professor de inglês, escritor e professor de história, em Seattle.
const CenaNomes: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1190} s={0.95} tipo="pai" expr="feliz" {...AMIGO1} oculos bracoD={[70, -300]} bracoE={[-40, -230]} />
			<Pessoa x={540} y={1190} s={0.95} tipo="pai" expr="feliz" {...AMIGO2} bracoE={[-70, -300]} bracoD={[50, -230]} />
			<Pessoa x={780} y={1190} s={0.95} tipo="menina" expr="feliz" {...AMIGA3} tipoCabelo="curto" bracoE={[-60, -300]} bracoD={[60, -230]} />
		</Svg>
		<Etq x={30} y={500} texto="Jerry Baldwin" cor="#fff" rot={-3} fonte={34} />
		<Etq x={370} y={460} texto="Gordon Bowker" cor="#fff" rot={2} fonte={34} />
		<Etq x={740} y={500} texto="Zev Siegl" cor="#fff" rot={-2} fonte={34} />
		<Etq x={340} y={960} texto="Seattle" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 3. Nenhum sabia administrar um negócio.
const CenaNenhumSabia: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.05} tipo="pai" expr="surpreso" {...AMIGO2} bracoE={[-90, -420]} bracoD={[60, -260]} />
		</Svg>
	</Cena>
);

// 4. Viajavam três horas até Vancouver, no Canadá, atrás de grãos de café de qualidade.
export const CenaVancouver: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<SacoGraos x={540} y={1100} s={2.1} />
		</Svg>
		<Etq x={70} y={430} texto="Vancouver, Canadá" cor="#fff" rot={-3} fonte={46} />
	</Cena>
);

// 5. porque os supermercados de Seattle só vendiam café ruim.
const CenaCafeRuim: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#2A2F45" />
			<rect x={300} y={900} width={480} height={200} fill="#FFF6E3" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			{[0, 1].map((i) => (
				<Xicara key={i} x={420 + i * 220} y={940} s={0.8} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 300, top: 560, width: 480, boxSizing: "border-box", border: `10px solid ${COR.coral}`, borderRadius: 16, padding: "16px 10px", textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 56, color: COR.coral, transform: "rotate(-6deg)", letterSpacing: 2}}>
			CAFÉ RUIM
		</div>
	</Cena>
);

// 6. Cada um colocou 1.350 dólares, pegaram emprestados 5.000 dólares e alugaram um bom ponto.
const CenaValores: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Cartao x={150} y={600} w={360} topo="CADA UM" num="US$ 1,35 MIL" base="" numFonte={78} baseFonte={30} />
		<Cartao x={570} y={600} w={360} topo="EMPRÉSTIMO" num="US$ 5 MIL" base="" numFonte={78} baseFonte={30} />
	</Cena>
);

// 7. Faltava o nome. Jerry se inspirou em Moby Dick, no marinheiro Starbuck.
const CenaMobyDick: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#3B7FA6" />
		</Svg>
		<Svg>
			<path d="M 380 580 L 540 555 L 700 580 L 700 680 L 540 655 L 380 680 Z" fill="#fff" stroke={N} strokeWidth={6} strokeLinejoin="round" />
			<text x={540} y={630} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={42} fill={N}>
				MOBY DICK
			</text>
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="surpreso" {...AMIGO1} oculos bracoE={[-70, -420]} bracoD={[60, -260]} />
		</Svg>
		<Etq x={620} y={450} texto="Starbuck" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 8. que lembrava os primeiros vendedores de café que viajavam pelo mar.
const CenaVendedoresMar: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={540} cy={760} r={280} fill="#2E3558" opacity={0.85} />
		</Svg>
		<Svg>
			<path d="M 340 1000 L 740 1000 L 690 1080 L 390 1080 Z" fill="#D9B27A" stroke={N} strokeWidth={6} strokeLinejoin="round" />
			<rect x={520} y={860} width={14} height={150} fill={N} />
			<path d="M 534 870 L 620 920 L 534 950 Z" fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		</Svg>
		<Estrela x={280} y={560} s={1} />
		<Estrela x={800} y={580} s={0.9} />
	</Cena>
);

// 9. Em abril de 1971, abria a primeira Starbucks Coffee, Tea and Spice.
const CenaNomeCompleto: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8C99A" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 440,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 92,
				letterSpacing: 2,
				color: COR.amarelo,
				WebkitTextStroke: `12px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			Starbucks
			<div style={{fontSize: 42, color: "#fff", WebkitTextStroke: `6px ${N}`, marginTop: 10}}>Coffee, Tea and Spice</div>
		</div>
		<Etq x={60} y={980} texto="Abril de 1971" cor="#fff" rot={-4} fonte={48} />
	</Cena>
);

// 10. Em dez anos, viraram quatro lojas na mesma Seattle.
const CenaQuatroLojas: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#5DB8AD" />
		</Svg>
		<Svg>
			{[0, 1, 2, 3].map((i) => (
				<g key={i} transform={`translate(${210 + i * 220} 1200) scale(0.45)`}>
					<rect x={-220} y={-360} width={440} height={360} fill="#D9B27A" stroke={N} strokeWidth={8} />
					<rect x={-36} y={-150} width={72} height={150} fill="#5A3A24" stroke={N} strokeWidth={6} />
				</g>
			))}
		</Svg>
		<Etq x={60} y={420} texto="10 anos: 4 lojas" cor="#fff" rot={-2} fonte={46} />
	</Cena>
);

// 11. Faltava a visão de um grande empreendedor para virar gigante, e essa parte ainda estava por vir.
const CenaFaltaVisao: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#1C2038" />
			<rect x={440} y={600} width={200} height={580} fill="#FFE9C7" opacity={0.9} />
			<rect x={420} y={580} width={240} height={30} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="neutro" pele="#3A4060" cabelo="#1C2038" roupa="#1C2038" detalhe="#1C2038" bracoE={[-60, -260]} bracoD={[60, -260]} />
		</Svg>
	</Cena>
);

// 12. A lição: paixão pelo produto cria a base, mas é a visão que constrói o império.
const CenaLicao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={0.95} tipo="pai" expr="pensativo" {...AMIGO1} oculos bracoD={[70, -260]} bracoE={[-50, -230]} />
			<Pessoa x={760} y={1190} s={1.0} tipo="menina" expr="feliz" {...AMIGA3} tipoCabelo="curto" bracoE={[-70, -420]} bracoD={[60, -260]} />
		</Svg>
		<div style={{position: "absolute", left: 100, top: 440, width: 880, boxSizing: "border-box", background: N, borderRadius: 30, padding: "26px 30px", textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: "#fff", textTransform: "uppercase"}}>
			<div style={{fontSize: 48, lineHeight: 1.2, color: COR.amarelo}}>Paixão cria a base</div>
			<div style={{fontSize: 34, lineHeight: 1.3, fontWeight: 600}}>visão constrói o império</div>
		</div>
	</Cena>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={AMIGA3.roupa} peleCor={AMIGA3.pele} cabeloCor={AMIGA3.cabelo} />;
const CenaCard: React.FC = () => <CardOriginal nome="STARBUCKS" fonte={150} />;

export const QUADROS_STARBUCKSORIGEM_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra dos três amigos que abriram um point sem vontade de lucrar?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "5,5 s", titulo: "Nomes", texto: "Eram Jerry Baldwin, Gordon Bowker e Zev Siegl, professor de inglês, escritor e professor de história, em Seattle.", Cena: com({antes: "Eram ", destaque: "Jerry Baldwin, Gordon Bowker e Zev Siegl"}, p2(CenaNomes))},
	{n: 3, tempo: "12 s", titulo: "Leigos", texto: "Nenhum sabia administrar um negócio.", Cena: com({antes: "Nenhum sabia administrar um ", destaque: "negócio"}, p2(CenaNenhumSabia))},
	{n: 4, tempo: "14,5 s", titulo: "Vancouver", texto: "Viajavam três horas até Vancouver, no Canadá, atrás de grãos de café de qualidade,", Cena: com({antes: "Até ", destaque: "Vancouver, no Canadá"}, p2(CenaVancouver))},
	{n: 5, tempo: "19 s", titulo: "Café ruim", texto: "porque os supermercados de Seattle só vendiam café ruim.", Cena: com({antes: "Só vendiam ", destaque: "café ruim"}, p2(CenaCafeRuim))},
	{n: 6, tempo: "23 s", titulo: "Valores", texto: "Cada um colocou 1.350 dólares, pegaram emprestados 5.000 dólares e alugaram um bom ponto.", Cena: com({antes: "Colocou ", destaque: "1.350 dólares"}, p2(CenaValores))},
	{n: 7, tempo: "29 s", titulo: "Moby Dick", texto: "Faltava o nome. Jerry se inspirou em Moby Dick, no marinheiro Starbuck,", Cena: com({antes: "Se inspirou em ", destaque: "Moby Dick"}, p2(CenaMobyDick))},
	{n: 8, tempo: "34 s", titulo: "Vendedores do mar", texto: "que lembrava os primeiros vendedores de café que viajavam pelo mar.", Cena: com({antes: "Viajavam pelo ", destaque: "mar"}, p2(CenaVendedoresMar))},
	{n: 9, tempo: "38 s", titulo: "1971", texto: "Em abril de 1971, abria a primeira Starbucks Coffee, Tea and Spice.", Cena: com({antes: "A primeira ", destaque: "Starbucks Coffee, Tea and Spice"}, p2(CenaNomeCompleto))},
	{n: 10, tempo: "43 s", titulo: "4 lojas", texto: "Em dez anos, viraram quatro lojas na mesma Seattle.", Cena: com({antes: "Viraram ", destaque: "quatro lojas"}, p2(CenaQuatroLojas))},
	{n: 11, tempo: "46,5 s", titulo: "Falta visão", texto: "Faltava a visão de um grande empreendedor para virar gigante, e essa parte ainda estava por vir.", Cena: com({antes: "Faltava a ", destaque: "visão"}, p2(CenaFaltaVisao))},
	{n: 12, tempo: "51,5 s", titulo: "Lição", texto: "A lição: paixão pelo produto cria a base, mas é a visão que constrói o império.", Cena: com({antes: "A lição: paixão cria a base, mas é a ", destaque: "visão"}, p2(CenaLicao))},
	{n: 13, tempo: "56 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 14, tempo: "59,5 s", titulo: "Card final", texto: "Starbucks, Chuta a Empresa", Cena: CenaCard},
];
