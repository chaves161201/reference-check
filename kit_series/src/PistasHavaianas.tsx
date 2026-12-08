import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, MARCA_OPACIDADE, useOswald, W} from "./base";
import {IconeBalao, MarcaDagua} from "./Logo";
import {Personagem} from "./Personagem";

// Carrossel "Pistas": Havaianas (história 96). 5 slides 1080x1350 (4:5).
// Estilo: ilustração plana (A) + texto em tira de papel (C). Nada revela a empresa.
export const SW = W;
export const SH = 1350;

const PAPEL = "#FFF6E3";

const Slide: React.FC<{fundo: string; children: React.ReactNode}> = ({fundo, children}) => {
	useOswald();
	return (
		<AbsoluteFill style={{background: fundo, fontFamily: FONTE}}>
			<svg width={SW} height={SH} style={{position: "absolute", inset: 0}} />
			{children}
			<div style={{position: "absolute", top: 48, left: 48, opacity: MARCA_OPACIDADE}}>
				<MarcaDagua Icone={IconeBalao} altura={56} />
			</div>
		</AbsoluteFill>
	);
};

const Destaque: React.FC<{children: React.ReactNode}> = ({children}) => (
	<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>{children}</span>
);

const Tira: React.FC<{top: number; size?: number; children: React.ReactNode}> = ({top, size = 60, children}) => (
	<div
		style={{
			position: "absolute",
			left: 70,
			right: 70,
			top,
			background: PAPEL,
			color: COR.navy,
			fontWeight: 700,
			fontSize: size,
			lineHeight: 1.2,
			textAlign: "center",
			textTransform: "uppercase",
			padding: "28px 36px",
			borderRadius: 6,
			transform: "rotate(-1.5deg)",
			boxShadow: "0 14px 22px rgba(0,0,0,0.35)",
		}}
	>
		{children}
	</div>
);

const ChipPista: React.FC<{n: number}> = ({n}) => (
	<div style={{position: "absolute", left: 0, right: 0, top: 150, display: "flex", justifyContent: "center"}}>
		<div
			style={{
				background: COR.amarelo,
				color: COR.navy,
				fontWeight: 700,
				fontSize: 64,
				letterSpacing: 6,
				padding: "8px 44px",
				borderRadius: 999,
				border: `6px solid ${COR.navy}`,
				textTransform: "uppercase",
			}}
		>
			Pista {n} de 3
		</div>
	</div>
);

const Chao: React.FC<{y: number; cor: string; linha: string}> = ({y, cor, linha}) => (
	<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
		<rect x={0} y={y} width={SW} height={SH - y} fill={cor} />
		{Array.from({length: 4}).map((_, i) => (
			<rect key={i} x={0} y={y + 60 + i * 100} width={SW} height={4} fill={linha} />
		))}
	</svg>
);

// ---------- Slide 1: feito + gancho + seta ----------
// O feito é uma ideia só (clientes passaram a usar o produto do avesso de propósito, a empresa demorou 10 anos, vendas mais que dobraram).
export const PistaSlide1: React.FC = () => (
	<Slide fundo="#2B2D5B">
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<circle cx={540} cy={800} r={270} fill="#34376E" />
			{/* caixa com interrogação, de cabeça para baixo, e setas girando */}
			<g transform="translate(540,800) scale(0.84)">
				<g transform="rotate(180)">
					<rect x={-130} y={-130} width={260} height={260} rx={30} fill={COR.amarelo} stroke={COR.navy} strokeWidth={10} />
					<text y={80} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={230} fill={COR.coral}>
						?
					</text>
				</g>
				<path d="M-210 -40 A230 230 0 0 1 40 -222" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" />
				<path d="M40 -222 L8 -246 M40 -222 L10 -192" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" />
				<path d="M210 40 A230 230 0 0 1 -40 222" fill="none" stroke="#fff" strokeWidth={16} strokeLinecap="round" />
				<path d="M-40 222 L-8 246 M-40 222 L-10 192" stroke="#fff" strokeWidth={16} strokeLinecap="round" fill="none" />
			</g>
		</svg>
		<Chao y={1010} cor="#1E2047" linha="#2B2D5B" />
		<div
			style={{
				position: "absolute",
				left: 70,
				right: 70,
				top: 150,
				textAlign: "center",
				fontWeight: 700,
				textTransform: "uppercase",
				lineHeight: 1.1,
				WebkitTextStroke: `10px ${COR.navy}`,
				paintOrder: "stroke fill",
				fontSize: 64,
			}}
		>
			<span style={{color: "#fff"}}>Os clientes passaram a usar o produto do avesso, de propósito.</span>{" "}
			<span style={{color: COR.amarelo}}>A empresa levou 10&nbsp;anos para entender. As vendas mais que&nbsp;dobraram.</span>
		</div>
		<Tira top={1070} size={50}>
			Aposto que você não acerta essa empresa nem com <Destaque>três dicas</Destaque>.
		</Tira>
		<div
			style={{
				position: "absolute",
				right: 60,
				bottom: 36,
				display: "flex",
				alignItems: "center",
				gap: 14,
				color: COR.amarelo,
				fontWeight: 700,
				fontSize: 44,
				letterSpacing: 4,
				textTransform: "uppercase",
			}}
		>
			Deslize
			<svg width={110} height={60} viewBox="0 0 110 60">
				<path d="M6 30 H90 M62 6 L96 30 L62 54" stroke={COR.amarelo} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		</div>
	</Slide>
);

