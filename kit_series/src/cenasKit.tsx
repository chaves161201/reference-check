import React, {useContext} from "react";
import {useCurrentFrame} from "remotion";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {IconeBalao} from "./Logo";
import {LegendaCtx, LegendaTexto, ModoVideo} from "./modo";
import {Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import type {Quadro} from "./Storyboard";

// Peças compartilhadas pelos vídeos da produção noturna (Toyota, Pilates...).

export const com = (t: LegendaTexto, Cena: React.FC): React.FC => {
	const C: React.FC = () => (
		<LegendaCtx.Provider value={t}>
			<Cena />
		</LegendaCtx.Provider>
	);
	return C;
};

export const Etq: React.FC<{x: number; y: number; texto: string; cor?: string; rot?: number; fonte?: number}> = ({
	x,
	y,
	texto,
	cor = "#fff",
	rot = 0,
	fonte = 56,
}) => (
	<div
		style={{
			position: "absolute",
			left: x,
			top: y,
			background: cor,
			border: `6px solid ${COR.navy}`,
			borderRadius: 18,
			padding: "8px 26px",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: fonte,
			letterSpacing: 2,
			color: COR.navy,
			textTransform: "uppercase",
			transform: `rotate(${rot}deg)`,
			whiteSpace: "nowrap",
		}}
	>
		{texto}
	</div>
);

export const Cartao: React.FC<{x: number; y: number; w: number; topo: string; num: string; base: string; numFonte?: number; baseFonte?: number}> = ({
	x,
	y,
	w,
	topo,
	num,
	base,
	numFonte = 130,
	baseFonte = 40,
}) => (
	<div
		style={{
			position: "absolute",
			left: x,
			top: y,
			width: w,
			borderRadius: 22,
			overflow: "hidden",
			background: "#fff",
			border: `6px solid ${COR.navy}`,
			textAlign: "center",
			fontFamily: FONTE,
			fontWeight: 700,
			color: COR.navy,
		}}
	>
		<div style={{background: COR.coral, color: "#fff", fontSize: 46, padding: "6px 0", letterSpacing: 6}}>{topo}</div>
		<div style={{fontSize: numFonte, lineHeight: 1.1}}>{num}</div>
		<div style={{background: COR.navy, color: "#fff", fontSize: baseFonte, padding: "4px 0", letterSpacing: 4}}>{base}</div>
	</div>
);

// Carro de ilustração plana, sem logotipo nem marca.
export const Carro: React.FC<{w: number; cor?: string; taxi?: boolean; vidro?: string; style?: React.CSSProperties}> = ({
	w,
	cor = COR.coral,
	taxi = false,
	vidro = "#CFE9F5",
	style,
}) => (
	<svg width={w} height={(w * 220) / 400} viewBox="0 0 400 220" style={{overflow: "visible", ...style}}>
		{taxi && (
			<g>
				<rect x={165} y={14} width={70} height={30} rx={8} fill={COR.amarelo} stroke={COR.navy} strokeWidth={6} />
				<text x={200} y={37} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={22} fill={COR.navy}>
					TÁXI
				</text>
			</g>
		)}
		<path d="M92 108 L128 56 Q134 50 144 50 L258 50 Q268 50 274 58 L308 108 Z" fill={cor} stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		<path d="M112 104 L138 66 L196 66 L196 104 Z" fill={vidro} stroke={COR.navy} strokeWidth={5} strokeLinejoin="round" />
		<path d="M206 104 L206 66 L254 66 L286 104 Z" fill={vidro} stroke={COR.navy} strokeWidth={5} strokeLinejoin="round" />
		<rect x={18} y={100} width={364} height={78} rx={30} fill={cor} stroke={COR.navy} strokeWidth={7} />
		<rect x={330} y={116} width={42} height={22} rx={10} fill={COR.amarelo} stroke={COR.navy} strokeWidth={5} />
		<rect x={28} y={118} width={26} height={16} rx={8} fill={COR.coral === cor ? "#FF9A8A" : "#fff"} stroke={COR.navy} strokeWidth={4} />
		<circle cx={98} cy={182} r={38} fill={COR.navy} />
		<circle cx={98} cy={182} r={17} fill="#B8B8CC" />
		<circle cx={302} cy={182} r={38} fill={COR.navy} />
		<circle cx={302} cy={182} r={17} fill="#B8B8CC" />
	</svg>
);

export const Fumaca: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={260 * s} height={220 * s} viewBox="0 0 260 220" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		<circle cx={200} cy={170} r={34} fill="#8E8EA3" opacity={0.85} />
		<circle cx={150} cy={118} r={44} fill="#9A9AAE" opacity={0.75} />
		<circle cx={92} cy={66} r={54} fill="#B0B0C2" opacity={0.65} />
		<circle cx={36} cy={22} r={36} fill="#C4C4D2" opacity={0.55} />
	</svg>
);

