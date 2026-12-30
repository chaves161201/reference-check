import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import {Cena, PELE, Svg} from "./cenasBarbieV2";
import {Carimbo} from "./cenasMonopolyV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 09 (David McConnell / Avon). Modelo novo do Instagram (12/12/2026): hook direto
// na aposta, categoria escondida (nunca "perfume", "cosmético", "Avon" nem "McConnell" na Parte 1),
// sem as 3 opções no Instagram. Pessoas de src/pessoasV2.tsx (tipo "pai"/"mae"). O produto-isca
// (enciclopédias) pode aparecer; o brinde nunca é chamado de perfume, só "frasco".

const N = COR.navy;
const SW = 6;

export const MCCONNELL = {pele: "#E0B088", cabelo: "#3A2A20", roupa: "#2F3E55", detalhe: "#FFE135"};
export const CLIENTE = (roupa: string, cabelo = "#4A2F1C") => ({pele: PELE, cabelo, roupa, detalhe: "#fff"});

// Rua genérica do fim do século 19: calçamento, casas geminadas, poste a gás. Sem nada que identifique local.
export const RuaAntiga: React.FC<{cor?: string}> = ({cor = "#E4DCC8"}) => (
	<Svg>
		<rect width={W} height={H} fill={cor} />
		{[0, 1, 2].map((i) => (
			<rect key={i} x={30 + i * 350} y={400} width={320} height={580} fill={["#D9CBAE", "#C9B896", "#D9CBAE"][i]} stroke={N} strokeWidth={SW} />
		))}
		{[0, 1, 2].map((i) => (
			<rect key={i} x={110 + i * 350} y={460} width={100} height={120} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		))}
		<rect x={0} y={980} width={W} height={H - 980} fill="#9C9C92" />
		<rect x={0} y={972} width={W} height={10} fill={N} />
		{Array.from({length: 4}).map((_, r) => (
			<g key={r}>
				{Array.from({length: 9}).map((__, c) => (
					<rect key={c} x={c * 130 + (r % 2) * 60 - 20} y={1000 + r * 40} width={110} height={30} fill="#ADADA2" stroke="#8C8C82" strokeWidth={1.5} />
				))}
			</g>
		))}
		<g transform="translate(940 680)">
			<rect x={-8} y={0} width={16} height={300} fill="#3A3A3A" />
			<rect x={-30} y={-54} width={60} height={60} fill="#FFE9A8" stroke={N} strokeWidth={4} />
			<path d="M -30 -54 L 0 -84 L 30 -54 Z" fill="#3A3A3A" />
		</g>
	</Svg>
);

// Maleta aberta/fechada com livros ou frascos visíveis dentro. Origem: topo da maleta.
export const Maleta: React.FC<{x: number; y: number; s?: number; conteudo: "livros" | "frascos"; aberta?: boolean}> = ({x, y, s = 1, conteudo, aberta = true}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-90} y={0} width={180} height={110} rx={8} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<rect x={-90} y={0} width={180} height={18} fill="#6E4527" />
		{aberta ? (
			<>
				<path d="M -90 0 L -70 -92 L 70 -92 L 90 0 Z" fill="#B58C5A" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				{conteudo === "livros" &&
					[-46, -10, 26].map((lx, i) => (
						<g key={i} transform={`translate(${lx} -40) rotate(${(i - 1) * 4})`}>
							<rect x={-24} y={-36} width={48} height={60} rx={3} fill={["#6A6A8E", "#9C7CD1", "#2F8F83"][i]} stroke={N} strokeWidth={4} />
							<rect x={-24} y={-36} width={6} height={60} fill="#fff" opacity={0.3} />
						</g>
					))}
				{conteudo === "frascos" &&
					[-46, -10, 26].map((lx, i) => (
						<g key={i} transform={`translate(${lx} -30)`}>
							<rect x={-14} y={-46} width={28} height={44} rx={5} fill="#CDBFF0" stroke={N} strokeWidth={4} />
							<rect x={-7} y={-58} width={14} height={14} fill="#E8B26C" stroke={N} strokeWidth={3} />
						</g>
					))}
			</>
		) : (
			<rect x={-94} y={-18} width={188} height={20} rx={6} fill="#6E4527" stroke={N} strokeWidth={5} />
		)}
		<rect x={-14} y={-24} width={28} height={24} rx={4} fill="#C9B58A" stroke={N} strokeWidth={4} />
	</g>
);

