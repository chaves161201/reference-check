import React from "react";
import {COR, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Nuvem, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 82 (Bette Graham / Liquid Paper / Mistake Out Company), modelo novo do Instagram (12/12/2026):
// hook direto na aposta (etiqueta só na tela), categoria escondida (nunca "corretivo", "papelaria" como nome do
// objeto final; só a ação de misturar e cobrir o erro), nada identificável na tela, sem as 3 opções no Instagram.
// A Parte 1 do TikTok reaproveita estas MESMAS cenas e troca só o final (comCtaOpcoes em cenasKit.tsx).

const N = COR.navy;
const SW = 6;

export const BETTE = {pele: "#E8B896", cabelo: "#5A3A22", roupa: "#C9432E", detalhe: COR.amarelo, tc: "ondas" as const};
export const COLEGA_A = {pele: "#F2C6A0", cabelo: "#2B1B17", roupa: COR.turquesa, detalhe: "#fff", tc: "coque" as const};
export const COLEGA_B = {pele: "#C98F63", cabelo: "#8A4B2B", roupa: COR.amarelo, detalhe: COR.navy, tc: "rabo" as const};
export const EXECUTIVO = {pele: "#F2C6A0", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"};

// Parede de escritório com janela, relógio e mesa com máquina de escrever genérica (sem marca).
export const FundoMesa: React.FC<{parede?: string; noite?: boolean}> = ({parede = "#E4E7F7", noite = false}) => (
	<Svg>
		<rect width={W} height={H} fill={parede} />
		<rect x={660} y={360} width={300} height={260} rx={10} fill={noite ? "#1C1C3A" : "#BFE6F2"} stroke={N} strokeWidth={8} />
		{noite && <circle cx={880} cy={440} r={30} fill="#FFE9A0" opacity={0.85} />}
		<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
		<rect x={0} y={1172} width={W} height={8} fill={N} />
	</Svg>
);

// Máquina de escrever genérica (sem nome de marca): base, rolo, teclado.
export const Maquina: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-170} y={-40} width={340} height={120} rx={16} fill="#4A4A5E" stroke={N} strokeWidth={SW} />
		<rect x={-150} y={-100} width={300} height={70} rx={30} fill="#5C5C72" stroke={N} strokeWidth={SW} />
		<rect x={-140} y={10} width={280} height={54} rx={10} fill="#2E2E42" stroke={N} strokeWidth={5} />
		{Array.from({length: 8}).map((_, i) => (
			<circle key={i} cx={-116 + i * 33} cy={38} r={13} fill="#D8D8E4" stroke={N} strokeWidth={3} />
		))}
		<rect x={-20} y={-108} width={40} height={30} rx={6} fill="#fff" stroke={N} strokeWidth={4} />
	</g>
);

// Folha de papel amassada (bolinha), com um X vermelho opcional.
export const PapelAmassado: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -40 -8 Q -46 -36 -18 -40 Q 10 -52 32 -30 Q 50 -14 30 6 Q 36 30 6 34 Q -24 40 -38 16 Q -50 4 -40 -8 Z" fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
	</g>
);

// Folha de papel reta com um X vermelho (erro de datilografia).
const FolhaComErro: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 150, h = 190}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-w / 2} y={-h} width={w} height={h} fill="#fff" stroke={N} strokeWidth={5} />
		{[0, 1, 2, 3, 4].map((i) => (
			<line key={i} x1={-w / 2 + 16} y1={-h + 30 + i * 28} x2={w / 2 - 16} y2={-h + 30 + i * 28} stroke="#CFCFE0" strokeWidth={4} />
		))}
		<line x1={-w / 2 + 20} y1={-h + 40} x2={w / 2 - 20} y2={-10} stroke={COR.coral} strokeWidth={10} strokeLinecap="round" />
		<line x1={w / 2 - 20} y1={-h + 40} x2={-w / 2 + 20} y2={-10} stroke={COR.coral} strokeWidth={10} strokeLinecap="round" />
	</g>
);

// Folha de papel reta, corrigida (sem X): uma mancha branca cobre a linha do erro.
const FolhaCorrigida: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 150, h = 190}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-w / 2} y={-h} width={w} height={h} fill="#fff" stroke={N} strokeWidth={5} />
		{[0, 1, 2, 3, 4].map((i) => (
			<line key={i} x1={-w / 2 + 16} y1={-h + 30 + i * 28} x2={w / 2 - 16} y2={-h + 30 + i * 28} stroke="#CFCFE0" strokeWidth={4} />
		))}
		<rect x={-w / 2 + 16} y={-h + 58} width={w - 32} height={30} fill="#fff" stroke={N} strokeWidth={3} />
		<circle cx={w / 2 - 10} cy={-h + 20} r={14} fill={COR.amarelo} stroke={N} strokeWidth={3} />
	</g>
);

