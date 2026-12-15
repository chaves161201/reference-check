import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";

// Escada V2, O Boticário (15/12/2026): UM mundo só (centro, morro, loja, aeroporto, mapa do Brasil) e uma câmera que anda.
// Cada frase do roteiro = um movimento de câmera ou um objeto novo no MESMO cenário. Nada de imagens soltas.
// Empresa secreta até a última frase: nenhum logotipo, nenhuma sacola com marca, nada com o nome.

const N = COR.navy;
const SW = 6;
const FPS = 30;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = Easing.inOut(Easing.cubic);

// chão: plano até 700, sobe até (1900,600), desce até (2700,1200), plano depois (aeroporto)
const g = (x: number) => (x <= 700 ? 1200 : x <= 1900 ? 1200 - (x - 700) * 0.5 : x <= 2700 ? 600 + (x - 1900) * 0.75 : 1200);

// cenas (1 por frase). Foco = ponto do mundo que aparece em (540,760) da tela.
const POSES: [number, number, number][] = [
	[1450, 345, 0.55], [1450, 345, 0.56], [1450, 345, 0.57], [1450, 345, 0.58], // 1-4 gancho: loja no morro
	[200, 900, 1.0], [200, 900, 1.05], // 5-6 formatura, plano
	[480, 900, 0.85], [480, 900, 0.9], // 7-8 preços caros
	[950, 980, 0.7], [1400, 800, 0.62], [1100, 900, 0.7], [1450, 640, 0.7], // 9-12 aluga, ladeira, barato, ponto
	[1450, 820, 1.15], [1050, 900, 0.8], [1100, 900, 0.9], [1450, 820, 1.15], // 13-16 observa, sobe, não desce, espera
	[1450, 820, 1.2], [1450, 820, 1.25], [1450, 820, 1.15], // 17-19 vitrine, linha própria, sala de espera
	[1550, 780, 0.6], [1550, 780, 0.6], // 20-21 alcance
	[2300, 980, 0.6], [3300, 980, 0.8], // 22-23 caminho do aeroporto
	[3350, 1000, 1.0], [3400, 1000, 1.0], // 24-25 saguão
	[2480, 760, 0.38], [2480, 700, 0.38], // 26-27 falsa conclusão
	[3400, 280, 0.85], [3400, 280, 0.85], // 28-29 mapa do Brasil
	[3400, 1000, 0.9], [3600, 1000, 0.8], // 30-31 passageiros
	[3480, 520, 0.62], [3480, 520, 0.62], // 32-33 avião e propaganda que voa
	[3400, 1000, 0.9], [3480, 520, 0.62], [3480, 520, 0.62], [3480, 520, 0.62], // 34-37 fila, cartas, franquias
	[2480, 760, 0.38], [2480, 760, 0.38], // 38-39 panorama
	[1550, 780, 0.62], [1550, 780, 0.72], // 40-41 volta ao morro
];

// ---------- peças ----------
const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#FFFFFF", detalhe: "#9AA3C7"};
const CLI1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#C46A4A", detalhe: "#fff"};
const CLI2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"};
const CLI3 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#3B6EA5", detalhe: "#fff"};
const COMISSARIA = {pele: "#E0B088", cabelo: "#4A2F1C", roupa: "#1F3A6B", detalhe: COR.amarelo};

const Pop: React.FC<{t: number; de: number; ate?: number; ox?: number; oy?: number; d?: number; children: React.ReactNode}> = ({t, de, ate, ox = 0, oy = 0, d = 0.35, children}) => {
	let s = clamp((t - de) / d);
	s = s <= 0 ? 0 : Easing.out(Easing.back(1.8))(s);
	if (ate !== undefined && t > ate) s = s * (1 - clamp((t - ate) / 0.25));
	if (s <= 0.001) return null;
	return <g transform={`translate(${ox} ${oy}) scale(${s}) translate(${-ox} ${-oy})`}>{children}</g>;
};

// sobreposição em coordenadas de tela (rótulos, cartões)
const Sobre: React.FC<{t: number; de: number; ate?: number; ox?: number; oy?: number; children: React.ReactNode}> = ({t, de, ate, ox = 540, oy = 600, children}) => {
	const sem = React.useContext(SemChrome);
	if (sem) return null; // capa: só o mundo, sem rótulos
	let s = clamp((t - de) / 0.35);
	s = s <= 0 ? 0 : Easing.out(Easing.back(1.6))(s);
	if (ate !== undefined && t > ate) s = s * (1 - clamp((t - ate) / 0.25));
	if (s <= 0.001) return null;
	return <div style={{position: "absolute", inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `scale(${s})`, opacity: Math.min(1, s * 1.4)}}>{children}</div>;
};

const Rotulo: React.FC<{texto: string}> = ({texto}) => <Etq x={70} y={430} texto={texto} cor={COR.amarelo} rot={-3} fonte={54} />;

const Frasco: React.FC<{x: number; y: number; cor: string; tipo: "creme" | "xampu" | "perfume" | "balao"; s?: number}> = ({x, y, cor, tipo, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{tipo === "creme" && (
			<>
				<rect x={-26} y={-60} width={52} height={60} rx={10} fill={cor} stroke={N} strokeWidth={5} />
				<rect x={-18} y={-78} width={36} height={20} rx={5} fill="#fff" stroke={N} strokeWidth={5} />
			</>
		)}
		{tipo === "xampu" && (
			<>
				<rect x={-20} y={-100} width={40} height={100} rx={12} fill={cor} stroke={N} strokeWidth={5} />
				<rect x={-12} y={-118} width={24} height={20} rx={5} fill="#fff" stroke={N} strokeWidth={5} />
			</>
		)}
		{tipo === "perfume" && (
			<>
				<rect x={-30} y={-64} width={60} height={64} rx={10} fill={cor} stroke={N} strokeWidth={5} />
				<rect x={-11} y={-86} width={22} height={24} rx={5} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			</>
		)}
		{tipo === "balao" && (
			<>
				<path d="M -24 -10 L -24 -50 Q -24 -80 0 -80 Q 24 -80 24 -50 L 24 -10 Z" fill={cor} stroke={N} strokeWidth={5} />
				<rect x={-18} y={-10} width={36} height={12} rx={4} fill="#fff" stroke={N} strokeWidth={5} />
			</>
		)}
	</g>
);

const Gota: React.FC<{x: number; y: number}> = ({x, y}) => (
	<path transform={`translate(${x} ${y})`} d="M 0 -16 Q 11 4 0 14 Q -11 4 0 -16 Z" fill="#9BD0F0" stroke={N} strokeWidth={3} />
);

const Nuvem: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" stroke={N} strokeWidth={5}>
		<ellipse cx={0} cy={0} rx={120} ry={46} />
		<ellipse cx={-60} cy={-34} rx={56} ry={44} />
		<ellipse cx={30} cy={-44} rx={70} ry={52} />
	</g>
);

