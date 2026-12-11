import React from "react";
import {COR} from "./base";

// Pessoas desenhadas à mão em SVG (v2, 11/12/2026): cada papel da história tem rosto, cabelo e roupa próprios.
// Origem (0,0) = pés (ou o assento, se sentada). Altura de pé ~ 560 unidades; use `s` para escalar.

export const N = COR.navy;
const SW = 6;

export type Expr2 = "feliz" | "surpreso" | "pensativo" | "bravo" | "neutro" | "sonhando" | "triste";
export type Cabelo = "rabo" | "ondas" | "homem" | "coque" | "curto";

const Rosto: React.FC<{r: number; expr: Expr2}> = ({r, expr}) => {
	const ex = 0.36 * r;
	const ey = -0.05 * r;
	const er = 0.1 * r;
	const brow = {stroke: N, strokeWidth: 5, fill: "none", strokeLinecap: "round", strokeLinejoin: "round"} as const;
	const olho = (sx: number) => <circle cx={sx * ex} cy={ey} r={er} fill={N} />;
	return (
		<g>
			<circle cx={-0.62 * r} cy={0.22 * r} r={0.15 * r} fill="#F08A8A" opacity={0.5} />
			<circle cx={0.62 * r} cy={0.22 * r} r={0.15 * r} fill="#F08A8A" opacity={0.5} />
			{expr === "feliz" && (
				<>
					<path d={`M ${-ex - er * 1.5} ${ey + er * 0.6} Q ${-ex} ${ey - er * 2.2} ${-ex + er * 1.5} ${ey + er * 0.6}`} {...brow} />
					<path d={`M ${ex - er * 1.5} ${ey + er * 0.6} Q ${ex} ${ey - er * 2.2} ${ex + er * 1.5} ${ey + er * 0.6}`} {...brow} />
					<path d={`M ${-0.4 * r} ${0.38 * r} Q 0 ${0.95 * r} ${0.4 * r} ${0.38 * r} Z`} fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
				</>
			)}
			{expr === "sonhando" && (
				<>
					<path d={`M ${-ex - er * 1.5} ${ey + er * 0.6} Q ${-ex} ${ey - er * 2.2} ${-ex + er * 1.5} ${ey + er * 0.6}`} {...brow} />
					<path d={`M ${ex - er * 1.5} ${ey + er * 0.6} Q ${ex} ${ey - er * 2.2} ${ex + er * 1.5} ${ey + er * 0.6}`} {...brow} />
					<path d={`M ${-0.28 * r} ${0.5 * r} Q 0 ${0.74 * r} ${0.28 * r} ${0.5 * r}`} {...brow} />
				</>
			)}
			{expr === "surpreso" && (
				<>
					{[-1, 1].map((sx) => (
						<g key={sx}>
							<circle cx={sx * ex} cy={ey} r={er * 1.9} fill="#fff" stroke={N} strokeWidth={4} />
							<circle cx={sx * ex} cy={ey} r={er * 0.85} fill={N} />
							<path d={`M ${sx * ex - er * 2} ${ey - er * 3.2} Q ${sx * ex} ${ey - er * 4.6} ${sx * ex + er * 2} ${ey - er * 3.2}`} {...brow} />
						</g>
					))}
					<ellipse cx={0} cy={0.52 * r} rx={0.15 * r} ry={0.2 * r} fill={N} />
				</>
			)}
			{expr === "pensativo" && (
				<>
					<circle cx={-ex + er * 0.9} cy={ey - er * 0.9} r={er} fill={N} />
					<circle cx={ex + er * 0.9} cy={ey - er * 0.9} r={er} fill={N} />
					<path d={`M ${-ex - er * 1.6} ${ey - er * 2.6} L ${-ex + er * 1.6} ${ey - er * 2.6}`} {...brow} />
					<path d={`M ${ex - er * 1.6} ${ey - er * 2.2} Q ${ex} ${ey - er * 4.2} ${ex + er * 1.8} ${ey - er * 3}`} {...brow} />
					<path d={`M ${-0.22 * r} ${0.52 * r} Q ${0.02 * r} ${0.44 * r} ${0.28 * r} ${0.56 * r}`} {...brow} />
				</>
			)}
			{expr === "bravo" && (
				<>
					{olho(-1)}
					{olho(1)}
					<path d={`M ${-ex - er * 2} ${ey - er * 3.4} L ${-ex + er * 1.8} ${ey - er * 2}`} {...brow} />
					<path d={`M ${ex + er * 2} ${ey - er * 3.4} L ${ex - er * 1.8} ${ey - er * 2}`} {...brow} />
					<path d={`M ${-0.3 * r} ${0.64 * r} Q 0 ${0.4 * r} ${0.3 * r} ${0.64 * r}`} {...brow} />
				</>
			)}
			{expr === "triste" && (
				<>
					{olho(-1)}
					{olho(1)}
					<path d={`M ${-ex - er * 2} ${ey - er * 2} L ${-ex + er * 1.8} ${ey - er * 3.4}`} {...brow} />
					<path d={`M ${ex + er * 2} ${ey - er * 2} L ${ex - er * 1.8} ${ey - er * 3.4}`} {...brow} />
					<path d={`M ${-0.24 * r} ${0.62 * r} Q 0 ${0.44 * r} ${0.24 * r} ${0.62 * r}`} {...brow} />
				</>
			)}
			{expr === "neutro" && (
				<>
					{olho(-1)}
					{olho(1)}
					<path d={`M ${-0.22 * r} ${0.54 * r} L ${0.22 * r} ${0.54 * r}`} {...brow} />
				</>
			)}
		</g>
	);
};

