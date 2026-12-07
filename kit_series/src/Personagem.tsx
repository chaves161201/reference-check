import React, {useContext} from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {ModoVideo} from "./modo";

export type Expr = "neutro" | "feliz" | "triste" | "pensando" | "surpreso";
export type Item = "cone" | "livro" | "pote" | "nenhum";
export type Tipo = "fabricante" | "cliente";

const TRACO = "#2B2B3A";
const PELE: Record<Tipo, string> = {fabricante: "#F2C6A0", cliente: "#B97A56"};

const Rosto: React.FC<{expr: Expr; piscando?: boolean}> = ({expr, piscando = false}) => {
	const dx = expr === "pensando" ? 8 : 0;
	const dy = expr === "pensando" ? -6 : 0;
	const brow = {stroke: TRACO, strokeWidth: 8, fill: "none", strokeLinecap: "round"} as const;
	return (
		<g>
			<circle cx={145} cy={192} r={14} fill="#F08A8A" opacity={0.45} />
			<circle cx={255} cy={192} r={14} fill="#F08A8A" opacity={0.45} />

			{expr === "feliz" && (
				<>
					<path d="M148 170 Q165 150 182 170" {...brow} />
					<path d="M218 170 Q235 150 252 170" {...brow} />
				</>
			)}
			{expr === "surpreso" && (
				<>
					<circle cx={165} cy={165} r={17} fill="#fff" stroke={TRACO} strokeWidth={5} />
					<circle cx={235} cy={165} r={17} fill="#fff" stroke={TRACO} strokeWidth={5} />
					<circle cx={165} cy={165} r={7} fill={TRACO} />
					<circle cx={235} cy={165} r={7} fill={TRACO} />
				</>
			)}
			{(expr === "neutro" || expr === "triste" || expr === "pensando") && !piscando && (
				<>
					<circle cx={165 + dx} cy={165 + dy} r={10} fill={TRACO} />
					<circle cx={235 + dx} cy={165 + dy} r={10} fill={TRACO} />
				</>
			)}
			{(expr === "neutro" || expr === "triste" || expr === "pensando") && piscando && (
				<>
					<path d={`M${153 + dx} ${167 + dy} L${177 + dx} ${167 + dy}`} {...brow} />
					<path d={`M${223 + dx} ${167 + dy} L${247 + dx} ${167 + dy}`} {...brow} />
				</>
			)}

			{(expr === "neutro" || expr === "feliz") && (
				<>
					<path d="M148 138 Q165 130 182 138" {...brow} />
					<path d="M218 138 Q235 130 252 138" {...brow} />
				</>
			)}
			{expr === "triste" && (
				<>
					<path d="M148 142 L182 126" {...brow} />
					<path d="M218 126 L252 142" {...brow} />
				</>
			)}
			{expr === "pensando" && (
				<>
					<path d="M148 138 L182 138" {...brow} />
					<path d="M218 126 Q235 112 252 126" {...brow} />
				</>
			)}
			{expr === "surpreso" && (
				<>
					<path d="M148 126 Q165 108 182 126" {...brow} />
					<path d="M218 126 Q235 108 252 126" {...brow} />
				</>
			)}

			<ellipse cx={200} cy={192} rx={10} ry={8} fill="#000" opacity={0.12} />

			{expr === "neutro" && <path d="M178 226 L222 226" {...brow} />}
			{expr === "feliz" && (
				<path
					d="M166 214 Q200 256 234 214 Z"
					fill="#fff"
					stroke={TRACO}
					strokeWidth={6}
					strokeLinejoin="round"
				/>
			)}
			{expr === "triste" && <path d="M175 232 Q200 208 225 232" {...brow} />}
			{expr === "pensando" && <path d="M180 228 Q200 222 222 216" {...brow} />}
			{expr === "surpreso" && <ellipse cx={200} cy={230} rx={14} ry={19} fill="#7A2A2A" />}
		</g>
	);
};

const ItemMao: React.FC<{item: Item}> = ({item}) => {
	if (item === "cone") {
		return (
			<g>
				<path d="M270 360 L330 360 L300 458 Z" fill="#E0A458" />
				<path d="M282 372 L318 372" stroke="#C98A3E" strokeWidth={5} />
				<circle cx={300} cy={335} r={36} fill="#F7A8C4" />
				<circle cx={285} cy={322} r={9} fill="#fff" opacity={0.5} />
			</g>
		);
	}
	if (item === "pote") {
		return (
			<g>
				<rect x={266} y={338} width={68} height={58} rx={9} fill="#FFFFFF" stroke="#D6D6E0" strokeWidth={3} />
				<rect x={262} y={326} width={76} height={18} rx={8} fill="#5B8DEF" />
			</g>
		);
	}
	return null;
};

