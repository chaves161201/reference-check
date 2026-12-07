import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, H, useOswald, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Marca, Palco, Pos} from "./cenas";
import {QUADROS_EP18} from "./cenasEp18";

// Exploração de estilos visuais para as mesmas cenas do storyboard da Anônima.
// B = pôster, C = papel recortado, D = adesivo.
export type Est = "B" | "C" | "D";
type Leg = {antes?: string; destaque: string; depois?: string};

const NV = COR.navy;
const AM = COR.amarelo;

const TEXTOS: Record<1 | 7 | 13, Leg> = {
	1: {antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"},
	7: {antes: "Puxa, jurava que era ", destaque: "dinamarquês"},
	13: {antes: "Em ", destaque: "1961", depois: ", nasceu a grife dos sorvetes finos"},
};

const FILTRO: Record<Est, string> = {
	B: "drop-shadow(14px 14px 0 rgba(20,20,43,0.9))",
	C: "drop-shadow(0 14px 14px rgba(0,0,0,0.35))",
	D:
		"drop-shadow(7px 0 0 #fff) drop-shadow(-7px 0 0 #fff) drop-shadow(0 7px 0 #fff) drop-shadow(0 -7px 0 #fff) drop-shadow(10px 14px 0 rgba(20,20,43,0.35))",
};

const P: React.FC<{est: Est; x: number; pesY: number; largura: number; children: React.ReactNode}> = ({
	est,
	x,
	pesY,
	largura,
	children,
}) => (
	<Pos x={x} pesY={pesY} largura={largura}>
		<div style={{filter: FILTRO[est]}}>{children}</div>
	</Pos>
);

const caixa: React.CSSProperties = {
	position: "absolute",
	left: 80,
	right: 140,
	bottom: 470,
	fontFamily: FONTE,
	fontWeight: 700,
	textTransform: "uppercase",
	textAlign: "center",
};

const LegendaE: React.FC<{est: Est; t: Leg}> = ({est, t}) => {
	const partes = (corDestaque: React.CSSProperties) => (
		<>
			{t.antes}
			<span style={corDestaque}>{t.destaque}</span>
			{t.depois}
		</>
	);
	if (est === "B")
		return (
			<div
				style={{
					...caixa,
					fontSize: 90,
					lineHeight: 1.04,
					color: "#fff",
					WebkitTextStroke: `16px ${NV}`,
					paintOrder: "stroke fill",
					textShadow: `0 10px 0 ${NV}`,
				}}
			>
				{partes({color: AM})}
			</div>
		);
	if (est === "C")
		return (
			<div
				style={{
					...caixa,
					fontSize: 62,
					lineHeight: 1.2,
					color: NV,
					background: "#FFF6E3",
					padding: "28px 36px",
					transform: "rotate(-1.5deg)",
					boxShadow: "0 14px 22px rgba(0,0,0,0.35)",
					borderRadius: 6,
				}}
			>
				{partes({background: `linear-gradient(transparent 52%, ${AM} 52%)`, padding: "0 6px"})}
			</div>
		);
	return (
		<div
			style={{
				...caixa,
				fontSize: 62,
				lineHeight: 1.15,
				color: NV,
				background: "#fff",
				border: `8px solid ${NV}`,
				boxShadow: `12px 12px 0 ${NV}`,
				borderRadius: 30,
				padding: "24px 32px",
				boxSizing: "border-box",
				right: 152,
				left: 80,
			}}
		>
			{partes({color: COR.coral})}
		</div>
	);
};

const Doodles: React.FC<{cor: string}> = ({cor}) => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}} opacity={0.2}>
		{Array.from({length: 34}).map((_, i) => {
			const x = (i * 337 + 90) % 1000;
			const y = (i * 523 + 140) % 1800;
			const s = 26 + ((i * 17) % 34);
			const k = i % 4;
			return (
				<g key={i} transform={`translate(${x},${y}) rotate(${(i * 41) % 90})`} stroke={cor} strokeWidth={8} fill="none" strokeLinecap="round">
					{k === 0 && (
						<>
							<line x1={-s} y1={0} x2={s} y2={0} />
							<line x1={0} y1={-s} x2={0} y2={s} />
						</>
					)}
					{k === 1 && <circle r={s} />}
					{k === 2 && <path d={`M${-s} 0 q${s / 2} ${-s} ${s} 0 t${s} 0`} />}
					{k === 3 && <rect x={-s / 1.5} y={-s / 1.5} width={s * 1.3} height={s * 1.3} rx={6} />}
				</g>
			);
		})}
	</svg>
);

const Grao: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0, mixBlendMode: "multiply"}} opacity={0.22}>
		<filter id="grao">
			<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={4} />
			<feColorMatrix type="saturate" values="0" />
		</filter>
		<rect width={W} height={H} filter="url(#grao)" />
	</svg>
);

