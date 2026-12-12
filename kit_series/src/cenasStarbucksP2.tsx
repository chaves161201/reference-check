import React from "react";
import {COR, FONTE, H, W} from "./base";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {Cena, Nuvem, PELE, Pontos, Svg} from "./cenasBarbieV2";
import {GERENTE, DONO, Percolador, SacoCafe, CenaPergunta} from "./cenasStarbucksV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Howard Schultz / Starbucks / Hammarplast. Mesmo padrão da Parte 1: história com tensão e
// ilustração específica por cena. Aqui o nome do gerente e da empresa PODEM aparecer.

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

// 2. Era Howard Schultz, e a rede pequena de Seattle era a Starbucks.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#5A3A24">
		<Svg>
			<rect width={W} height={H} fill="#5A3A24" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#6E4527" : "#5A3A24"} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#3F2A1C" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 395,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 128,
				letterSpacing: 4,
				color: COR.amarelo,
				WebkitTextStroke: `14px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			Starbucks
		</div>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="feliz" {...GERENTE} oculos bracoD={[160, -420]} bracoE={[-160, -420]} />
		</Svg>
		<Etq x={70} y={1010} texto="Howard Schultz" cor="#fff" rot={-4} fonte={48} />
	</Cena>
);

// 3. Schultz trabalhava na Hammarplast, fabricante americana de utensílios de cozinha.
const CenaHammarplast: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#B8A98C" />
			<rect x={0} y={994} width={W} height={10} fill={N} />
			<rect x={100} y={480} width={880} height={400} fill="#D6DAF0" stroke={N} strokeWidth={SW} />
			{[0, 1, 2].map((r) =>
				[0, 1, 2, 3].map((c) => <circle key={`${r}-${c}`} cx={180 + c * 230} cy={580 + r * 110} r={36} fill="#9AA3C7" stroke={N} strokeWidth={4} />),
			)}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="neutro" {...GERENTE} oculos bracoD={[160, -420]} bracoE={[-160, -420]} />
		</Svg>
		<Etq x={60} y={940} texto="Hammarplast" cor={COR.amarelo} rot={-3} fonte={58} />
	</Cena>
);

// 4. Depois, ele confessou: foi como se tivesse descoberto um novo continente.
const CenaNovoContinente: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 20}).map((_, i) => (
				<circle key={i} cx={(i * 97) % W} cy={(i * 213) % 1000} r={3} fill="#fff" opacity={0.5} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.1} tipo="pai" expr="surpreso" {...GERENTE} bracoD={[200, -500]} bracoE={[-70, -260]} />
			<Pontos de={[500, 700]} para={[650, 560]} />
			<Nuvem cx={760} cy={480} rx={260} ry={150} />
		</Svg>
		<Svg>
			{/* silhueta de continente dentro do balão */}
			<path transform="translate(560 380)" d="M 0 0 Q 60 -40 120 -10 Q 180 10 160 70 Q 190 110 150 150 Q 90 180 40 140 Q -30 120 -10 60 Q -40 20 0 0 Z" fill="#4E9A6B" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		</Svg>
		<Etq x={60} y={940} texto="novo continente" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 5. Anos depois, já à frente da empresa, Schultz resumiu aquele dia numa frase.
const CenaFrenteEmpresa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={150} y={700} width={780} height={420} fill="#5A3A24" stroke={N} strokeWidth={SW + 2} />
			<path d="M 120 710 L 540 500 L 960 710 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Percolador x={300} y={1080} s={0.9} />
			<Percolador x={780} y={1080} s={0.9} />
			<Pessoa x={540} y={1190} s={1.15} tipo="pai" expr="feliz" {...GERENTE} roupa={DONO.roupa} oculos bracoD={[160, -420]} bracoE={[-160, -420]} />
		</Svg>
		<Etq x={60} y={440} texto="anos depois" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

// 6. "Deslizo a mão sobre os antigos balcões de madeira e sinto os grãos escorregarem entre os dedos."
const CenaMaoBalcao: React.FC = () => (
	<Cena fundo="#6E4527">
		<Svg>
			<rect width={W} height={H} fill="#6E4527" />
			<rect x={0} y={900} width={W} height={320} fill="#8A5A3C" stroke={N} strokeWidth={SW + 2} />
			{Array.from({length: 6}).map((_, i) => (
				<line key={i} x1={0} y1={950 + i * 40} x2={W} y2={950 + i * 40} stroke="#6E4527" strokeWidth={3} />
			))}
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#B5B5C2" />
		</Svg>
		<Svg>
			{/* mão deslizando sobre o balcão, grãos espalhados */}
			{Array.from({length: 14}).map((_, i) => (
				<ellipse key={i} cx={260 + (i % 7) * 90} cy={900 + Math.floor(i / 7) * 36} rx={16} ry={11} fill="#3A2A1A" />
			))}
			<path d="M 300 980 Q 450 920 620 980 Q 660 1000 700 980 L 720 1040 Q 660 1070 600 1040 Q 440 980 300 1040 Z" fill={PELE} stroke={N} strokeWidth={6} strokeLinejoin="round" />
		</Svg>
		<Etq x={60} y={760} texto="os grãos entre os dedos" cor={COR.amarelo} rot={-2} fonte={42} />
	</Cena>
);

// 7. "A Starbucks sempre venderá os grãos de café torrados de maior qualidade."
const CenaQualidade: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<SacoCafe x={300} y={1050} s={1.1} pais="QUALIDADE" rot={-4} />
			<SacoCafe x={760} y={1050} s={1.1} pais="QUALIDADE" rot={4} />
		</Svg>
		<Cartao x={150} y={440} w={780} topo='"NOSSOS GRÃOS"' num="MAIOR" base="QUALIDADE SEMPRE" numFonte={110} baseFonte={40} />
	</Cena>
);

// 8. "Esse é o nosso legado", disse ele.
const CenaLegado: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.15} tipo="pai" expr="feliz" {...GERENTE} roupa={DONO.roupa} oculos bracoD={[160, -420]} bracoE={[-160, -420]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 150,
				top: 500,
				transform: "rotate(-6deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "4px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 90,
				letterSpacing: 4,
				color: COR.coral,
				background: "rgba(255,246,227,0.92)",
				whiteSpace: "nowrap",
			}}
		>
			NOSSO LEGADO
		</div>
	</Cena>
);

// 9. Toda unidade Starbucks, em qualquer país, nasceu daquela primeira loja de Seattle.
const CenaOrigemUnica: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			{/* loja original central, com linhas se espalhando para lojas menores ao redor */}
			{[[220, 760], [860, 760], [220, 1040], [860, 1040], [540, 1140]].map(([x, y], i) => (
				<g key={i}>
					<line x1={540} y1={940} x2={x} y2={y} stroke={N} strokeWidth={5} strokeDasharray="10 8" />
					<rect x={x - 60} y={y - 50} width={120} height={100} fill="#fff" stroke={N} strokeWidth={5} />
					<path d={`M ${x - 68} ${y - 50} L ${x} ${y - 100} L ${x + 68} ${y - 50} Z`} fill="#8A5A3C" stroke={N} strokeWidth={4} strokeLinejoin="round" />
				</g>
			))}
			<rect x={460} y={840} width={160} height={140} fill="#5A3A24" stroke={N} strokeWidth={SW + 2} />
			<path d="M 440 840 L 540 760 L 640 840 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		</Svg>
		<Etq x={370} y={700} texto="Seattle" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 10. Até hoje, Schultz volta a visitar aquela primeira loja, para lembrar as raízes.
const CenaVisitaHoje: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={150} y={700} width={780} height={420} fill="#5A3A24" stroke={N} strokeWidth={SW + 2} />
			<path d="M 120 710 L 540 500 L 960 710 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="sonhando" {...GERENTE} roupa={DONO.roupa} oculos bracoD={[70, -260]} bracoE={[-70, -260]} cabecaRot={-4} />
		</Svg>
		<Etq x={60} y={440} texto="as raízes" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 11. Virou prova de que atenção a um detalhe pode mudar tudo.
const CenaDetalhe: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Percolador x={540} y={1080} s={1.6} />
			{/* lupa ampliando o detalhe */}
			<circle cx={540} cy={820} r={170} fill="none" stroke={N} strokeWidth={16} />
			<circle cx={540} cy={820} r={150} fill="#fff" opacity={0.15} />
			<line x1={656} y1={936} x2={760} y2={1040} stroke={N} strokeWidth={26} strokeLinecap="round" />
		</Svg>
		<Etq x={60} y={440} texto="um detalhe" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 12. Só nos Estados Unidos e na China, a rede já soma mais de 24 mil lojas.
const CenaEuaChina: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			{Array.from({length: 16}).map((_, i) => {
				const a = (i / 16) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1100} ${760 + Math.sin(a) * 1100} L ${540 + Math.cos(a + 0.12) * 1100} ${760 + Math.sin(a + 0.12) * 1100} Z`} fill="#FFD36E" opacity={0.5} />;
			})}
		</Svg>
		<Cartao x={150} y={470} w={780} topo="EUA + CHINA" num="24 MIL" base="LOJAS SÓ NESSES 2 PAÍSES" numFonte={130} baseFonte={36} />
	</Cena>
);

