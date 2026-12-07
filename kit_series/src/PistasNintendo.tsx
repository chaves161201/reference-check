import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, MARCA_OPACIDADE, useOswald, W} from "./base";
import {IconeBalao, MarcaDagua} from "./Logo";
import {Personagem} from "./Personagem";
import {BandeiraEUA} from "./cenasHistoria";

// Carrossel "Pistas": Nintendo (história 05). 5 slides 1080x1350 (4:5).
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
const Loja: React.FC<{x: number; ligada?: boolean; cor: string}> = ({x, ligada, cor}) => (
	<g transform={`translate(${x},650)`}>
		<rect width={300} height={380} rx={10} fill={cor} />
		<rect x={0} y={0} width={300} height={56} fill={ligada ? COR.coral : "#3A3C66"} />
		{Array.from({length: 7}).map((_, i) => (
			<rect key={i} x={i * 43} y={0} width={21} height={56} fill={ligada ? "#fff" : "#4A4D80"} />
		))}
		<rect x={30} y={110} width={110} height={150} rx={8} fill={ligada ? "#FFE9A8" : "#2A2C52"} />
		<rect x={166} y={110} width={104} height={270} rx={8} fill={ligada ? "#FFD35C" : "#202244"} />
		{!ligada && (
			<g transform="translate(40,262)">
				<rect width={100} height={44} rx={4} fill={PAPEL} stroke={COR.navy} strokeWidth={4} />
				<text x={50} y={32} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={26} fill={COR.coral}>
					FECHADO
				</text>
			</g>
		)}
	</g>
);

const Deslize: React.FC = () => (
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
);

const CenaLojas: React.FC = () => (
	<>
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<Loja x={20} cor="#34376E" />
			<Loja x={390} ligada cor="#5A5FA8" />
			<Loja x={760} cor="#34376E" />
		</svg>
		<Chao y={980} cor="#1E2047" linha="#2B2D5B" />
		<div style={{position: "absolute", left: 540 - 105, top: 640}}>
			<Personagem tipo="cliente" expr="feliz" largura={210} camisaCor={COR.coral} />
		</div>
	</>
);

// Gancho fixo em pílula amarela (diferente da tira de papel do feito, para não parecer repetido).
const GanchoPilula: React.FC = () => (
	<div
		style={{
			position: "absolute",
			left: 70,
			right: 70,
			top: 1075,
			background: COR.amarelo,
			border: `6px solid ${COR.navy}`,
			color: COR.navy,
			fontWeight: 700,
			fontSize: 50,
			lineHeight: 1.2,
			textAlign: "center",
			textTransform: "uppercase",
			padding: "22px 34px",
			borderRadius: 44,
			transform: "rotate(1deg)",
			boxShadow: "0 12px 0 rgba(0,0,0,0.3)",
		}}
	>
		Aposto que você não acerta essa empresa nem com três dicas.
	</div>
);

// Opção A: feito numa tira de papel, com o 80% como herói.
export const PistaSlide1: React.FC = () => (
	<Slide fundo="#2B2D5B">
		<CenaLojas />
		<div
			style={{
				position: "absolute",
				left: 70,
				right: 70,
				top: 135,
				background: PAPEL,
				color: COR.navy,
				fontWeight: 700,
				textTransform: "uppercase",
				textAlign: "center",
				padding: "30px 30px 26px",
				borderRadius: 6,
				transform: "rotate(-1.5deg)",
				boxShadow: "0 14px 22px rgba(0,0,0,0.4)",
			}}
		>
			<div style={{fontSize: 74, lineHeight: 1.08}}>Todo mundo abandonou esse mercado.</div>
			<div style={{fontSize: 74, lineHeight: 1.08, marginTop: 10}}>Ela entrou e ficou com</div>
			<div style={{fontSize: 74, lineHeight: 1.1}}>
				<span style={{fontSize: 170, color: COR.coral, background: `linear-gradient(transparent 55%, ${COR.amarelo} 55%)`, padding: "0 12px"}}>80%</span> dele.
			</div>
		</div>
		<GanchoPilula />
		<Deslize />
	</Slide>
);

// Opção B: faixa amarela de cartaz no topo, texto navy e coral, sem tira de papel.
export const PistaSlide1B: React.FC = () => (
	<Slide fundo="#2B2D5B">
		<CenaLojas />
		<div style={{position: "absolute", left: 0, right: 0, top: 0, height: 600, background: COR.amarelo, borderBottom: `10px solid ${COR.navy}`}} />
		<div
			style={{
				position: "absolute",
				left: 70,
				right: 70,
				top: 160,
				textAlign: "center",
				fontWeight: 700,
				textTransform: "uppercase",
				lineHeight: 1.1,
				color: COR.navy,
			}}
		>
			<div style={{fontSize: 80}}>Todo mundo abandonou esse mercado.</div>
			<div style={{fontSize: 80, color: COR.coral, marginTop: 22, lineHeight: 1.45}}>
				Ela entrou e ficou com <span style={{background: COR.navy, color: COR.amarelo, padding: "0 16px", borderRadius: 10}}>80%</span> dele.
			</div>
		</div>
		<div style={{position: "absolute", top: 48, left: 48, opacity: MARCA_OPACIDADE}}>
			<MarcaDagua Icone={IconeBalao} altura={56} />
		</div>
		<GanchoPilula />
		<Deslize />
	</Slide>
);

