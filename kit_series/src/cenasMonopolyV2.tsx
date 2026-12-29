import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 02 (Charles Darrow / Parker Brothers, Monopoly). Modelo novo do Instagram
// (12/12/2026): hook direto na aposta, categoria escondida (nunca "tabuleiro", "Monopoly", "Parker
// Brothers" nem "Darrow"), sem as 3 opções no Instagram. Pessoas de src/pessoasV2.tsx (tipo "pai"),
// recoloridas para o engenheiro desempregado e o executivo da editora. Nomes, a cidade de Philadelphia
// e o fato das ruas de Atlantic City ficam reservados para a Parte 2.

const N = COR.navy;
const SW = 6;

export const ENGENHEIRO = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#6A6A8E", detalhe: "#FFE135"};
export const EXECUTIVO = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: "#2F3E55", detalhe: "#fff"};

// Fundo neutro de cozinha/sala simples dos anos 1930, sem nada que identifique o setor.
export const FundoSala: React.FC<{parede?: string}> = ({parede = "#E4E7F7"}) => (
	<Svg>
		<rect width={W} height={H} fill={parede} />
		<rect x={0} y={1080} width={W} height={H - 1080} fill="#B8A98C" />
		<rect x={0} y={1074} width={W} height={10} fill={N} />
		<rect x={60} y={1000} width={960} height={90} rx={14} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
	</Svg>
);

// Carimbo "NÃO" / "RECUSADO" inclinado, reutilizável.
export const Carimbo: React.FC<{texto: string; x: number; y: number; rot?: number; cor?: string; fonte?: number}> = ({texto, x, y, rot = -10, cor = COR.coral, fonte = 96}) => (
	<div
		style={{
			position: "absolute",
			left: x,
			top: y,
			transform: `rotate(${rot}deg)`,
			border: `14px solid ${cor}`,
			borderRadius: 18,
			padding: "8px 30px",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: fonte,
			letterSpacing: 3,
			color: cor,
			background: "rgba(255,246,227,0.85)",
			whiteSpace: "nowrap",
		}}
	>
		{texto}
	</div>
);

// Tabuleiro genérico: grade de casas coloridas ao redor da borda, sem nomes, casinhas simples.
export const TabuleiroGenerico: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
	const cores = ["#E8553D", "#7FD1C7", "#F2A33A", "#9C7CD1", "#2DAF8A", "#E36FA0"];
	return (
		<g transform={`translate(${x} ${y}) scale(${s})`}>
			<rect x={-220} y={-220} width={440} height={440} rx={10} fill="#EFE6CF" stroke={N} strokeWidth={SW} />
			{Array.from({length: 11}).map((_, i) => (
				<rect key={`t${i}`} x={-200 + i * 36} y={-200} width={34} height={34} fill={cores[i % cores.length]} stroke={N} strokeWidth={3} />
			))}
			{Array.from({length: 11}).map((_, i) => (
				<rect key={`b${i}`} x={-200 + i * 36} y={166} width={34} height={34} fill={cores[(i + 2) % cores.length]} stroke={N} strokeWidth={3} />
			))}
			{Array.from({length: 9}).map((_, i) => (
				<rect key={`l${i}`} x={-200} y={-164 + i * 36} width={34} height={34} fill={cores[(i + 4) % cores.length]} stroke={N} strokeWidth={3} />
			))}
			{Array.from({length: 9}).map((_, i) => (
				<rect key={`r${i}`} x={166} y={-164 + i * 36} width={34} height={34} fill={cores[(i + 1) % cores.length]} stroke={N} strokeWidth={3} />
			))}
			{/* casinhas simples espalhadas */}
			{[
				[-90, -60],
				[40, 20],
				[90, -90],
			].map(([cx, cy], i) => (
				<g key={i} transform={`translate(${cx} ${cy})`}>
					<rect x={-10} y={-2} width={20} height={16} fill="#2DAF8A" stroke={N} strokeWidth={2.5} />
					<path d="M -13 -2 L 0 -16 L 13 -2 Z" fill="#2DAF8A" stroke={N} strokeWidth={2.5} strokeLinejoin="round" />
				</g>
			))}
		</g>
	);
};