// Relógio de parede simples, mostrando hora tardia.
const Relogio: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle r={70} fill="#fff" stroke={N} strokeWidth={SW} />
		<line x1={0} y1={0} x2={0} y2={-44} stroke={N} strokeWidth={6} strokeLinecap="round" />
		<line x1={0} y1={0} x2={34} y2={14} stroke={N} strokeWidth={6} strokeLinecap="round" />
		<circle r={6} fill={COR.coral} />
	</g>
);

// Lata de tinta branca de parede (sem marca).
const LataTinta: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-50} y={-70} width={100} height={90} rx={8} fill="#F4F4F8" stroke={N} strokeWidth={SW} />
		<rect x={-50} y={-70} width={100} height={22} fill="#D8D8E4" stroke={N} strokeWidth={SW} />
		<rect x={-18} y={-92} width={36} height={24} rx={6} fill="#D8D8E4" stroke={N} strokeWidth={4} />
	</g>
);

// Frasco de cola de papel (sem marca), com bico.
const FrascoCola: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -24 20 L -24 -40 Q -24 -60 -6 -60 L 6 -60 Q 24 -60 24 -40 L 24 20 Z" fill="#fff" stroke={N} strokeWidth={5} fillOpacity={0.9} />
		<rect x={-10} y={-78} width={20} height={20} rx={4} fill={COR.turquesa} stroke={N} strokeWidth={4} />
		<rect x={-18} y={0} width={36} height={16} fill={COR.amarelo} opacity={0.8} />
	</g>
);

// Tigela com o líquido branco misturado (pincel apoiado).
const TigelaMistura: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={0} cy={10} rx={70} ry={26} fill="#C9C9D6" stroke={N} strokeWidth={5} />
		<ellipse cx={0} cy={0} rx={70} ry={24} fill="#fff" stroke={N} strokeWidth={5} />
		<line x1={40} y1={-14} x2={86} y2={-86} stroke="#8A4B2B" strokeWidth={9} strokeLinecap="round" />
	</g>
);

// Pincel cobrindo um erro numa folha, de perto.
const PincelCobrindo: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-110} y={-70} width={220} height={140} fill="#fff" stroke={N} strokeWidth={5} />
		<rect x={-90} y={-10} width={120} height={26} fill="#fff" />
		<ellipse cx={-30} cy={2} rx={76} ry={20} fill="#F4F4F8" stroke={N} strokeWidth={3} />
		<g transform="translate(90,-50) rotate(40)">
			<rect x={-8} y={-10} width={16} height={90} fill="#8A4B2B" stroke={N} strokeWidth={4} />
			<path d="M -14 -10 Q 0 -40 14 -10 Z" fill="#D8D8E4" stroke={N} strokeWidth={4} />
		</g>
	</g>
);

// Garrafinha pequena de líquido corretor (sem marca).
export const Garrafinha: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -20 36 L -20 -24 Q -20 -40 -6 -40 L 6 -40 Q 20 -40 20 -24 L 20 36 Z" fill="#fff" stroke={N} strokeWidth={5} />
		<rect x={-7} y={-54} width={14} height={16} fill="#D8D8E4" stroke={N} strokeWidth={3} />
	</g>
);

// Cofrinho quebrado (economias), moedas espalhadas.
export const Cofrinho: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -60 10 Q -70 -40 -10 -56 Q 50 -66 66 -20 Q 74 8 40 22 L 30 50 L 10 50 L 6 30 L -30 30 L -36 50 L -56 50 Z" fill={COR.coral} stroke={N} strokeWidth={SW} />
		<path d="M -6 -10 L 30 -24 L 10 4 L 36 -2 L -4 24 Z" fill="#fff" stroke={N} strokeWidth={3} />
		{[-110, -70, 20, 70].map((dx, i) => (
			<circle key={i} cx={dx} cy={60} r={14} fill={COR.amarelo} stroke={N} strokeWidth={4} />
		))}
	</g>
);

// Galpão pequeno (garagem transformada em fábrica caseira).
const GaragemFabrica: React.FC<{cor?: string}> = ({cor = "#D9B986"}) => (
	<g>
		<rect x={260} y={1080} width={560} height={300} fill={cor} stroke={N} strokeWidth={SW} />
		<path d="M 240 1080 L 540 920 L 840 1080 Z" fill="#8A4B2B" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<rect x={460} y={1200} width={160} height={180} fill="#fff" stroke={N} strokeWidth={5} />
	</g>
);