// ---------- Slide 2: pista 1 (EUA, anos 1980, entretenimento eletrônico) ----------
export const PistaSlide2: React.FC = () => (
	<Slide fundo="#FFE9C7">
		<ChipPista n={1} />
		<Chao y={900} cor="#E8C99A" linha="#D9B986" />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			{/* calendário */}
			<g transform="translate(70,330) rotate(-6 110 150)">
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
			{/* TV de tubo com interrogação */}
			<g transform="translate(400,380)">
				<line x1={110} y1={0} x2={60} y2={-70} stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
				<line x1={190} y1={0} x2={240} y2={-70} stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
				<rect width={300} height={250} rx={28} fill="#C8845A" stroke={COR.navy} strokeWidth={8} />
				<rect x={24} y={24} width={190} height={202} rx={20} fill="#7FD1C7" stroke={COR.navy} strokeWidth={6} />
				<text x={119} y={178} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={170} fill={COR.navy}>
					?
				</text>
				<circle cx={256} cy={70} r={16} fill={COR.navy} />
				<circle cx={256} cy={120} r={16} fill={COR.navy} />
			</g>
			<BandeiraEUA x={770} y={420} w={250} />
		</svg>
		<Tira top={960} size={56}>
			Aconteceu nos EUA, nos anos 1980, no setor de <Destaque>entretenimento eletrônico</Destaque>.
		</Tira>
	</Slide>
);

// ---------- Slide 3: pista 2 (crianças de 5 a 7 anos, vendeu como brinquedo) ----------
const Bloco: React.FC<{x: number; y: number; s: number; cor: string}> = ({x, y, s, cor}) => (
	<g transform={`translate(${x},${y})`}>
		<rect width={s} height={s} rx={8} fill={cor} stroke={COR.navy} strokeWidth={6} />
		<circle cx={s / 2} cy={s / 2} r={s * 0.22} fill="#fff" opacity={0.85} />
	</g>
);

export const PistaSlide3: React.FC = () => (
	<Slide fundo="#7FD1C7">
		<ChipPista n={2} />
		<Chao y={900} cor="#5DB8AD" linha="#4FA79C" />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<circle cx={540} cy={610} r={320} fill="#9BDDD4" />
			{/* pirâmide de blocos */}
			<Bloco x={90} y={740} s={130} cor={COR.coral} />
			<Bloco x={230} y={740} s={130} cor={COR.amarelo} />
			<Bloco x={160} y={610} s={130} cor="#3B6EA5" />
			{/* bola */}
			<circle cx={540} cy={800} r={90} fill="#fff" stroke={COR.navy} strokeWidth={6} />
			<path d="M455 800 Q540 715 625 800" fill="none" stroke={COR.coral} strokeWidth={22} />
			<path d="M455 800 Q540 885 625 800" fill="none" stroke={COR.amarelo} strokeWidth={22} />
			{/* ursinho */}
			<g transform="translate(790,610) scale(0.92)">
				<circle cx={30} cy={20} r={34} fill="#B97A56" stroke={COR.navy} strokeWidth={6} />
				<circle cx={150} cy={20} r={34} fill="#B97A56" stroke={COR.navy} strokeWidth={6} />
				<circle cx={90} cy={90} r={85} fill="#C98A64" stroke={COR.navy} strokeWidth={6} />
				<circle cx={65} cy={78} r={9} fill={COR.navy} />
				<circle cx={115} cy={78} r={9} fill={COR.navy} />
				<ellipse cx={90} cy={112} rx={30} ry={22} fill="#F2C6A0" stroke={COR.navy} strokeWidth={5} />
				<circle cx={90} cy={104} r={8} fill={COR.navy} />
				<ellipse cx={90} cy={235} rx={70} ry={90} fill="#C98A64" stroke={COR.navy} strokeWidth={6} />
			</g>
			{/* selo de idade */}
			<g transform="translate(540,470)">
				<circle r={150} fill={COR.amarelo} stroke={COR.navy} strokeWidth={10} />
				<text y={26} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={130} fill={COR.navy}>
					5 a 7
				</text>
				<text y={96} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={58} letterSpacing={8} fill={COR.navy}>
					ANOS
				</text>
			</g>
		</svg>
		<Tira top={960} size={54}>
			Ela mirou em <Destaque>crianças de 5 a 7 anos</Destaque> e vendeu o produto como <Destaque>brinquedo</Destaque>.
		</Tira>
	</Slide>
);