export const Treme: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => (
	<svg width={w} height={w * 0.5} viewBox="0 0 400 200" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		{[0, 1, 2].map((i) => (
			<g key={i}>
				<path d={`M${-30 - i * 6} ${70 + i * 34} q-14 -14 0 -28 q14 -14 0 -28`} fill="none" stroke={COR.navy} strokeWidth={9} strokeLinecap="round" />
				<path d={`M${430 + i * 6} ${70 + i * 34} q14 -14 0 -28 q-14 -14 0 -28`} fill="none" stroke={COR.navy} strokeWidth={9} strokeLinecap="round" />
			</g>
		))}
	</svg>
);

export const BandeiraJP: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
	const h = w * 0.66;
	return (
		<g transform={`translate(${x},${y})`}>
			<rect x={-8} y={-8} width={w + 16} height={h + 16} rx={8} fill={COR.navy} />
			<rect width={w} height={h} fill="#fff" />
			<circle cx={w / 2} cy={h / 2} r={h * 0.3} fill="#D7263D" />
		</g>
	);
};

export const FundoRua: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#D9F0FF" />
		{/* prédios ao fundo */}
		{[
			[0, 480, 200, 330, "#BFD4F0"],
			[210, 400, 170, 410, "#A9C2E8"],
			[390, 520, 210, 290, "#BFD4F0"],
			[610, 430, 190, 380, "#A9C2E8"],
			[810, 500, 270, 310, "#BFD4F0"],
		].map(([x, y, w, h, c], i) => (
			<g key={i}>
				<rect x={x as number} y={y as number} width={w as number} height={h as number} fill={c as string} />
				{Array.from({length: 3}).map((_, r) =>
					Array.from({length: 2}).map((__, k) => (
						<rect key={`${r}${k}`} x={(x as number) + 24 + k * 70} y={(y as number) + 30 + r * 80} width={44} height={46} fill="#E8F4FF" />
					)),
				)}
			</g>
		))}
		<rect x={0} y={810} width={W} height={60} fill="#C9C9D6" />
		<rect x={0} y={870} width={W} height={H - 870} fill="#6E6E84" />
		{[0, 1, 2, 3, 4].map((i) => (
			<rect key={i} x={40 + i * 220} y={1060} width={120} height={14} rx={6} fill="#fff" opacity={0.9} />
		))}
	</svg>
);

export const FundoEscritorio: React.FC<{parede?: string}> = ({parede = "#E4E7F7"}) => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill={parede} />
		<rect x={640} y={360} width={320} height={300} rx={14} fill="#BFE6F2" stroke={COR.navy} strokeWidth={8} />
		<line x1={800} y1={360} x2={800} y2={660} stroke={COR.navy} strokeWidth={8} />
		<line x1={640} y1={510} x2={960} y2={510} stroke={COR.navy} strokeWidth={8} />
		<rect x={0} y={900} width={W} height={H - 900} fill="#B8A98C" />
		{[0, 1, 2, 3, 4].map((i) => (
			<rect key={i} x={0} y={980 + i * 110} width={W} height={4} fill="#A59877" />
		))}
	</svg>
);

