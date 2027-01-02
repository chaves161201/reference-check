import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Svg, Nuvem} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 128 (Michelangelo / Capela Sistina). Faixa C (resposta não é empresa: é uma
// obra e um artista — mesma adaptação do MASP, história 127). Modelo novo do Instagram
// (12/12/2026): hook direto na aposta, categoria escondida (nunca "pintura", "pincéis", "afresco",
// "capela", "teto", "Vaticano", "Roma", "escultor", "Papa", "Igreja", "Michelangelo" — reservados
// para a Parte 2). Pessoas desenhadas em src/pessoasV2.tsx (tipo "pai" para os homens da história).

const N = COR.navy;
const SW = 6;

export const ARTISTA = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#5A4A7A", detalhe: COR.amarelo};
export const AUTORIDADE = {pele: "#F2C6A0", cabelo: "#D6D6D6", roupa: "#8B1E3F", detalhe: COR.amarelo};
export const CONSELHEIRO1 = {pele: "#C78A5E", cabelo: "#6A6A8E", roupa: "#3B3B50", detalhe: "#fff"};
export const CONSELHEIRO2 = {pele: "#E0B088", cabelo: "#8A8A8A", roupa: "#2F3E55", detalhe: "#fff"};

// Pincel genérico (ferramenta que ele odiava), sem rótulo nem marca.
export const Pincel: React.FC<{x: number; y: number; s?: number; rot?: number; riscado?: boolean}> = ({x, y, s = 1, rot = 0, riscado}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-10} y={-10} width={20} height={140} rx={8} fill="#B9824F" stroke={N} strokeWidth={5} />
		<rect x={-16} y={-38} width={32} height={34} rx={6} fill="#8A8A8A" stroke={N} strokeWidth={5} />
		<path d="M -14 -38 Q 0 -74 14 -38 Q 4 -52 -4 -52 Q -10 -50 -14 -38 Z" fill="#3B2A1E" stroke={N} strokeWidth={4} strokeLinejoin="round" />
		{riscado && (
			<g stroke={COR.coral} strokeWidth={14} strokeLinecap="round">
				<line x1={-40} y1={-60} x2={40} y2={90} />
				<line x1={40} y1={-60} x2={-40} y2={90} />
			</g>
		)}
	</g>
);

// Bloco de mármore com talhadeira (o outro tipo de trabalho, bem diferente).
export const BlocoMarmore: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{/* bloco bruto, topo irregular (pedra não lapidada) */}
		<path
			d="M -200 20 L -220 -140 L -160 -220 L -110 -190 L -60 -280 L 10 -250 L 70 -320 L 140 -260 L 180 -300 L 220 -180 L 200 20 Z"
			fill="#E7E7EE"
			stroke={N}
			strokeWidth={SW}
			strokeLinejoin="round"
		/>
		{/* silhueta de um corpo emergindo, ainda só esboçado em relevo */}
		<path d="M -40 10 Q -70 -160 -20 -220 Q 0 -250 30 -220 Q 70 -160 40 10 Z" fill="#D6D6E2" stroke={N} strokeWidth={4} strokeLinejoin="round" />
		<circle cx={0} cy={-232} r={30} fill="#D6D6E2" stroke={N} strokeWidth={4} />
		{/* martelo e talhadeira, golpe em ação */}
		<g transform="translate(60 -250) rotate(24)">
			<rect x={-9} y={-6} width={18} height={110} rx={4} fill="#8A5A3C" stroke={N} strokeWidth={4} />
			<rect x={-34} y={-46} width={50} height={44} rx={8} fill="#8A8A8A" stroke={N} strokeWidth={4} />
		</g>
		<g transform="translate(18 -250) rotate(-8)">
			<rect x={-7} y={-10} width={14} height={72} fill="#B8B8C4" stroke={N} strokeWidth={4} />
			<path d="M -7 -10 L 7 -10 L 0 -34 Z" fill="#E0E0E8" stroke={N} strokeWidth={4} strokeLinejoin="round" />
		</g>
		{/* estilhaços de mármore voando */}
		{[
			[-36, -300, 0.6],
			[96, -270, 0.8],
			[-110, -230, 0.5],
			[56, -320, 0.55],
		].map(([dx, dy, sc], i) => (
			<path key={i} transform={`translate(${dx} ${dy}) scale(${sc})`} d="M 0 0 l 18 -10 l 8 20 l -20 6 Z" fill="#fff" stroke={N} strokeWidth={3} />
		))}
	</g>
);