const CenaRecap: React.FC = CenaPergunta;

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={GERENTE.roupa} peleCor={GERENTE.pele} cabeloCor={GERENTE.cabelo} />;
const CenaCard: React.FC = () => <CardOriginal nome="STARBUCKS" fonte={160} />;

export const QUADROS_STARBUCKS_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do gerente que achou estranho um pedido de cafeteiras?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "5 s", titulo: "Revela", texto: "Era Howard Schultz, e a rede pequena de Seattle era a Starbucks.", Cena: com({antes: "Era ", destaque: "Howard Schultz"}, p2(CenaRevelacao))},
	{n: 3, tempo: "9,5 s", titulo: "Hammarplast", texto: "Schultz trabalhava na Hammarplast, fabricante americana de utensílios de cozinha.", Cena: com({antes: "Trabalhava na ", destaque: "Hammarplast"}, p2(CenaHammarplast))},
	{n: 4, tempo: "13,5 s", titulo: "Novo continente", texto: "Depois, ele confessou: foi como se tivesse descoberto um novo continente.", Cena: com({antes: "Descoberto um ", destaque: "novo continente"}, p2(CenaNovoContinente))},
	{n: 5, tempo: "17,8 s", titulo: "Anos depois", texto: "Anos depois, já à frente da empresa, Schultz resumiu aquele dia numa frase.", Cena: com({antes: "Já à frente da ", destaque: "empresa"}, p2(CenaFrenteEmpresa))},
	{n: 6, tempo: "22,8 s", titulo: "Os grãos nos dedos", texto: "Ele dizia: deslizo a mão sobre os antigos balcões de madeira e sinto os grãos escorregarem entre os dedos.", Cena: com({antes: "Sinto os grãos ", destaque: "escorregarem entre os dedos"}, p2(CenaMaoBalcao))},
	{n: 7, tempo: "29,9 s", titulo: "Maior qualidade", texto: "A Starbucks sempre venderá os grãos de café torrados de maior qualidade.", Cena: com({antes: "Grãos de café torrados de ", destaque: "maior qualidade"}, p2(CenaQualidade))},
	{n: 8, tempo: "34,2 s", titulo: "Nosso legado", texto: "Esse é o nosso legado, disse ele.", Cena: com({antes: "Esse é o ", destaque: "nosso legado"}, p2(CenaLegado))},
	{n: 9, tempo: "36,3 s", titulo: "Origem única", texto: "Toda unidade Starbucks, em qualquer país, nasceu daquela primeira loja de Seattle.", Cena: com({antes: "Nasceu daquela primeira loja de ", destaque: "Seattle"}, p2(CenaOrigemUnica))},
	{n: 10, tempo: "40,5 s", titulo: "Visita até hoje", texto: "Até hoje, Schultz volta a visitar aquela primeira loja, para lembrar as raízes.", Cena: com({antes: "Para lembrar ", destaque: "as raízes"}, p2(CenaVisitaHoje))},
	{n: 11, tempo: "45,3 s", titulo: "Um detalhe", texto: "Virou prova de que atenção a um detalhe pode mudar tudo.", Cena: com({antes: "Atenção a ", destaque: "um detalhe"}, p2(CenaDetalhe))},
	{n: 12, tempo: "48,8 s", titulo: "EUA e China", texto: "Só nos Estados Unidos e na China, a rede já soma mais de 24 mil lojas.", Cena: com({antes: "Já soma mais de ", destaque: "24 mil lojas"}, p2(CenaEuaChina))},
	{n: 13, tempo: "53,1 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 14, tempo: "56 s", titulo: "Card final", texto: "Starbucks, Chuta a Empresa", Cena: CenaCard},
];
