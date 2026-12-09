import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, MARCA_OPACIDADE, useOswald, W} from "./base";
import {IconeBalao, MarcaDagua} from "./Logo";
import {Personagem} from "./Personagem";
import {BandeiraEUA} from "./cenasHistoria";

// Carrossel "Pistas": Jeep (história 125). 5 slides 1080x1350 (4:5).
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
const Paraquedas: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<g transform={`translate(${x},${y}) scale(${s})`}>
		<path d="M-150 0 A150 130 0 0 1 150 0 Q100 -30 50 0 Q0 -30 -50 0 Q-100 -30 -150 0 Z" fill={COR.coral} stroke={COR.navy} strokeWidth={7} />
		<path d="M-50 0 Q-40 -120 0 -130 Q40 -120 50 0 Q0 -30 -50 0 Z" fill={COR.amarelo} stroke={COR.navy} strokeWidth={6} />
		<line x1={-150} y1={0} x2={-40} y2={230} stroke={COR.navy} strokeWidth={5} />
		<line x1={150} y1={0} x2={40} y2={230} stroke={COR.navy} strokeWidth={5} />
		<line x1={0} y1={0} x2={0} y2={230} stroke={COR.navy} strokeWidth={5} />
		<rect x={-60} y={230} width={120} height={100} rx={8} fill="#8A9A5B" stroke={COR.navy} strokeWidth={7} />
		<line x1={-60} y1={280} x2={60} y2={280} stroke={COR.navy} strokeWidth={5} />
	</g>
);

const Estrela: React.FC<{x: number; y: number; r: number; cor?: string}> = ({x, y, r, cor = COR.amarelo}) => {
	const pts = Array.from({length: 10}).map((_, i) => {
		const a = -Math.PI / 2 + (i * Math.PI) / 5;
		const rr = i % 2 === 0 ? r : r * 0.42;
		return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`;
	});
	return <polygon points={pts.join(" ")} fill={cor} stroke={COR.navy} strokeWidth={6} strokeLinejoin="round" />;
};

export const PistaSlide1: React.FC = () => (
	<Slide fundo="#2B2D5B">
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<Paraquedas x={540} y={640} s={1.05} />
			<Estrela x={170} y={760} r={70} />
			<Estrela x={910} y={800} r={55} />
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
				fontSize: 62,
			}}
		>
			<span style={{color: "#fff"}}>Criado para o Exército, ficou sem uso quando a guerra acabou.</span>{" "}
			<span style={{color: COR.amarelo}}>Vendido como&nbsp;ex-combatente, virou sucesso&nbsp;mundial.</span>
		</div>
		<Tira top={1090} size={46}>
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

// ---------- Slide 2: pista 1 (1945, EUA, duas empresas) ----------
export const PistaSlide2: React.FC = () => (
	<Slide fundo="#FFE9C7">
		<ChipPista n={1} />
		<Chao y={900} cor="#E8C99A" linha="#D9B986" />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<g transform="translate(70,400) rotate(-6 110 150)">
				<rect width={330} height={360} rx={18} fill="#fff" stroke={COR.navy} strokeWidth={6} />
				<rect width={330} height={80} rx={18} fill={COR.coral} />
				<rect y={50} width={330} height={30} fill={COR.coral} />
				<text x={165} y={290} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={150} fill={COR.navy}>
					1945
				</text>
				<text x={165} y={58} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={46} fill="#fff" letterSpacing={6}>
					ANO
				</text>
			</g>
			<g transform="translate(470,470)">
				<rect width={230} height={230} rx={24} fill="#3B6EA5" stroke={COR.navy} strokeWidth={8} />
				<text x={115} y={165} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={170} fill="#fff">
					2
				</text>
			</g>
			<BandeiraEUA x={760} y={520} w={250} />
		</svg>
		<Tira top={960} size={50}>
			Lançado em <Destaque>1945</Destaque>, nos EUA, por <Destaque>duas empresas</Destaque> americanas.
		</Tira>
	</Slide>
);

// ---------- Slide 3: pista 2 (planador e paraquedas) ----------
export const PistaSlide3: React.FC = () => (
	<Slide fundo="#7FD1C7">
		<ChipPista n={2} />
		<Chao y={900} cor="#5DB8AD" linha="#4FA79C" />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<circle cx={540} cy={600} r={330} fill="#9BDDD4" />
			{/* planador */}
			<g transform="translate(150,520)">
				<path d="M0 60 L300 20 L300 60 L0 90 Z" fill="#fff" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
				<path d="M60 70 L220 70 L260 110 L90 110 Z" fill={COR.amarelo} stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
				<path d="M250 60 L330 20 L330 90 Z" fill={COR.coral} stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
			</g>
			<Paraquedas x={760} y={400} s={0.8} />
			<path d="M80 790 Q300 740 480 780" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" strokeDasharray="4 26" />
		</svg>
		<Tira top={960} size={42}>
			Os militares diziam: <Destaque>leve para um planador carregar</Destaque>, <Destaque>forte para ser jogado de paraquedas</Destaque>.
		</Tira>
	</Slide>
);

// ---------- Slide 4: pista 3 (aventureiros, existe até hoje) ----------
export const PistaSlide4: React.FC = () => (
	<Slide fundo="#E8553D">
		<ChipPista n={3} />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<rect x={0} y={900} width={SW} height={SH - 900} fill="#C9432E" />
			<circle cx={540} cy={600} r={320} fill="#FFF3A8" />
			{/* montanhas */}
			<path d="M120 800 L360 450 L520 680 L660 520 L960 800 Z" fill="#3B6EA5" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
			<path d="M300 540 L360 450 L420 540 L385 525 L360 545 L335 525 Z" fill="#fff" stroke={COR.navy} strokeWidth={5} strokeLinejoin="round" />
			{/* bússola */}
			<g transform="translate(540,640)">
				<circle r={150} fill="#fff" stroke={COR.navy} strokeWidth={10} />
				<circle r={118} fill="#FFE9C7" stroke={COR.navy} strokeWidth={5} />
				<path d="M0 -105 L26 0 L0 105 L-26 0 Z" fill={COR.navy} />
				<path d="M0 -105 L26 0 L-26 0 Z" fill={COR.coral} stroke={COR.navy} strokeWidth={4} strokeLinejoin="round" />
				<circle r={12} fill={COR.amarelo} stroke={COR.navy} strokeWidth={4} />
				<text y={-122} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={38} fill={COR.navy}>N</text>
			</g>
		</svg>
		<Tira top={960} size={48}>
			Foi vendido a <Destaque>homens de espírito aventureiro</Destaque> e existe <Destaque>até hoje</Destaque>.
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

