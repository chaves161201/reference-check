import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Svg, Nuvem, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 144 (Bill Gates / Microsoft / IBM). Instagram, modelo novo (12/12/2026):
// hook direto na aposta ("Duvido você adivinhar" é só etiqueta na tela), categoria escondida
// (nunca "sistema operacional", "software", "computador" nem "programa"). Nomes de Bill Gates,
// Microsoft, IBM, MS-DOS e a marca Apple (citada no .md só como contexto da IBM, e é uma das 3
// opções do TikTok) ficam reservados para a Parte 2.

const N = COR.navy;
const SW = 6;

export const EMPREENDEDOR = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: "#2F8F83", detalhe: "#fff"};
export const EXECUTIVO = {pele: "#E0B088", cabelo: "#8C8C8C", roupa: "#14142B", detalhe: COR.coral};
export const PROGRAMADOR = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#6E4527", detalhe: COR.amarelo};

// Prédio genérico (a "gigante" corporativa), sem nome nem logo.
export const Predio: React.FC<{x: number; y: number; w?: number; h?: number; cor?: string}> = ({x, y, w = 260, h = 620, cor = "#2A2F45"}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={0} y={-h} width={w} height={h} fill={cor} stroke={N} strokeWidth={SW} />
		{Array.from({length: 4}).map((_, r) =>
			Array.from({length: 3}).map((__, k) => <rect key={`${r}${k}`} x={24 + k * (w / 3.4)} y={-h + 40 + r * (h / 4.6)} width={w / 3.4 - 20} height={h / 4.6 - 24} fill="#3A4060" />),
		)}
	</g>
);

// Cartão de "componente" genérico (o que ele prometeu / comprou) — nunca um disquete nem ícone de software.
export const Componente: React.FC<{x: number; y: number; s?: number; fantasma?: boolean}> = ({x, y, s = 1, fantasma}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-70} y={-50} width={140} height={100} rx={12} fill={fantasma ? "none" : "#fff"} stroke={N} strokeWidth={fantasma ? 5 : SW} strokeDasharray={fantasma ? "10 8" : undefined} />
		{!fantasma && <circle cx={0} cy={0} r={22} fill={COR.turquesa} stroke={N} strokeWidth={4} />}
	</g>
);

// 1. Ele blefou duas vezes. (hook)
export const CenaHookGates: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Predio x={700} y={1280} />
			<Pessoa x={320} y={1300} s={1.1} tipo="pai" expr="feliz" {...EMPREENDEDOR} oculos bracoD={[90, -480]} bracoE={[-90, -280]} />
		</Svg>
		<div style={{position: "absolute", left: 640, top: 540, transform: "rotate(-6deg)", background: COR.amarelo, border: `8px solid ${N}`, borderRadius: 24, padding: "6px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: 130, color: N}}>
			2X
		</div>
		{hook && <Etq x={80} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaHookGatesHook: React.FC = () => <CenaHookGates hook />;

// 2. E ganhou as duas.
const CenaGanhouDuas: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.2} tipo="pai" expr="feliz" {...EMPREENDEDOR} oculos bracoD={[100, -560]} bracoE={[-100, -560]} />
		</Svg>
		{[-220, 220].map((dx, i) => (
			<div key={i} style={{position: "absolute", left: 540 + dx - 70, top: 420, fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.amarelo, WebkitTextStroke: `10px ${N}`, paintOrder: "stroke fill"}}>
				✓
			</div>
		))}
	</Cena>
);

// 3. Prometeu a uma gigante da tecnologia algo que nem existia.
const CenaPrometeuAlgo: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			<Pessoa
				x={360}
				y={1300}
				s={1.05}
				tipo="pai"
				expr="feliz"
				{...EMPREENDEDOR}
				oculos
				bracoD={[80, -600]}
				bracoE={[-90, -280]}
				frente={
					<g transform="translate(80 -600) rotate(-20)">
						<rect x={-18} y={-36} width={36} height={72} rx={8} fill="#fff" stroke={N} strokeWidth={4} />
					</g>
				}
			/>
			<Nuvem cx={760} cy={540} rx={250} ry={160} />
			<Componente x={760} y={560} s={0.65} fantasma />
			<text x={760} y={680} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={80} fill={COR.coral}>
				?
			</text>
		</Svg>
	</Cena>
);