// Dinheiro genérico: notas verdes simples, sem símbolo de moeda.
export const Notas: React.FC<{x: number; y: number; s?: number; n?: number}> = ({x, y, s = 1, n = 5}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{Array.from({length: n}).map((_, i) => (
			<rect key={i} x={-70 + i * 8} y={-i * 5} width={140} height={70} rx={6} fill="#CDE8C9" stroke={N} strokeWidth={4} />
		))}
		<line x1={-70 + (n - 1) * 8} y1={-(n - 1) * 5 + 35} x2={70 + (n - 1) * 8} y2={-(n - 1) * 5 + 35} stroke="#6FAE68" strokeWidth={3} strokeDasharray="6 5" />
	</g>
);

// 1. Um desempregado foi rejeitado 52 vezes. (hook: etiqueta só na tela)
const CenaHookMonopoly: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<FundoSala />
		<Svg>
			<Pessoa x={340} y={1180} s={1.1} tipo="pai" expr="triste" {...ENGENHEIRO} bracoE={[-70, -260]} bracoD={[70, -260]} />
		</Svg>
		<Svg>
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={620 + (i % 3) * 90} y={440 + Math.floor(i / 3) * 110} width={80} height={96} rx={6} fill="#fff" stroke={N} strokeWidth={4} transform={`rotate(${(i % 2 === 0 ? -6 : 5)} ${660 + (i % 3) * 90} ${488 + Math.floor(i / 3) * 110})`} />
			))}
		</Svg>
		<Carimbo texto="52x NÃO" x={600} y={620} rot={-8} fonte={84} />
		{hook && <Etq x={60} y={400} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaHookMonopolyHook: React.FC = () => <CenaHookMonopoly hook />;

// 2. Em 1930, nos Estados Unidos, no auge da pior crise econômica do século.
const CenaCrise1930: React.FC = () => (
	<Cena fundo="#D8D8D0">
		<Svg>
			<rect width={W} height={H} fill="#D8D8D0" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#A8A89C" />
			<rect x={0} y={1194} width={W} height={10} fill={N} />
			{/* fila de pessoas cabisbaixas, silhueta */}
			{[150, 320, 490, 660, 830].map((x, i) => (
				<g key={i} transform={`translate(${x} 1180)`}>
					<rect x={-30} y={-220} width={60} height={200} fill="#8C8C86" stroke={N} strokeWidth={4} />
					<circle cx={0} cy={-250} r={34} fill="#8C8C86" stroke={N} strokeWidth={4} />
					<path d="M -40 -270 Q 0 -300 40 -270 L 44 -256 L -44 -256 Z" fill="#5E5E54" stroke={N} strokeWidth={3} />
				</g>
			))}
		</Svg>
		{/* manchete de jornal */}
		<div
			style={{
				position: "absolute",
				left: 100,
				top: 440,
				width: 880,
				background: "#fff",
				border: `6px solid ${N}`,
				padding: "16px 26px",
				fontFamily: FONTE,
				fontWeight: 700,
				textAlign: "center",
			}}
		>
			<div style={{fontSize: 30, letterSpacing: 6, color: COR.coral}}>JORNAL · 1930</div>
			<div style={{fontSize: 60, color: N, lineHeight: 1.1}}>CRISE DEIXA MILHÕES SEM TRABALHO</div>
		</div>
		<Etq x={60} y={700} texto="Estados Unidos, 1930" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 3. Um engenheiro sem emprego só queria ocupar a cabeça enquanto procurava trabalho.
const CenaDesempregado: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1100} width={W} height={H - 1100} fill="#D9B986" />
			<rect x={100} y={960} width={880} height={130} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			{/* classificados com "SEM EMPREGO" circulado */}
			<g transform="rotate(-4 300 760)">
				<rect x={180} y={660} width={240} height={200} fill="#fff" stroke={N} strokeWidth={5} />
				{[0, 1, 2, 3].map((i) => (
					<line key={i} x1={200} y1={700 + i * 34} x2={400} y2={700 + i * 34} stroke="#C8C8D8" strokeWidth={4} />
				))}
				<ellipse cx={300} cy={768} rx={110} ry={26} fill="none" stroke={COR.coral} strokeWidth={6} />
			</g>
			<Pessoa x={700} y={1160} s={1.05} sentada tipo="pai" expr="pensativo" {...ENGENHEIRO} bracoE={[-120, -200]} bracoD={[80, -260]} />
		</Svg>
		<Etq x={560} y={420} texto="sem emprego" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 4. Criou um jogo sobre comprar e vender propriedades, e levou para a maior editora do ramo.
const CenaLevaEditora: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
			{/* prédio da editora */}
			<rect x={560} y={500} width={430} height={700} fill="#9AA3C7" stroke={N} strokeWidth={SW + 2} />
			{Array.from({length: 4}).map((_, r) =>
				Array.from({length: 3}).map((__, c) => <rect key={`${r}-${c}`} x={600 + c * 120} y={560 + r * 150} width={80} height={100} fill="#E8F4FF" stroke={N} strokeWidth={3} />),
			)}
			<rect x={740} y={1050} width={120} height={150} fill="#6E4527" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.05} tipo="pai" expr="sonhando" {...ENGENHEIRO} bracoE={[-60, -260]} bracoD={[140, -360]} frente={<TabuleiroGenerico x={200} y={-430} s={0.42} />} />
		</Svg>
		<Etq x={560} y={430} texto="maior editora do ramo" cor={COR.amarelo} rot={-2} fonte={40} />
	</Cena>
);