// ---------- Slide 2: pista 1 (Brasil, meados dos anos 1980) ----------
const BandeiraBR: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
	const h = (w * 7) / 10;
	return (
		<g transform={`translate(${x},${y})`}>
			<rect width={w} height={h} fill="#2E9B5A" stroke={COR.navy} strokeWidth={6} />
			<polygon points={`${w / 2},${h * 0.1} ${w * 0.9},${h / 2} ${w / 2},${h * 0.9} ${w * 0.1},${h / 2}`} fill="#FFDF00" />
			<circle cx={w / 2} cy={h / 2} r={h * 0.26} fill="#2B4BC7" />
			<path d={`M${w / 2 - h * 0.25} ${h / 2 - 4} Q${w / 2} ${h / 2 - 22} ${w / 2 + h * 0.25} ${h / 2 + 10}`} stroke="#fff" strokeWidth={6} fill="none" />
		</g>
	);
};

export const PistaSlide2: React.FC = () => (
	<Slide fundo="#FFE9C7">
		<ChipPista n={1} />
		<Chao y={900} cor="#E8C99A" linha="#D9B986" />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			{/* calendário */}
			<g transform="translate(80,430) rotate(-6 110 150)">
				<rect width={290} height={340} rx={18} fill="#fff" stroke={COR.navy} strokeWidth={6} />
				<rect width={290} height={80} rx={18} fill={COR.coral} />
				<rect y={50} width={290} height={30} fill={COR.coral} />
				<text x={145} y={290} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={190} fill={COR.navy}>
					80
				</text>
				<text x={145} y={58} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={50} fill="#fff" letterSpacing={6}>
					ANOS
				</text>
			</g>
			<BandeiraBR x={500} y={480} w={470} />
			<text x={735} y={880} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={64} letterSpacing={6} fill={COR.navy}>
				BRASIL
			</text>
		</svg>
		<Tira top={960} size={58}>
			Aconteceu no <Destaque>Brasil</Destaque>, em <Destaque>meados dos anos 1980</Destaque>.
		</Tira>
	</Slide>
);

// ---------- Slide 3: pista 2 (produto barato e básico, sem prestígio) ----------
export const PistaSlide3: React.FC = () => (
	<Slide fundo="#7FD1C7">
		<ChipPista n={2} />
		<Chao y={900} cor="#5DB8AD" linha="#4FA79C" />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<circle cx={540} cy={610} r={320} fill="#9BDDD4" />
			{/* etiqueta de preço */}
			<g transform="translate(540,590) rotate(-8)">
				<path d="M-230 -140 L150 -140 L260 0 L150 140 L-230 140 Z" fill="#fff" stroke={COR.navy} strokeWidth={10} strokeLinejoin="round" />
				<circle cx={190} cy={0} r={22} fill={COR.navy} />
				<text x={-30} y={20} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={112} fill={COR.coral}>
					BARATO
				</text>
				<text x={-30} y={100} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={56} letterSpacing={8} fill={COR.navy}>
					E BÁSICO
				</text>
			</g>
			{/* sem moda */}
			<g transform="translate(540,830)">
				<rect x={-190} y={-34} width={380} height={68} rx={34} fill={COR.navy} />
				<text y={19} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={46} letterSpacing={6} fill="#fff">
					SEM PRESTÍGIO
				</text>
			</g>
		</svg>
		<Tira top={960} size={54}>
			Era um calçado <Destaque>barato e básico</Destaque>, sem nenhum prestígio de <Destaque>moda</Destaque>.
		</Tira>
	</Slide>
);

