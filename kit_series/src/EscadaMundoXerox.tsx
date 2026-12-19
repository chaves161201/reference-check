import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Nuvem, Predio, Chao, clamp, lerp, ease, type Pose} from "./escadaLib";

// Escada, Xerox (19/12/2026): UM mundo só (escritório de Nova York, a mesma bancada que vira biblioteca e depois
// laboratório caseiro, a fileira de grandes empresas que recusam, a pequena firma que aceita) e uma câmera que anda.
// Cada frase = um movimento de câmera ou um objeto novo no MESMO cenário. Empresa secreta até a última frase:
// nenhum nome, nenhum "Chester Carlson", nenhum "Haloid" até a revelação.

const N = COR.navy;
const SW = 6;
const FPS = 30;

const POSES: Pose[] = [
	[500, 900, 0.55], [500, 900, 0.56], [500, 900, 0.57], [500, 900, 0.58], // 1-4 gancho
	[500, 880, 0.75], // 5 forma em física
	[500, 865, 0.8], // 6 pior momento da economia
	[560, 855, 0.85], // 7 emprego na firma de eletrônicos
	[560, 845, 0.9], // 8 cuidar de patentes
	[560, 835, 0.95], // 9 o que mais cansa
	[600, 825, 0.95], // 10 copiar documentos o dia todo
	[620, 815, 0.92], // 11 papel carbono, fotografar, imprimir
	[560, 835, 0.8], // 12 rótulo: tarefa que ninguém queria repetir
	[950, 860, 0.85], // 13 alguém deveria inventar algo melhor
	[950, 850, 0.88], // 14 decide ser você mesmo
	[870, 800, 0.68], // 15 biblioteca
	[870, 790, 0.72], // 16 eletricidade estática e química
	[1300, 850, 0.6], // 17 experimentos no apartamento (câmera anda da estante pra bancada, mostra os dois)
	[1150, 830, 0.52], // 18 rótulo: pesquisa que ninguém via (mostra os dois lugares)
	[1300, 840, 0.62], // 19 três anos de experimentos
	[1320, 826, 0.66], // 20 máquina de verdade
	[1340, 814, 0.72], // 21 copia sem carbono, sem fotografia
	[1300, 830, 0.6], // 22 rótulo: invenção que ninguém via vindo
	[1050, 815, 0.66], // 23 pronto, você tem a máquina
	[1150, 740, 0.52], // 24 até que surge a dúvida
	[1200, 690, 0.44], // 25 quem vai querer comprar isso
	[1750, 860, 0.5], // 26 procura as grandes empresas
	[1980, 850, 0.58], // 27 nenhuma acredita que vale a pena
	[2230, 850, 0.6], // 28 todas dizem não, uma atrás da outra
	[2000, 820, 0.52], // 29 rótulo: não que quase te derruba
	[2600, 900, 0.6], // 30 pequena firma de Nova York
	[2700, 880, 0.76], // 31 topa apostar na máquina esquisita
	[2680, 860, 0.68], // 32 rótulo: aposta que ninguém via valer
	[700, 860, 0.46], // 33 trocou de nome
	[500, 800, 0.5], // 34 faturou 7 bilhões de dólares
	[500, 820, 0.56], // 35 tudo nasceu numa tarefa
	[500, 780, 0.64], // 36 revelação
];

// ---------- pessoas (sempre as mesmas, do início ao fim) ----------
const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#4F6B5B", detalhe: "#EFE6D6"};
const EXEC1 = {pele: "#E0B088", cabelo: "#1C1C1C", roupa: "#2F3E55", detalhe: "#fff"};
const EXEC2 = {pele: "#C78A5E", cabelo: "#3A2A20", roupa: "#4A3F6B", detalhe: "#fff"};
const DONO = {pele: "#F2C6A0", cabelo: "#5A4A38", roupa: COR.turquesa, detalhe: "#fff"};

// ---------- peças locais ----------
const Escritorio: React.FC<{cx: number; chao: number; revelado: boolean}> = ({cx, chao, revelado}) => (
	<g>
		<rect x={cx - 170} y={chao - 280} width={340} height={280} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
		<rect x={cx - 192} y={chao - 324} width={384} height={52} rx={6} fill={revelado ? COR.amarelo : "#C9D4E8"} stroke={N} strokeWidth={SW} />
		{revelado && (
			<text x={cx} y={chao - 288} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={36} fill={N} letterSpacing={3}>
				XEROX
			</text>
		)}
		<rect x={cx - 40} y={chao - 150} width={80} height={150} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		{[0, 1, 2, 3].map((i) => (
			<rect key={i} x={cx - 150 + i * 90} y={chao - 220} width={54} height={70} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		))}
	</g>
);