// Pequeno frasco genérico (brinde), sem rótulo nem formato de perfume: um vidro simples com rolha.
export const Frasco: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-26} y={-16} width={52} height={78} rx={10} fill="#CDBFF0" stroke={N} strokeWidth={SW} />
		<rect x={-26} y={10} width={52} height={10} fill="#fff" opacity={0.35} />
		<rect x={-12} y={-44} width={24} height={30} fill="#E8B26C" stroke={N} strokeWidth={5} />
		<ellipse cx={0} cy={-46} rx={14} ry={6} fill="#C99461" stroke={N} strokeWidth={3} />
	</g>
);

// Pilha de livros genéricos, sem título.
export const PilhaLivros: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{[0, 1, 2, 3].map((i) => (
			<rect key={i} x={-70 + i * 3} y={-i * 24} width={140} height={22} rx={3} fill={["#6A6A8E", "#9C7CD1", "#2F8F83", "#E8553D"][i]} stroke={N} strokeWidth={4} />
		))}
	</g>
);

// Porta genérica de casa, com maçaneta; `fechada` adiciona carimbo de recusa.
export const Porta: React.FC<{x: number; y: number; w?: number; h?: number; cor?: string}> = ({x, y, w = 160, h = 320, cor = "#9C8B6B"}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={0} y={0} width={w} height={h} rx={6} fill={cor} stroke={N} strokeWidth={SW} />
		<rect x={w * 0.14} y={h * 0.12} width={w * 0.72} height={h * 0.32} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<circle cx={w * 0.82} cy={h * 0.56} r={9} fill={COR.amarelo} stroke={N} strokeWidth={3} />
	</g>
);

// ---------- cenas ----------

