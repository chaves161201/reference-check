import React, {useContext} from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {LegendaCtx, ModoVideo} from "./modo";
import {IconeBalao, MarcaDagua} from "./Logo";
import {COR, FONTE, H, MARCA_OPACIDADE, useOswald, W} from "./base";
import {Expr, Personagem} from "./Personagem";

export const Palco: React.FC<{fundo: string; children: React.ReactNode}> = ({fundo, children}) => {
	useOswald();
	return (
		<AbsoluteFill style={{background: fundo, fontFamily: FONTE}}>
			<svg width={W} height={H} style={{position: "absolute", inset: 0}} />
			{children}
		</AbsoluteFill>
	);
};

// Marca d'água "Chuta a Empresa": dentro da área segura e do recorte 4:5 do feed.
export const Marca: React.FC = () => (
	<div style={{position: "absolute", top: 320, left: 80, opacity: MARCA_OPACIDADE}}>
		<MarcaDagua Icone={IconeBalao} altura={68} />
	</div>
);

export const Legenda: React.FC<{antes?: string; destaque: string; depois?: string}> = (props) => {
	const video = useContext(ModoVideo);
	const troca = useContext(LegendaCtx);
	if (video) return null;
	const {antes = "", destaque, depois = ""} = troca ?? props;
	return (
	<div
		style={{
			position: "absolute",
			left: 80,
			right: 140,
			bottom: 470,
			background: "#FFF6E3",
			color: COR.navy,
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 62,
			lineHeight: 1.2,
			textAlign: "center",
			textTransform: "uppercase",
			padding: "28px 36px",
			borderRadius: 6,
			transform: "rotate(-1.5deg)",
			boxShadow: "0 14px 22px rgba(0,0,0,0.35)",
		}}
	>
		{antes}
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>{destaque}</span>
		{depois}
	</div>
	);
};

export const Pos: React.FC<{x: number; pesY: number; largura: number; children: React.ReactNode}> = ({
	x,
	pesY,
	largura,
	children,
}) => (
	<div style={{position: "absolute", left: x - largura / 2, top: pesY - (largura * 648) / 400}}>
		{children}
	</div>
);

export const Balao: React.FC<{x: number; y: number; w: number; children: React.ReactNode}> = ({
	x,
	y,
	w,
	children,
}) => (
	<div
		style={{
			position: "absolute",
			left: x,
			top: y,
			width: w,
			background: "#fff",
			border: `6px solid ${COR.navy}`,
			borderRadius: 48,
			padding: "26px 32px",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 56,
			lineHeight: 1.12,
			textTransform: "uppercase",
			color: COR.navy,
			textAlign: "center",
		}}
	>
		{children}
		<div
			style={{
				position: "absolute",
				bottom: -44,
				left: 90,
				width: 0,
				height: 0,
				borderLeft: "26px solid transparent",
				borderRight: "26px solid transparent",
				borderTop: `44px solid ${COR.navy}`,
			}}
		/>
		<div
			style={{
				position: "absolute",
				bottom: -33,
				left: 94,
				width: 0,
				height: 0,
				borderLeft: "22px solid transparent",
				borderRight: "22px solid transparent",
				borderTop: "36px solid #fff",
			}}
		/>
	</div>
);

export const FundoSorveteria: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#FFE9C7" />
		{Array.from({length: 9}).map((_, i) => (
			<rect key={i} x={i * 120 + 30} y={240} width={60} height={620} fill="#FFD6C9" opacity={0.7} />
		))}
		{Array.from({length: 9}).map((_, i) => (
			<g key={i}>
				<rect x={i * 120} y={0} width={120} height={230} fill={i % 2 ? "#FFFFFF" : COR.coral} />
				<circle cx={i * 120 + 60} cy={230} r={60} fill={i % 2 ? "#FFFFFF" : COR.coral} />
			</g>
		))}
		<rect x={0} y={860} width={W} height={H - 860} fill="#C9885A" />
		{Array.from({length: 6}).map((_, i) => (
			<rect key={i} x={0} y={940 + i * 110} width={W} height={4} fill="#B67748" />
		))}
	</svg>
);