const Mesa: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 240}) => (
	<g>
		<rect x={x - w / 2} y={y - 14} width={w} height={24} rx={6} fill="#B9824F" stroke={N} strokeWidth={5} />
		<rect x={x - w / 2 + 30} y={y + 10} width={24} height={60} fill="#8A5A3C" stroke={N} strokeWidth={4} />
		<rect x={x + w / 2 - 54} y={y + 10} width={24} height={60} fill="#8A5A3C" stroke={N} strokeWidth={4} />
	</g>
);

const Pasta: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-42} y={-50} width={84} height={54} rx={4} fill="#EFE6D6" stroke={N} strokeWidth={5} />
		<rect x={-42} y={-50} width={84} height={16} fill={COR.turquesa} stroke={N} strokeWidth={3} />
	</g>
);

const PapelCarbono: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		{[0, 1, 2].map((i) => (
			<rect key={i} x={-36 + i * 5} y={-8 - i * 5} width={72} height={10} fill={i % 2 ? "#2B2B2B" : "#fff"} stroke={N} strokeWidth={3} />
		))}
	</g>
);

const Camera: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-30} y={-26} width={60} height={40} rx={6} fill="#5B6B4F" stroke={N} strokeWidth={4} />
		<circle cx={0} cy={-6} r={14} fill="#BFE6F2" stroke={N} strokeWidth={3} />
	</g>
);

const Estante: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 110} y={chao - 260} width={220} height={260} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		{[0, 1, 2].map((r) => (
			<g key={r}>
				<rect x={cx - 98} y={chao - 248 + r * 82} width={196} height={70} fill="#EFE6D6" stroke={N} strokeWidth={3} />
				{[0, 1, 2, 3, 4, 5].map((c) => (
					<rect key={c} x={cx - 94 + c * 32} y={chao - 244 + r * 82} width={26} height={62} fill={["#C9432E", "#7FD1C7", "#F4C95D", "#9BD0F0", "#C9A6F4", "#F4A6B8"][(r * 6 + c) % 6]} />
				))}
			</g>
		))}
	</g>
);

const Bancada: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<rect x={x - 150} y={y - 16} width={300} height={28} rx={6} fill="#B9824F" stroke={N} strokeWidth={5} />
		<rect x={x - 120} y={y + 12} width={24} height={60} fill="#8A5A3C" stroke={N} strokeWidth={4} />
		<rect x={x + 96} y={y + 12} width={24} height={60} fill="#8A5A3C" stroke={N} strokeWidth={4} />
	</g>
);

const Vidro: React.FC<{x: number; y: number; cor?: string}> = ({x, y, cor = "#BFE6F2"}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-16} y={-42} width={32} height={42} rx={6} fill={cor} opacity={0.85} stroke={N} strokeWidth={3} />
		<circle cx={0} cy={-48} r={7} fill="#fff" stroke={N} strokeWidth={2} />
	</g>
);

const Maquina: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-74} y={-72} width={148} height={72} rx={10} fill="#C9D4E8" stroke={N} strokeWidth={SW} />
		<rect x={-54} y={-64} width={108} height={18} fill="#fff" stroke={N} strokeWidth={3} />
		<rect x={-10} y={-18} width={20} height={6} fill={N} />
		<rect x={-30} y={-96} width={60} height={26} rx={4} fill="#fff" stroke={N} strokeWidth={3} />
	</g>
);

const Carimbo: React.FC<{x: number; y: number; texto: string}> = ({x, y, texto}) => (
	<g transform={`translate(${x} ${y}) rotate(-8)`}>
		<rect x={-110} y={-40} width={220} height={80} rx={10} fill="none" stroke={COR.coral} strokeWidth={9} />
		<text y={14} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={48} fill={COR.coral}>
			{texto}
		</text>
	</g>
);

const PredioGrande: React.FC<{cx: number; chao: number; cor: string}> = ({cx, chao, cor}) => <Predio cx={cx} chao={chao} w={260} h={420} cor={cor} />;

const FachadaPequena: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 90} y={chao - 170} width={180} height={170} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
		<rect x={cx - 102} y={chao - 200} width={204} height={34} rx={6} fill="#EFE6D6" stroke={N} strokeWidth={5} />
		<rect x={cx - 24} y={chao - 96} width={48} height={96} fill="#8A5A3C" stroke={N} strokeWidth={4} />
		<rect x={cx - 72} y={chao - 140} width={44} height={50} fill="#BFE6F2" stroke={N} strokeWidth={3} />
		<rect x={cx + 28} y={chao - 140} width={44} height={50} fill="#BFE6F2" stroke={N} strokeWidth={3} />
	</g>
);