export const Personagem: React.FC<{
	tipo: Tipo;
	expr?: Expr;
	item?: Item;
	bracoAlto?: boolean;
	espelhar?: boolean;
	largura?: number;
	camisaCor?: string;
	peleCor?: string;
	cabeloCor?: string;
}> = ({
	tipo,
	expr = "neutro",
	item = "nenhum",
	bracoAlto = false,
	espelhar = false,
	largura = 400,
	camisaCor,
	peleCor,
	cabeloCor,
}) => {
	const video = useContext(ModoVideo);
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const fase = tipo === "fabricante" ? 20 : espelhar ? 70 : 45;
	const ent = video ? spring({frame: frame - 3, fps, config: {damping: 11, stiffness: 120}}) : 1;
	const respira = video ? Math.sin((frame + fase) / 11) * 0.012 : 0;
	const piscando = video && (frame + fase) % 100 < 4;
	const f = tipo === "fabricante";
	const pele = peleCor ?? PELE[tipo];
	const camisa = camisaCor ?? (f ? "#3B6EA5" : "#E8553D");
	const cabelo = cabeloCor ?? "#2B1B17";
	const calca = f ? "#2F3E55" : "#3A3F5C";
	const livro = item === "livro";

	const maoE = livro ? {x: 138, y: 410} : {x: 98, y: 440};
	const maoD = livro
		? {x: 262, y: 410}
		: bracoAlto
			? {x: 328, y: 225}
			: item === "cone" || item === "pote"
				? {x: 300, y: 398}
				: {x: 304, y: 440};

	const braco = (de: {x: number; y: number}, para: {x: number; y: number}) => (
		<line
			x1={de.x}
			y1={de.y}
			x2={para.x}
			y2={para.y}
			stroke={camisa}
			strokeWidth={42}
			strokeLinecap="round"
		/>
	);

	return (
		<svg
			width={largura}
			height={(largura * 720) / 400}
			viewBox="0 0 400 720"
			style={{
				transform: `${espelhar ? "scaleX(-1) " : ""}translateY(${(1 - ent) * 90}px) scaleY(${1 + respira})`,
				transformOrigin: "50% 90%",
				opacity: interpolate(ent, [0, 0.35], [0, 1], {extrapolateRight: "clamp"}),
				overflow: "visible",
			}}
		>
			{!f && <rect x={102} y={70} width={196} height={200} rx={90} fill={cabelo} />}

			<rect x={148} y={450} width={46} height={190} rx={20} fill={calca} />
			<rect x={206} y={450} width={46} height={190} rx={20} fill={calca} />
			<ellipse cx={166} cy={648} rx={36} ry={18} fill="#222233" />
			<ellipse cx={234} cy={648} rx={36} ry={18} fill="#222233" />

			<rect x={180} y={235} width={40} height={50} fill={pele} />
			<rect x={128} y={255} width={144} height={215} rx={48} fill={camisa} />
			{f && (
				<>
					<line x1={162} y1={268} x2={176} y2={335} stroke="#fff" strokeWidth={10} />
					<line x1={238} y1={268} x2={224} y2={335} stroke="#fff" strokeWidth={10} />
					<rect x={145} y={330} width={110} height={140} rx={22} fill="#fff" stroke="#D6D6E0" strokeWidth={3} />
				</>
			)}
			{!f && (
				<>
					<rect x={150} y={246} width={100} height={32} rx={16} fill="#FFD23F" />
					<rect x={208} y={266} width={30} height={64} rx={13} fill="#FFD23F" />
				</>
			)}

			{braco({x: 148, y: 300}, maoE)}
			{braco({x: 252, y: 300}, maoD)}
			{livro && (
				<g>
					<rect x={138} y={352} width={124} height={92} rx={8} fill="#2E8B57" />
					<rect x={146} y={360} width={108} height={76} rx={5} fill="#F8F4E6" />
					<line x1={200} y1={360} x2={200} y2={436} stroke="#C9C2A8" strokeWidth={4} />
				</g>
			)}
			<ItemMao item={item} />
			<circle cx={maoE.x} cy={maoE.y} r={24} fill={pele} />
			<circle cx={maoD.x} cy={maoD.y} r={24} fill={pele} />

			<circle cx={112} cy={172} r={16} fill={pele} />
			<circle cx={288} cy={172} r={16} fill={pele} />
			<circle cx={200} cy={165} r={88} fill={pele} />

			{!f && (
				<path
					d="M114 152 Q120 76 200 72 Q282 76 286 152 Q250 112 200 118 Q150 112 114 152 Z"
					fill={cabelo}
				/>
			)}
			{f && (
				<>
					<path d="M112 150 Q108 118 126 100 L132 150 Z" fill="#B9B9C7" />
					<path d="M288 150 Q292 118 274 100 L268 150 Z" fill="#B9B9C7" />
					<circle cx={156} cy={70} r={38} fill="#fff" stroke="#D6D6E0" strokeWidth={3} />
					<circle cx={244} cy={70} r={38} fill="#fff" stroke="#D6D6E0" strokeWidth={3} />
					<circle cx={200} cy={46} r={46} fill="#fff" stroke="#D6D6E0" strokeWidth={3} />
					<rect x={136} y={84} width={128} height={36} rx={8} fill="#fff" stroke="#D6D6E0" strokeWidth={3} />
				</>
			)}

			<Rosto expr={expr} piscando={piscando} />
			{f && (
				<path
					d="M164 206 Q182 192 200 202 Q218 192 236 206 Q218 220 200 211 Q182 220 164 206 Z"
					fill="#5A4A42"
				/>
			)}
		</svg>
	);
};