const Aviao: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -170 0 Q -170 -42 -110 -44 L 130 -44 Q 190 -40 205 0 Q 190 30 130 34 L -110 34 Q -170 34 -170 0 Z" fill="#fff" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -150 -40 L -190 -120 L -130 -120 L -80 -40 Z" fill={COR.coral} stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -20 -10 L 40 -10 L -30 80 L -70 80 Z" fill="#C9D4E8" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<circle key={i} cx={-70 + i * 36} cy={-14} r={9} fill="#BFE6F2" stroke={N} strokeWidth={3} />
		))}
		<path d="M 150 -34 Q 190 -30 200 -2 L 160 -2 Z" fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

// Brasil (silhueta estilizada) em caixa 100x100
const BR = "M 36 6 L 44 9 L 50 12 L 58 8 L 66 14 L 72 20 L 80 22 L 90 28 L 94 35 L 90 44 L 84 52 L 80 62 L 74 72 L 68 78 L 62 86 L 56 92 L 52 100 L 44 92 L 40 84 L 38 76 L 30 72 L 28 64 L 20 58 L 14 52 L 6 46 L 4 38 L 10 32 L 18 28 L 22 20 L 30 16 L 34 10 Z";
const CIDADES: [number, number][] = [[60, 80], [62, 75], [72, 72], [66, 62], [58, 56], [84, 50], [92, 40], [82, 26], [62, 16], [36, 26], [50, 90]];
const MX = 3020;
const MY = -120;
const MK = 7.6;
const mp = (px: number, py: number): [number, number] => [MX + px * MK, MY + py * 7.2];

const Casinha: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = COR.coral}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-22} y={-30} width={44} height={30} fill="#FFF6E3" stroke={N} strokeWidth={4} />
		<path d="M -28 -30 L 0 -52 L 28 -30 Z" fill={cor} stroke={N} strokeWidth={4} strokeLinejoin="round" />
	</g>
);

