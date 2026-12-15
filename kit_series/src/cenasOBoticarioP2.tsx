import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Nuvem, Svg, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {KRIGSNER, CLIENTE1, COMISSARIA, FundoLadeira, Pino} from "./cenasOBoticario";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | O Boticário / Miguel Krigsner (história 47). Mesmo padrão de qualidade da Parte 1:
// história com tensão, ilustração específica por cena com pessoasV2. Aqui o nome do protagonista, da
// empresa e da cidade PODEM aparecer.

const N = COR.navy;
const SW = 6;

const BOTICARIO_ANTIGO = {pele: "#E0B088", cabelo: "#9A9AA8", roupa: "#6E4527", detalhe: "#D9B986"};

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

// 1. Parte 2. Lembra do rapaz que só conseguiu alugar o pior ponto da cidade?
const CenaRecapOB: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<FundoLadeira />
		<Svg>
			<Pontos de={[380, 1000]} para={[380, 760]} />
			<Nuvem cx={300} cy={580} rx={260} ry={140} />
			<text x={300} y={610} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral}>
				?
			</text>
		</Svg>
		<Svg>
			<Pessoa x={700} y={1300} s={1.05} tipo="pai" expr="pensativo" {...KRIGSNER} bracoE={[-70, -260]} bracoD={[60, -300]} />
		</Svg>
	</Cena>
);