// 5. A resposta veio numa lista: 52 motivos para recusar.
const CenaListaRecusa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={180} y={420} width={720} height={780} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<rect x={180} y={420} width={720} height={100} fill={COR.coral} />
			{Array.from({length: 11}).map((_, i) => (
				<line key={i} x1={230} y1={580 + i * 54} x2={850} y2={580 + i * 54} stroke="#C8C8D8" strokeWidth={5} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 180, top: 436, width: 720, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 56, color: "#fff", letterSpacing: 2}}>52 MOTIVOS</div>
		<Carimbo texto="RECUSADO" x={300} y={900} rot={-12} fonte={110} />
	</Cena>
);

// 6. Em vez de desistir, ele mesmo produziu 5.000 cópias, com o próprio dinheiro.
const CenaProduzSozinho: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1140} width={W} height={H - 1140} fill="#B58C5A" />
			{/* pilha de caixas com tabuleiros */}
			{[
				[150, 980],
				[330, 1020],
				[510, 980],
				[230, 1100],
				[420, 1100],
			].map(([x, y], i) => (
				<g key={i}>
					<rect x={x} y={y} width={150} height={120} rx={8} fill="#D9B986" stroke={N} strokeWidth={SW} />
					<rect x={x} y={y} width={150} height={28} fill="#C99461" stroke={N} strokeWidth={3} />
				</g>
			))}
			<Notas x={800} y={1020} s={0.9} n={6} />
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={1.0} tipo="pai" sentada expr="pensativo" {...ENGENHEIRO} bracoE={[-60, -180]} bracoD={[70, -200]} frente={<TabuleiroGenerico x={70} y={-230} s={0.32} />} />
		</Svg>
		<Etq x={60} y={460} texto="5.000 cópias" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 7. Saiu vendendo de porta em porta, loja por loja.
const CenaPortaEmPorta: React.FC = () => (
	<Cena fundo="#BFE6F2">
		<Svg>
			<rect width={W} height={H} fill="#BFE6F2" />
			{[20, 380, 730].map((x, i) => (
				<g key={i}>
					<rect x={x} y={760} width={300} height={310} fill={["#F4A6B8", "#FFE9C7", "#BDE8C9"][i]} stroke={N} strokeWidth={SW} />
					<rect x={x + 110} y={940} width={80} height={130} fill="#6E4527" stroke={N} strokeWidth={5} />
					<circle cx={x + 170} cy={1005} r={6} fill={COR.amarelo} />
				</g>
			))}
			<rect x={0} y={1070} width={W} height={H - 1070} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="sonhando" {...ENGENHEIRO} bracoE={[-80, -260]} bracoD={[150, -330]} frente={<TabuleiroGenerico x={120} y={-330} s={0.3} />} />
		</Svg>
		<Etq x={620} y={480} texto="loja por loja" cor={COR.amarelo} rot={3} fonte={56} />
	</Cena>
);

// 8. O sucesso foi imediato, e as cópias sumiam das prateleiras.
const CenaPrateleiraVazia: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={120} y={500} width={840} height={620} fill="#D9B986" stroke={N} strokeWidth={SW + 2} />
			{[0, 1, 2].map((r) => (
				<rect key={r} x={140} y={520 + r * 200} width={800} height={14} fill="#8A5A3C" />
			))}
			{/* poucas caixas restantes, a maior parte da prateleira vazia */}
			<rect x={160} y={540} width={120} height={100} rx={6} fill="#D9B986" stroke={N} strokeWidth={4} />
			<rect x={820} y={940} width={120} height={100} rx={6} fill="#D9B986" stroke={N} strokeWidth={4} />
			{/* clientes agarrando as últimas */}
			<Pessoa x={360} y={1180} s={0.8} tipo="mae" expr="surpreso" pele="#F2C6A0" cabelo="#4A2F1C" roupa="#9C7CD1" detalhe="#fff" bracoD={[220, -520]} bracoE={[-60, -240]} />
			<Pessoa x={760} y={1180} s={0.8} tipo="pai" expr="surpreso" pele="#E0B088" cabelo="#2B1B17" roupa="#2DAF8A" detalhe="#fff" bracoD={[-180, -560]} bracoE={[60, -240]} />
		</Svg>
		<Etq x={60} y={420} texto="sucesso imediato" cor={COR.amarelo} rot={-3} fonte={50} />
	</Cena>
);