// Fábrica maior (a empresa já crescida).
const FabricaGrande: React.FC = () => (
	<g>
		<rect x={140} y={960} width={800} height={420} fill="#9AA3C7" stroke={N} strokeWidth={SW} />
		{Array.from({length: 5}).map((_, i) => (
			<path key={i} d={`M ${180 + i * 150} 1000 L ${255 + i * 150} 900 L ${330 + i * 150} 1000 Z`} fill="#6E7390" stroke={N} strokeWidth={4} />
		))}
		{Array.from({length: 4}).map((_, i) => (
			<rect key={i} x={220 + i * 190} y={1100} width={90} height={160} fill="#3A3E55" stroke={N} strokeWidth={3} opacity={0.6} />
		))}
	</g>
);

// Prédio genérico de uma empresa gigante, olhando de cima (ameaça/interesse), sem nome.
const PredioGigante: React.FC = () => (
	<g transform="translate(760,540)">
		<rect x={-70} y={0} width={140} height={700} fill="#4A4A5E" stroke={N} strokeWidth={SW} />
		{Array.from({length: 10}).map((_, i) => (
			<rect key={i} x={-50} y={40 + i * 64} width={100} height={36} fill="#8FA0D0" opacity={0.7} />
		))}
		<circle cx={0} cy={-40} r={34} fill="#fff" stroke={N} strokeWidth={5} />
		<circle cx={0} cy={-40} r={14} fill={N} />
	</g>
);

// Cartão de dinheiro no estilo "US$ X mi" (abreviado é permitido na tela).
const CartaoVenda: React.FC = () => (
	<Cartao x={140} y={420} w={800} topo="VENDEU TUDO" num="US$ 47,5 MI" base="em 1979" numFonte={92} baseFonte={40} />
);

// ---------- cenas ----------

// 1. Ela tinha vergonha dos próprios erros.
export const CenaVergonha: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<FundoMesa />
		<Svg>
			<Maquina x={400} y={1020} s={1.15} />
			<PapelAmassado x={700} y={960} rot={-10} s={1.1} />
			<PapelAmassado x={800} y={1040} rot={14} s={0.9} />
			<PapelAmassado x={660} y={1080} rot={4} s={0.8} />
			<Pessoa x={760} y={1480} s={1.05} tipo="mae" expr="triste" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-70, -240]} bracoD={[60, -300]} />
		</Svg>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaVergonhaHook: React.FC = () => <CenaVergonha hook />;

// 2. Era o começo dos anos 1950, numa cidade americana.
const CenaEraCidade: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{[[60, 980, 180, 420], [260, 860, 220, 540], [500, 920, 200, 480], [730, 800, 240, 600], [1000, 900, 160, 500]].map(([x, y, w, h], i) => (
				<rect key={i} x={x} y={y} width={w} height={h} fill={i % 2 ? "#A9C2E8" : "#BFD4F0"} stroke={N} strokeWidth={4} />
			))}
			<rect x={0} y={1400} width={W} height={H - 1400} fill="#7FBEE0" />
		</Svg>
		<Etq x={70} y={460} texto="1950" cor={COR.amarelo} rot={-3} fonte={86} />
	</Cena>
);

// 3. Ela trabalhava como secretária e errava sem parar na datilografia.
const CenaDatilografia: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoMesa />
		<Svg>
			<Maquina x={460} y={1040} s={1.1} />
			<FolhaComErro x={800} y={1010} />
			<Pessoa x={320} y={1480} s={1.0} tipo="mae" expr="neutro" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[60, -300]} bracoD={[140, -300]} />
		</Svg>
		<Etq x={60} y={440} texto="datilografia" cor={COR.amarelo} rot={-3} fonte={46} />
	</Cena>
);

// 4. Quanto mais rápido escrevia, mais errava, e ficava até tarde refazendo tudo.
const CenaNoiteTarde: React.FC = () => (
	<Cena fundo="#1C1C3A">
		<FundoMesa parede="#1C1C3A" noite />
		<Svg>
			<Relogio x={860} y={520} s={0.9} />
			<PapelAmassado x={700} y={960} rot={-8} s={1.2} />
			<PapelAmassado x={800} y={1040} rot={10} s={1.0} />
			<PapelAmassado x={640} y={1080} rot={2} s={0.85} />
			<PapelAmassado x={900} y={1000} rot={-16} s={0.9} />
			<Pessoa x={340} y={1480} s={1.0} tipo="mae" expr="triste" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-60, -260]} bracoD={[60, -260]} />
		</Svg>
		<Etq x={60} y={440} texto="madrugada" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 5. Numa dessas noites, teve uma ideia estranha.