// 1. Ele odiava o que o tornaria imortal. (hook: etiqueta só na tela)
const CenaHookMichelangelo: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			{/* pano cobrindo uma obra grande, encostada na parede */}
			<path d="M 560 560 L 960 560 L 960 1180 L 560 1180 Z" fill="#9AA3C7" stroke={N} strokeWidth={SW + 2} />
			<path d="M 560 560 Q 760 600 960 560 L 960 640 Q 760 680 560 640 Z" fill="#8494BA" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1190} s={1.1} tipo="pai" expr="bravo" {...ARTISTA} bracoE={[-90, -260]} bracoD={[90, -260]} />
		</Svg>
		{hook ? <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor="#fff" rot={0} fonte={32} /> : <Etq x={60} y={430} texto="Ele odiava aquilo" cor={COR.amarelo} rot={-2} fonte={44} />}
	</Cena>
);
const CenaHookMichelangeloHook: React.FC = () => <CenaHookMichelangelo hook />;

// 2. Repetia, sem parar, que odiava aquele trabalho.
const CenaRepetiaOdiava: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1200} s={1.1} tipo="pai" expr="bravo" {...ARTISTA} bracoE={[-80, -260]} bracoD={[200, -420]} frente={<Pincel x={330} y={-430} s={0.9} rot={-16} riscado />} />
		</Svg>
		<Balao x={540} y={480} w={460}>
			Odeio isso!
		</Balao>
	</Cena>
);

// 3. O resultado viraria uma das coisas mais visitadas do planeta. (isca de curiosidade)
const CenaMultidaoFutura: React.FC = () => {
	const cores = ["#E8553D", "#3B8FD9", "#9C7CD1", "#2DAF8A", "#F2A33A"];
	return (
		<Cena fundo="#7FD1C7">
			<Svg>
				<rect width={W} height={H} fill="#7FD1C7" />
				<rect x={0} y={1180} width={W} height={H - 1180} fill="#5DB8AD" />
			</Svg>
			<Svg>
				{[80, 260, 440, 620, 800, 960].map((x, i) => (
					<Pessoa key={i} x={x} y={1190} s={0.5} tipo="pai" expr="surpreso" pele="#E0B088" cabelo="#2B1B17" roupa={cores[i % cores.length]} detalhe="#fff" bracoE={[-40, -310]} bracoD={[40, -310]} cabecaRot={-24} />
				))}
			</Svg>
			<Estrela x={120} y={480} s={70} />
			<Estrela x={880} y={520} s={60} />
			<Etq x={310} y={420} texto="o planeta inteiro" cor={COR.amarelo} rot={-2} fonte={46} />
		</Cena>
	);
};

// 4. Na época, ele já era reconhecido por um tipo bem diferente de trabalho. (escultor, mostrado, não dito)
const CenaOutroTrabalho: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<BlocoMarmore x={680} y={1180} s={1.15} />
			<Pessoa x={330} y={1190} s={1.05} tipo="pai" expr="neutro" {...ARTISTA} bracoD={[160, -380]} bracoE={[-80, -260]} />
		</Svg>
	</Cena>
);

