import React from "react";
import {AbsoluteFill, Easing, useCurrentFrame} from "remotion";
import {COR, W, H} from "./base";
import {Etq} from "./cenasKit";
import {SemChrome} from "./cenasBarbieV2";

// Peças reutilizáveis do modelo ESCADA (extraídas de src/EscadaMundo.tsx, o Boticário, que continua como está).
// Uso: crie src/EscadaMundo<Empresa>.tsx, importe daqui e desenhe o mundo da história. Guia: PRODUCAO_ESCADA.md.

export const N = COR.navy;
export const FPS_ESC = 30;
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = Easing.inOut(Easing.cubic);

export type Pose = [number, number, number]; // [focoX, focoY, zoom]: o ponto do mundo que aparece em (540,760) da tela

// Câmera: anda do pose da cena anterior para o da atual em 0,8 s (ease), com um empurrão lento (3%) durante a cena.
// S = início de cada cena em segundos (S[i] = início da cena i+1; o último valor é o fim do mundo).
export const useCamera = (poses: Pose[], S: number[]) => {
	const frame = useCurrentFrame();
	const t = frame / FPS_ESC;
	let ci = 0;
	while (ci < poses.length - 1 && t >= S[ci + 1]) ci++;
	const cur = poses[ci];
	const prev = poses[Math.max(0, ci - 1)];
	const k = ci === 0 ? 1 : ease(clamp((t - S[ci]) / 0.8));
	const prog = clamp((t - S[ci]) / Math.max(0.5, S[ci + 1] - S[ci]));
	const fx = lerp(prev[0], cur[0], k);
	const fy = lerp(prev[1], cur[1], k);
	const z = Math.exp(lerp(Math.log(prev[2]), Math.log(cur[2]), k)) * (1 + 0.03 * prog);
	return {t, ci, viewBox: `${fx - 540 / z} ${fy - 760 / z} ${W / z} ${H / z}`};
};

// Moldura do mundo: fundo de céu + svg com a câmera. Desenhe o mundo em `children` (coordenadas do mundo).
export const Mundo: React.FC<{viewBox: string; ceu?: string; children: React.ReactNode}> = ({viewBox, ceu = "#CFE8F7", children}) => (
	<AbsoluteFill style={{background: ceu}}>
		<svg width={W} height={H} viewBox={viewBox} style={{position: "absolute", inset: 0}}>
			<rect x={-3000} y={-2500} width={12000} height={3800} fill={ceu} />
			{children}
		</svg>
	</AbsoluteFill>
);

// objeto que entra "estourando" (pop) no tempo `de` (e some em `ate`, se dado), escalando a partir de (ox,oy)
export const Pop: React.FC<{t: number; de: number; ate?: number; ox?: number; oy?: number; d?: number; children: React.ReactNode}> = ({t, de, ate, ox = 0, oy = 0, d = 0.35, children}) => {
	let s = clamp((t - de) / d);
	s = s <= 0 ? 0 : Easing.out(Easing.back(1.8))(s);
	if (ate !== undefined && t > ate) s = s * (1 - clamp((t - ate) / 0.25));
	if (s <= 0.001) return null;
	return <g transform={`translate(${ox} ${oy}) scale(${s}) translate(${-ox} ${-oy})`}>{children}</g>;
};

// sobreposição em coordenadas de TELA (rótulos "Esse é o...", cartões). Some na capa (SemChrome).
export const Sobre: React.FC<{t: number; de: number; ate?: number; ox?: number; oy?: number; children: React.ReactNode}> = ({t, de, ate, ox = 540, oy = 600, children}) => {
	const sem = React.useContext(SemChrome);
	if (sem) return null;
	let s = clamp((t - de) / 0.35);
	s = s <= 0 ? 0 : Easing.out(Easing.back(1.6))(s);
	if (ate !== undefined && t > ate) s = s * (1 - clamp((t - ate) / 0.25));
	if (s <= 0.001) return null;
	return <div style={{position: "absolute", inset: 0, transformOrigin: `${ox}px ${oy}px`, transform: `scale(${s})`, opacity: Math.min(1, s * 1.4)}}>{children}</div>;
};

// rótulo amarelo "Esse é o ..." que fecha cada etapa (use dentro de <Sobre>)
export const Rotulo: React.FC<{texto: string}> = ({texto}) => <Etq x={70} y={430} texto={texto} cor={COR.amarelo} rot={-3} fonte={54} />;

export const Nuvem: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff" stroke={N} strokeWidth={5}>
		<ellipse cx={0} cy={0} rx={120} ry={46} />
		<ellipse cx={-60} cy={-34} rx={56} ry={44} />
		<ellipse cx={30} cy={-44} rx={70} ry={52} />
	</g>
);

export const Casinha: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = COR.coral}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-22} y={-30} width={44} height={30} fill="#FFF6E3" stroke={N} strokeWidth={4} />
		<path d="M -28 -30 L 0 -52 L 28 -30 Z" fill={cor} stroke={N} strokeWidth={4} strokeLinejoin="round" />
	</g>
);

// prédio simples (fachada, telhado/faixa, porta, 2 janelas) com base em (cx, chao)
export const Predio: React.FC<{cx: number; chao: number; w?: number; h?: number; cor?: string}> = ({cx, chao, w = 200, h = 320, cor = "#F4A6B8"}) => (
	<g>
		<rect x={cx - w / 2} y={chao - h} width={w} height={h} fill="#FFF6E3" stroke={N} strokeWidth={7} />
		<rect x={cx - w / 2 - 12} y={chao - h - 30} width={w + 24} height={50} fill={cor} stroke={N} strokeWidth={7} />
		<rect x={cx - 28} y={chao - 160} width={56} height={160} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<rect x={cx - w / 2 + 15} y={chao - h + 50} width={50} height={80} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + w / 2 - 65} y={chao - h + 50} width={50} height={80} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

// chão plano (faixa de terra com borda) de xa até xb, topo em y
export const Chao: React.FC<{xa?: number; xb?: number; y?: number; cor?: string}> = ({xa = -3000, xb = 9000, y = 1200, cor = "#C9B48A"}) => (
	<g>
		<rect x={xa} y={y} width={xb - xa} height={8000} fill={cor} stroke={N} strokeWidth={8} />
		<rect x={xa} y={y + 8} width={xb - xa} height={30} fill="#A18F6B" opacity={0.8} />
	</g>
);