export const Aviao: React.FC<{x?: number; y?: number}> = ({x = 620, y = 800}) => (
	<svg width={260} height={260} viewBox="0 0 200 200" style={{position: "absolute", left: x, top: y}}>
		<path d="M10 100 L190 20 L150 180 L100 130 Z" fill="#fff" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<path d="M100 130 L190 20 L80 112" fill="#DDEFEC" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
	</svg>
);

type PersProps = {camisaCor?: string; cabeloCor?: string; peleCor?: string};

// CTA do Anônima e do Pistas: comenta para receber a resposta no direct.
export const CtaDireto: React.FC<PersProps & {tipo?: "fabricante" | "cliente"}> = ({tipo = "cliente", ...cores}) => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 80,
				top: 420,
				width: 860,
				boxSizing: "border-box",
				background: COR.amarelo,
				border: `8px solid ${COR.navy}`,
				borderRadius: 60,
				padding: "26px 30px",
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				color: COR.navy,
				textTransform: "uppercase",
			}}
		>
			<div style={{fontSize: 128, lineHeight: 1.08}}>Comenta aí!</div>
			<div style={{fontSize: 44, lineHeight: 1.15, fontWeight: 600}}>que eu te conto a resposta no direct</div>
		</div>
		<Pos x={380} pesY={1235} largura={350}>
			<Personagem tipo={tipo} expr="feliz" bracoAlto largura={350} {...cores} />
		</Pos>
		<Aviao />
		<Marca />
	</Palco>
);

// CTA do Original: salvar e comentar.
export const CtaOriginal: React.FC<PersProps & {tipo?: "fabricante" | "cliente"}> = ({tipo = "cliente", ...cores}) => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 80,
				top: 400,
				width: 860,
				boxSizing: "border-box",
				background: COR.amarelo,
				border: `8px solid ${COR.navy}`,
				borderRadius: 60,
				padding: "26px 30px",
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				color: COR.navy,
				textTransform: "uppercase",
			}}
		>
			<div style={{fontSize: 118, lineHeight: 1.08}}>Salva e comenta!</div>
			<div style={{fontSize: 50, lineHeight: 1.15, fontWeight: 600}}>Qual empresa você quer ver aqui?</div>
		</div>
		<Pos x={330} pesY={1235} largura={300}>
			<Personagem tipo={tipo} expr="feliz" bracoAlto largura={300} {...cores} />
		</Pos>
		<svg width={170} height={210} viewBox="0 0 100 124" style={{position: "absolute", left: 600, top: 880}}>
			<path d="M14 8 L86 8 L86 116 L50 88 L14 116 Z" fill="#fff" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		</svg>
		<svg width={200} height={190} viewBox="0 0 120 114" style={{position: "absolute", left: 770, top: 900}}>
			<path d="M12 10 L108 10 Q114 10 114 16 L114 68 Q114 74 108 74 L56 74 L28 102 L32 74 L12 74 Q6 74 6 68 L6 16 Q6 10 12 10 Z" fill="#fff" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
			<circle cx={36} cy={42} r={7} fill={COR.navy} />
			<circle cx={60} cy={42} r={7} fill={COR.navy} />
			<circle cx={84} cy={42} r={7} fill={COR.navy} />
		</svg>
		<Marca />
	</Palco>
);

// CTA da Parte 1 no TikTok: manda para a Parte 2 (no lugar do "comenta que eu te conto no direct").
export const CtaParte2: React.FC<PersProps & {tipo?: "fabricante" | "cliente"; titulo?: string; sub?: string; seta?: boolean}> = ({tipo = "cliente", titulo = "Parte 2!", sub = "a resposta e a história completa", seta = true, ...cores}) => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 80,
				top: 420,
				width: 860,
				boxSizing: "border-box",
				background: COR.amarelo,
				border: `8px solid ${COR.navy}`,
				borderRadius: 60,
				padding: "26px 30px",
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				color: COR.navy,
				textTransform: "uppercase",
			}}
		>
			<div style={{fontSize: 128, lineHeight: 1.08}}>{titulo}</div>
			<div style={{fontSize: 44, lineHeight: 1.15, fontWeight: 600}}>{sub}</div>
		</div>
		<Pos x={330} pesY={1235} largura={330}>
			<Personagem tipo={tipo} expr="feliz" bracoAlto largura={330} {...cores} />
		</Pos>
		{seta && (
			<svg width={260} height={200} viewBox="0 0 130 100" style={{position: "absolute", left: 640, top: 960}}>
				<path d="M10 50 L84 50 M60 18 L100 50 L60 82" fill="none" stroke={COR.navy} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		)}
		<Marca />
	</Palco>
);

