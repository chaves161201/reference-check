import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Nuvem, Svg, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 77 (Jerry Baldwin / Gordon Bowker / Zev Siegl, os três professores fundadores). VERSÃO 3
// (14/12/2026, Instagram, modelo novo de 12/12/2026): hook direto na aposta (o "Duvido você adivinhar" é só
// etiqueta na tela), categoria escondida (nunca "café", "chá", "cafeteira" nem o nome da cidade/empresa na
// narração/tela), sem as 3 opções. A cena de CTA é a "Comenta aí!" direta. A Parte 1 do TikTok reaproveita este
// mesmo roteiro (ver cenasKit.comCtaOpcoes). NOTA: segunda história de Starbucks na série (ver REVISAO.md).

const N = COR.navy;
const SW = 6;

export const AMIGO1 = {pele: "#F2C6A0", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"}; // Jerry (reservado p/ P2)
export const AMIGO2 = {pele: "#E0B088", cabelo: "#4A2F1C", roupa: "#6E8F6E", detalhe: "#fff"}; // Gordon
export const AMIGA3 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#8A5A3C", detalhe: "#fff"}; // Zev

// Fachada genérica de loja (porta + vitrine), sem nome nem logotipo nenhum.
const Fachada: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-220} y={-360} width={440} height={360} fill="#D9B27A" stroke={N} strokeWidth={SW + 2} />
		<rect x={-160} y={-280} width={130} height={170} rx={6} fill="#BFE6F2" stroke={N} strokeWidth={6} />
		<rect x={30} y={-280} width={130} height={170} rx={6} fill="#BFE6F2" stroke={N} strokeWidth={6} />
		<rect x={-36} y={-150} width={72} height={150} rx={8} fill="#5A3A24" stroke={N} strokeWidth={6} />
		<circle cx={24} cy={-75} r={6} fill={COR.amarelo} />
		<rect x={-220} y={-394} width={440} height={40} fill={N} />
	</g>
);

// 1. Três amigos abriram um point. (hook)
const CenaTresAmigosHook: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			<Fachada x={540} y={1180} s={1.05} />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={0.85} tipo="pai" expr="feliz" {...AMIGO1} bracoD={[80, -240]} bracoE={[-40, -220]} />
			<Pessoa x={540} y={1190} s={0.85} tipo="pai" expr="feliz" {...AMIGO2} bracoE={[-70, -240]} bracoD={[50, -230]} />
			<Pessoa x={750} y={1190} s={0.85} tipo="menina" expr="feliz" {...AMIGA3} tipoCabelo="curto" bracoE={[-60, -220]} bracoD={[70, -230]} />
		</Svg>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaTresAmigosHookOn: React.FC = () => <CenaTresAmigosHook hook />;

// 2. Nenhum dos três entendia nada de administrar um negócio.
const CenaLeigos: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={0.95} tipo="pai" expr="pensativo" {...AMIGO1} oculos bracoD={[80, -260]} bracoE={[-40, -230]} frente={<rect x={40} y={-260} width={70} height={90} fill="#fff" stroke={N} strokeWidth={5} />} />
			<Pessoa x={540} y={1190} s={0.95} tipo="pai" expr="pensativo" {...AMIGO2} bracoE={[-70, -260]} bracoD={[50, -230]} frente={<rect x={-10} y={-280} width={60} height={70} fill="#fff" stroke={N} strokeWidth={5} />} />
			<Pessoa x={750} y={1190} s={0.95} tipo="menina" expr="surpreso" {...AMIGA3} tipoCabelo="curto" bracoE={[-60, -260]} bracoD={[70, -230]} />
		</Svg>
		{/* livro de contabilidade genérico com cifrões riscados */}
		<div style={{position: "absolute", left: 760, top: 560, width: 170, height: 130, background: "#fff", border: `6px solid ${N}`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 70, color: COR.coral}}>
			?
		</div>
	</Cena>
);