// 5. Uma autoridade poderosa o convidou para um projeto grandioso, do jeito que ele sabia fazer.
const CenaConviteGrandioso: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
			{/* esboço de um monumento grandioso, enrolado, sendo mostrado */}
			<rect x={560} y={660} width={360} height={420} rx={10} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
			<path d="M 610 1000 L 740 760 L 870 1000 Z" fill="#E8D2A8" stroke={N} strokeWidth={5} strokeLinejoin="round" />
			<rect x={700} y={900} width={80} height={100} fill="#C9C9D6" stroke={N} strokeWidth={4} />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1200} s={1.1} tipo="pai" expr="feliz" {...AUTORIDADE} chapeu="#FFE135" bracoD={[230, -420]} bracoE={[-80, -260]} />
			<Pessoa x={760} y={1230} s={0.9} tipo="pai" expr="pensativo" {...ARTISTA} bracoE={[-70, -230]} bracoD={[70, -230]} />
		</Svg>
	</Cena>
);

// 6. Conselheiros desconfiados convenceram essa autoridade a cancelar tudo.
const CenaConselheirosCancelam: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={260} y={1220} s={0.85} tipo="pai" expr="pensativo" {...CONSELHEIRO1} bracoE={[-60, -210]} bracoD={[90, -260]} />
			<Pessoa x={440} y={1220} s={0.85} tipo="pai" expr="bravo" {...CONSELHEIRO2} bracoE={[-90, -260]} bracoD={[60, -210]} />
			<Pessoa x={760} y={1210} s={1} tipo="pai" expr="surpreso" {...AUTORIDADE} chapeu="#FFE135" bracoE={[-80, -260]} bracoD={[80, -260]} />
			{/* esboço do monumento, agora cancelado */}
			<rect x={560} y={560} width={260} height={320} rx={10} fill="#FFF6E3" stroke={N} strokeWidth={5} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 530,
				top: 620,
				transform: "rotate(-14deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "4px 26px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 80,
				letterSpacing: 4,
				color: COR.coral,
				background: "rgba(255,246,227,0.85)",
				whiteSpace: "nowrap",
			}}
		>
			CANCELADO
		</div>
	</Cena>
);

// 7. Furioso, ele exigiu alguma compensação.
const CenaExigeCompensacao: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1220} s={1.2} tipo="pai" expr="bravo" {...ARTISTA} bracoD={[260, -460]} bracoE={[-90, -270]} cabecaRot={6} />
			<Pessoa x={820} y={1220} s={0.9} tipo="pai" expr="surpreso" {...AUTORIDADE} chapeu="#FFE135" bracoE={[-70, -230]} bracoD={[70, -230]} />
		</Svg>
	</Cena>
);

// 8. A resposta foi uma armadilha: ofereceram um projeto menor, de um tipo que ele odiava e nunca tinha dominado.
export const CenaArmadilha: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
			{/* projeto bem menor: um rolinho pequeno de papel, nada grandioso */}
			<rect x={600} y={960} width={160} height={120} rx={8} fill="#FFF6E3" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1220} s={0.95} tipo="pai" expr="feliz" {...AUTORIDADE} chapeu="#FFE135" bracoD={[230, -380]} bracoE={[-80, -260]} frente={<Pincel x={238} y={-386} s={0.6} rot={-10} />} />
			<Pessoa x={760} y={1220} s={1} tipo="pai" expr="triste" {...ARTISTA} bracoE={[-80, -260]} bracoD={[80, -260]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 150,
				top: 560,
				transform: "rotate(-10deg)",
				border: `14px solid ${COR.coral}`,
				borderRadius: 18,
				padding: "6px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 100,
				letterSpacing: 4,
				color: COR.coral,
				background: "rgba(255,246,227,0.85)",
				whiteSpace: "nowrap",
			}}
		>
			ARMADILHA
		</div>
	</Cena>
);

// 9. Recusar ofenderia quem mandava.
const CenaRecusarOfenderia: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1260} s={1.1} tipo="pai" expr="pensativo" {...ARTISTA} bracoE={[-90, -260]} bracoD={[90, -260]} />
			<Nuvem cx={540} cy={560} rx={260} ry={130} />
			<Pessoa x={540} y={640} s={0.42} tipo="pai" expr="bravo" {...AUTORIDADE} chapeu="#FFE135" bracoE={[-70, -230]} bracoD={[70, -230]} />
		</Svg>
	</Cena>
);