// 9. A mesma editora que tinha dito não precisou ligar de volta, e comprou o jogo dele.
export const CenaEditoraLigaDeVolta: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<FundoSala />
		<Svg>
			<Pessoa
			x={320}
			y={1180}
			s={1.0}
			tipo="pai"
			expr="surpreso"
			{...ENGENHEIRO}
			bracoE={[-80, -220]}
			bracoD={[-10, -520]}
			frente={
				<g transform="translate(-10 -505) rotate(-35)">
					<rect x={-13} y={-58} width={26} height={116} rx={13} fill="#2E2E38" stroke={N} strokeWidth={4} />
					<ellipse cx={0} cy={-58} rx={24} ry={17} fill="#2E2E38" stroke={N} strokeWidth={4} />
					<ellipse cx={0} cy={58} rx={24} ry={17} fill="#2E2E38" stroke={N} strokeWidth={4} />
				</g>
			}
		/>
			<Pessoa x={760} y={1180} s={1.0} tipo="pai" expr="feliz" {...EXECUTIVO} bracoE={[-80, -220]} bracoD={[200, -340]} />
		</Svg>
		{/* aperto de mão */}
		<Svg>
			<line x1={420} y1={940} x2={660} y2={940} stroke={N} strokeWidth={14} strokeLinecap="round" />
		</Svg>
		<Etq x={620} y={440} texto="comprou o jogo" cor={COR.amarelo} rot={-2} fonte={48} />
	</Cena>
);