// Troca o CTA do Instagram (direct) pelo CTA da Parte 2, para a versão TikTok da Parte 1.
export const comCtaParte2 = (quadros: Quadro[], pers: PersProps & {tipo?: "fabricante" | "cliente"} = {}): Quadro[] =>
	quadros.flatMap((q) =>
		q.titulo === "CTA"
			? [
					{...q, texto: "Comenta qual empresa você acha que é.", Cena: () => <CtaParte2 {...pers} titulo="Comenta aí!" sub="qual empresa você acha que é?" seta={false} />},
					{...q, titulo: "CTA2", texto: "A resposta está na Parte 2.", Cena: () => <CtaParte2 {...pers} />},
				]
			: [q],
	);

// CTA com 3 opções (regra de 11/12/2026): a empresa certa + 2 parecidas, em cartões A, B e C. Vale para o Instagram e para a Parte 1 do TikTok.
// modo "direct": "Comenta A, B ou C que eu te conto a resposta no direct." | modo "parte2": só "Comenta A, B ou C." (a cena seguinte, CtaParte2, manda para a Parte 2).
export const CtaOpcoes: React.FC<{opcoes: [string, string, string]; modo?: "direct" | "parte2"}> = ({opcoes, modo = "direct"}) => {
	const video = useContext(ModoVideo);
	const frame = useCurrentFrame();
	const cores = [COR.amarelo, "#F4A6B8", COR.turquesa];
	const letras = ["A", "B", "C"];
	return (
		<Palco fundo="#FFE9C7">
			<Bg>
				{Array.from({length: 14}).map((_, i) => {
					const a = (i / 14) * Math.PI * 2;
					return <path key={i} d={`M 540 900 L ${540 + Math.cos(a) * 1300} ${900 + Math.sin(a) * 1300} L ${540 + Math.cos(a + 0.13) * 1300} ${900 + Math.sin(a + 0.13) * 1300} Z`} fill="#FFD9A0" opacity={0.5} />;
				})}
			</Bg>
			<div
				style={{
					position: "absolute",
					left: 0,
					right: 0,
					top: 420,
					textAlign: "center",
					fontFamily: FONTE,
					fontWeight: 700,
					fontSize: 170,
					lineHeight: 1,
					color: COR.amarelo,
					WebkitTextStroke: `16px ${COR.navy}`,
					paintOrder: "stroke fill",
					textShadow: `0 10px 0 ${COR.navy}`,
					textTransform: "uppercase",
				}}
			>
				Qual é?
			</div>
			{opcoes.map((nome, i) => {
				const t = video ? Math.min(1, Math.max(0, (frame - 4 - i * 7) / 8)) : 1;
				return (
					<div
						key={i}
						style={{
							position: "absolute",
							left: 80,
							top: 640 + i * 212,
							width: 860,
							height: 184,
							boxSizing: "border-box",
							background: cores[i],
							border: `8px solid ${COR.navy}`,
							borderRadius: 44,
							display: "flex",
							alignItems: "center",
							gap: 30,
							padding: "0 34px",
							opacity: t,
							transform: `translateX(${(1 - t) * 120}px) scale(${0.9 + 0.1 * t})`,
							boxShadow: `0 10px 0 ${COR.navy}`,
						}}
					>
						<div
							style={{
								flex: "0 0 auto",
								width: 124,
								height: 124,
								borderRadius: 62,
								background: COR.navy,
								color: "#fff",
								fontFamily: FONTE,
								fontWeight: 700,
								fontSize: 100,
								lineHeight: "124px",
								textAlign: "center",
							}}
						>
							{letras[i]}
						</div>
						<div style={{fontFamily: FONTE, fontWeight: 700, color: COR.navy, textTransform: "uppercase", fontSize: nome.length > 13 ? 68 : 88, lineHeight: 1.05, letterSpacing: 1}}>{nome}</div>
					</div>
				);
			})}
			<div
				style={{
					position: "absolute",
					left: 80,
					top: 1290,
					width: 860,
					boxSizing: "border-box",
					background: COR.navy,
					borderRadius: 40,
					padding: "18px 24px",
					textAlign: "center",
					fontFamily: FONTE,
					fontWeight: 700,
					color: "#fff",
					textTransform: "uppercase",
				}}
			>
				<div style={{fontSize: 76, lineHeight: 1.1, color: COR.amarelo}}>Comenta A, B ou C</div>
				{modo === "direct" && <div style={{fontSize: 40, lineHeight: 1.2, fontWeight: 600}}>que eu te conto a resposta no direct</div>}
			</div>
			<Marca />
		</Palco>
	);
};