// 1. Ninguém queria comprar o que ele vendia. (hook: etiqueta só na tela)
const CenaHookAvon: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4DCC8">
		<RuaAntiga />
		<Svg>
			{[140, 420, 700].map((x, i) => (
				<Porta key={i} x={x} y={560} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1180} s={1.05} tipo="pai" expr="triste" {...MCCONNELL} bracoE={[-70, -260]} bracoD={[150, -330]} frente={<Maleta x={120} y={-330} s={0.55} conteudo="livros" />} />
		</Svg>
		<Carimbo texto="NÃO" x={160} y={660} rot={-10} fonte={90} />
		<Carimbo texto="NÃO" x={700} y={700} rot={7} fonte={90} />
		{hook && <Etq x={60} y={380} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaHookAvonHook: React.FC = () => <CenaHookAvon hook />;

// 2. O que todo mundo queria, ele dava de graça. Fim do século 19, nos Estados Unidos.
const CenaDeGraca: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#C9C9D6" />
			<rect x={0} y={992} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={640} y={1190} s={1.0} tipo="mae" expr="feliz" {...CLIENTE("#E36FA0")} tipoCabelo="coque" bracoE={[-170, -360]} bracoD={[-40, -200]} frente={<Frasco x={-170} y={-350} s={1.1} />} />
		</Svg>
		<Etq x={60} y={450} texto="de graça" cor={COR.amarelo} rot={-3} fonte={64} />
		<Etq x={480} y={1120} texto="Estados Unidos, século 19" cor="#fff" rot={-2} fonte={36} />
	</Cena>
);

// 3. Um rapaz de 16 anos tentava vender, de porta em porta, uma coleção de enciclopédias.
const CenaRapaz16: React.FC = () => (
	<Cena fundo="#E4DCC8">
		<RuaAntiga cor="#EADFC6" />
		<Svg>
			<Pessoa x={540} y={1190} s={1.05} tipo="pai" expr="pensativo" {...MCCONNELL} bracoE={[-80, -300]} bracoD={[110, -250]} frente={<Maleta x={110} y={-250} s={0.6} conteudo="livros" />} />
		</Svg>
		<Etq x={620} y={440} texto="16 anos" cor={COR.amarelo} rot={3} fonte={72} />
	</Cena>
);

// 4. Quase ninguém abria a porta, e os poucos que abriam raramente compravam as enciclopédias.
const CenaPortaFechada: React.FC = () => (
	<Cena fundo="#D8D8D0">
		<Svg>
			<rect width={W} height={H} fill="#D8D8D0" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#A8A89C" />
		</Svg>
		<Svg>
			<Porta x={400} y={480} w={280} h={560} cor="#8C7A5A" />
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={1.0} tipo="pai" expr="triste" {...MCCONNELL} bracoE={[-170, -300]} bracoD={[70, -260]} frente={<PilhaLivros x={-170} y={-280} s={0.55} />} />
		</Svg>
		<Carimbo texto="RARAMENTE" x={430} y={760} rot={-9} fonte={60} />
		<Etq x={60} y={440} texto="raramente compravam" cor="#fff" rot={-3} fonte={42} />
	</Cena>
);

// 5. Ele via a mesma decepção se repetir, porta após porta.
const CenaDecepcao: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
		</Svg>
		<Svg>
			{[180, 540, 900].map((x, i) => (
				<Porta key={i} x={x - 80} y={520} w={160} h={320} cor={i === 1 ? "#8C7A5A" : "#9C8B6B"} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1200} s={1.1} tipo="pai" expr="triste" {...MCCONNELL} bracoE={[-90, -260]} bracoD={[90, -260]} />
		</Svg>
		<Etq x={60} y={420} texto="decepção" cor={COR.amarelo} rot={-3} fonte={68} />
	</Cena>
);

// 6. Então percebeu o óbvio: o produto certo não era o que ele carregava na mão.
const CenaObvio: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1140} width={W} height={H - 1140} fill="#B58C5A" />
			<g transform="translate(760 540)">
				{[0, 1, 2, 3, 4, 5, 6].map((i) => {
					const a = -Math.PI + (i / 6) * Math.PI;
					return <line key={i} x1={Math.cos(a) * 78} y1={Math.sin(a) * 78} x2={Math.cos(a) * 112} y2={Math.sin(a) * 112} stroke={COR.amarelo} strokeWidth={9} strokeLinecap="round" />;
				})}
				<circle cx={0} cy={0} r={56} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
				<rect x={-26} y={50} width={52} height={36} rx={6} fill="#C8C8D8" stroke={N} strokeWidth={5} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.05} tipo="pai" expr="surpreso" {...MCCONNELL} bracoE={[-70, -260]} bracoD={[160, -240]} frente={<Maleta x={160} y={-240} s={0.55} conteudo="livros" />} />
		</Svg>
		<Etq x={60} y={420} texto="óbvio" cor={COR.amarelo} rot={-3} fonte={80} />
	</Cena>
);

// 7. Era o pequeno frasco que ele dava de graça.
const CenaFrascoReveal: React.FC = () => (
	<Cena fundo="#F2D6E4">
		<Svg>
			<rect width={W} height={H} fill="#F2D6E4" />
			<circle cx={540} cy={800} r={420} fill="#F8E4EE" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B3478A" />
		</Svg>
		<Svg>
			<Frasco x={540} y={880} s={2.4} />
		</Svg>
		<Estrela x={200} y={520} s={70} />
		<Estrela x={880} y={560} s={60} />
		<Etq x={290} y={1080} texto="o frasco" cor={COR.amarelo} rot={-2} fonte={70} />
	</Cena>
);