// 10. Da noite pro dia, ele virou milionário.
const CenaMilionario: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => {
				const a = (i / 16) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1100} ${760 + Math.sin(a) * 1100} L ${540 + Math.cos(a + 0.12) * 1100} ${760 + Math.sin(a + 0.12) * 1100} Z`} fill="#FFD36E" opacity={0.5} />;
			})}
			{/* notas caindo */}
			{[
				[150, 480, -16],
				[860, 520, 12],
				[300, 650, 10],
				[760, 700, -10],
				[480, 460, 4],
			].map(([x, y, r], i) => (
				<g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
					<rect x={-46} y={-26} width={92} height={52} rx={6} fill="#CDE8C9" stroke={N} strokeWidth={4} />
				</g>
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1200} s={1.2} tipo="pai" expr="feliz" {...ENGENHEIRO} roupa="#2F3E55" bracoE={[-220, -420]} bracoD={[220, -420]} />
		</Svg>
		<Estrela x={110} y={900} s={90} />
		<Estrela x={930} y={950} s={80} />
	</Cena>
);

// 11. Na época, o jogo já tinha mais de 500 milhões de jogadores, em 80 países.
const CenaCartaoEpoca: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{/* globo genérico com pontinhos */}
			<circle cx={190} cy={1000} r={170} fill="#9AD1A0" stroke={N} strokeWidth={SW} />
			<ellipse cx={190} cy={1000} rx={170} ry={60} fill="none" stroke={N} strokeWidth={4} />
			<ellipse cx={190} cy={1000} rx={70} ry={170} fill="none" stroke={N} strokeWidth={4} />
			{[[130, 940], [230, 970], [170, 1050], [240, 1040]].map(([x, y], i) => (
				<circle key={i} cx={x} cy={y} r={8} fill={COR.coral} />
			))}
		</Svg>
		<Cartao x={320} y={560} w={700} topo="NA ÉPOCA" num="+500 MI" base="JOGADORES, 80 PAÍSES" numFonte={120} baseFonte={38} />
	</Cena>
);

// 12. Hoje, passa de 1 bilhão de jogadores, em mais de 100 países. (DADOS ATUAIS, pesquisa)
const CenaCartaoHoje: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<circle cx={890} cy={1000} r={190} fill="#9AA3C7" stroke={N} strokeWidth={SW} />
			<ellipse cx={890} cy={1000} rx={190} ry={66} fill="none" stroke={N} strokeWidth={4} />
			<ellipse cx={890} cy={1000} rx={76} ry={190} fill="none" stroke={N} strokeWidth={4} />
			{[[820, 930], [950, 960], [860, 1070], [960, 1050], [900, 1000]].map(([x, y], i) => (
				<circle key={i} cx={x} cy={y} r={9} fill={COR.coral} />
			))}
		</Svg>
		<Cartao x={60} y={560} w={700} topo="HOJE" num="+1 BI" base="JOGADORES, +100 PAÍSES" numFonte={130} baseFonte={36} />
	</Cena>
);

const CenaCtaMonopoly: React.FC = () => <CtaDireto tipo="cliente" camisaCor={ENGENHEIRO.roupa} peleCor={ENGENHEIRO.pele} cabeloCor={ENGENHEIRO.cabelo} />;

export const BASE_MONOPOLY_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Um desempregado foi rejeitado 52 vezes.", Cena: com({antes: "Um desempregado foi rejeitado ", destaque: "52 vezes"}, CenaHookMonopolyHook)},
	{n: 2, tempo: "2,9 s", titulo: "Crise 1930", texto: "Em 1930, nos Estados Unidos, no auge da pior crise econômica do século.", Cena: com({antes: "No auge da pior ", destaque: "crise econômica"}, CenaCrise1930)},
	{n: 3, tempo: "7,3 s", titulo: "Desempregado", texto: "Um engenheiro sem emprego só queria ocupar a cabeça enquanto procurava trabalho.", Cena: com({antes: "Só queria ", destaque: "ocupar a cabeça"}, CenaDesempregado)},
	{n: 4, tempo: "11,6 s", titulo: "Leva à editora", texto: "Criou um jogo sobre comprar e vender propriedades, e levou para a maior editora do ramo.", Cena: com({antes: "Levou para a maior ", destaque: "editora do ramo"}, CenaLevaEditora)},
	{n: 5, tempo: "15,9 s", titulo: "Lista de recusa", texto: "A resposta veio numa lista: 52 motivos para recusar.", Cena: com({antes: "Uma lista com ", destaque: "52 motivos"}, CenaListaRecusa)},
	{n: 6, tempo: "18,9 s", titulo: "Produz sozinho", texto: "Em vez de desistir, ele mesmo produziu 5.000 cópias, com o próprio dinheiro.", Cena: com({antes: "Ele mesmo produziu ", destaque: "5.000 cópias"}, CenaProduzSozinho)},
	{n: 7, tempo: "22,9 s", titulo: "Porta em porta", texto: "Saiu vendendo de porta em porta, loja por loja.", Cena: com({antes: "Vendendo de porta em porta, ", destaque: "loja por loja"}, CenaPortaEmPorta)},
	{n: 8, tempo: "25,6 s", titulo: "Prateleira vazia", texto: "O sucesso foi imediato, e as cópias sumiam das prateleiras.", Cena: com({antes: "O ", destaque: "sucesso foi imediato"}, CenaPrateleiraVazia)},
	{n: 9, tempo: "29,2 s", titulo: "Editora liga de volta", texto: "A mesma editora que tinha dito não precisou ligar de volta, e comprou o jogo dele.", Cena: com({antes: "Teve que ligar de volta e ", destaque: "comprou o jogo"}, CenaEditoraLigaDeVolta)},
	{n: 10, tempo: "34,3 s", titulo: "Milionário", texto: "Da noite pro dia, ele virou milionário.", Cena: com({antes: "Da noite pro dia, virou ", destaque: "milionário"}, CenaMilionario)},
	{n: 11, tempo: "37,2 s", titulo: "Na época", texto: "Na época, o jogo já tinha mais de 500 milhões de jogadores, em 80 países.", Cena: com({antes: "Na época, mais de ", destaque: "500 milhões"}, CenaCartaoEpoca)},
	{n: 12, tempo: "41,8 s", titulo: "Hoje", texto: "Hoje, passa de 1 bilhão de jogadores, em mais de 100 países.", Cena: com({antes: "Hoje, mais de ", destaque: "1 bilhão"}, CenaCartaoHoje)},
	{n: 13, tempo: "45,8 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaMonopoly},
	{n: 14, tempo: "50,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para a Parte 1 do TikTok): a certa + 2 jogos de tabuleiro clássicos e conhecidos no Brasil.
export const OPCOES_MONOPOLY: [string, string, string] = ["Jogo da Vida", "Monopoly", "War"];
