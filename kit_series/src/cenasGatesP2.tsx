import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Svg, Nuvem, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {EMPREENDEDOR, EXECUTIVO, PROGRAMADOR, Predio, Componente} from "./cenasGates";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Bill Gates / Microsoft / IBM (história 144). Mesmo padrão de qualidade da
// Parte 1: história com tensão, ilustração específica por cena com pessoasV2. Aqui os nomes de
// Bill Gates, IBM, Microsoft, MS-DOS e Apple PODEM aparecer.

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

// Maçã genérica (ícone da Apple, só na Parte 2 — rival citado no .md, nunca na Parte 1).
const Maca: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M 0 -10 C -60 -10 -60 70 0 90 C 60 70 60 -10 0 -10 Z" fill="#E8553D" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<path d="M 0 -10 Q 10 -40 40 -42" fill="none" stroke="#5A3A20" strokeWidth={8} strokeLinecap="round" />
	</g>
);

// 1. Parte 2. Lembra do blefe que ganhou duas vezes?
export const CenaRecapGates: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Predio x={700} y={1280} />
			<Pontos de={[320, 1000]} para={[320, 760]} />
			<Nuvem cx={320} cy={580} rx={220} ry={140} />
			<text x={320} y={610} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={100} fill={COR.coral}>
				2X
			</text>
			<Pessoa x={340} y={1300} s={1.05} tipo="pai" expr="pensativo" {...EMPREENDEDOR} oculos bracoE={[-70, -260]} bracoD={[60, -300]} />
		</Svg>
	</Cena>
);
export {CenaRecapGates as CenaCapaParte2Gates};