export const Balcao: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<g transform="translate(0,-180)">
		<rect x={0} y={1000} width={W} height={34} fill="#FFFFFF" />
		<rect x={0} y={1034} width={W} height={300} fill={COR.turquesa} />
		<rect x={0} y={1034} width={W} height={14} fill="#5DB8AD" />
		{Array.from({length: 6}).map((_, i) => (
			<rect key={i} x={40 + i * 180} y={1090} width={120} height={190} rx={18} fill="#6AC4B9" />
		))}
		</g>
	</svg>
);

export const CenaSorveteria: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={790} pesY={820 + 160} largura={440}>
			<Personagem tipo="fabricante" expr="triste" largura={440} />
		</Pos>
		<Balcao />
		<Pos x={290} pesY={1235} largura={440}>
			<Personagem tipo="cliente" expr="triste" item="cone" largura={440} />
		</Pos>
		<Balao x={60} y={440} w={560}>
			Jurava que era dinamarquês!
		</Balao>
		<Marca />
		<Legenda antes="Essa frase era o " destaque="maior problema" depois=" do negócio" />
	</Palco>
);

export const FundoBiblioteca: React.FC = () => {
	const cores = ["#C84B4B", "#3B6EA5", "#E5B93C", "#4E9A6B", "#8E5BB5", "#E8864A"];
	return (
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<rect width={W} height={H} fill="#6B4A3A" />
			{Array.from({length: 4}).map((_, row) => {
				const y = 250 + row * 240;
				return (
					<g key={row}>
						{Array.from({length: 22}).map((_, i) => {
							const h = 130 + ((i * 37 + row * 53) % 60);
							return (
								<rect
									key={i}
									x={20 + i * 48}
									y={y + 190 - h}
									width={40}
									height={h}
									rx={4}
									fill={cores[(i + row * 2) % cores.length]}
								/>
							);
						})}
						<rect x={0} y={y + 190} width={W} height={26} fill="#4E3426" />
					</g>
				);
			})}
			<rect x={0} y={1190} width={W} height={H - 1190} fill="#8A5A3C" />
			{Array.from({length: 5}).map((_, i) => (
				<rect key={i} x={0} y={1260 + i * 120} width={W} height={4} fill="#774C31" />
			))}
		</svg>
	);
};

export const CenaBiblioteca: React.FC = () => (
	<Palco fundo="#6B4A3A">
		<FundoBiblioteca />
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			{Array.from({length: 8}).map((_, i) => {
				const a = (i / 8) * Math.PI * 2;
				return (
					<line
						key={i}
						x1={770 + Math.cos(a) * 66}
						y1={430 + Math.sin(a) * 66}
						x2={770 + Math.cos(a) * 96}
						y2={430 + Math.sin(a) * 96}
						stroke={COR.amarelo}
						strokeWidth={8}
						strokeLinecap="round"
					/>
				);
			})}
			<circle cx={770} cy={430} r={50} fill={COR.amarelo} />
			<rect x={750} y={476} width={40} height={26} rx={6} fill="#CFCFD8" />
		</svg>
		<Pos x={500} pesY={1235} largura={460}>
			<Personagem tipo="fabricante" expr="pensando" item="livro" largura={460} />
		</Pos>
		<Marca />
		<Legenda antes="A solução: criar um nome que soasse " destaque="escandinavo" />
	</Palco>
);