// 3. No fim dos anos 1960, os três só queriam algo que não encontravam na cidade deles.
const CenaAnos1960: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={70} y={520} width={210} height={420} fill="#BFD4F0" stroke={N} strokeWidth={5} />
			<rect x={800} y={560} width={210} height={380} fill="#A9C2E8" stroke={N} strokeWidth={5} />
			{[0, 1].map((r) =>
				[0, 1].map((c) => <rect key={`${r}${c}`} x={100 + c * 90} y={560 + r * 150} width={50} height={60} fill="#E8F4FF" />),
			)}
			{[0, 1].map((r) =>
				[0, 1].map((c) => <rect key={`${r}${c}`} x={830 + c * 90} y={600 + r * 140} width={50} height={60} fill="#E8F4FF" />),
			)}
			<rect x={0} y={1080} width={W} height={H - 1080} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.05} tipo="pai" expr="triste" {...AMIGO1} bracoE={[-80, -260]} bracoD={[60, -230]} />
		</Svg>
		<Etq x={70} y={460} texto="Anos 1960" cor={COR.amarelo} rot={-3} fonte={54} />
	</Cena>
);

// 4. Não existia por perto. Viajavam três horas até outro país atrás do que procuravam.
const CenaViagem: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
			{/* duas massas de terra separadas por uma linha pontilhada (fronteira genérica) */}
			<ellipse cx={280} cy={1120} rx={260} ry={120} fill="#B8CDA0" stroke={N} strokeWidth={6} />
			<ellipse cx={820} cy={1120} rx={260} ry={120} fill="#B8CDA0" stroke={N} strokeWidth={6} />
			<path d="M 540 1000 L 540 1240" stroke={N} strokeWidth={6} strokeDasharray="10 12" />
		</Svg>
		<Svg>
			{/* carro simples cruzando a fronteira */}
			<g transform="translate(420 1060)">
				<rect x={-70} y={-30} width={140} height={46} rx={16} fill={COR.coral} stroke={N} strokeWidth={6} />
				<rect x={-40} y={-56} width={80} height={32} rx={10} fill="#CFE9F5" stroke={N} strokeWidth={5} />
				<circle cx={-40} cy={20} r={16} fill={N} />
				<circle cx={40} cy={20} r={16} fill={N} />
			</g>
		</Svg>
		<Cartao x={620} y={760} w={360} topo="VIAGEM DE" num="3 HORAS" base="ATÉ OUTRO PAÍS" numFonte={90} baseFonte={32} />
	</Cena>
);

// 5. Cansados da distância, decidiram abrir o próprio point, sem esperar ganhar nada com isso.
export const CenaDecisao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			<Fachada x={540} y={1180} s={0.95} />
		</Svg>
		<Svg>
			<Pessoa x={340} y={1190} s={0.85} tipo="pai" expr="feliz" {...AMIGO1} bracoD={[90, -420]} bracoE={[-40, -230]} />
			<Pessoa x={740} y={1190} s={0.85} tipo="pai" expr="feliz" {...AMIGO2} bracoE={[-90, -420]} bracoD={[40, -230]} />
		</Svg>
		{/* carimbo inclinado */}
		<div style={{position: "absolute", left: 300, top: 560, width: 480, boxSizing: "border-box", border: `10px solid ${COR.coral}`, borderRadius: 16, padding: "16px 10px", textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 56, color: COR.coral, transform: "rotate(-8deg)", letterSpacing: 2}}>
			SEM LUCRO
		</div>
	</Cena>
);

// 6. Sabiam que ninguém ao redor era exigente, mas insistiram no melhor que existia.
const CenaOMelhor: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={540} cy={760} r={280} fill="#2E3558" opacity={0.85} />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#2A2F45" />
		</Svg>
		<Svg>
			{/* prateleira com três potes genéricos, um deles com estrela (o melhor) */}
			<rect x={340} y={940} width={400} height={16} fill="#5A3A24" />
			{[0, 1, 2].map((i) => (
				<rect key={i} x={380 + i * 110} y={840} width={70} height={100} rx={10} fill="#E8E4D0" stroke={N} strokeWidth={5} />
			))}
		</Svg>
		<Estrela x={600} y={760} s={1.3} />
		<Svg>
			<Pessoa x={740} y={1190} s={0.95} tipo="pai" expr="feliz" {...AMIGA3} bracoE={[-90, -420]} bracoD={[50, -260]} />
		</Svg>
	</Cena>
);