const SOMBRA = "drop-shadow(0 12px 12px rgba(0,0,0,0.28))";
const Camada: React.FC<{children: React.ReactNode}> = ({children}) => <g style={{filter: SOMBRA}}>{children}</g>;

const Fundo: React.FC<{est: Est; cena: 1 | 7 | 13}> = ({est, cena}) => {
	if (est === "B") {
		return (
			<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
				{cena === 1 && (
					<>
						<circle cx={540} cy={980} r={560} fill="#F26B52" />
						<text x={820} y={1500} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={1300} fill={AM}>
							?
						</text>
					</>
				)}
				{cena === 7 && (
					<>
						<circle cx={540} cy={820} r={500} fill="#FFF1D6" />
						<rect x={0} y={1250} width={W} height={H - 1250} fill={NV} />
						<rect x={0} y={1250} width={W} height={22} fill={COR.coral} />
					</>
				)}
				{cena === 13 && (
					<>
						<text x={540} y={690} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={330} fill={AM}>
							1961
						</text>
						<rect x={0} y={1320} width={W} height={H - 1320} fill={COR.coral} />
					</>
				)}
			</svg>
		);
	}
	if (est === "C") {
		return (
			<>
				<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
					{cena === 1 && (
						<>
							<Camada>
								<circle cx={540} cy={860} r={560} fill="#DCCBFA" />
							</Camada>
							<Camada>
								<circle cx={540} cy={860} r={380} fill="#E9DDFD" />
							</Camada>
							<Camada>
								<path d="M0 1290 Q270 1190 540 1290 T1080 1290 V1920 H0 Z" fill="#B79BEA" />
							</Camada>
						</>
					)}
					{cena === 7 && (
						<>
							{Array.from({length: 9}).map((_, i) => (
								<Camada key={i}>
									<rect x={i * 120} y={300} width={120} height={900} fill={i % 2 ? "#FFE3C0" : "#FFD2BE"} />
								</Camada>
							))}
							{Array.from({length: 9}).map((_, i) => (
								<Camada key={`a${i}`}>
									<path d={`M${i * 120} 0 H${i * 120 + 120} V240 a60 60 0 0 1 -120 0 Z`} fill={i % 2 ? "#fff" : COR.coral} />
								</Camada>
							))}
							<Camada>
								<rect x={0} y={1180} width={W} height={H - 1180} fill="#C9885A" />
							</Camada>
						</>
					)}
					{cena === 13 && (
						<>
							<rect width={W} height={H} fill="#9ED8F5" />
							<Camada>
								<rect x={40} y={420} width={1000} height={900} rx={20} fill="#FFE9C7" />
							</Camada>
							{Array.from({length: 9}).map((_, i) => (
								<Camada key={i}>
									<path d={`M${i * 120} 330 H${i * 120 + 120} V440 a60 60 0 0 1 -120 0 Z`} fill={i % 2 ? "#fff" : "#F2B705"} />
								</Camada>
							))}
							<Camada>
								<rect x={0} y={1300} width={W} height={H - 1300} fill="#8D8D9B" />
							</Camada>
						</>
					)}
				</svg>
				<Grao />
			</>
		);
	}
	return (
		<>
			<Doodles cor={NV} />
			{cena === 13 && (
				<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
					<rect x={0} y={1320} width={W} height={H - 1320} fill={NV} opacity={0.12} />
				</svg>
			)}
		</>
	);
};

const FUNDO: Record<Est, Record<1 | 7 | 13, string>> = {
	B: {1: COR.coral, 7: COR.turquesa, 13: NV},
	C: {1: "#CDB8F5", 7: "#FFE9C7", 13: "#9ED8F5"},
	D: {1: AM, 7: "#FFB3A3", 13: COR.turquesa},
};

const Placa: React.FC<{est: Est}> = ({est}) => (
	<div
		style={{
			position: "absolute",
			left: 70,
			top: 520,
			width: 440,
			textAlign: "center",
			background: NV,
			color: AM,
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 190,
			lineHeight: 1.1,
			borderRadius: 30,
			border: est === "D" ? "10px solid #fff" : undefined,
			boxShadow: est === "D" ? `12px 12px 0 ${NV}` : "0 16px 22px rgba(0,0,0,0.35)",
			transform: est === "D" ? "rotate(-6deg)" : "rotate(-2deg)",
		}}
	>
		1961
	</div>
);