const FundoMercado: React.FC = () => {
	const cores = ["#F7A8C4", "#8FD3F4", "#FFD23F", "#B6E3A0", "#C9A7F2", "#FFB27A"];
	return (
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<rect width={W} height={H} fill="#E3F4F7" />
			<rect x={0} y={0} width={W} height={200} fill="#CBE7EE" />
			{[0, 1, 2].map((row) => {
				const y = 300 + row * 250;
				return (
					<g key={row}>
						<rect x={40} y={y} width={W - 80} height={210} rx={16} fill="#FFFFFF" stroke="#B5D3DC" strokeWidth={6} />
						{Array.from({length: 7}).map((_, i) => (
							<g key={i}>
								<rect x={70 + i * 138} y={y + 70} width={100} height={110} rx={12} fill={cores[(i + row) % cores.length]} />
								<rect x={64 + i * 138} y={y + 56} width={112} height={22} rx={8} fill="#5B6B8A" />
							</g>
						))}
					</g>
				);
			})}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#BFC9D6" />
			{Array.from({length: 8}).map((_, i) => (
				<rect key={i} x={i * 140} y={1180} width={4} height={H - 1180} fill="#AEB9C8" />
			))}
		</svg>
	);
};

export const Estrela: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => {
	const video = useContext(ModoVideo);
	const frame = useCurrentFrame();
	const pulso = video ? 1 + 0.15 * Math.sin(frame / 5 + x / 50) : 1;
	return (
	<svg
		width={s}
		height={s}
		viewBox="0 0 24 24"
		style={{position: "absolute", left: x, top: y, transform: `scale(${pulso})`}}
	>
		<path d="M12 1l3 8 8 .8-6 5.4 1.8 8L12 18.9 5.2 23.2 7 15.2 1 9.8 9 9z" fill={COR.amarelo} stroke="#E0B800" strokeWidth={0.6} />
	</svg>
	);
};

export const CenaSupermercado: React.FC<{expr?: Expr}> = ({expr = "feliz"}) => (
	<Palco fundo="#E3F4F7">
		<FundoMercado />
		<Pos x={540} pesY={1235} largura={470}>
			<Personagem tipo="cliente" expr={expr} item="pote" largura={470} />
		</Pos>
		<Estrela x={150} y={900} s={90} />
		<Estrela x={820} y={800} s={120} />
		<Estrela x={240} y={700} s={60} />
		<Estrela x={760} y={1050} s={60} />
		<Marca />
		<Legenda antes="Virou sinônimo de sorvete " destaque="premium" />
	</Palco>
);

export const FichaPersonagens: React.FC = () => {
	const exprs: Expr[] = ["neutro", "feliz", "triste", "pensando", "surpreso"];
	const tipos = ["fabricante", "cliente"] as const;
	const paleta = [
		{n: "Creme", h: "#FFE9C7"},
		{n: "Coral", h: COR.coral},
		{n: "Azul", h: "#3B6EA5"},
		{n: "Turquesa", h: COR.turquesa},
		{n: "Amarelo", h: COR.amarelo},
		{n: "Marinho", h: COR.navy},
	];
	return (
		<Palco fundo="#FFE9C7">
			<Marca />
			<div style={{position: "absolute", top: 230, left: 80, right: 80}}>
				{tipos.map((t) => (
					<div key={t} style={{marginBottom: 40}}>
						<div style={{fontSize: 44, fontWeight: 700, color: COR.navy, letterSpacing: 4, marginBottom: 8}}>
							{t === "fabricante" ? "O FABRICANTE" : "A CLIENTE"}
						</div>
						<div style={{display: "flex", justifyContent: "space-between"}}>
							{exprs.map((e) => (
								<div key={e} style={{textAlign: "center"}}>
									<Personagem tipo={t} expr={e} largura={178} />
									<div style={{fontSize: 28, color: COR.navy, fontWeight: 500, textTransform: "uppercase"}}>{e}</div>
								</div>
							))}
						</div>
					</div>
				))}
				<div style={{fontSize: 44, fontWeight: 700, color: COR.navy, letterSpacing: 4, margin: "20px 0 16px"}}>
					CORES
				</div>
				<div style={{display: "flex", gap: 18}}>
					{paleta.map((c) => (
						<div key={c.n} style={{textAlign: "center"}}>
							<div style={{width: 130, height: 130, borderRadius: 24, background: c.h, border: `4px solid ${COR.navy}`}} />
							<div style={{fontSize: 26, color: COR.navy, fontWeight: 500, marginTop: 6}}>{c.n}</div>
						</div>
					))}
				</div>
			</div>
		</Palco>
	);
};