// 7. Juntaram pouco dinheiro cada um, pegaram um empréstimo pequeno e alugaram um ponto simples.
const CenaDinheiroPonto: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={0.9} tipo="pai" expr="feliz" {...AMIGO1} bracoD={[90, -300]} bracoE={[-40, -230]} />
			<Pessoa x={540} y={1190} s={0.9} tipo="pai" expr="feliz" {...AMIGO2} bracoE={[-90, -300]} bracoD={[40, -230]} />
			<Pessoa x={760} y={1190} s={0.9} tipo="menina" expr="feliz" {...AMIGA3} tipoCabelo="curto" bracoE={[-60, -260]} bracoD={[60, -230]} />
			{/* moedas genéricas empilhadas no centro */}
			{[0, 1, 2].map((i) => (
				<ellipse key={i} cx={540} cy={1040 - i * 22} rx={70} ry={18} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			))}
		</Svg>
		<Etq x={70} y={430} texto="Ponto alugado" cor="#fff" rot={-3} fonte={48} />
	</Cena>
);

// 8. Faltava só um nome. Lembraram de um marinheiro de um romance clássico sobre o mar.
const CenaNomeLivro: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#3B7FA6" />
		</Svg>
		<Svg>
			<Pontos de={[540, 1000]} para={[540, 760]} />
			<Nuvem cx={540} cy={560} rx={300} ry={170} />
		</Svg>
		{/* dentro do balão: livro aberto com ondas e um pequeno barco */}
		<Svg>
			<path d="M 420 580 L 540 560 L 660 580 L 660 660 L 540 640 L 420 660 Z" fill="#fff" stroke={N} strokeWidth={6} strokeLinejoin="round" />
			<path d="M 440 610 Q 490 590 540 610 Q 590 590 640 610" fill="none" stroke="#3B6EA5" strokeWidth={6} />
			<path d="M 500 540 L 520 500 L 560 500 L 580 540 Z" fill="#E6E6F0" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		</Svg>
		<Svg>
			<Pessoa x={820} y={1190} s={1.0} tipo="pai" expr="pensativo" {...AMIGO1} oculos bracoE={[-70, -300]} bracoD={[60, -260]} />
		</Svg>
	</Cena>
);

// 9. Em abril de 1971, abriram as portas pela primeira vez.
const CenaAbertura1971: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			<Fachada x={540} y={1180} s={1.1} />
		</Svg>
		<Etq x={70} y={420} texto="Abril de 1971" cor={COR.amarelo} rot={-3} fonte={52} />
		<Estrela x={880} y={520} s={1} />
		<Estrela x={160} y={600} s={0.9} />
	</Cena>
);

// 10. Nos dez anos seguintes, abriram outras três unidades na mesma cidade, sem pressa nenhuma.
const CenaDezAnos: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#5DB8AD" />
		</Svg>
		<Svg>
			{[0, 1, 2, 3].map((i) => (
				<Fachada key={i} x={210 + i * 220} y={1200} s={0.45} />
			))}
		</Svg>
		<Etq x={70} y={430} texto="10 anos depois" cor="#fff" rot={-2} fonte={46} />
	</Cena>
);

// 11. Faltava só a visão de um grande empreendedor para virar gigante, mas essa é outra história.
const CenaOutraHistoria: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
			{/* porta entreaberta com luz forte vindo de dentro, silhueta chegando */}
			<rect x={440} y={600} width={200} height={580} fill="#FFE9C7" opacity={0.9} />
			<rect x={420} y={580} width={240} height={30} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="neutro" pele="#3A4060" cabelo="#1C2038" roupa="#1C2038" detalhe="#1C2038" bracoE={[-60, -260]} bracoD={[60, -260]} />
		</Svg>
		<Etq x={620} y={500} texto="outra história" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 12. Hoje, são mais de 41 mil pontos espalhados pelo mundo.