// Cabelo: devolve a parte de trás (desenhada antes da cabeça) e a da frente (franja, desenhada depois).
const CabeloTras: React.FC<{r: number; tipo: Cabelo; cor: string}> = ({r, tipo, cor}) => {
	if (tipo === "rabo")
		return (
			<g>
				<path d={`M ${0.7 * r} ${-0.55 * r} Q ${1.7 * r} ${-0.3 * r} ${1.35 * r} ${0.7 * r} Q ${1.2 * r} ${1.05 * r} ${1.0 * r} ${0.8 * r} Q ${1.1 * r} ${0.1 * r} ${0.6 * r} ${-0.2 * r} Z`} fill={cor} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			</g>
		);
	if (tipo === "ondas")
		return <circle cx={0} cy={-0.05 * r} r={1.18 * r} fill={cor} stroke={N} strokeWidth={SW} />;
	if (tipo === "coque")
		return <circle cx={0} cy={-1.3 * r} r={0.4 * r} fill={cor} stroke={N} strokeWidth={SW} />;
	return null;
};

const CabeloFrente: React.FC<{r: number; tipo: Cabelo; cor: string}> = ({r, tipo, cor}) => {
	const franja =
		tipo === "homem"
			? `M ${-1.0 * r} ${-0.05 * r} Q ${-1.12 * r} ${-1.15 * r} 0 ${-1.12 * r} Q ${1.12 * r} ${-1.15 * r} ${1.0 * r} ${-0.05 * r} Q ${0.7 * r} ${-0.62 * r} ${-0.1 * r} ${-0.62 * r} Q ${-0.75 * r} ${-0.62 * r} ${-1.0 * r} ${-0.05 * r} Z`
			: `M ${-1.02 * r} ${-0.1 * r} Q ${-1.1 * r} ${-1.15 * r} 0 ${-1.14 * r} Q ${1.1 * r} ${-1.15 * r} ${1.02 * r} ${-0.1 * r} Q ${0.6 * r} ${-0.66 * r} 0 ${-0.6 * r} Q ${-0.6 * r} ${-0.66 * r} ${-1.02 * r} ${-0.1 * r} Z`;
	return (
		<g>
			<path d={franja} fill={cor} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			{tipo === "curto" && (
				<>
					<path d={`M ${-1.02 * r} ${-0.1 * r} L ${-1.04 * r} ${0.4 * r}`} stroke={N} strokeWidth={SW} />
					<path d={`M ${1.02 * r} ${-0.1 * r} L ${1.04 * r} ${0.4 * r}`} stroke={N} strokeWidth={SW} />
				</>
			)}
		</g>
	);
};