const CenaIdeiaEstranha: React.FC = () => (
	<Cena fundo="#1C1C3A">
		<FundoMesa parede="#1C1C3A" noite />
		<Svg>
			<Nuvem cx={740} cy={620} rx={200} ry={130} />
			<circle cx={830} cy={520} r={16} fill={COR.amarelo} stroke={N} strokeWidth={4} />
			<Pontos de={[560, 1020]} para={[660, 760]} />
			<Pessoa x={400} y={1480} s={1.05} tipo="mae" expr="pensativo" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-60, -260]} bracoD={[60, -260]} />
		</Svg>
	</Cena>
);

// 6. Pegou tinta branca usada em paredes e misturou com cola de papel.
export const CenaMisturaTintaCola: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#D9B986" />
		</Svg>
		<Svg>
			<LataTinta x={330} y={1060} s={1.1} />
			<FrascoCola x={560} y={1060} s={1.1} />
			<TigelaMistura x={800} y={1120} s={1.1} />
			<Pessoa x={760} y={1520} s={0.95} tipo="mae" expr="pensativo" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-30, -260]} bracoD={[60, -400]} />
		</Svg>
		<Etq x={60} y={440} texto="tinta + cola" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 7. Com um pincel, cobriu o erro e escreveu por cima, como se nada tivesse acontecido.
const CenaCobrindoErro: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#9AD1A0" />
		</Svg>
		<Svg>
			<PincelCobrindo x={540} y={820} s={1.6} />
		</Svg>
		<Etq x={60} y={440} texto="cobriu o erro" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 8. Funcionou tão bem que surpreendeu até ela mesma.
const CenaSurpresa: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#7FBEE0" />
		</Svg>
		<Svg>
			<FolhaCorrigida x={780} y={1000} />
			<Pessoa x={320} y={1480} s={1.1} tipo="mae" expr="surpreso" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-100, -340]} bracoD={[100, -340]} />
			<Estrela x={700} y={700} s={60} />
			<Estrela x={880} y={760} s={44} />
		</Svg>
	</Cena>
);

// 9. As colegas de escritório viram e começaram a pedir o líquido emprestado.
const CenaColegasPedem: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoMesa />
		<Svg>
			<Garrafinha x={540} y={1000} s={1.8} />
			<Pessoa x={300} y={1500} s={0.95} tipo="mae" expr="feliz" {...COLEGA_A} tipoCabelo={COLEGA_A.tc} bracoD={[200, -680]} bracoE={[-60, -260]} />
			<Pessoa x={780} y={1500} s={0.95} tipo="mae" expr="feliz" {...COLEGA_B} tipoCabelo={COLEGA_B.tc} bracoE={[-200, -680]} bracoD={[60, -260]} />
		</Svg>
		<Etq x={60} y={440} texto="líquido emprestado" cor={COR.amarelo} rot={-3} fonte={36} />
	</Cena>
);

// 10. Em pouco tempo, ela não dava conta de fazer sozinha em casa.
const CenaCasaSozinha: React.FC = () => (
	<Cena fundo="#F4C9D9">
		<Svg>
			<rect width={W} height={H} fill="#F4C9D9" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D98FA8" />
			<rect x={120} y={940} width={840} height={260} rx={10} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			{Array.from({length: 7}).map((_, i) => (
				<Garrafinha key={i} x={190 + i * 110} y={1100} s={0.85} />
			))}
			<Pessoa x={540} y={1540} s={1.1} tipo="mae" expr="triste" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-100, -260]} bracoD={[100, -260]} />
		</Svg>
		<Etq x={60} y={440} texto="sozinha em casa" cor={COR.amarelo} rot={-3} fonte={42} />
	</Cena>
);

// 11. Juntou as economias e, em 1956, abriu a própria fábrica, do tamanho da própria cozinha.
const CenaFabricaCasa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<GaragemFabrica />
		</Svg>
		<Svg>
			<Cofrinho x={280} y={1080} s={1.2} />
			<Pessoa x={740} y={1500} s={0.95} tipo="mae" expr="feliz" {...BETTE} tipoCabelo={BETTE.tc} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
		<Etq x={70} y={440} texto="1956" cor={COR.amarelo} rot={-3} fonte={76} />
	</Cena>
);