// ---------- Slide 4: pista 3 (encanador bigodudo na capa) ----------
const Encanador: React.FC = () => (
	<g fill={COR.navy}>
		{/* boné com aba */}
		<path d="M-110 -60 A110 110 0 0 1 110 -60 Z" />
		<rect x={-135} y={-66} width={270} height={22} rx={11} />
		{/* cabeça */}
		<circle cx={0} cy={0} r={96} />
		{/* nariz */}
		<circle cx={0} cy={26} r={38} stroke="#FFF3A8" strokeWidth={6} />
		{/* bigode */}
		<path d="M-130 70 Q-70 30 0 62 Q70 30 130 70 Q70 118 0 86 Q-70 118 -130 70 Z" stroke="#FFF3A8" strokeWidth={6} strokeLinejoin="round" />
		{/* corpo e macacão */}
		<path d="M-130 110 Q0 70 130 110 L150 330 L-150 330 Z" />
		{/* braços */}
		<circle cx={-175} cy={250} r={34} />
		<circle cx={175} cy={250} r={34} />
		{/* chave inglesa */}
		<path d="M200 130 L238 130 L238 270 L200 270 Z" transform="rotate(25 220 200)" />
		<circle cx={238} cy={110} r={34} transform="rotate(25 220 200)" />
	</g>
);

export const PistaSlide4: React.FC = () => (
	<Slide fundo="#E8553D">
		<ChipPista n={3} />
		<svg width={SW} height={SH} style={{position: "absolute", inset: 0}}>
			<rect x={0} y={900} width={SW} height={SH - 900} fill="#C9432E" />
			<g transform="translate(540,640) rotate(-4) scale(0.88)">
				<rect x={-290} y={-330} width={580} height={650} rx={22} fill="#000" opacity={0.25} transform="translate(14,18)" />
				<rect x={-290} y={-330} width={580} height={650} rx={22} fill={COR.amarelo} stroke={COR.navy} strokeWidth={10} />
				<circle cx={0} cy={-30} r={230} fill="#FFF3A8" />
				<g transform="translate(0,-60) scale(0.95)">
					<Encanador />
				</g>
				<text x={-230} y={-260} fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral}>
					?
				</text>
				<text x={190} y={-250} fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
					?
				</text>
			</g>
		</svg>
		<Tira top={960} size={56}>
			O produto que ela lançou tinha um <Destaque>encanador bigodudo</Destaque> na capa.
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
			<div style={{fontSize: 52, lineHeight: 1.15, fontWeight: 600}}>que eu te conto a resposta no direct</div>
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

// ---------- Prancha do storyboard (5 slides lado a lado) ----------
const FW = 480;
const FH = (FW * SH) / SW;

const Moldura: React.FC<{n: number; titulo: string; texto: string; Cena: React.FC}> = ({n, titulo, texto, Cena}) => (
	<div style={{width: FW}}>
		<div style={{width: FW, height: FH, position: "relative", overflow: "hidden", border: `4px solid ${COR.navy}`, borderRadius: 10, background: "#fff"}}>
			<div style={{width: SW, height: SH, transform: `scale(${FW / SW})`, transformOrigin: "top left", position: "relative"}}>
				<Cena />
			</div>
		</div>
		<div style={{marginTop: 10, color: COR.navy, fontFamily: FONTE}}>
			<div style={{fontSize: 34, fontWeight: 700, textTransform: "uppercase"}}>
				{n}. {titulo}
			</div>
			<div style={{fontSize: 24, fontWeight: 400, lineHeight: 1.25}}>{texto}</div>
		</div>
	</div>
);

export const PranchaPistasNintendo: React.FC = () => {
	useOswald();
	return (
		<AbsoluteFill style={{background: PAPEL, fontFamily: FONTE}}>
			<div style={{position: "absolute", top: 36, left: 40, color: COR.navy, display: "flex", alignItems: "baseline", gap: 24}}>
				<div style={{fontSize: 60, fontWeight: 700, letterSpacing: 3}}>STORYBOARD</div>
				<div style={{fontSize: 32}}>Pistas Nintendo · carrossel 4:5 · 5 slides</div>
			</div>
			<div style={{position: "absolute", top: 130, left: 40, display: "flex", gap: 28}}>
				<Moldura n={1} titulo="Feito + gancho" texto="Todo mundo abandonou esse mercado. Ela entrou e ficou com 80% dele. + gancho fixo + seta de deslizar" Cena={PistaSlide1} />
				<Moldura n={2} titulo="Pista 1" texto="Aconteceu nos EUA, nos anos 1980, no setor de entretenimento eletrônico." Cena={PistaSlide2} />
				<Moldura n={3} titulo="Pista 2" texto="Ela mirou em crianças de 5 a 7 anos e vendeu o produto como brinquedo." Cena={PistaSlide3} />
				<Moldura n={4} titulo="Pista 3" texto="O produto que ela lançou tinha um encanador bigodudo na capa." Cena={PistaSlide4} />
				<Moldura n={5} titulo="CTA" texto="Comenta que eu te conto a resposta no direct." Cena={PistaSlide5} />
			</div>
		</AbsoluteFill>
	);
};