// 10. Aceitar parecia condená-lo a um trabalho mediano.
const CenaTrabalhoMediano: React.FC = () => (
	<Cena fundo="#CFCFCF">
		<Svg>
			<rect width={W} height={H} fill="#CFCFCF" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B0B0BC" />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1220} s={1} tipo="pai" expr="triste" {...ARTISTA} bracoE={[-80, -260]} bracoD={[80, -260]} />
			{/* maquete pequena e cinza, sem graça */}
			<rect x={620} y={1020} width={220} height={160} fill="#A8A8B6" stroke={N} strokeWidth={5} />
			<rect x={660} y={1000} width={30} height={20} fill="#9A9AA8" stroke={N} strokeWidth={3} />
		</Svg>
	</Cena>
);

// 11. Sem saída, ele mergulhou de cabeça. (mergulho num monte de livros e papéis)
const CenaMergulhou: React.FC = () => (
	<Cena fundo="#BFE6F2">
		<Svg>
			<rect width={W} height={H} fill="#BFE6F2" />
			<ellipse cx={540} cy={1200} rx={420} ry={110} fill="#8DBFA0" stroke={N} strokeWidth={SW} />
			{/* pilha de livros onde ele mergulha, empilhados e abertos */}
			{[
				[-200, 30, "#E8553D"],
				[-70, 10, "#3B8FD9"],
				[70, 22, "#2DAF8A"],
				[210, 6, COR.amarelo],
			].map(([dx, dy, c], i) => (
				<g key={i} transform={`translate(${540 + (dx as number)} ${1150 + (dy as number)})`}>
					<rect x={-72} y={0} width={144} height={40} fill={c as string} stroke={N} strokeWidth={4} />
					<path d="M -60 0 L 0 -18 L 60 0 Z" fill="#fff" stroke={N} strokeWidth={3} />
				</g>
			))}
		</Svg>
		<Svg>
			{/* de cabeça para baixo, mergulhando na pilha: pés e pernas para cima, cabeça perto dos livros */}
			<g transform="translate(470 680) rotate(158)">
				<Pessoa x={0} y={0} s={1.1} tipo="pai" expr="surpreso" {...ARTISTA} bracoE={[-60, 120]} bracoD={[60, 120]} />
			</g>
		</Svg>
		{/* linhas de movimento, acima da figura */}
		<Svg>
			<path d="M 380 420 L 340 600 M 600 420 L 640 600" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.85} />
		</Svg>
	</Cena>
);

// 12. Estudou tudo que encontrou, consultou mestres, trancou-se sozinho por quatro anos.
const CenaTrancado: React.FC = () => (
	<Cena fundo="#3B3B50">
		<Svg>
			<rect width={W} height={H} fill="#3B3B50" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#2B2B3E" />
			{/* porta trancada ao fundo */}
			<rect x={760} y={700} width={220} height={480} rx={10} fill="#5A4A3A" stroke={N} strokeWidth={SW} />
			<circle cx={920} cy={960} r={14} fill={COR.amarelo} stroke={N} strokeWidth={3} />
			{/* pilhas de livros e velas */}
			{[0, 1, 2].map((i) => (
				<rect key={i} x={120 + i * 120} y={1060 - i * 10} width={100} height={140} fill={["#E8553D", "#2DAF8A", "#9C7CD1"][i]} stroke={N} strokeWidth={4} />
			))}
			{/* vela acesa ao lado, bem visível */}
			<rect x={520} y={1020} width={22} height={90} fill="#FFF6E3" stroke={N} strokeWidth={4} />
			<path d="M 531 1020 Q 520 990 531 970 Q 542 990 531 1020 Z" fill={COR.amarelo} stroke={N} strokeWidth={3} />
		</Svg>
		<Svg>
			<Pessoa x={380} y={1200} s={0.95} tipo="pai" sentada expr="pensativo" {...ARTISTA} bracoE={[-140, -240]} bracoD={[120, -330]} />
		</Svg>
		<Etq x={560} y={440} texto="4 anos" cor={COR.amarelo} rot={-3} fonte={76} />
	</Cena>
);