// 4. Ela acreditou.
const CenaElaAcreditou: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Predio x={700} y={1280} w={220} h={420} />
			<Pessoa x={760} y={1300} s={0.95} tipo="pai" expr="feliz" {...EXECUTIVO} bracoD={[80, -460]} bracoE={[-80, -280]} />
		</Svg>
	</Cena>
);

// 5. Era 1980. Soube, por fontes seguras, que a gigante planejava um lançamento.
const CenaAno1980: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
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
			<rect x={700} y={940} width={190} height={130} rx={6} fill="#C9C9D6" stroke={N} strokeWidth={5} />
			<text x={795} y={1020} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={70} fill={N}>
				?
			</text>
			<Pessoa x={790} y={1300} s={0.9} tipo="pai" expr="pensativo" {...EXECUTIVO} bracoE={[-70, -260]} bracoD={[60, -260]} />
		</Svg>
	</Cena>
);

// 6. Ligou direto para os executivos e disse que tinha o que faltava.
const CenaLigouExecutivos: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
		</Svg>
		<Svg>
			<Pessoa
				x={420}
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
		<Balao x={560} y={430} w={440}>
			Tenho o que falta.
		</Balao>
	</Cena>
);

// 7. Não tinha nada.
const CenaNaoTinhaNada: React.FC = () => (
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
export {CenaNaoTinhaNada as CenaCapaGates};

// 8. Mas não voltou atrás.
const CenaNaoVoltouAtras: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.2} tipo="pai" expr="bravo" {...EMPREENDEDOR} oculos bracoD={[90, -240]} bracoE={[-90, -240]} />
		</Svg>
		<div style={{position: "absolute", left: 640, top: 480, transform: "rotate(8deg)", fontFamily: FONTE, fontWeight: 700, fontSize: 130, color: COR.coral}}>
			!
		</div>
	</Cena>
);

// 9. Perguntaram se podiam comprar os direitos. Ele disse que não.
const CenaReuniaoDireitos: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
			<rect x={320} y={1060} width={440} height={150} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1300} s={1} tipo="pai" expr="neutro" {...EMPREENDEDOR} oculos cabecaRot={-8} bracoD={[70, -260]} bracoE={[-80, -260]} />
			<Pessoa x={760} y={1300} s={1} tipo="pai" expr="pensativo" {...EXECUTIVO} bracoE={[-70, -260]} bracoD={[60, -260]} />
		</Svg>
		<Balao x={560} y={420} w={420}>
			Comprar os direitos?
		</Balao>
	</Cena>
);