// ---------- o mundo ----------
export const MundoEscada: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const frame = useCurrentFrame();
	const t = frame / FPS;
	const A = (i: number) => S[i - 1];
	const E = (i: number) => S[i];
	const cenaDe = (tt: number) => {
		let i = 0;
		while (i < POSES.length - 1 && tt >= S[i + 1]) i++;
		return i;
	};

	// ----- câmera -----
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

	// ----- estados -----
	const fa1 = (() => {
		// fachada da lojinha do morro: some nas cenas 13 a 19 (corte da casa de boneca)
		const a = interpolate(t, [A(13), A(13) + 0.5], [1, 0.1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
		const b = interpolate(t, [A(20), A(20) + 0.5], [0, 0.9], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
		return t < A(20) ? a : 0.1 + b;
	})();
	const fa2 = interpolate(t, [A(24), A(24) + 0.5], [1, 0.1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

	// você: posição por cena
	const voceFora = (() => {
		if (t < A(5)) return null;
		if (t < A(9)) return {x: 200 + (t > A(7) ? 40 : 0), y: 1200, esp: false};
		if (t < A(13)) {
			const x = lerp(260, 1185, ease(clamp((t - A(9)) / (A(11) - A(9) + 0.2))));
			return {x, y: g(x), esp: false};
		}
		return null;
	})();

	// loja do morro
	const CX = 1450;
	const Y0 = 960;
	const LX = CX - 320;
	const RX = CX + 320;
	const TOP = Y0 - 440;

	const ponteiro = (t * 180) % 360;

	// sala do aeroporto
	const AX0 = 2950;
	const AX1 = 3650;
	const SLOTC = 3510;

	// ---- pessoas por cena ----
	const clientesFila = [3300, 3235, 3170, 3105];

	// avião
	const aviaoPos = (() => {
		if (t < A(32)) return {x: 3990, y: 1150, rot: 0};
		const p = ease(clamp((t - A(32)) / 2.4));
		return {x: lerp(3990, 3560, p) + Math.sin(p * 3) * 20, y: lerp(1150, 300, p), rot: lerp(0, -32, Math.min(1, p * 2))};
	})();

	const luz = (j: number) => (t >= A(32) + 1.0 + j * 0.1 ? 1 : 0);

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: "absolute", inset: 0}}>
				{/* céu */}
				<rect x={-3000} y={-2500} width={10000} height={3800} fill="#CFE8F7" />
				{[[-300, 80, 1.3], [500, -120, 1], [1300, -60, 1.2], [2300, 40, 1.4], [3000, -340, 1.1], [4000, -40, 1.3], [1700, -300, 1]].map(([x, y, s], i) => (
					<Nuvem key={i} x={x} y={y} s={s} />
				))}

				{/* chão e morro */}
				<path d="M -3000 1200 L 700 1200 L 1900 600 L 2700 1200 L 7000 1200 L 7000 9000 L -3000 9000 Z" fill="#C9B48A" stroke={N} strokeWidth={8} strokeLinejoin="round" />
				<path d="M -3000 1236 L 700 1236 L 1900 636 L 2700 1236 L 7000 1236" fill="none" stroke="#A18F6B" strokeWidth={30} strokeLinejoin="round" opacity={0.8} />
				<rect x={2780} y={1200} width={1700} height={50} fill="#8C93A8" stroke={N} strokeWidth={5} />

				{/* faculdade (cena 5) */}
				<g>
					<rect x={-330} y={760} width={380} height={440} fill="#E7D3B0" stroke={N} strokeWidth={SW + 2} />
					<path d="M -350 770 L -140 650 L 70 770 Z" fill="#9B6B43" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
					{[-290, -210, -130, -50].map((x) => (
						<rect key={x} x={x} y={860} width={36} height={340} fill="#FFF6E3" stroke={N} strokeWidth={5} />
					))}
					<line x1={-140} y1={650} x2={-140} y2={560} stroke={N} strokeWidth={6} />
					<path d="M -140 560 L -70 580 L -140 600 Z" fill={COR.coral} stroke={N} strokeWidth={4} />
				</g>

				{/* lojas caras do centro (cenas 7-8) */}
				{[
					{cx: 400, cor: "#F4A6B8"},
					{cx: 620, cor: "#9BD0F0"},
				].map((l, i) => (
					<g key={i}>
						<rect x={l.cx - 100} y={880} width={200} height={320} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
						<rect x={l.cx - 112} y={850} width={224} height={50} fill={l.cor} stroke={N} strokeWidth={SW + 1} />
						<rect x={l.cx - 28} y={1040} width={56} height={160} fill="#8A5A3C" stroke={N} strokeWidth={5} />
						<rect x={l.cx - 85} y={930} width={50} height={80} fill="#BFE6F2" stroke={N} strokeWidth={4} />
						<rect x={l.cx + 35} y={930} width={50} height={80} fill="#BFE6F2" stroke={N} strokeWidth={4} />
						<Pop t={t} de={A(7) + 0.2 + i * 0.25} ox={l.cx} oy={800}>
							<g transform={`translate(${l.cx} 790)`}>
								<line x1={-40} y1={-6} x2={-40} y2={60} stroke={N} strokeWidth={4} />
								<line x1={40} y1={-6} x2={40} y2={60} stroke={N} strokeWidth={4} />
								<rect x={-80} y={0} width={160} height={70} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={5} />
								<text x={0} y={52} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={52} fill={COR.coral}>
									CARO
								</text>
							</g>
						</Pop>
					</g>
				))}

				{/* loja do morro: interior (sempre desenhado; a fachada cobre) */}
				<g>
					<rect x={LX - 20} y={Y0} width={RX - LX + 40} height={28} fill="#8A5A3C" stroke={N} strokeWidth={6} />
					<rect x={LX} y={TOP} width={RX - LX} height={440} fill="#F3E6D0" stroke={N} strokeWidth={SW + 2} />
					<rect x={LX} y={Y0 - 26} width={RX - LX} height={26} fill="#B9824F" stroke={N} strokeWidth={5} />
					{/* prateleira de manipulação (frascos e pilão) */}
					<rect x={LX + 130} y={TOP + 130} width={260} height={14} fill="#8A5A3C" stroke={N} strokeWidth={4} />
					{[0, 1, 2, 3].map((i) => (
						<Frasco key={i} x={LX + 170 + i * 62} y={TOP + 130} cor={["#7FD1C7", "#F4A6A6", "#9BD0F0", "#F4C95D"][i]} tipo="balao" s={0.9} />
					))}
					{/* relógio */}
					<g transform={`translate(${CX + 40} ${TOP + 110})`}>
						<circle r={44} fill="#fff" stroke={N} strokeWidth={6} />
						<line x1={0} y1={0} x2={0} y2={-26} stroke={N} strokeWidth={5} strokeLinecap="round" />
						<line x1={0} y1={0} x2={0} y2={-34} stroke={COR.coral} strokeWidth={4} strokeLinecap="round" transform={`rotate(${ponteiro})`} />
					</g>
					{/* vitrine-prateleira: itens entram na cena 17 */}
					<rect x={CX - 10} y={Y0 - 300} width={150} height={290} fill="#BFE6F2" opacity={0.5} stroke={N} strokeWidth={5} />
					{[0, 1, 2].map((r) => (
						<rect key={r} x={CX - 10} y={Y0 - 230 + r * 80} width={150} height={10} fill="#8A5A3C" stroke={N} strokeWidth={3} />
					))}
					{[0, 1, 2, 3, 4, 5].map((i) => {
						const r = Math.floor(i / 2);
						const c = i % 2;
						const tipos: ("creme" | "xampu" | "perfume")[] = ["xampu", "creme", "creme", "xampu", "perfume", "creme"];
						const cores = ["#9BD0F0", "#F4A6A6", "#F4C95D", "#7FD1C7", "#C9A6F4", "#F4A6B8"];
						return (
							<Pop key={i} t={t} de={A(17) + 0.18 * i} ox={CX + 25 + c * 80} oy={Y0 - 232 + r * 80}>
								<Frasco x={CX + 25 + c * 80} y={Y0 - 232 + r * 80} cor={cores[i]} tipo={tipos[i]} s={0.62} />
							</Pop>
						);
					})}
					{/* balcão */}
					<rect x={CX + 170} y={Y0 - 130} width={150} height={130} fill="#B9824F" stroke={N} strokeWidth={6} />
					<rect x={CX + 160} y={Y0 - 142} width={170} height={16} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					{/* linha própria: frascos novos sobre o balcão (cena 18) */}
					{[0, 1, 2].map((i) => (
						<Pop key={i} t={t} de={A(18) + 0.2 * i} ox={CX + 200 + i * 46} oy={Y0 - 142}>
							<g transform={`translate(${CX + 200 + i * 46} ${Y0 - 142})`}>
								<rect x={-18} y={-70} width={36} height={70} rx={9} fill="#fff" stroke={N} strokeWidth={5} />
								<rect x={-18} y={-42} width={36} height={18} fill={COR.coral} stroke={N} strokeWidth={3} />
								<rect x={-11} y={-86} width={22} height={18} rx={4} fill={COR.amarelo} stroke={N} strokeWidth={4} />
							</g>
						</Pop>
					))}
				</g>

				{/* você, atrás do balcão (cenas 13-19) */}
				{t >= A(13) && t < A(20) && (
					<Pop t={t} de={A(13) - 0.1} ox={CX + 245} oy={Y0}>
						<Pessoa x={CX + 245} y={Y0} s={0.5} tipo="pai" expr={t < A(17) ? "pensativo" : "feliz"} {...VOCE} oculos={t < A(16)} espelhar bracoD={t < A(14) ? [120, -330] : [90, -240]} bracoE={[-70, -230]} frente={t < A(14) ? <g transform="translate(130 -350)"><circle r={34} fill="#BFE6F2" opacity={0.7} stroke={N} strokeWidth={6} /><line x1={-24} y1={24} x2={-58} y2={58} stroke={N} strokeWidth={9} strokeLinecap="round" /></g> : undefined} />
					</Pop>
				)}

				{/* clientes dentro da loja */}
				{t >= A(13) + 0.2 && t < A(20) && (
					<Pop t={t} de={A(13) + 0.2} ox={LX + 180} oy={Y0}>
						<Pessoa x={LX + 180} y={Y0} s={0.5} tipo="mae" expr={t >= A(18) ? "feliz" : "neutro"} {...CLI1} bracoD={t >= A(18) ? [90, -300] : undefined} frente={t >= A(18) ? <g transform="translate(96 -312)"><Frasco x={0} y={0} cor="#F4A6A6" tipo="creme" s={1.5} /></g> : undefined} />
					</Pop>
				)}
				{t >= A(16) && t < A(20) && (
					<Pop t={t} de={A(16)} ox={LX + 270} oy={Y0}>
						<Pessoa x={LX + 270} y={Y0} s={0.5} tipo="pai" expr={t >= A(18) ? "feliz" : "neutro"} {...CLI2} />
					</Pop>
				)}
				{t >= A(16) && t < A(17) + 0.5 && (
					<g>
						{[0, 1, 2].map((i) => (
							<circle key={i} cx={LX + 205 + i * 20} cy={Y0 - 300 - i * 8} r={7 + i * 2} fill="#fff" stroke={N} strokeWidth={3} opacity={t >= A(16) + 0.25 * i ? 1 : 0} />
						))}
					</g>
				)}
				{/* creme na mão (estrelinhas, cena 18) */}
				{t >= A(18) + 0.5 && t < A(19) + 0.3 && (
					<g>
						{[[-12, -20], [14, -34], [2, -50]].map(([dx, dy], i) => (
							<path key={i} transform={`translate(${LX + 300 + dx} ${Y0 - 300 + dy})`} d="M 0 -10 L 3 -3 L 10 0 L 3 3 L 0 10 L -3 3 L -10 0 L -3 -3 Z" fill={COR.amarelo} stroke={N} strokeWidth={2} />
						))}
					</g>
				)}
				{/* moedas (cena 19) */}
				{[0, 1, 2, 3].map((i) => (
					<Pop key={i} t={t} de={A(19) + 0.12 * i} ate={A(20) + 0.2} ox={CX + 240 + i * 24} oy={Y0 - 240 - (i % 2) * 36}>
						<g transform={`translate(${CX + 240 + i * 24} ${Y0 - 240 - (i % 2) * 36})`}>
							<circle r={22} fill={COR.amarelo} stroke={N} strokeWidth={5} />
							<text y={9} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={28} fill={N}>
								$
							</text>
						</g>
					</Pop>
				))}

				{/* fachada da lojinha do morro */}
				<g opacity={fa1}>
					<rect x={LX} y={TOP} width={RX - LX} height={440} fill="#FFF6E3" stroke={N} strokeWidth={SW + 2} />
					{/* faixa toldo */}
					<path d={`M ${LX - 20} ${TOP + 30} L ${RX + 20} ${TOP + 30} L ${RX + 20} ${TOP + 100} L ${LX - 20} ${TOP + 100} Z`} fill={COR.coral} stroke={N} strokeWidth={SW + 1} strokeLinejoin="round" />
					{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
						<rect key={i} x={LX - 20 + i * 85} y={TOP + 30} width={42} height={70} fill="#fff" opacity={0.85} />
					))}
					<path d={`M ${LX - 40} ${TOP + 30} L ${CX} ${TOP - 40} L ${RX + 40} ${TOP + 30} Z`} fill="#8A5A3C" stroke={N} strokeWidth={SW + 1} strokeLinejoin="round" />
					{/* porta à esquerda */}
					<rect x={LX + 20} y={Y0 - 240} width={90} height={240} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
					<circle cx={LX + 92} cy={Y0 - 120} r={7} fill={COR.amarelo} stroke={N} strokeWidth={3} />
					{/* janelas */}
					<rect x={LX + 160} y={Y0 - 250} width={200} height={170} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
					<rect x={LX + 410} y={Y0 - 250} width={150} height={170} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
					<line x1={LX + 260} y1={Y0 - 250} x2={LX + 260} y2={Y0 - 80} stroke={N} strokeWidth={4} />
					<rect x={CX - 90} y={TOP + 118} width={180} height={50} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
					<text x={CX} y={TOP + 156} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={36} fill={N} letterSpacing={3}>
						FARMÁCIA
					</text>
				</g>

				{/* placas: ALUGA-SE (cenas 9-11), BARATO (cena 11), pino (cenas 12 e 40) */}
				<Pop t={t} de={A(9) + 0.2} ate={A(12)} ox={LX + 70} oy={Y0 - 300}>
					<g transform={`translate(${LX + 70} ${Y0 - 310})`}>
						<line x1={0} y1={0} x2={0} y2={40} stroke={N} strokeWidth={5} />
						<rect x={-95} y={-44} width={190} height={60} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
						<text y={0} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={40} fill={COR.coral}>
							ALUGA-SE
						</text>
					</g>
				</Pop>
				<Pop t={t} de={A(11) + 0.3} ate={A(12)} ox={LX + 330} oy={TOP - 120}>
					<g transform={`translate(${LX + 330} ${TOP - 110}) rotate(-6)`}>
						<rect x={-110} y={-46} width={220} height={74} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={6} />
						<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={50} fill={N}>
							BARATO
						</text>
					</g>
				</Pop>
				<Pop t={t} de={A(12)} ate={A(13)} ox={CX} oy={TOP - 120}>
					<g transform={`translate(${CX} ${TOP - 60})`}>
						<path d="M 0 0 Q -70 -80 -70 -120 Q -70 -190 0 -190 Q 70 -190 70 -120 Q 70 -80 0 0 Z" fill={COR.coral} stroke={N} strokeWidth={7} strokeLinejoin="round" />
						<circle cx={0} cy={-122} r={26} fill="#fff" stroke={N} strokeWidth={6} />
					</g>
				</Pop>
				<Pop t={t} de={A(40) + 0.2} ate={A(41) + 0.3} ox={CX} oy={TOP - 120}>
					<g transform={`translate(${CX} ${TOP - 60})`}>
						<path d="M 0 0 Q -70 -80 -70 -120 Q -70 -190 0 -190 Q 70 -190 70 -120 Q 70 -80 0 0 Z" fill={COR.amarelo} stroke={N} strokeWidth={7} strokeLinejoin="round" />
						<path d="M 0 -160 L 12 -132 L 42 -128 L 20 -108 L 26 -78 L 0 -94 L -26 -78 L -20 -108 L -42 -128 L -12 -132 Z" fill="#fff" stroke={N} strokeWidth={4} strokeLinejoin="round" />
					</g>
				</Pop>

				{/* você fora (cenas 5 a 12) */}
				{voceFora && (
					<Pop t={t} de={A(5)} ate={A(13) - 0.05} ox={voceFora.x} oy={voceFora.y}>
						<Pessoa
							x={voceFora.x}
							y={voceFora.y + (t >= A(9) && t < A(12) ? Math.abs(Math.sin(t * 9)) * -12 : 0)}
							s={0.9}
							tipo="pai"
							expr={t < A(6) ? "feliz" : t < A(7) ? "pensativo" : t < A(9) ? "triste" : t < A(11) ? "neutro" : "feliz"}
							{...VOCE}
							chapeu={t < A(6) ? N : undefined}
							bracoD={t < A(6) ? [110, -430] : t >= A(8) && t < A(9) ? [90, -250] : undefined}
							frente={
								t < A(6) ? (
									<g transform="translate(110 -430)">
										<rect x={-60} y={-18} width={120} height={36} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} transform="rotate(-20)" />
										<circle cx={0} cy={0} r={9} fill={COR.coral} stroke={N} strokeWidth={4} />
									</g>
								) : t >= A(8) && t < A(9) ? (
									<g transform="translate(96 -236)">
										<ellipse rx={34} ry={28} fill="#8A5A3C" stroke={N} strokeWidth={5} />
										<circle cx={-6} cy={-34} r={10} fill={COR.amarelo} stroke={N} strokeWidth={3} />
									</g>
								) : undefined
							}
						/>
						{t >= A(10) && t < A(11) + 0.4 && (
							<g>
								<Gota x={voceFora.x + 40} y={voceFora.y - 380 + ((t * 3) % 1) * 30} />
								<Gota x={voceFora.x - 50} y={voceFora.y - 360 + (((t + 0.4) * 3) % 1) * 30} />
							</g>
						)}
					</Pop>
				)}
				{/* balão: plano de abrir a farmácia (cena 6) */}
				<Pop t={t} de={A(6) + 0.1} ate={A(7)} ox={330} oy={640}>
					<g transform="translate(330 560)">
						<ellipse rx={200} ry={110} fill="#fff" stroke={N} strokeWidth={6} />
						<circle cx={-110} cy={150} r={20} fill="#fff" stroke={N} strokeWidth={5} />
						<circle cx={-150} cy={190} r={11} fill="#fff" stroke={N} strokeWidth={4} />
						{[0, 1, 2].map((i) => (
							<Frasco key={i} x={-110 + i * 70} y={20} cor={["#7FD1C7", "#F4A6A6", "#F4C95D"][i]} tipo="balao" s={0.95} />
						))}
						<path d="M 60 24 Q 60 -20 108 -20 Q 156 -20 156 24 Z" fill="#C9C9D6" stroke={N} strokeWidth={5} />
						<rect x={100} y={-70} width={16} height={64} rx={7} fill="#8A5A3C" stroke={N} strokeWidth={4} transform="rotate(25 108 -20)" />
					</g>
				</Pop>

				{/* passantes que desistem da ladeira (cena 11) */}
				{t >= A(11) && t < A(12) + 0.6 && (
					<g>
						{[0, 1].map((i) => {
							const x = lerp(900 + i * 70, 620 + i * 60, ease(clamp((t - A(11) - 0.15 * i) / 1.3)));
							return (
								<Pessoa key={i} x={x} y={g(x)} s={0.62} tipo={i ? "mae" : "pai"} expr="neutro" {...(i ? CLI1 : CLI2)} espelhar />
							);
						})}
					</g>
				)}
				{/* cliente subindo a ladeira (cenas 14-15) */}
				{t >= A(14) && t < A(16) + 0.1 && (() => {
					const x = lerp(760, 1135, ease(clamp((t - A(14)) / (E(14) - A(14) + 0.2))));
					const y = g(x) + (t < A(15) ? Math.abs(Math.sin(t * 8)) * -10 : 0);
					return (
						<g>
							<Pop t={t} de={A(14)} ox={x} oy={y}>
								<Pessoa x={x} y={y} s={0.62} tipo="mae" expr="triste" {...CLI3} />
							</Pop>
							{[0, 1].map((i) => (
								<Gota key={i} x={x + (i ? -50 : 48)} y={y - 340 + (((t + i * 0.45) * 2.4) % 1) * 36} />
							))}
							<Pop t={t} de={A(15) + 0.15} ate={A(16)} ox={x + 40} oy={y - 560}>
								<g transform={`translate(${x + 40} ${y - 560})`}>
									<ellipse rx={150} ry={86} fill="#fff" stroke={N} strokeWidth={6} />
									<circle cx={-90} cy={110} r={16} fill="#fff" stroke={N} strokeWidth={5} />
									<path d="M -60 -40 L -60 30 M -80 12 L -60 36 L -40 12" fill="none" stroke={COR.coral} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
									<path d="M 50 40 L 50 -30 M 30 -12 L 50 -36 L 70 -12" fill="none" stroke={N} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
									<line x1={-110} y1={-60} x2={110} y2={60} stroke={COR.coral} strokeWidth={10} strokeLinecap="round" />
								</g>
							</Pop>
						</g>
					);
				})()}

				{/* alcance da loja (cena 21) */}
				{t >= A(21) - 0.1 && t < A(22) + 0.3 && (
					<circle cx={CX} cy={Y0 - 220} r={lerp(60, 330, ease(clamp((t - A(21)) / 0.9)))} fill="none" stroke={COR.coral} strokeWidth={10} strokeDasharray="26 18" />
				)}

				{/* você caminha pelo morro até o aeroporto (cenas 20-23) */}
				{t >= A(20) && t < A(24) && (() => {
					const x = t < A(22) ? lerp(1215, 1280, clamp((t - A(20)) / 1.5)) : lerp(1280, 3180, ease(clamp((t - A(22)) / (A(24) - A(22) + 0.2))));
					const y = x <= 3000 ? g(x) : 1200;
					const anda = t >= A(22);
					return (
						<Pessoa x={x} y={y + (anda ? Math.abs(Math.sin(t * 9)) * -10 : 0)} s={0.8} tipo="pai" expr={t < A(22) ? "pensativo" : "neutro"} {...VOCE} espelhar={false} />
					);
				})()}

				{/* aeroporto */}
				<g>
					{/* torre */}
					<rect x={3700} y={560} width={90} height={640} fill="#D9D2C2" stroke={N} strokeWidth={SW + 1} />
					<rect x={3670} y={500} width={150} height={80} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={SW + 1} />
					<rect x={3660} y={484} width={170} height={24} fill={COR.coral} stroke={N} strokeWidth={5} />
					{/* interior do saguão */}
					<rect x={AX0} y={780} width={AX1 - AX0} height={420} fill="#EFE6D6" stroke={N} strokeWidth={SW + 2} />
					<rect x={AX0} y={1150} width={AX1 - AX0} height={50} fill="#B7BDD0" stroke={N} strokeWidth={5} />
					{/* banca de jornais */}
					<g>
						<rect x={2975} y={1020} width={190} height={130} fill="#7FD1C7" stroke={N} strokeWidth={6} />
						<path d="M 2960 1020 L 2990 960 L 3150 960 L 3180 1020 Z" fill="#F4C95D" stroke={N} strokeWidth={6} strokeLinejoin="round" />
						<text x={3070} y={1008} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill={N}>
							JORNAIS
						</text>
						{[0, 1, 2, 3].map((i) => (
							<rect key={i} x={2990 + i * 42} y={1060} width={34} height={46} fill={["#fff", "#F4A6B8", "#9BD0F0", "#fff"][i]} stroke={N} strokeWidth={3} />
						))}
					</g>
					{/* café */}
					<g>
						<rect x={3195} y={1020} width={190} height={130} fill="#F4A6B8" stroke={N} strokeWidth={6} />
						<path d="M 3180 1020 L 3210 960 L 3370 960 L 3400 1020 Z" fill="#8A5A3C" stroke={N} strokeWidth={6} strokeLinejoin="round" />
						<text x={3290} y={1008} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill="#fff">
							CAFÉ
						</text>
						<rect x={3260} y={1062} width={50} height={46} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
						<path d="M 3310 1072 Q 3336 1074 3310 1098" fill="none" stroke={N} strokeWidth={5} />
					</g>
					{/* ponto vazio (cena 24) e a sua loja (cena 25 em diante) */}
					<rect x={SLOTC - 110} y={950} width={220} height={200} fill="#E6DDC9" stroke={N} strokeWidth={5} strokeDasharray="14 12" />
					<Pop t={t} de={A(24) + 0.3} ate={A(25)} ox={SLOTC} oy={940}>
						<g transform={`translate(${SLOTC} 920)`}>
							<Frasco x={0} y={0} cor="#C9A6F4" tipo="perfume" s={1.4} />
							<line x1={-60} y1={-100} x2={60} y2={10} stroke={COR.coral} strokeWidth={12} strokeLinecap="round" />
							<line x1={60} y1={-100} x2={-60} y2={10} stroke={COR.coral} strokeWidth={12} strokeLinecap="round" />
						</g>
					</Pop>
					<Pop t={t} de={A(25)} ox={SLOTC} oy={1150}>
						<g transform={`translate(${SLOTC} 1150)`}>
							<rect x={-115} y={-210} width={230} height={210} fill="#FFF6E3" stroke={N} strokeWidth={6} />
							<path d="M -128 -210 L -108 -262 L 108 -262 L 128 -210 Z" fill={COR.coral} stroke={N} strokeWidth={6} strokeLinejoin="round" />
							<rect x={-90} y={-170} width={180} height={90} fill="#BFE6F2" stroke={N} strokeWidth={5} />
							{[0, 1, 2].map((i) => (
								<Frasco key={i} x={-55 + i * 55} y={-86} cor={["#C9A6F4", "#F4A6A6", "#F4C95D"][i]} tipo="perfume" s={0.62} />
							))}
							<rect x={-115} y={-80} width={230} height={80} fill="#B9824F" stroke={N} strokeWidth={5} />
						</g>
					</Pop>
					{/* franquias aparecem nos pinos do mapa (cenas 36-37), aqui só um selo */}
					{/* vidro do saguão */}
					<g opacity={fa2}>
						<rect x={AX0} y={780} width={AX1 - AX0} height={420} fill="#BFE6F2" opacity={0.9} stroke={N} strokeWidth={SW + 2} />
						{[0, 1, 2, 3, 4, 5, 6].map((i) => (
							<line key={i} x1={AX0 + 100 * (i + 1)} y1={780} x2={AX0 + 100 * (i + 1)} y2={1200} stroke={N} strokeWidth={4} />
						))}
						<line x1={AX0} y1={990} x2={AX1} y2={990} stroke={N} strokeWidth={4} />
					</g>
					<path d={`M ${AX0 - 40} 780 L ${AX0 - 10} 700 L ${AX1 + 10} 700 L ${AX1 + 40} 780 Z`} fill="#9AA3C7" stroke={N} strokeWidth={SW + 1} strokeLinejoin="round" />
					<rect x={3150} y={716} width={360} height={52} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
					<text x={3330} y={756} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={38} fill={N} letterSpacing={4}>
						AEROPORTO
					</text>
				</g>

				{/* você no aeroporto (cenas 24 em diante) */}
				{t >= A(24) && (
					<Pessoa
						x={t < A(25) ? 3290 : t < A(30) ? 3370 : 3420}
						y={1200}
						s={t >= A(30) && t < A(38) ? 0.55 : 0.8}
						tipo="pai"
						expr={t < A(25) ? "pensativo" : t < A(27) ? "feliz" : t < A(30) ? "surpreso" : t < A(36) ? "neutro" : "feliz"}
						{...VOCE}
						bracoD={t >= A(26) && t < A(27) ? [150, -520] : undefined}
						bracoE={t >= A(26) && t < A(27) ? [-150, -520] : undefined}
					/>
				)}

				{/* passageiros e comissária na loja (cena 30) e rumo ao avião (31) */}
				{t >= A(30) && t < A(32) && (() => {
					const andar = t >= A(31) ? ease(clamp((t - A(31)) / 1.3)) : 0;
					const baseX = [3300, 3235, 3170];
					return (
						<g>
							{baseX.map((bx, i) => {
								const x = lerp(bx, 3960 - i * 40, andar);
								return (
									<Pop key={i} t={t} de={A(30) + i * 0.15} ate={A(32) - 0.15} ox={x} oy={1200}>
										<Pessoa x={x} y={1200 + (andar > 0 && andar < 1 ? Math.abs(Math.sin(t * 9 + i)) * -8 : 0)} s={0.52} tipo={i === 1 ? "mae" : "pai"} expr="feliz" {...(i === 2 ? COMISSARIA : i === 1 ? CLI1 : CLI2)} />
										<g transform={`translate(${x + 40} ${1200 - 90})`}>
											<rect x={-26} y={-30} width={52} height={60} rx={8} fill={["#fff", "#F4C95D", "#7FD1C7"][i]} stroke={N} strokeWidth={4} />
											<rect x={-14} y={-46} width={28} height={16} rx={4} fill="none" stroke={N} strokeWidth={4} />
										</g>
									</Pop>
								);
							})}
						</g>
					);
				})()}

				{/* fila na porta (cena 34) */}
				{clientesFila.map((x, i) => (
					<Pop key={i} t={t} de={A(34) + 0.18 * i} ate={A(38)} ox={x} oy={1200}>
						<Pessoa x={x} y={1200} s={0.52} tipo={i % 2 ? "mae" : "pai"} expr="feliz" {...[CLI1, CLI2, CLI3, CLI1][i]} />
					</Pop>
				))}

				{/* mapa do Brasil (cenas 28 em diante) */}
				<Pop t={t} de={A(28)} ox={MX + 50 * MK} oy={MY + 360}>
					<g>
						<rect x={MX - 60} y={MY - 40} width={100 * MK + 120} height={720 + 80} rx={36} fill="#fff" opacity={0.55} stroke={N} strokeWidth={6} />
						<path d={BR} transform={`translate(${MX} ${MY}) scale(${MK} 7.2)`} fill="#7FD1C7" stroke={N} strokeWidth={0.9} strokeLinejoin="round" />
						{CIDADES.map(([px, py], j) => {
							const [cx, cy] = mp(px, py);
							const acesa = j === 0 ? 1 : luz(j);
							return (
								<g key={j}>
									<circle cx={cx} cy={cy} r={acesa ? 17 : 11} fill={j === 0 ? COR.coral : acesa ? COR.amarelo : "#fff"} stroke={N} strokeWidth={5} />
									{t >= A(36) + 0.14 * j && <Casinha x={cx} y={cy - 6} s={1.05} />}
								</g>
							);
						})}
					</g>
				</Pop>
				{/* propaganda de verdade, riscada (cena 29) */}
				{[
					{x: 3010, y: 60, tipo: "mega"},
					{x: 3800, y: 100, tipo: "tv"},
					{x: 3790, y: 500, tipo: "out"},
				].map((o, i) => (
					<Pop key={i} t={t} de={A(29) + 0.18 * i} ate={A(30) + 0.2} ox={o.x} oy={o.y}>
						<g transform={`translate(${o.x} ${o.y})`}>
							{o.tipo === "mega" && <path d="M -50 -24 L 30 -64 L 30 64 L -50 24 Z M -70 -24 L -50 -24 L -50 24 L -70 24 Z" fill={COR.amarelo} stroke={N} strokeWidth={6} strokeLinejoin="round" />}
							{o.tipo === "tv" && (
								<>
									<rect x={-70} y={-52} width={140} height={100} rx={12} fill="#9BD0F0" stroke={N} strokeWidth={6} />
									<line x1={-20} y1={48} x2={-30} y2={74} stroke={N} strokeWidth={6} />
									<line x1={20} y1={48} x2={30} y2={74} stroke={N} strokeWidth={6} />
								</>
							)}
							{o.tipo === "out" && (
								<>
									<rect x={-120} y={-56} width={240} height={110} rx={8} fill="#F4A6B8" stroke={N} strokeWidth={6} />
									<line x1={-60} y1={54} x2={-60} y2={90} stroke={N} strokeWidth={6} />
									<line x1={60} y1={54} x2={60} y2={90} stroke={N} strokeWidth={6} />
								</>
							)}
							<line x1={-70} y1={-60} x2={70} y2={60} stroke={COR.coral} strokeWidth={14} strokeLinecap="round" />
							<line x1={70} y1={-60} x2={-70} y2={60} stroke={COR.coral} strokeWidth={14} strokeLinecap="round" />
						</g>
					</Pop>
				))}

				{/* avião e rotas (cenas 30-33) */}
				<Aviao x={aviaoPos.x} y={aviaoPos.y} rot={aviaoPos.rot} s={0.62} />
				{t >= A(33) && (
					<g fill="none" stroke={N} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round">
						{CIDADES.slice(1, 9).map(([px, py], j) => {
							const [cx, cy] = mp(px, py);
							const p = clamp((t - A(33) - j * 0.07) / 0.5);
							if (p <= 0) return null;
							const mx = (3560 + cx) / 2;
							const my = Math.min(cy, 300) - 60;
							return <path key={j} d={`M 3560 300 Q ${mx} ${my} ${lerp(3560, cx, p)} ${lerp(300, cy, p)}`} />;
						})}
					</g>
				)}

				{/* cartas chegando (cena 35) */}
				{CIDADES.slice(2, 9).map(([px, py], j) => {
					const [cx, cy] = mp(px, py);
					const t0 = A(35) + 0.12 * j;
					const p = clamp((t - t0) / 1.0);
					if (p <= 0 || p >= 1) return null;
					const x = lerp(cx, SLOTC, p);
					const y = lerp(cy, 1000, p) - Math.sin(p * Math.PI) * 120;
					return (
						<g key={j} transform={`translate(${x} ${y}) rotate(${p * 360 * (j % 2 ? 1 : -1)}) scale(0.9)`}>
							<rect x={-44} y={-28} width={88} height={56} rx={5} fill="#fff" stroke={N} strokeWidth={4} />
							<path d="M -44 -28 L 0 6 L 44 -28" fill="none" stroke={N} strokeWidth={4} />
							<circle cx={28} cy={16} r={6} fill={COR.coral} />
						</g>
					);
				})}

				{/* checks da falsa conclusão (cena 26) */}
				{[
					{x: CX, y: TOP - 120},
					{x: SLOTC, y: 560},
				].map((c, i) => (
					<Pop key={i} t={t} de={A(26) + 0.2 + 0.25 * i} ate={A(28) - 0.1} ox={c.x} oy={c.y}>
						<g transform={`translate(${c.x} ${c.y})`}>
							<circle r={110} fill="#7FD1C7" stroke={N} strokeWidth={10} />
							<path d="M -52 4 L -12 44 L 58 -40" fill="none" stroke={N} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
						</g>
					</Pop>
				))}
				{/* interrogação gigante (cena 27) */}
				<Pop t={t} de={A(27)} ate={A(28) - 0.05} ox={2480} oy={330}>
					<text x={2480} y={470} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={900} fill={COR.amarelo} stroke={N} strokeWidth={22} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* mais lojas na ladeira (cena 40): a cidade que cresceu */}
				{[
					{x: 2010, c: "#7FD1C7"},
					{x: 905, c: "#C9A6F4"},
					{x: 1850, c: "#F4C95D"},
				].map((l, i) => (
					<Pop key={i} t={t} de={A(40) + 0.1 + 0.25 * i} ox={l.x} oy={g(l.x)}>
						<g transform={`translate(${l.x} ${g(l.x)}) scale(0.75)`}>
							<rect x={-140} y={0} width={280} height={90} fill="#8A5A3C" stroke={N} strokeWidth={6} />
							<rect x={-130} y={-290} width={260} height={290} fill="#FFF6E3" stroke={N} strokeWidth={SW + 2} />
							<path d="M -150 -290 L 0 -380 L 150 -290 Z" fill={l.c} stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
							<rect x={-30} y={-170} width={60} height={170} fill="#8A5A3C" stroke={N} strokeWidth={5} />
							<rect x={-110} y={-230} width={70} height={90} fill="#BFE6F2" stroke={N} strokeWidth={5} />
							<rect x={40} y={-230} width={70} height={90} fill="#BFE6F2" stroke={N} strokeWidth={5} />
						</g>
					</Pop>
				))}
			</svg>

			{/* véu escuro para o número final (cenas 38-39) e véu amarelo da revelação */}
			<div style={{position: "absolute", inset: 0, background: N, opacity: interpolate(t, [A(38), A(38) + 0.5, A(40) - 0.1, A(40) + 0.4], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />
			<div style={{position: "absolute", inset: 0, background: COR.amarelo, opacity: interpolate(t, [A(41), A(41) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA DE" num="QUASE 40 BI" base="DE REAIS POR ANO" numFonte={150} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(5) + 0.3} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="Curitiba, anos 1970" cor={COR.amarelo} rot={-3} fonte={50} />
			</Sobre>
			<Sobre t={t} de={A(12) + 0.1} ate={A(13)} oy={450}>
				<Rotulo texto="Esse é o ponto que ninguém quer" />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.1} ate={A(19)} oy={450}>
				<Etq x={90} y={430} texto="linha própria" cor="#fff" rot={-3} fonte={54} />
			</Sobre>
			<Sobre t={t} de={A(19) + 0.2} ate={A(20)} oy={450}>
				<Rotulo texto="Essa é a sala de espera que vende" />
			</Sobre>
			<Sobre t={t} de={A(21) + 0.3} ate={A(22)} oy={450}>
				<Etq x={110} y={430} texto="só até aqui" cor="#fff" rot={-3} fonte={56} />
			</Sobre>
			<Sobre t={t} de={A(25) + 0.2} ate={A(26)} oy={450}>
				<Rotulo texto="Esse é o ponto impossível" />
			</Sobre>
			<Sobre t={t} de={A(33) + 0.2} ate={A(34)} oy={450}>
				<Rotulo texto="Essa é a propaganda que voa" />
			</Sobre>
			<Sobre t={t} de={A(37) + 0.1} ate={A(38)} oy={450}>
				<Rotulo texto="Essa é a franquia" />
			</Sobre>
			<Sobre t={t} de={A(38) + 0.2} ate={A(40) - 0.05} oy={650}>
				<Cartao x={130} y={480} w={820} topo="EM 2025, O GRUPO VENDEU" num="R$ 38 BI" base="AO CONSUMIDOR" numFonte={160} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(40) + 0.3} ate={A(41)} oy={450}>
				<Etq x={70} y={430} texto="o ponto que ninguém queria" cor="#fff" rot={-3} fonte={50} />
			</Sobre>
			<Sobre t={t} de={A(41) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, lineHeight: 1.05}}>O BOTICÁRIO</div>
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