export const Cabeca: React.FC<{cx: number; cy: number; r: number; pele: string; cabelo: string; tipo: Cabelo; expr: Expr2; chapeu?: string; oculos?: boolean}> = ({
	cx,
	cy,
	r,
	pele,
	cabelo,
	tipo,
	expr,
	chapeu,
	oculos,
}) => (
	<g transform={`translate(${cx} ${cy})`}>
		<CabeloTras r={r} tipo={tipo} cor={cabelo} />
		<circle cx={-r} cy={0.1 * r} r={0.2 * r} fill={pele} stroke={N} strokeWidth={SW} />
		<circle cx={r} cy={0.1 * r} r={0.2 * r} fill={pele} stroke={N} strokeWidth={SW} />
		<circle r={r} fill={pele} stroke={N} strokeWidth={SW} />
		<Rosto r={r} expr={expr} />
		{oculos && (
			<g fill="none" stroke={N} strokeWidth={5}>
				<circle cx={-0.36 * r} cy={-0.05 * r} r={0.26 * r} />
				<circle cx={0.36 * r} cy={-0.05 * r} r={0.26 * r} />
				<path d={`M ${-0.1 * r} ${-0.05 * r} L ${0.1 * r} ${-0.05 * r}`} />
			</g>
		)}
		<CabeloFrente r={r} tipo={tipo} cor={cabelo} />
		{chapeu && (
			<g transform={`rotate(-12 0 ${-1.1 * r})`}>
				<rect x={-0.62 * r} y={-1.42 * r} width={1.24 * r} height={0.5 * r} rx={0.18 * r} fill={chapeu} stroke={N} strokeWidth={SW} />
				<path d={`M ${0.3 * r} ${-1.4 * r} Q ${0.9 * r} ${-2.0 * r} ${1.2 * r} ${-1.5 * r}`} fill="none" stroke={N} strokeWidth={SW} strokeLinecap="round" />
			</g>
		)}
	</g>
);

type Tipo = "mae" | "menina" | "pai";