// 8. Fechou a maleta de enciclopédias, e abriu, para sempre, só a maleta de frascos.
export const CenaFechaMaleta: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1140} width={W} height={H - 1140} fill="#C99461" />
		</Svg>
		<Svg>
			<Maleta x={280} y={1100} s={0.95} conteudo="livros" aberta={false} />
			<Maleta x={760} y={1100} s={0.95} conteudo="frascos" aberta />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1240} s={1.0} tipo="pai" expr="feliz" {...MCCONNELL} bracoE={[-220, -340]} bracoD={[220, -340]} />
		</Svg>
		<Carimbo texto="PARA SEMPRE" x={330} y={520} rot={-5} fonte={56} />
	</Cena>
);

// 9. As mulheres nem olhavam mais para as enciclopédias. Cheiravam o frasco, sorriam, e pediam outro.
const CenaMulheresSorriem: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<PilhaLivros x={180} y={1200} s={0.7} />
			<Pessoa x={420} y={1190} s={0.95} tipo="mae" expr="feliz" {...CLIENTE("#9C7CD1")} tipoCabelo="rabo" bracoD={[70, -360]} bracoE={[-80, -240]} frente={<Frasco x={70} y={-360} s={0.8} />} />
			<Pessoa x={760} y={1190} s={0.95} tipo="mae" expr="feliz" {...CLIENTE("#2F8F83", "#D9A441")} tipoCabelo="ondas" bracoE={[-70, -360]} bracoD={[80, -240]} frente={<Frasco x={-70} y={-360} s={0.8} />} />
		</Svg>
		<Etq x={60} y={420} texto="sorriam" cor={COR.amarelo} rot={-3} fonte={66} />
	</Cena>
);

// 10. O novo negócio cresceu rápido, e virou um dos maiores do setor no mundo.
const CenaGiganteSetor: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
			<rect x={160} y={720} width={240} height={480} fill="#B8B8CC" stroke={N} strokeWidth={SW} />
			<rect x={440} y={560} width={260} height={640} fill="#9AA3C7" stroke={N} strokeWidth={SW + 1} />
			<rect x={740} y={400} width={280} height={800} fill="#7C8DB5" stroke={N} strokeWidth={SW + 2} />
			{Array.from({length: 4}).map((_, r) =>
				Array.from({length: 3}).map((__, c) => <rect key={`${r}-${c}`} x={776 + c * 76} y={440 + r * 170} width={54} height={70} fill="#FFE9A8" stroke={N} strokeWidth={3} />),
			)}
		</Svg>
		<Estrela x={90} y={520} s={70} />
		<Estrela x={960} y={460} s={80} />
		<Etq x={60} y={400} texto="um dos maiores do setor" cor={COR.amarelo} rot={-2} fonte={40} />
	</Cena>
);

// 11. Reuniu representantes em dezenas de países.
const CenaDezenasPaises: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<circle cx={540} cy={1000} r={190} fill="#9AD1A0" stroke={N} strokeWidth={SW} />
			<ellipse cx={540} cy={1000} rx={190} ry={66} fill="none" stroke={N} strokeWidth={4} />
			<ellipse cx={540} cy={1000} rx={76} ry={190} fill="none" stroke={N} strokeWidth={4} />
			{[[470, 930], [600, 960], [510, 1070], [610, 1050], [550, 1000]].map(([x, y], i) => (
				<circle key={i} cx={x} cy={y} r={9} fill={COR.coral} />
			))}
		</Svg>
		<Cartao x={60} y={520} w={960} topo="NA ÉPOCA" num="DEZENAS" base="DE PAÍSES" numFonte={110} baseFonte={40} />
	</Cena>
);

// 12. Só essa frente chegou a somar centenas de milhares de pessoas.
const CenaCentenasMilhares: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 6}).map((_, c) => (
				<Frasco key={c} x={160 + c * 150} y={1220} s={0.55} />
			))}
		</Svg>
		<Cartao x={60} y={520} w={960} topo="SÓ ESSA FRENTE" num="CENTENAS DE MILHARES" base="DE PESSOAS" numFonte={66} baseFonte={40} />
	</Cena>
);