// 2. Era Miguel Krigsner, um bioquímico recém-formado, e o negócio virou O Boticário.
const CenaRevelacaoOB: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8C99A" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.05} tipo="pai" expr="feliz" {...KRIGSNER} bracoD={[110, -480]} bracoE={[-60, -260]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 420,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 104,
				letterSpacing: 2,
				color: COR.amarelo,
				WebkitTextStroke: `12px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			O Boticário
		</div>
		<Etq x={620} y={980} texto="Miguel Krigsner" cor="#fff" rot={-4} fonte={46} />
	</Cena>
);

// 3. Tudo aconteceu em Curitiba, no fim dos anos 1970.
const CenaCuritiba1970: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8DBFA0" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
			{/* skyline simples (sem ponto turístico reconhecível) */}
			<rect x={120} y={860} width={200} height={320} fill="#B9824F" stroke={N} strokeWidth={SW} />
			<rect x={360} y={760} width={220} height={420} fill="#A9C2E8" stroke={N} strokeWidth={SW} />
			<rect x={620} y={820} width={200} height={360} fill="#B9824F" stroke={N} strokeWidth={SW} />
			<rect x={860} y={900} width={160} height={280} fill="#A9C2E8" stroke={N} strokeWidth={SW} />
		</Svg>
		<Etq x={70} y={500} texto="Curitiba" cor={COR.amarelo} rot={-3} fonte={70} />
		<Etq x={600} y={420} texto="fim dos anos 1970" cor="#fff" rot={3} fonte={40} />
	</Cena>
);

// 4. O nome da marca é uma homenagem aos antigos boticários, os primeiros profissionais a preparar remédios e perfumes.
const CenaAntigosBoticarios: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			{/* prateleira antiga com potes e frascos de vidro */}
			<rect x={140} y={740} width={800} height={30} fill="#6E4527" stroke={N} strokeWidth={5} />
			{[0, 1, 2, 3, 4, 5, 6].map((i) => (
				<g key={i} transform={`translate(${190 + i * 110} 740)`}>
					<rect x={-26} y={-110} width={52} height={110} rx={10} fill={["#CDEBF5", "#F4A6A6", "#9BD0F0", "#B7E0B0", "#D9B986", "#C9C9D6", "#F2C6A0"][i]} stroke={N} strokeWidth={5} />
					<rect x={-18} y={-128} width={36} height={20} rx={6} fill="#8A5A3C" stroke={N} strokeWidth={4} />
				</g>
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="neutro" {...BOTICARIO_ANTIGO} bracoD={[90, -260]} bracoE={[-80, -300]} />
		</Svg>
		<Etq x={60} y={450} texto="antigos boticários" cor="#fff" rot={-3} fonte={48} />
	</Cena>
);

// 5. Ele apostou na expansão dentro do aeroporto Afonso Pena, também em Curitiba.
export const CenaAfonsoPena: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9D9E4" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
			<rect x={60} y={900} width={960} height={280} fill="#E8F4FF" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<line key={i} x1={60 + i * 160} y1={900} x2={60 + i * 160} y2={1180} stroke={N} strokeWidth={4} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.05} tipo="pai" expr="feliz" {...KRIGSNER} bracoD={[120, -420]} bracoE={[-90, -300]} />
		</Svg>
		<Etq x={70} y={460} texto="aeroporto Afonso Pena" cor={COR.amarelo} rot={-3} fonte={46} />
	</Cena>
);

// 6. Passageiros compravam os produtos e levavam para as próprias cidades, espalhando a marca pelo país.
const CenaPassageiros: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<path d="M 260 500 Q 420 600 540 560 Q 680 520 780 640 Q 860 760 760 880" fill="none" stroke="#3A4060" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
		</Svg>
		<Svg>
			<Pino x={260} y={500} s={0.9} />
			<Pino x={540} y={560} s={0.9} />
			<Pino x={780} y={640} s={0.9} />
			<Pino x={760} y={880} s={0.9} />
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1300}
				s={1.1}
				tipo="mae"
				expr="feliz"
				{...CLIENTE1}
				bracoE={[-80, -300]}
				bracoD={[90, -260]}
				frente={
					<g transform="translate(90 -260)">
						<rect x={-10} y={-60} width={80} height={100} rx={8} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					</g>
				}
			/>
		</Svg>
	</Cena>
);

// 7. Muita gente duvidou que desse certo vender ali dentro.
const CenaDuvida: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#1C2038" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={0.9} tipo="pai" expr="bravo" pele="#C78A5E" cabelo="#1C1C1C" roupa="#6A6A8E" detalhe="#fff" bracoE={[-60, -250]} bracoD={[60, -230]} />
			<Pessoa x={760} y={1190} s={0.9} tipo="mae" expr="neutro" pele="#F2C6A0" cabelo="#D9A441" roupa="#9AA3C7" detalhe="#fff" bracoE={[-60, -230]} bracoD={[60, -250]} />
			<text x={540} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={200} fill={COR.coral} stroke={N} strokeWidth={6}>
				?
			</text>
		</Svg>
		<Etq x={250} y={420} texto="duvidoso?" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

// 8. Mas vieram convites para abrir franquias em outros aeroportos do país.
const CenaConvites: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			{[[300, 900, -8], [540, 860, 4], [780, 900, -4]].map(([x, y, r], i) => (
				<g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
					<rect x={-80} y={-56} width={160} height={112} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
					<path d="M -80 -56 L 0 10 L 80 -56" fill="none" stroke={N} strokeWidth={5} strokeLinejoin="round" />
				</g>
			))}
			<Pessoa x={540} y={1190} s={1.05} tipo="pai" expr="surpreso" {...KRIGSNER} bracoD={[60, -620]} bracoE={[-60, -300]} />
		</Svg>
		<Etq x={620} y={420} texto="convites!" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 9. Um estudo recente da consultoria Euromonitor colocou O Boticário como a maior rede de lojas de beleza do mundo.
const CenaEuromonitor: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={600} w={780} topo="ESTUDO EUROMONITOR" num="Nº 1" base="EM LOJAS DE BELEZA NO MUNDO" numFonte={150} baseFonte={34} />
		<Estrela x={110} y={540} s={1} />
		<Estrela x={920} y={500} s={1.1} />
	</Cena>
);

// 10. A marca está presente em mais de 40 países.
const CenaMais40Paises: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={150} y={700} w={780} topo="HOJE" num="+40" base="PAÍSES" numFonte={160} baseFonte={42} />
	</Cena>
);

// 11. A ladeira que ninguém queria foi só o começo.
const CenaSoComeco: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<FundoLadeira />
		<Etq x={70} y={430} texto="só o começo" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 12. Virou, com o tempo, uma das marcas mais queridas e conhecidas do Brasil.
const CenaMarcaQuerida: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8A9BA" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1190} s={0.9} tipo="mae" expr="feliz" {...CLIENTE1} bracoE={[-70, -400]} bracoD={[60, -230]} />
			<Pessoa x={560} y={1190} s={0.95} tipo="pai" expr="feliz" {...KRIGSNER} bracoD={[80, -420]} bracoE={[-60, -260]} />
			<Pessoa x={800} y={1190} s={0.85} tipo="mae" expr="feliz" {...COMISSARIA} chapeu="#C9432E" bracoE={[-60, -400]} bracoD={[60, -240]} />
		</Svg>
		{[[160, 560], [920, 540], [540, 440]].map(([x, y], i) => (
			<svg key={i} width={80} height={80} viewBox="0 0 24 24" style={{position: "absolute", left: x, top: y}}>
				<path d="M12 21s-8-5.5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 11-8 11z" fill={COR.coral} stroke={N} strokeWidth={1.2} />
			</svg>
		))}
	</Cena>
);

const CenaCtaOB2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={KRIGSNER.roupa} peleCor={KRIGSNER.pele} cabeloCor={KRIGSNER.cabelo} />;
const CenaCardOB2: React.FC = () => <CardOriginal nome="O BOTICÁRIO" fonte={130} />;

export const QUADROS_OBOTICARIO_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do rapaz que só conseguiu alugar o pior ponto da cidade?", Cena: com({antes: "Lembra do rapaz que só conseguiu alugar o ", destaque: "pior ponto da cidade"}, p2(CenaRecapOB))},
	{n: 2, tempo: "5,2 s", titulo: "Revelação", texto: "Era Miguel Krigsner, um bioquímico recém-formado, e o negócio virou O Boticário.", Cena: com({antes: "Era ", destaque: "Miguel Krigsner"}, p2(CenaRevelacaoOB))},
	{n: 3, tempo: "9,3 s", titulo: "Curitiba, 1970s", texto: "Tudo aconteceu em Curitiba, no fim dos anos 1970.", Cena: com({antes: "Tudo aconteceu em ", destaque: "Curitiba"}, p2(CenaCuritiba1970))},
	{n: 4, tempo: "12,3 s", titulo: "Antigos boticários", texto: "O nome da marca é uma homenagem aos antigos boticários, os primeiros profissionais a preparar remédios e perfumes.", Cena: com({antes: "Homenagem aos ", destaque: "antigos boticários"}, p2(CenaAntigosBoticarios))},
	{n: 5, tempo: "18,5 s", titulo: "Afonso Pena", texto: "Ele apostou na expansão dentro do aeroporto Afonso Pena, também em Curitiba.", Cena: com({antes: "Dentro do aeroporto ", destaque: "Afonso Pena"}, p2(CenaAfonsoPena))},
	{n: 6, tempo: "22,8 s", titulo: "Passageiros", texto: "Passageiros compravam os produtos e levavam para as próprias cidades, espalhando a marca pelo país.", Cena: com({antes: "Espalhando a marca pelo ", destaque: "país"}, p2(CenaPassageiros))},
	{n: 7, tempo: "28 s", titulo: "Dúvida", texto: "Muita gente duvidou que desse certo vender ali dentro.", Cena: com({antes: "Muita gente ", destaque: "duvidou"}, p2(CenaDuvida))},
	{n: 8, tempo: "31 s", titulo: "Convites", texto: "Mas vieram convites para abrir franquias em outros aeroportos do país.", Cena: com({antes: "Vieram ", destaque: "convites para abrir franquias"}, p2(CenaConvites))},
	{n: 9, tempo: "34,5 s", titulo: "Euromonitor", texto: "Um estudo recente da consultoria Euromonitor colocou O Boticário como a maior rede de lojas de beleza do mundo.", Cena: com({antes: "A maior rede de ", destaque: "lojas de beleza do mundo"}, p2(CenaEuromonitor))},
	{n: 10, tempo: "41 s", titulo: "+40 países", texto: "A marca está presente em mais de 40 países.", Cena: com({antes: "Presente em mais de ", destaque: "40 países"}, p2(CenaMais40Paises))},
	{n: 11, tempo: "44 s", titulo: "Só o começo", texto: "A ladeira que ninguém queria foi só o começo.", Cena: com({antes: "Foi só o ", destaque: "começo"}, p2(CenaSoComeco))},
	{n: 12, tempo: "46,8 s", titulo: "Marca querida", texto: "Virou, com o tempo, uma das marcas mais queridas e conhecidas do Brasil.", Cena: com({antes: "Uma das marcas mais ", destaque: "queridas"}, p2(CenaMarcaQuerida))},
	{n: 13, tempo: "51,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaOB2},
	{n: 14, tempo: "55 s", titulo: "Card final", texto: "O Boticário, Chuta a Empresa", Cena: CenaCardOB2},
];