// Troca o CTA da Parte 1 pelo CTA com 3 opções. modo "direct" (Instagram): 1 cena. modo "parte2" (TikTok): opções + cena "Parte 2!".
export const comCtaOpcoes = (quadros: Quadro[], opcoes: [string, string, string], modo: "direct" | "parte2" = "direct", pers: PersProps & {tipo?: "fabricante" | "cliente"} = {}): Quadro[] =>
	quadros.flatMap((q) =>
		q.titulo === "CTA"
			? modo === "direct"
				? [{...q, texto: "Comenta A, B ou C que eu te conto a resposta no direct.", Cena: () => <CtaOpcoes opcoes={opcoes} modo="direct" />}]
				: [
						{...q, texto: "Comenta A, B ou C.", Cena: () => <CtaOpcoes opcoes={opcoes} modo="parte2" />},
						{...q, titulo: "CTA2", texto: "A resposta está na Parte 2.", Cena: () => <CtaParte2 {...pers} />},
					]
			: [q],
	);

// Card final do Anônima.
export const CardAnonima: React.FC = () => (
	<Palco fundo={COR.navy}>
		<div
			style={{
				position: "absolute",
				left: 80,
				right: 140,
				top: 0,
				bottom: 0,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				textAlign: "center",
				fontFamily: FONTE,
				textTransform: "uppercase",
			}}
		>
			<IconeBalao size={230} redondo />
			<div style={{width: 160, height: 10, background: COR.amarelo, margin: "50px 0"}} />
			<div style={{fontSize: 150, fontWeight: 700, color: COR.branco, lineHeight: 1.1, letterSpacing: 4}}>Chuta a</div>
			<div style={{fontSize: 150, fontWeight: 700, color: COR.amarelo, lineHeight: 1.1, letterSpacing: 4}}>Empresa</div>
			<div style={{fontSize: 76, fontWeight: 300, color: COR.branco, marginTop: 56, letterSpacing: 4}}>Você sabe qual é?</div>
		</div>
	</Palco>
);

// Card final do Original: nome da empresa + Chuta a Empresa.
export const CardOriginal: React.FC<{nome: string; fonte?: number}> = ({nome, fonte = 220}) => (
	<Palco fundo={COR.navy}>
		<div
			style={{
				position: "absolute",
				left: 80,
				right: 140,
				top: 0,
				bottom: 0,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				textAlign: "center",
				fontFamily: FONTE,
				textTransform: "uppercase",
			}}
		>
			<div style={{fontSize: fonte, fontWeight: 700, color: COR.amarelo, lineHeight: 1, letterSpacing: 8}}>{nome}</div>
			<div style={{width: 160, height: 10, background: COR.branco, margin: "56px 0"}} />
			<IconeBalao size={190} redondo />
			<div style={{fontSize: 110, fontWeight: 700, color: COR.branco, lineHeight: 1.1, letterSpacing: 4, marginTop: 40}}>Chuta a Empresa</div>
		</div>
	</Palco>
);