export const Pessoa: React.FC<{
	x: number;
	y: number;
	s?: number;
	tipo: Tipo;
	expr?: Expr2;
	pele?: string;
	cabelo?: string;
	roupa?: string;
	detalhe?: string;
	tipoCabelo?: Cabelo;
	sentada?: boolean;
	bracoE?: [number, number];
	bracoD?: [number, number];
	chapeu?: string;
	oculos?: boolean;
	espelhar?: boolean;
	frente?: React.ReactNode;
	cabecaRot?: number;
}> = ({
	x,
	y,
	s = 1,
	tipo,
	expr = "neutro",
	pele = "#F2C6A0",
	cabelo = "#4A2F1C",
	roupa = "#C9432E",
	detalhe = "#fff",
	tipoCabelo,
	sentada = false,
	bracoE,
	bracoD,
	chapeu,
	oculos,
	espelhar,
	frente,
	cabecaRot = 0,
}) => {
	const A = sentada ? {cabeca: -330, ombro: -250, cintura: -125} : {cabeca: -470, ombro: -385, cintura: -255};
	const r = tipo === "menina" ? 66 : 62;
	const th = tipoCabelo ?? (tipo === "pai" ? "homem" : tipo === "menina" ? "rabo" : "ondas");
	const ombroE: [number, number] = [-58, A.ombro + 12];
	const ombroD: [number, number] = [58, A.ombro + 12];
	const bE = bracoE ?? [-84, A.cintura + 20];
	const bD = bracoD ?? [84, A.cintura + 20];
	const manga = tipo === "pai" ? roupa : roupa;
	const braco = (de: [number, number], para: [number, number], k: string) => (
		<g key={k}>
			<line x1={de[0]} y1={de[1]} x2={para[0]} y2={para[1]} stroke={N} strokeWidth={46} strokeLinecap="round" />
			<line x1={de[0]} y1={de[1]} x2={para[0]} y2={para[1]} stroke={manga} strokeWidth={34} strokeLinecap="round" />
			<circle cx={para[0]} cy={para[1]} r={19} fill={pele} stroke={N} strokeWidth={5} />
		</g>
	);
	return (
		<g transform={`translate(${x} ${y}) scale(${espelhar ? -s : s} ${s})`}>
			{/* pernas / saia */}
			{!sentada && tipo !== "pai" && (
				<>
					<rect x={-38} y={-80} width={28} height={70} fill={pele} stroke={N} strokeWidth={SW} />
					<rect x={10} y={-80} width={28} height={70} fill={pele} stroke={N} strokeWidth={SW} />
					<ellipse cx={-24} cy={-8} rx={30} ry={14} fill={N} />
					<ellipse cx={24} cy={-8} rx={30} ry={14} fill={N} />
				</>
			)}
			{!sentada && tipo === "pai" && (
				<>
					<rect x={-52} y={A.cintura} width={46} height={235} rx={12} fill="#2F3E55" stroke={N} strokeWidth={SW} />
					<rect x={6} y={A.cintura} width={46} height={235} rx={12} fill="#2F3E55" stroke={N} strokeWidth={SW} />
					<ellipse cx={-34} cy={-10} rx={38} ry={15} fill={N} />
					<ellipse cx={34} cy={-10} rx={38} ry={15} fill={N} />
				</>
			)}
			{sentada && (
				<>
					<ellipse cx={0} cy={-34} rx={150} ry={50} fill={roupa} stroke={N} strokeWidth={SW} />
					<ellipse cx={-108} cy={-8} rx={42} ry={17} fill={N} />
					<ellipse cx={108} cy={-8} rx={42} ry={17} fill={N} />
				</>
			)}
			{/* tronco */}
			{tipo !== "pai" && !sentada && (
				<path
					d={`M -64 ${A.ombro} Q -70 ${A.cintura - 20} -48 ${A.cintura} L -150 -78 Q 0 -40 150 -78 L 48 ${A.cintura} Q 70 ${A.cintura - 20} 64 ${A.ombro} Z`}
					fill={roupa}
					stroke={N}
					strokeWidth={SW}
					strokeLinejoin="round"
				/>
			)}
			{tipo !== "pai" && sentada && (
				<path
					d={`M -62 ${A.ombro} Q -70 ${A.cintura - 20} -50 ${A.cintura + 30} Q 0 ${A.cintura + 70} 50 ${A.cintura + 30} Q 70 ${A.cintura - 20} 62 ${A.ombro} Z`}
					fill={roupa}
					stroke={N}
					strokeWidth={SW}
					strokeLinejoin="round"
				/>
			)}
			{tipo === "pai" && (
				<>
					<path d={`M -66 ${A.ombro} Q -74 ${A.cintura} -62 ${A.cintura + 80} L 62 ${A.cintura + 80} Q 74 ${A.cintura} 66 ${A.ombro} Z`} fill={roupa} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
					<path d={`M -24 ${A.ombro} L 0 ${A.ombro + 90} L 24 ${A.ombro} Z`} fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
					<path d={`M -9 ${A.ombro + 18} L 9 ${A.ombro + 18} L 14 ${A.ombro + 110} L 0 ${A.ombro + 132} L -14 ${A.ombro + 110} Z`} fill={detalhe} stroke={N} strokeWidth={4} strokeLinejoin="round" />
				</>
			)}
			{tipo !== "pai" && <rect x={-52} y={A.cintura - 8} width={104} height={14} rx={6} fill={detalhe} stroke={N} strokeWidth={4} />}
			{tipo !== "pai" && <path d={`M -34 ${A.ombro} Q 0 ${A.ombro + 34} 34 ${A.ombro} Z`} fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />}
			{/* pescoço */}
			<rect x={-17} y={A.ombro - 34} width={34} height={42} fill={pele} stroke={N} strokeWidth={SW} />
			{braco(ombroE, bE, "e")}
			{braco(ombroD, bD, "d")}
			<g transform={`rotate(${cabecaRot} 0 ${A.cabeca})`}>
				<Cabeca cx={0} cy={A.cabeca} r={r} pele={pele} cabelo={cabelo} tipo={th} expr={expr} chapeu={chapeu} oculos={oculos} />
			</g>
			{frente}
		</g>
	);
};