export const MundoXerox: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const frame = useCurrentFrame();
	const t = frame / FPS;
	const A = (i: number) => S[i - 1];
	const cenaDe = (tt: number) => {
		let i = 0;
		while (i < POSES.length - 1 && tt >= S[i + 1]) i++;
		return i;
	};
	const ci = cenaDe(t);
	const cur = POSES[ci];
	const prev = POSES[Math.max(0, ci - 1)];
	const k = ci === 0 ? 1 : ease(clamp((t - S[ci]) / 0.8));
	const prog = clamp((t - S[ci]) / Math.max(0.5, S[ci + 1] - S[ci]));
	const fx = lerp(prev[0], cur[0], k);
	const fy = lerp(prev[1], cur[1], k);
	const z = Math.exp(lerp(Math.log(prev[2]), Math.log(cur[2]), k)) * (1 + 0.03 * prog);
	const vw = W / z;
	const vh = H / z;
	const vx = fx - 540 / z;
	const vy = fy - 760 / z;

	// você: um personagem só, muda de lugar e expressão, carrega a máquina na viagem até as grandes empresas
	const voce = (() => {
		if (t < A(5)) return null;
		if (t < A(13)) return {x: t < A(7) ? 460 : 560, y: 1200, expr: t < A(9) ? "neutro" : t < A(10) ? "triste" : "triste", frente: undefined};
		if (t < A(17)) return {x: 850, y: 1200, expr: t < A(14) ? "pensativo" : "neutro", frente: undefined};
		if (t < A(23)) return {x: 1180, y: 1200, expr: t < A(19) ? "sonhando" : "feliz", frente: undefined};
		if (t < A(26)) return {x: 1230, y: 1200, expr: "pensativo", frente: undefined};
		if (t < A(30)) {
			const p = ease(clamp((t - A(26)) / 1.4));
			return {x: lerp(1250, 1950, Math.min(1, p)), y: 1200, expr: t < A(28) ? "surpreso" : "triste", frente: <Maquina x={60} y={-250} s={0.45} />};
		}
		if (t < A(33)) return {x: 2620, y: 1200, expr: "feliz", frente: undefined};
		return {x: 420, y: 1200, expr: "feliz", frente: undefined};
	})();

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={10000} height={3800} fill="#CFE8F7" />
				<Nuvem x={-200} y={-160} s={1.3} />
				<Nuvem x={700} y={-220} s={1} />
				<Nuvem x={1700} y={-900} s={1.1} />
				<Nuvem x={2600} y={-1000} s={1} />
				<Chao />

				{/* escritório de origem (etapa 1 e fechamento) */}
				<Escritorio cx={500} chao={1200} revelado={t >= A(36)} />

				{/* mesa de patentes dentro do escritório (cenas 5-12) */}
				{t < A(13) && <Mesa x={560} y={1200} />}
				<Pop t={t} de={A(7)} ate={A(13)} ox={560} oy={1150}>
					<Pasta x={530} y={1150} />
				</Pop>
				<Pop t={t} de={A(10)} ate={A(13)} ox={600} oy={1150}>
					<PapelCarbono x={610} y={1150} />
				</Pop>
				<Pop t={t} de={A(11)} ate={A(13)} ox={660} oy={1140}>
					<Camera x={660} y={1130} />
				</Pop>

				{/* biblioteca (esquerda, cenas 13-18) e bancada do apartamento (direita, cenas 17-25), lugares distintos na mesma paisagem; a bancada fica à direita de você, pra não tapar a máquina */}
				{t >= A(13) && t < A(26) && <Estante cx={870} chao={1200} />}
				{t >= A(17) && t < A(26) && <Bancada x={1420} y={1200} />}
				<Pop t={t} de={A(17)} ate={A(26)} ox={1460} oy={1130}>
					<g>
						<Vidro x={1460} y={1150} />
						<Vidro x={1500} y={1150} cor="#C9A6F4" />
					</g>
				</Pop>
				{/* a máquina nasce na bancada (cena 20) e fica até você levar embora (cena 26) */}
				<Pop t={t} de={A(20) + 0.1} ate={A(26)} ox={1380} oy={1150}>
					<Maquina x={1380} y={1150} />
				</Pop>

				{/* interrogação gigante da falsa conclusão (cena 24-25) */}
				<Pop t={t} de={A(24)} ate={A(26) - 0.05} ox={1200} oy={560}>
					<text x={1200} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={640} fill={COR.amarelo} stroke={N} strokeWidth={16} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* fileira das grandes empresas que recusam (cenas 26-29) */}
				<PredioGrande cx={1700} chao={1200} cor="#9BD0F0" />
				<PredioGrande cx={1980} chao={1200} cor="#C9A6F4" />
				<PredioGrande cx={2260} chao={1200} cor="#F4A6B8" />
				{t >= A(27) && t < A(29) && (
					<Pop t={t} de={A(27)} ox={1950} oy={1200}>
						<Pessoa x={1950} y={1200} s={0.78} tipo="pai" expr="bravo" {...EXEC1} />
					</Pop>
				)}
				<Pop t={t} de={A(27) + 0.2} ate={A(29)} ox={1950} oy={1120}>
					<Carimbo x={1950} y={1080} texto="NÃO" />
				</Pop>
				{t >= A(28) && t < A(29) && (
					<Pop t={t} de={A(28)} ox={2230} oy={1200}>
						<Pessoa x={2230} y={1200} s={0.78} tipo="mae" expr="bravo" {...EXEC2} />
					</Pop>
				)}
				<Pop t={t} de={A(28) + 0.15} ate={A(29)} ox={2230} oy={1120}>
					<Carimbo x={2230} y={1080} texto="NÃO" />
				</Pop>

				{/* fachada pequena e modesta que aceita (cenas 30-32) */}
				<FachadaPequena cx={2700} chao={1200} />
				{t >= A(30) && (
					<Pop t={t} de={A(30)} ox={2700} oy={1200}>
						<Pessoa x={2700} y={1200} s={0.78} tipo="pai" expr="feliz" {...DONO} />
					</Pop>
				)}

				{/* você: um personagem só, do início ao fim */}
				{voce && <Pessoa x={voce.x} y={voce.y} s={0.8} tipo="pai" expr={voce.expr as "neutro" | "triste" | "pensativo" | "sonhando" | "feliz" | "surpreso"} {...VOCE} oculos frente={voce.frente} />}
			</svg>

			{/* véu escuro para o número final (cenas 33-34) e véu amarelo da revelação (36) */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: N,
					opacity: interpolate(t, [A(33), A(33) + 0.5, A(35) - 0.1, A(35) + 0.4], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: COR.amarelo,
					opacity: interpolate(t, [A(36), A(36) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA DE MAIS DE" num="7 BI" base="DE DÓLARES POR ANO" numFonte={160} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(6) + 0.1} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="Nova York, 1930" cor={COR.amarelo} rot={-3} fonte={48} />
			</Sobre>
			<Sobre t={t} de={A(12) + 0.1} ate={A(13)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a tarefa que ninguém queria" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.1} ate={A(19)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a pesquisa que ninguém via" cor={COR.amarelo} rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(22) + 0.1} ate={A(23)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a invenção que ninguém via vindo" cor={COR.amarelo} rot={-3} fonte={40} />
			</Sobre>
			<Sobre t={t} de={A(29) + 0.1} ate={A(30)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o não que quase te derruba" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(32) + 0.1} ate={A(33)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a aposta que ninguém via valer" cor={COR.amarelo} rot={-3} fonte={40} />
			</Sobre>
			<Sobre t={t} de={A(33) + 0.2} ate={A(34) - 0.05} oy={650}>
				<Cartao x={110} y={480} w={860} topo="EM 2025, A EMPRESA FATUROU" num="US$ 7 BI" base="EM RECEITA" numFonte={150} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(35) + 0.2} ate={A(36)} oy={450}>
				<Etq x={70} y={430} texto="tudo nasceu numa tarefa chata" cor="#fff" rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.1} oy={780}>
				<div
					style={{
						position: "absolute",
						left: 90,
						top: 560,
						width: 900,
						padding: "36px 20px",
						background: "#fff",
						border: `10px solid ${N}`,
						borderRadius: 24,
						textAlign: "center",
						transform: "rotate(-2deg)",
					}}
				>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 118, color: COR.coral, lineHeight: 1.05}}>A XEROX</div>
				</div>
				<Estrela x={110} y={440} s={110} />
				<Estrela x={880} y={420} s={100} />
				<Estrela x={900} y={1040} s={110} />
				<Estrela x={90} y={1000} s={90} />
			</Sobre>
			{!sem && <Marca />}
		</AbsoluteFill>
	);
};