export const CenaE: React.FC<{est: Est; cena: 1 | 7 | 13}> = ({est, cena}) => (
	<Palco fundo={FUNDO[est][cena]}>
		<Fundo est={est} cena={cena} />
		{cena === 1 && (
			<>
				<P est={est} x={540} pesY={1420} largura={660}>
					<Personagem tipo="fabricante" expr="surpreso" item="pote" largura={660} />
				</P>
				{est !== "B" && (
					<Balao x={630} y={430} w={300}>
						???
					</Balao>
				)}
				{est !== "B" && <Estrela x={120} y={620} s={90} />}
				{est !== "B" && <Estrela x={860} y={960} s={70} />}
			</>
		)}
		{cena === 7 && (
			<>
				<P est={est} x={730} pesY={1300} largura={420}>
					<Personagem tipo="fabricante" expr="triste" largura={420} />
				</P>
				<P est={est} x={300} pesY={1420} largura={560}>
					<Personagem tipo="cliente" expr="triste" item="cone" largura={560} />
				</P>
				<Balao x={120} y={400} w={520}>
					Jurava que era dinamarquês!
				</Balao>
			</>
		)}
		{cena === 13 && (
			<>
				<P est={est} x={est === "B" ? 540 : 640} pesY={est === "B" ? 1570 : 1420} largura={est === "B" ? 540 : 600}>
					<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={est === "B" ? 540 : 600} />
				</P>
				{est !== "B" && <Placa est={est} />}
				<Estrela x={90} y={1010} s={80} />
				<Estrela x={420} y={1090} s={90} />
			</>
		)}
		<Marca />
		<LegendaE est={est} t={TEXTOS[cena]} />
	</Palco>
);

const mk = (est: Est, cena: 1 | 7 | 13): React.FC => () => <CenaE est={est} cena={cena} />;
export const EstB1 = mk("B", 1);
export const EstB7 = mk("B", 7);
export const EstB13 = mk("B", 13);
export const EstC1 = mk("C", 1);
export const EstC7 = mk("C", 7);
export const EstC13 = mk("C", 13);
export const EstD1 = mk("D", 1);
export const EstD7 = mk("D", 7);
export const EstD13 = mk("D", 13);

const FW = 360;
const FH = 640;
const ESC = FW / W;

const Cel: React.FC<{Cena: React.FC}> = ({Cena}) => (
	<div style={{width: FW, height: FH, position: "relative", overflow: "hidden", borderRadius: 14, outline: `4px solid ${NV}`, background: "#fff"}}>
		<div style={{position: "absolute", left: 0, top: 0, width: W, height: H, transform: `scale(${ESC})`, transformOrigin: "top left"}}>
			<Cena />
		</div>
	</div>
);

const COLUNAS: {t: string; d: string; cenas: React.FC[]}[] = [
	{t: "A · Atual", d: "Ilustração plana com cenário. Legenda em caixa escura.", cenas: [QUADROS_EP18[0].Cena, QUADROS_EP18[6].Cena, QUADROS_EP18[12].Cena]},
	{t: "B · Pôster", d: "Cor chapada, formas e números gigantes, sombra dura. Legenda sem caixa, com contorno.", cenas: [EstB1, EstB7, EstB13]},
	{t: "C · Papel recortado", d: "Camadas com sombra e textura de papel. Legenda em tira de papel com marca-texto.", cenas: [EstC1, EstC7, EstC13]},
	{t: "D · Adesivo", d: "Personagens com borda de adesivo sobre rabiscos. Legenda em balão de quadrinho.", cenas: [EstD1, EstD7, EstD13]},
];
const LINHAS = ["1 · Gancho", "7 · Decepção", "13 · 1961"];

export const PranchaEstilos: React.FC = () => {
	useOswald();
	return (
		<AbsoluteFill style={{background: "#FFF6E3", fontFamily: FONTE, color: NV}}>
			<div style={{position: "absolute", top: 36, left: 40, fontSize: 64, fontWeight: 700, letterSpacing: 3}}>
				ESTILOS · mesmas 3 cenas, 4 direções
			</div>
			<div style={{position: "absolute", top: 130, left: 40, right: 40, display: "grid", gridTemplateColumns: `repeat(4, ${FW}px)`, columnGap: 80}}>
				{COLUNAS.map((c) => (
					<div key={c.t} style={{height: 150}}>
						<div style={{fontSize: 40, fontWeight: 700, textTransform: "uppercase"}}>{c.t}</div>
						<div style={{fontSize: 22, fontWeight: 300, lineHeight: 1.2}}>{c.d}</div>
					</div>
				))}
				{LINHAS.map((l, r) =>
					COLUNAS.map((c) => (
						<div key={`${r}-${c.t}`} style={{marginBottom: 50}}>
							<Cel Cena={c.cenas[r]} />
							<div style={{marginTop: 8, fontSize: 26, fontWeight: 500, color: COR.coral, textTransform: "uppercase"}}>{l}</div>
						</div>
					)),
				)}
			</div>
		</AbsoluteFill>
	);
};