// 12. Anos depois, a empresa cresceu tanto que virou alvo de uma gigante.
const CenaAlvoGigante: React.FC = () => (
	<Cena fundo="#D9D4C4">
		<Svg>
			<rect width={W} height={H} fill="#D9D4C4" />
			<FabricaGrande />
			<PredioGigante />
		</Svg>
		<Etq x={60} y={440} texto="alvo de uma gigante" cor={COR.amarelo} rot={-3} fonte={38} />
	</Cena>
);

// 13. Em 1979, vendeu tudo por 47 milhões e meio de dólares.
const CenaVenda: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#7FBEE0" />
		</Svg>
		<CartaoVenda />
		<Svg>
			<Pessoa x={360} y={1500} s={1.0} tipo="mae" expr="feliz" {...BETTE} tipoCabelo={BETTE.tc} bracoD={[160, -420]} bracoE={[-60, -260]} />
			<Pessoa x={720} y={1520} s={1.05} tipo="pai" expr="feliz" {...EXECUTIVO} bracoE={[-160, -420]} bracoD={[60, -260]} />
		</Svg>
	</Cena>
);

const CenaCtaDiretoLP: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_LIQUIDPAPER_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Ela tinha vergonha dos próprios erros.", Cena: com({antes: "Ela tinha ", destaque: "vergonha dos próprios erros"}, CenaVergonhaHook)},
	{n: 2, tempo: "2,5 s", titulo: "Era e cidade", texto: "Era o começo dos anos 1950, numa cidade americana.", Cena: com({antes: "Era o começo dos anos ", destaque: "1950"}, CenaEraCidade)},
	{n: 3, tempo: "5,5 s", titulo: "Datilografia", texto: "Ela trabalhava como secretária e errava sem parar na datilografia.", Cena: com({antes: "Errava sem parar na ", destaque: "datilografia"}, CenaDatilografia)},
	{n: 4, tempo: "9 s", titulo: "Madrugada", texto: "Quanto mais rápido escrevia, mais errava, e ficava até tarde refazendo tudo.", Cena: com({antes: "Ficava até tarde ", destaque: "refazendo tudo"}, CenaNoiteTarde)},
	{n: 5, tempo: "13,5 s", titulo: "Ideia estranha", texto: "Numa dessas noites, teve uma ideia estranha.", Cena: com({antes: "Teve uma ", destaque: "ideia estranha"}, CenaIdeiaEstranha)},
	{n: 6, tempo: "16,5 s", titulo: "Mistura", texto: "Pegou tinta branca usada em paredes e misturou com cola de papel.", Cena: com({antes: "Pegou ", destaque: "tinta branca"}, CenaMisturaTintaCola)},
	{n: 7, tempo: "20,5 s", titulo: "Cobriu o erro", texto: "Com um pincel, cobriu o erro e escreveu por cima, como se nada tivesse acontecido.", Cena: com({antes: "Com um pincel, ", destaque: "cobriu o erro"}, CenaCobrindoErro)},
	{n: 8, tempo: "26 s", titulo: "Surpresa", texto: "Funcionou tão bem que surpreendeu até ela mesma.", Cena: com({antes: "Funcionou tão bem que ", destaque: "surpreendeu"}, CenaSurpresa)},
	{n: 9, tempo: "29 s", titulo: "Colegas pedem", texto: "As colegas de escritório viram e começaram a pedir o líquido emprestado.", Cena: com({antes: "Começaram a pedir o ", destaque: "líquido emprestado"}, CenaColegasPedem)},
	{n: 10, tempo: "33,5 s", titulo: "Sozinha em casa", texto: "Em pouco tempo, ela não dava conta de fazer sozinha em casa.", Cena: com({antes: "Não dava conta de fazer ", destaque: "sozinha em casa"}, CenaCasaSozinha)},
	{n: 11, tempo: "38 s", titulo: "1956", texto: "Juntou as economias e, em 1956, abriu a própria fábrica, do tamanho da própria cozinha.", Cena: com({antes: "Juntou as economias e, em ", destaque: "1956"}, CenaFabricaCasa)},
	{n: 12, tempo: "43,5 s", titulo: "Alvo", texto: "Anos depois, a empresa cresceu tanto que virou alvo de uma gigante.", Cena: com({antes: "Virou ", destaque: "alvo de uma gigante"}, CenaAlvoGigante)},
	{n: 13, tempo: "47,5 s", titulo: "Venda", texto: "Em 1979, vendeu tudo por 47 milhões e meio de dólares.", Cena: com({antes: "Vendeu tudo por ", destaque: "47 milhões e meio de dólares"}, CenaVenda)},
	{n: 14, tempo: "51 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoLP},
	{n: 15, tempo: "55 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