// 10. Queria só uma licença, para vender a outros também.
const CenaLicenca: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={300} y={1000} width={480} height={300} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			{[1040, 1100, 1160, 1220].map((y, i) => (
				<line key={i} x1={340} y1={y} x2={720} y2={y} stroke={N} strokeWidth={4} strokeDasharray="10 8" />
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1340} s={1.05} tipo="pai" expr="feliz" {...EMPREENDEDOR} oculos bracoD={[0, -380]} bracoE={[-90, -300]} />
		</Svg>
		<div style={{position: "absolute", left: 90, top: 600, transform: "rotate(-8deg)", border: `10px solid ${COR.coral}`, borderRadius: 18, padding: "8px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: 70, color: COR.coral, background: "#FFE9C7"}}>
			SÓ LICENÇA
		</div>
	</Cena>
);

// 11. A gigante aceitou, achando que o lucro estava em outro lugar.
const CenaGiganteAceitou: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#5DB8AD" />
		</Svg>
		<Svg>
			<Predio x={700} y={1280} w={220} h={420} cor="#2F6F65" />
			<Pessoa x={760} y={1300} s={0.95} tipo="pai" expr="feliz" {...EXECUTIVO} bracoD={[80, -460]} bracoE={[-80, -280]} />
			<Pontos de={[300, 1000]} para={[300, 760]} />
			<Nuvem cx={300} cy={560} rx={200} ry={130} />
			<text x={300} y={590} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
				$
			</text>
		</Svg>
		<svg width={220} height={120} viewBox="0 0 220 120" style={{position: "absolute", left: 180, top: 700, overflow: "visible"}}>
			<path d="M10 60 L190 60 M150 20 L200 60 L150 100" fill="none" stroke={N} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	</Cena>
);

// 12. Saiu correndo atrás de quem tinha o que prometera.
const CenaSaiuCorrendo: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
		</Svg>
		<Svg>
			{[760, 820, 880].map((x, i) => (
				<line key={i} x1={x} y1={900 + i * 30} x2={x + 60} y2={900 + i * 30} stroke={N} strokeWidth={6} opacity={0.4} />
			))}
			<Pessoa x={540} y={1310} s={1.1} tipo="pai" expr="pensativo" {...EMPREENDEDOR} oculos cabecaRot={-6} bracoD={[120, -360]} bracoE={[-130, -200]} />
		</Svg>
	</Cena>
);

// 13. Comprou por 50 mil dólares, de um programador, e trocou o nome.
const CenaComprou50Mil: React.FC = () => (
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
		<Etq x={620} y={1000} texto="US$ 50 mil" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 14. Os fabricantes se multiplicaram. O produto dele ficou sem concorrência.
const CenaFabricantesMultiplicaram: React.FC = () => (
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
	</Cena>
);

// 15. Foi chamado de sortudo.
const CenaChamadoSortudo: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
		</Svg>
		<Svg>
			<Pessoa x={760} y={1300} s={0.95} tipo="pai" expr="bravo" {...EXECUTIVO} bracoD={[-80, -480]} bracoE={[-80, -260]} />
			<Pessoa x={340} y={1310} s={1.05} tipo="pai" expr="neutro" {...EMPREENDEDOR} oculos bracoE={[-80, -260]} bracoD={[70, -260]} />
		</Svg>
		<Balao x={60} y={440} w={520}>
			Isso foi sorte!
		</Balao>
	</Cena>
);

// 16. Mas tinha enxergado o que quase ninguém via: que programas também eram um produto.
const CenaEnxergouProduto: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.1} tipo="pai" expr="sonhando" {...EMPREENDEDOR} oculos bracoD={[100, -520]} bracoE={[-90, -300]} />
			<Componente x={540} y={540} s={1.1} />
		</Svg>
		<Estrela x={240} y={480} s={0.9} />
		<Estrela x={840} y={460} s={1} />
	</Cena>
);

// 17. Virou um dos homens mais ricos do mundo.
const CenaHomemRico: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={300} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1320} s={1.2} tipo="pai" expr="feliz" {...EMPREENDEDOR} oculos bracoD={[110, -520]} bracoE={[-110, -520]} />
		</Svg>
		<Estrela x={160} y={520} s={1} />
		<Estrela x={900} y={500} s={1.1} />
		<Estrela x={540} y={420} s={0.8} />
	</Cena>
);

// 18. Chegou a valer 100 bilhões de dólares.
const Cena100Bi: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Cartao x={150} y={650} w={780} topo="CHEGOU A VALER" num="US$ 100 BI" base="" numFonte={110} baseFonte={30} />
	</Cena>
);

// 19. Hoje, segundo a Forbes, são mais de 105 bilhões de dólares.
const Cena105BiHoje: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={620} w={780} topo="HOJE (FORBES)" num="US$ 105+ BI" base="" numFonte={96} baseFonte={30} />
		<Estrela x={110} y={560} s={1} />
		<Estrela x={920} y={520} s={1.1} />
	</Cena>
);

const CenaCtaDiretoGates: React.FC = () => <CtaDireto tipo="cliente" camisaCor={EMPREENDEDOR.roupa} peleCor={EMPREENDEDOR.pele} cabeloCor={EMPREENDEDOR.cabelo} />;

// 3 opções (só na Parte 1 do TikTok): a certa (Microsoft) + 2 gigantes de tecnologia reais e conhecidas
// no Brasil, de fama parecida. Posição alternada (ver producao.json: Gillette usou A; esta usa C).
export const OPCOES_GATES: [string, string, string] = ["Apple", "Google", "Microsoft"];