// 13. Hoje, o resultado é uma das obras mais visitadas do mundo. (DADOS ATUAIS)
const CenaObraVisitada: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CFE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			{/* fachada grande e genérica com cúpula, sem indicar local exato */}
			<rect x={220} y={780} width={640} height={400} fill="#E8D2A8" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={260 + i * 120} y={820} width={36} height={360} fill="#fff" stroke={N} strokeWidth={4} />
			))}
			<path d="M 440 780 Q 540 620 640 780 Z" fill="#E8D2A8" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={160} y={720} width={760} height={60} fill={N} />
		</Svg>
		<Svg>
			{[150, 300, 780, 930].map((x, i) => (
				<Pessoa key={i} x={x} y={1210} s={0.42} tipo="pai" expr="feliz" pele="#E0B088" cabelo={["#2B1B17", "#6B4226", "#8A8A8A", "#2B1B17"][i]} roupa={["#3B8FD9", "#E8553D", "#2DAF8A", "#9C7CD1"][i]} detalhe="#fff" bracoE={[-40, -220]} bracoD={[40, -220]} />
			))}
		</Svg>
		<Estrela x={130} y={600} s={70} />
		<Estrela x={940} y={560} s={60} />
	</Cena>
);

// 14. Mais de 6 milhões de pessoas passam por ali todo ano.
const CenaSeisMilhoes: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Estrela x={540} y={560} s={150} />
		<Estrela x={210} y={500} s={54} />
		<Estrela x={870} y={500} s={54} />
		<Cartao x={150} y={660} w={780} topo="MAIS DE" num="6 MILHÕES" base="PESSOAS POR ANO" numFonte={120} baseFonte={40} />
	</Cena>
);

// 15. "Se as pessoas soubessem quanto sofri..." — exausto, ao terminar.
const CenaExausto: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1260} s={1.1} tipo="pai" sentada expr="triste" {...ARTISTA} bracoE={[-130, -180]} bracoD={[130, -180]} cabecaRot={10} />
			{/* gotas de suor/cansaço */}
			<circle cx={620} cy={960} r={10} fill="#BFE6F2" stroke={N} strokeWidth={3} />
			<circle cx={660} cy={990} r={7} fill="#BFE6F2" stroke={N} strokeWidth={3} />
		</Svg>
		<Balao x={140} y={440} w={800}>
			"Quanto sofri e trabalhei..."
		</Balao>
	</Cena>
);

const CenaCtaMichelangelo: React.FC = () => <CtaDireto tipo="cliente" camisaCor={ARTISTA.roupa} peleCor={ARTISTA.pele} cabeloCor={ARTISTA.cabelo} />;