const CenaCtaAvon: React.FC = () => <CtaDireto tipo="cliente" camisaCor={MCCONNELL.roupa} peleCor={MCCONNELL.pele} cabeloCor={MCCONNELL.cabelo} />;

export const BASE_AVON_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Ninguém queria comprar o que ele vendia.", Cena: com({antes: "Ninguém queria comprar o que ele ", destaque: "vendia"}, CenaHookAvonHook)},
	{n: 2, tempo: "2,9 s", titulo: "De graça", texto: "O que todo mundo queria, ele dava de graça. Fim do século 19, nos Estados Unidos.", Cena: com({antes: "Ele dava ", destaque: "de graça"}, CenaDeGraca)},
	{n: 3, tempo: "8,7 s", titulo: "16 anos", texto: "Um rapaz de 16 anos tentava vender, de porta em porta, uma coleção de enciclopédias.", Cena: com({antes: "Um rapaz de ", destaque: "16 anos"}, CenaRapaz16)},
	{n: 4, tempo: "14,2 s", titulo: "Porta fechada", texto: "Quase ninguém abria a porta, e os poucos que abriam raramente compravam as enciclopédias.", Cena: com({antes: "Os poucos que abriam ", destaque: "raramente compravam"}, CenaPortaFechada)},
	{n: 5, tempo: "19,8 s", titulo: "Decepção", texto: "Ele via a mesma decepção se repetir, porta após porta.", Cena: com({antes: "Ele via a mesma ", destaque: "decepção"}, CenaDecepcao)},
	{n: 6, tempo: "23,3 s", titulo: "Óbvio", texto: "Então percebeu o óbvio: o produto certo não era o que ele carregava na mão.", Cena: com({antes: "Então percebeu o ", destaque: "óbvio"}, CenaObvio)},
	{n: 7, tempo: "29 s", titulo: "O frasco", texto: "Era o pequeno frasco que ele dava de graça.", Cena: com({antes: "Era o pequeno ", destaque: "frasco"}, CenaFrascoReveal)},
	{n: 8, tempo: "32,3 s", titulo: "Fecha a maleta", texto: "Fechou a maleta de enciclopédias, e abriu, para sempre, só a maleta de frascos.", Cena: com({antes: "Abriu, para sempre, só a maleta de ", destaque: "frascos"}, CenaFechaMaleta)},
	{n: 9, tempo: "37,6 s", titulo: "Sorriam", texto: "As mulheres nem olhavam mais para as enciclopédias. Cheiravam o frasco, sorriam, e pediam outro.", Cena: com({antes: "Cheiravam o frasco, ", destaque: "sorriam"}, CenaMulheresSorriem)},
	{n: 10, tempo: "43,4 s", titulo: "Gigante do setor", texto: "O novo negócio cresceu rápido, e virou um dos maiores do setor no mundo.", Cena: com({antes: "Virou um dos ", destaque: "maiores do setor"}, CenaGiganteSetor)},
	{n: 11, tempo: "48,2 s", titulo: "Dezenas de países", texto: "Reuniu representantes em dezenas de países.", Cena: com({antes: "Reuniu representantes em ", destaque: "dezenas de países"}, CenaDezenasPaises)},
	{n: 12, tempo: "50,9 s", titulo: "Centenas de milhares", texto: "Só essa frente chegou a somar centenas de milhares de pessoas.", Cena: com({antes: "Chegou a somar ", destaque: "centenas de milhares"}, CenaCentenasMilhares)},
	{n: 13, tempo: "55,2 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaAvon},
	{n: 14, tempo: "59 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para a Parte 1 do TikTok): a certa + 2 marcas de venda direta/cosméticos conhecidas no Brasil.
export const OPCOES_AVON: [string, string, string] = ["Avon", "Natura", "Mary Kay"];