export const BASE_GATES: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Ele blefou duas vezes.", Cena: com({antes: "Ele blefou ", destaque: "duas vezes"}, CenaHookGatesHook)},
	{n: 2, tempo: "1,8 s", titulo: "Ganhou as duas", texto: "E ganhou as duas.", Cena: com({antes: "E ", destaque: "ganhou as duas"}, CenaGanhouDuas)},
	{n: 3, tempo: "3,1 s", titulo: "Prometeu algo", texto: "Prometeu a uma gigante da tecnologia algo que nem existia.", Cena: com({antes: "Prometeu a uma gigante da tecnologia algo que ", destaque: "nem existia"}, CenaPrometeuAlgo)},
	{n: 4, tempo: "7 s", titulo: "Ela acreditou", texto: "Ela acreditou.", Cena: com({antes: "Ela ", destaque: "acreditou"}, CenaElaAcreditou)},
	{n: 5, tempo: "8,2 s", titulo: "1980", texto: "Era 1980. Soube, por fontes seguras, que a gigante planejava um lançamento.", Cena: com({antes: "Era ", destaque: "1980"}, CenaAno1980)},
	{n: 6, tempo: "13,2 s", titulo: "Ligou", texto: "Ligou direto para os executivos e disse que tinha o que faltava.", Cena: com({antes: "Disse que tinha o que ", destaque: "faltava"}, CenaLigouExecutivos)},
	{n: 7, tempo: "18,2 s", titulo: "Não tinha nada", texto: "Não tinha nada.", Cena: com({antes: "Não tinha ", destaque: "nada"}, CenaNaoTinhaNada)},
	{n: 8, tempo: "19,8 s", titulo: "Não voltou atrás", texto: "Mas não voltou atrás.", Cena: com({antes: "Mas não ", destaque: "voltou atrás"}, CenaNaoVoltouAtras)},
	{n: 9, tempo: "21,5 s", titulo: "Direitos", texto: "Perguntaram se podiam comprar os direitos. Ele disse que não.", Cena: com({antes: "Ele disse que ", destaque: "não"}, CenaReuniaoDireitos)},
	{n: 10, tempo: "25,8 s", titulo: "Licença", texto: "Queria só uma licença, para vender a outros também.", Cena: com({antes: "Queria só uma ", destaque: "licença"}, CenaLicenca)},
	{n: 11, tempo: "29,3 s", titulo: "Gigante aceitou", texto: "A gigante aceitou, achando que o lucro estava em outro lugar.", Cena: com({antes: "O lucro estava em ", destaque: "outro lugar"}, CenaGiganteAceitou)},
	{n: 12, tempo: "33,5 s", titulo: "Correndo", texto: "Saiu correndo atrás de quem tinha o que prometera.", Cena: com({antes: "Atrás de quem tinha o que ", destaque: "prometera"}, CenaSaiuCorrendo)},
	{n: 13, tempo: "36,8 s", titulo: "50 mil dólares", texto: "Comprou por 50 mil dólares, de um programador, e trocou o nome.", Cena: com({antes: "Comprou por ", destaque: "50 mil dólares"}, CenaComprou50Mil)},
	{n: 14, tempo: "41 s", titulo: "Sem concorrência", texto: "Os fabricantes se multiplicaram. O produto dele ficou sem concorrência.", Cena: com({antes: "O produto dele ficou ", destaque: "sem concorrência"}, CenaFabricantesMultiplicaram)},
	{n: 15, tempo: "44,8 s", titulo: "Sortudo", texto: "Foi chamado de sortudo.", Cena: com({antes: "Foi chamado de ", destaque: "sortudo"}, CenaChamadoSortudo)},
	{n: 16, tempo: "46,3 s", titulo: "Enxergou o produto", texto: "Mas tinha enxergado o que quase ninguém via: que programas também eram um produto.", Cena: com({antes: "Que programas também eram ", destaque: "um produto"}, CenaEnxergouProduto)},
	{n: 17, tempo: "51,2 s", titulo: "Homem rico", texto: "Virou um dos homens mais ricos do mundo.", Cena: com({antes: "Um dos homens ", destaque: "mais ricos"}, CenaHomemRico)},
	{n: 18, tempo: "54,2 s", titulo: "100 bi", texto: "Chegou a valer 100 bilhões de dólares.", Cena: com({antes: "Chegou a valer ", destaque: "100 bilhões"}, Cena100Bi)},
	{n: 19, tempo: "56,5 s", titulo: "105 bi hoje", texto: "Hoje, segundo a Forbes, são mais de 105 bilhões de dólares.", Cena: com({antes: "Hoje, segundo a Forbes, são mais de ", destaque: "105 bilhões"}, Cena105BiHoje)},
	{n: 20, titulo: "CTA", tempo: "59,8 s", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoGates},
	{n: 21, titulo: "Card final", tempo: "62,6 s", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