const CenaHoje41Mil: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={760} r={340} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
			<path d="M 200 760 L 880 760 M 540 420 L 540 1100" stroke="#fff" strokeWidth={4} opacity={0.5} />
		</Svg>
		<Cartao x={150} y={470} w={780} topo="HOJE, MAIS DE" num="41 MIL" base="PONTOS NO MUNDO" numFonte={150} baseFonte={34} />
		<Estrela x={130} y={900} s={1} />
		<Estrela x={900} y={420} s={0.9} />
		<Estrela x={880} y={980} s={1.1} />
	</Cena>
);

const CenaCtaDiretoStarbucksOrigem: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.turquesa} />;

export const BASE_STARBUCKSORIGEM_V3: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Três amigos abriram um point.", Cena: com({antes: "Três amigos abriram um ", destaque: "point"}, CenaTresAmigosHookOn)},
	{n: 2, tempo: "2,2 s", titulo: "Leigos", texto: "Nenhum dos três entendia nada de administrar um negócio.", Cena: com({antes: "Nenhum dos três entendia nada de administrar um ", destaque: "negócio"}, CenaLeigos)},
	{n: 3, tempo: "5,8 s", titulo: "Anos 1960", texto: "No fim dos anos 1960, os três só queriam algo que não encontravam na cidade deles.", Cena: com({antes: "No fim dos ", destaque: "anos 1960"}, CenaAnos1960)},
	{n: 4, tempo: "11,3 s", titulo: "Viagem", texto: "Não existia por perto. Viajavam três horas até outro país atrás do que procuravam.", Cena: com({antes: "Viajavam ", destaque: "três horas"}, CenaViagem)},
	{n: 5, tempo: "16,5 s", titulo: "A decisão", texto: "Cansados da distância, decidiram abrir o próprio point, sem esperar ganhar nada com isso.", Cena: com({antes: "Decidiram abrir o próprio point, ", destaque: "sem esperar ganhar nada"}, CenaDecisao)},
	{n: 6, tempo: "22 s", titulo: "O melhor", texto: "Sabiam que ninguém ao redor era exigente, mas insistiram no melhor que existia.", Cena: com({antes: "Insistiram ", destaque: "no melhor"}, CenaOMelhor)},
	{n: 7, tempo: "27,2 s", titulo: "Ponto alugado", texto: "Juntaram pouco dinheiro cada um, pegaram um empréstimo pequeno e alugaram um ponto simples.", Cena: com({antes: "Alugaram um ", destaque: "ponto simples"}, CenaDinheiroPonto)},
	{n: 8, tempo: "32,8 s", titulo: "O nome", texto: "Faltava só um nome. Lembraram de um marinheiro de um romance clássico sobre o mar.", Cena: com({antes: "Lembraram de um ", destaque: "marinheiro"}, CenaNomeLivro)},
	{n: 9, tempo: "38,2 s", titulo: "1971", texto: "Em abril de 1971, abriram as portas pela primeira vez.", Cena: com({antes: "Em abril de ", destaque: "1971"}, CenaAbertura1971)},
	{n: 10, tempo: "42,2 s", titulo: "10 anos", texto: "Nos dez anos seguintes, abriram outras três unidades na mesma cidade, sem pressa nenhuma.", Cena: com({antes: "Nos ", destaque: "dez anos"}, CenaDezAnos)},
	{n: 11, tempo: "47,3 s", titulo: "Outra história", texto: "Faltava só a visão de um grande empreendedor para virar gigante, mas essa é outra história.", Cena: com({antes: "Essa é ", destaque: "outra história"}, CenaOutraHistoria)},
	{n: 12, tempo: "51,8 s", titulo: "41 mil", texto: "Hoje, são mais de 41 mil pontos espalhados pelo mundo.", Cena: com({antes: "Hoje, são mais de ", destaque: "41 mil"}, CenaHoje41Mil)},
	{n: 13, tempo: "54 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoStarbucksOrigem},
	{n: 14, tempo: "56,6 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

export const OPCOES_STARBUCKSORIGEM_V3: [string, string, string] = ["Fran's Café", "Octavio Café", "Starbucks"];