export const BASE_MICHELANGELO_V2: Quadro[] = [
	{n: 1, tempo: "0 s", titulo: "Hook", texto: "Ele odiava o que o tornaria imortal.", Cena: com({antes: "Ele odiava o que o ", destaque: "tornaria imortal"}, CenaHookMichelangeloHook)},
	{n: 2, tempo: "2,3 s", titulo: "Odiava o trabalho", texto: "Repetia, sem parar, que odiava aquele trabalho.", Cena: com({antes: "Repetia, sem parar, que ", destaque: "odiava aquele trabalho"}, CenaRepetiaOdiava)},
	{n: 3, tempo: "5,1 s", titulo: "O planeta inteiro", texto: "O resultado viraria uma das coisas mais visitadas do planeta.", Cena: com({antes: "Uma das coisas mais visitadas do ", destaque: "planeta"}, CenaMultidaoFutura)},
	{n: 4, tempo: "8,4 s", titulo: "Outro tipo de trabalho", texto: "Na época, ele já era reconhecido por um tipo bem diferente de trabalho.", Cena: com({antes: "Um tipo bem ", destaque: "diferente de trabalho"}, CenaOutroTrabalho)},
	{n: 5, tempo: "11,8 s", titulo: "O convite", texto: "Uma autoridade poderosa o convidou para um projeto grandioso, do jeito que ele sabia fazer.", Cena: com({antes: "Para um projeto ", destaque: "grandioso"}, CenaConviteGrandioso)},
	{n: 6, tempo: "16,5 s", titulo: "Cancelado", texto: "Conselheiros desconfiados convenceram essa autoridade a cancelar tudo.", Cena: com({antes: "Convenceram essa autoridade a ", destaque: "cancelar tudo"}, CenaConselheirosCancelam)},
	{n: 7, tempo: "20,4 s", titulo: "Exigiu compensação", texto: "Furioso, ele exigiu alguma compensação.", Cena: com({antes: "Furioso, ele exigiu alguma ", destaque: "compensação"}, CenaExigeCompensacao)},
	{n: 8, tempo: "22,7 s", titulo: "A armadilha", texto: "A resposta foi uma armadilha: ofereceram um projeto menor, de um tipo que ele odiava e nunca tinha dominado.", Cena: com({antes: "A resposta foi uma ", destaque: "armadilha"}, CenaArmadilha)},
	{n: 9, tempo: "28,4 s", titulo: "Recusar ofenderia", texto: "Recusar ofenderia quem mandava.", Cena: com({antes: "Recusar ", destaque: "ofenderia quem mandava"}, CenaRecusarOfenderia)},
	{n: 10, tempo: "30,2 s", titulo: "Trabalho mediano", texto: "Aceitar parecia condená-lo a um trabalho mediano.", Cena: com({antes: "Parecia condená-lo a um trabalho ", destaque: "mediano"}, CenaTrabalhoMediano)},
	{n: 11, tempo: "33,1 s", titulo: "Mergulhou", texto: "Sem saída, ele mergulhou de cabeça.", Cena: com({antes: "Sem saída, ele ", destaque: "mergulhou de cabeça"}, CenaMergulhou)},
	{n: 12, tempo: "35,2 s", titulo: "Trancado 4 anos", texto: "Estudou tudo que encontrou, consultou mestres, trancou-se sozinho por quatro anos.", Cena: com({antes: "Trancou-se sozinho por ", destaque: "quatro anos"}, CenaTrancado)},
	{n: 13, tempo: "40,6 s", titulo: "Obra visitada", texto: "Hoje, o resultado é uma das obras mais visitadas do mundo.", Cena: com({antes: "Uma das obras mais visitadas do ", destaque: "mundo"}, CenaObraVisitada)},
	{n: 14, tempo: "43,8 s", titulo: "6 milhões", texto: "Mais de 6 milhões de pessoas passam por ali todo ano.", Cena: com({antes: "Mais de ", destaque: "6 milhões"}, CenaSeisMilhoes)},
	{n: 15, tempo: "47,0 s", titulo: "Exausto", texto: "Se as pessoas soubessem quanto sofri e trabalhei para fazer isso, não achariam tão maravilhoso, disse ele, exausto.", Cena: com({antes: "Não achariam tão maravilhoso, disse ele, ", destaque: "exausto"}, CenaExausto)},
	{n: 16, tempo: "53,2 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaMichelangelo},
	{n: 17, tempo: "55,9 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para o TikTok Parte 1): a certa + 2 obras-primas conhecidas no Brasil, fama parecida.
// Correta em A (alternando de B, usada na entrada anterior: Fogo de Chão).
export const OPCOES_MICHELANGELO: [string, string, string] = ["Capela Sistina", "Mona Lisa", "O Nascimento de Vênus"];