// ---------- Slide 4: pista 3 (1994, novas cores) ----------
const Sola: React.FC<{x: number; y: number; cor: string; rot: number}> = ({x, y, cor, rot}) => (
	<g transform={`translate(${x},${y}) rotate(${rot})`}>
		<path
			d="M0 -150 Q60 -150 66 -80 Q70 -20 52 40 Q44 120 0 150 Q-48 150 -52 70 Q-56 0 -62 -70 Q-60 -150 0 -150 Z"
			fill={cor}
			stroke={COR.navy}
			strokeWidth={8}
		/>
		<path d="M0 -20 L-34 -90 M0 -20 L34 -90" stroke={COR.navy} strokeWidth={9} strokeLinecap="round" fill="none" opacity={0.7} />
	</g>
);

export const PistaSlide4: React.FC = () => (
	<Slide fundo="#E8553D">
		<ChipPista n={3} />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<rect x={0} y={900} width={SW} height={SH - 900} fill="#C9432E" />
			<circle cx={540} cy={640} r={340} fill="#F07A64" />
			{/* amostras de cor (leque de paleta), sem forma de produto */}
			{[
				{x: 215, y: 800, c: "#2B4BC7", r: -16},
				{x: 405, y: 780, c: "#B79AE6", r: -5},
				{x: 600, y: 780, c: "#1B1B26", r: 5},
				{x: 790, y: 800, c: "#FF4FA3", r: 16},
			].map((a, i) => (
				<g key={i} transform={`translate(${a.x},${a.y}) rotate(${a.r})`}>
					<rect x={-80} y={-150} width={160} height={300} rx={22} fill="#fff" stroke={COR.navy} strokeWidth={8} />
					<rect x={-64} y={-134} width={128} height={210} rx={12} fill={a.c} stroke={COR.navy} strokeWidth={6} />
				</g>
			))}
			{/* selo 1994 */}
			<g transform="translate(540,440)">
				<circle r={134} fill={COR.amarelo} stroke={COR.navy} strokeWidth={10} />
				<text y={36} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={104} fill={COR.navy}>
					1994
				</text>
			</g>
		</svg>
		<Tira top={960} size={50}>
			Em 1994, a empresa o relançou em <Destaque>azul-royal, lilás, preta e pink</Destaque>.
		</Tira>
	</Slide>
);

// ---------- Slide 5: CTA ----------
export const PistaSlide5: React.FC = () => (
	<Slide fundo="#7FD1C7">
		<Chao y={1000} cor="#5DB8AD" linha="#4FA79C" />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<circle cx={540} cy={640} r={470} fill="#9BDDD4" />
		</svg>
		<div
			style={{
				position: "absolute",
				left: 80,
				top: 300,
				width: 920,
				boxSizing: "border-box",
				background: COR.amarelo,
				border: `8px solid ${COR.navy}`,
				borderRadius: 60,
				padding: "30px 34px",
				textAlign: "center",
				fontWeight: 700,
				color: COR.navy,
				textTransform: "uppercase",
			}}
		>
			<div style={{fontSize: 140, lineHeight: 1.05}}>Comenta aí!</div>
			<div style={{fontSize: 46, lineHeight: 1.15, fontWeight: 600}}>que eu te conto a resposta no direct</div>
		</div>
		<div style={{position: "absolute", left: 120, top: 700}}>
			<Personagem tipo="cliente" expr="pensando" largura={330} camisaCor={COR.coral} />
		</div>
		<svg width={260} height={260} viewBox="0 0 200 200" style={{position: "absolute", left: 640, top: 800}}>
			<path d="M10 100 L190 20 L150 180 L100 130 Z" fill="#fff" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
			<path d="M100 130 L190 20 L80 112" fill="#DDEFEC" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		</svg>
	</Slide>
);