// 2. Era Bill Gates, blefando com a IBM para criar a Microsoft.
const CenaRevelacaoGates: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={300} y={1310} s={1.05} tipo="pai" expr="feliz" {...EMPREENDEDOR} oculos bracoD={[110, -480]} bracoE={[-60, -260]} />
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 430, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 92, letterSpacing: 1, color: COR.amarelo, WebkitTextStroke: `10px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Bill Gates
		</div>
		<Etq x={610} y={1000} texto="IBM + Microsoft" cor="#fff" rot={-3} fonte={40} />
	</Cena>
);

// 3. Em 1980, a IBM queria lançar seu computador pessoal antes que a Apple dominasse o mercado.
const CenaIBM1980: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<g transform="rotate(-3 220 540)">
				<rect x={90} y={420} width={260} height={270} rx={12} fill="#fff" stroke={N} strokeWidth={SW + 2} />
				<rect x={90} y={420} width={260} height={72} rx={12} fill={COR.coral} stroke={N} strokeWidth={SW + 2} />
				<text x={220} y={640} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={82} fill={N}>
					1980
				</text>
			</g>
		</Svg>
		<Svg>
			<Predio x={680} y={1280} w={230} h={440} />
			<Componente x={790} y={1000} s={0.6} />
			<Maca x={240} y={880} s={0.8} />
		</Svg>
		<Etq x={620} y={1120} texto="IBM" cor="#fff" rot={-3} fonte={52} />
		<Etq x={110} y={990} texto="Apple" cor={COR.amarelo} rot={3} fonte={46} />
	</Cena>
);

// 4. Gates soube do plano e ligou direto para os executivos, dizendo que tinha o sistema operacional perfeito.
const CenaLigouSistemaPerfeito: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
		</Svg>
		<Svg>
			<Pessoa
				x={400}
				y={1300}
				s={1.1}
				tipo="pai"
				expr="feliz"
				{...EMPREENDEDOR}
				oculos
				bracoD={[70, -600]}
				bracoE={[-90, -280]}
				frente={
					<g transform="translate(70 -600) rotate(-20)">
						<rect x={-16} y={-34} width={32} height={68} rx={8} fill="#fff" stroke={N} strokeWidth={4} />
					</g>
				}
			/>
		</Svg>
		<Balao x={560} y={430} w={460}>
			Tenho o sistema perfeito.
		</Balao>
	</Cena>
);

// 5. Não tinha nada.
const CenaNaoTinhaNadaP2: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.3} tipo="pai" expr="surpreso" {...EMPREENDEDOR} oculos bracoD={[110, -300]} bracoE={[-110, -300]} />
			<circle cx={660} cy={760} r={10} fill={COR.turquesa} />
		</Svg>
	</Cena>
);

// 6. Na reunião, quando ofereceram comprar os direitos, ele recusou: queria só licenciar, para vender a outros fabricantes.
const CenaRecusouDireitos: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
			<rect x={320} y={1060} width={440} height={150} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1300} s={1} tipo="pai" expr="bravo" {...EMPREENDEDOR} oculos cabecaRot={-8} bracoD={[70, -260]} bracoE={[-80, -260]} />
			<Pessoa x={760} y={1300} s={1} tipo="pai" expr="pensativo" {...EXECUTIVO} bracoE={[-70, -260]} bracoD={[60, -260]} />
		</Svg>
		<div style={{position: "absolute", left: 640, top: 520, transform: "rotate(10deg)", border: `10px solid ${COR.coral}`, borderRadius: 18, padding: "6px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: 90, color: COR.coral, background: "#FFE9C7"}}>
			NÃO
		</div>
		<Etq x={70} y={430} texto="só licença" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 7. Um executivo da IBM disse:
const CenaExecutivoFala: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			<Predio x={700} y={1280} w={220} h={420} />
			<Pessoa x={760} y={1300} s={0.95} tipo="pai" expr="neutro" {...EXECUTIVO} bracoD={[80, -460]} bracoE={[-80, -280]} />
		</Svg>
		<Etq x={70} y={460} texto="IBM" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

// 8. "Como os nossos lucros estão na venda dos computadores e não nesse negócio de software, tudo bem."
const CenaCitacaoIBM: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Balao x={60} y={420} w={960}>
			"Como os nossos lucros estão na venda dos computadores e não nesse negócio de software, tudo bem."
		</Balao>
	</Cena>
);

// 9. Gates saiu correndo, comprou um sistema de um programador, por 50 mil dólares, e rebatizou de MS-DOS.
const CenaComprouMsdos: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#8DBFA0" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1300} s={1} tipo="pai" expr="feliz" {...PROGRAMADOR} bracoD={[100, -480]} bracoE={[-70, -260]} />
			<Pessoa x={760} y={1300} s={1} tipo="pai" expr="feliz" {...EMPREENDEDOR} oculos bracoE={[-100, -480]} bracoD={[60, -260]} />
			<Componente x={540} y={720} s={0.75} />
		</Svg>
		<Etq x={560} y={960} texto="US$ 50 mil" cor={COR.amarelo} rot={-3} fonte={44} />
		<Etq x={140} y={1000} texto="MS-DOS" cor="#fff" rot={3} fonte={56} />
	</Cena>
);

// 10. Foi considerado um dos maiores erros estratégicos do mundo corporativo.
const CenaMaiorErroEstrategico: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Predio x={700} y={1280} />
		</Svg>
		<div style={{position: "absolute", left: 60, top: 460, transform: "rotate(-6deg)", border: `10px solid ${COR.coral}`, borderRadius: 18, padding: "10px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: 62, color: COR.coral, background: "#171A2E"}}>
			MAIOR ERRO
			<br />
			ESTRATÉGICO
		</div>
	</Cena>
);

// 11. Enquanto os fabricantes de computador se multiplicaram, o software ficou com um único dono: a Microsoft.
const CenaUnicoDonoMicrosoft: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<line x1={540} y1={420} x2={540} y2={1180} stroke={N} strokeWidth={5} strokeDasharray="10 10" />
		</Svg>
		<Svg>
			{[[220, 600], [340, 820], [200, 1000], [380, 600]].map(([x, y], i) => (
				<rect key={i} x={x} y={y} width={90} height={70} rx={8} fill="#B8A98C" stroke={N} strokeWidth={4} />
			))}
			<Componente x={800} y={760} s={1.1} />
			<Estrela x={900} y={520} s={0.8} />
		</Svg>
		<Etq x={690} y={960} texto="Microsoft" cor={COR.amarelo} rot={-3} fonte={52} />
	</Cena>
);

// 12. Hoje, a empresa vale mais de 4 trilhões de dólares.
const Cena4Trilhoes: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={620} w={780} topo="HOJE, VALE" num="US$ 4+ TRI" base="" numFonte={100} baseFonte={30} />
		<Estrela x={110} y={560} s={1} />
		<Estrela x={920} y={520} s={1.1} />
	</Cena>
);

const CenaCtaGates2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={EMPREENDEDOR.roupa} peleCor={EMPREENDEDOR.pele} cabeloCor={EMPREENDEDOR.cabelo} />;
const CenaCardGates2: React.FC = () => <CardOriginal nome="MICROSOFT" fonte={180} />;

export const QUADROS_GATES_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do blefe que ganhou duas vezes?", Cena: com({antes: "Lembra do blefe que ", destaque: "ganhou duas vezes"}, p2(CenaRecapGates))},
	{n: 2, tempo: "4 s", titulo: "Revelação", texto: "Era Bill Gates, blefando com a IBM para criar a Microsoft.", Cena: com({antes: "Era ", destaque: "Bill Gates"}, p2(CenaRevelacaoGates))},
	{n: 3, tempo: "7,8 s", titulo: "IBM, 1980", texto: "Em 1980, a IBM queria lançar seu computador pessoal antes que a Apple dominasse o mercado.", Cena: com({antes: "Antes que a ", destaque: "Apple"}, p2(CenaIBM1980))},
	{n: 4, tempo: "13,8 s", titulo: "Sistema perfeito", texto: "Gates soube do plano e ligou direto para os executivos, dizendo que tinha o sistema operacional perfeito.", Cena: com({antes: "Tinha o sistema operacional ", destaque: "perfeito"}, p2(CenaLigouSistemaPerfeito))},
	{n: 5, tempo: "20,1 s", titulo: "Não tinha nada", texto: "Não tinha nada.", Cena: com({antes: "Não tinha ", destaque: "nada"}, p2(CenaNaoTinhaNadaP2))},
	{n: 6, tempo: "21,7 s", titulo: "Recusou", texto: "Na reunião, quando ofereceram comprar os direitos, ele recusou: queria só licenciar, para vender a outros fabricantes.", Cena: com({antes: "Ele ", destaque: "recusou"}, p2(CenaRecusouDireitos))},
	{n: 7, tempo: "27,7 s", titulo: "Executivo fala", texto: "Um executivo da IBM disse:", Cena: com({antes: "Um executivo da ", destaque: "IBM"}, p2(CenaExecutivoFala))},
	{n: 8, tempo: "29,7 s", titulo: "Citação", texto: '"Como os nossos lucros estão na venda dos computadores e não nesse negócio de software, tudo bem."', Cena: com({antes: "E não nesse negócio de ", destaque: "software"}, p2(CenaCitacaoIBM))},
	{n: 9, tempo: "35,3 s", titulo: "MS-DOS", texto: "Gates saiu correndo, comprou um sistema de um programador, por 50 mil dólares, e rebatizou de MS-DOS.", Cena: com({antes: "E rebatizou de ", destaque: "MS-DOS"}, p2(CenaComprouMsdos))},
	{n: 10, tempo: "41,3 s", titulo: "Maior erro", texto: "Foi considerado um dos maiores erros estratégicos do mundo corporativo.", Cena: com({antes: "Um dos ", destaque: "maiores erros estratégicos"}, p2(CenaMaiorErroEstrategico))},
	{n: 11, tempo: "45 s", titulo: "Único dono", texto: "Enquanto os fabricantes de computador se multiplicaram, o software ficou com um único dono: a Microsoft.", Cena: com({antes: "Ficou com um único dono: a ", destaque: "Microsoft"}, p2(CenaUnicoDonoMicrosoft))},
	{n: 12, tempo: "51 s", titulo: "4 trilhões", texto: "Hoje, a empresa vale mais de 4 trilhões de dólares.", Cena: com({antes: "Vale mais de ", destaque: "4 trilhões"}, p2(Cena4Trilhoes))},
	{n: 13, tempo: "54,8 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaGates2},
	{n: 14, tempo: "58,3 s", titulo: "Card final", texto: "Microsoft, Chuta a Empresa", Cena: CenaCardGates2},
];
