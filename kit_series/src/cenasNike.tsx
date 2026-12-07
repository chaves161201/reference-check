import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {IconeBalao} from "./Logo";
import {LegendaCtx, LegendaTexto} from "./modo";
import {Balao, Balcao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import type {Quadro} from "./Storyboard";

// Original | Nike (história 95): um quadro por frase do roteiro aprovado.

const SOLADO = "#F2B705";

// Bill Bowerman: treinador de Oregon (verde e amarelo), cabelo grisalho.
const BOWERMAN = {camisaCor: "#2E6B4F", cabeloCor: "#9A9AA8", peleCor: "#F2C6A0"} as const;
const ESPOSA = {camisaCor: "#E27D9A", cabeloCor: "#6B3F2A", peleCor: "#F2C6A0"} as const;

const Bowerman: React.FC<{
	x: number;
	pesY: number;
	largura: number;
	expr?: "neutro" | "feliz" | "triste" | "pensando" | "surpreso";
	bracoAlto?: boolean;
	espelhar?: boolean;
}> = ({x, pesY, largura, expr = "neutro", bracoAlto, espelhar}) => (
	<Pos x={x} pesY={pesY} largura={largura}>
		<Personagem tipo="cliente" expr={expr} bracoAlto={bracoAlto} espelhar={espelhar} largura={largura} {...BOWERMAN} />
	</Pos>
);

// ---------- objetos ----------

export const Tenis: React.FC<{w: number; waffle?: boolean; pesado?: boolean; cor?: string}> = ({
	w,
	waffle = false,
	pesado = false,
	cor = "#fff",
}) => (
	<svg width={w} height={(w * 270) / 400} viewBox="0 0 400 270" style={{overflow: "visible"}}>
		<path
			d="M44 188 L44 96 Q44 72 68 72 L128 72 Q146 112 196 122 L286 134 Q386 146 392 188 Z"
			fill={cor}
			stroke={COR.navy}
			strokeWidth={7}
			strokeLinejoin="round"
		/>
		<path d="M44 150 L392 170 L392 188 L44 188 Z" fill={COR.coral} opacity={0.9} />
		{[0, 1, 2].map((i) => (
			<line key={i} x1={150 + i * 38} y1={98 + i * 8} x2={162 + i * 38} y2={124 + i * 8} stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
		))}
		<rect
			x={30}
			y={184}
			width={372}
			height={pesado ? 62 : 38}
			rx={16}
			fill={pesado ? "#7C7C8C" : waffle ? SOLADO : "#fff"}
			stroke={COR.navy}
			strokeWidth={7}
		/>
		{pesado &&
			[0, 1, 2, 3].map((i) => <circle key={i} cx={90 + i * 80} cy={215} r={9} fill="#4D4D5C" stroke={COR.navy} strokeWidth={3} />)}
		{waffle &&
			Array.from({length: 10}).map((_, i) => (
				<rect key={i} x={46 + i * 35} y={220} width={26} height={20} rx={4} fill={SOLADO} stroke={COR.navy} strokeWidth={5} />
			))}
	</svg>
);

const WaffleComida: React.FC<{s: number}> = ({s}) => (
	<svg width={s} height={s} viewBox="0 0 300 300" style={{overflow: "visible"}}>
		<circle cx={150} cy={150} r={140} fill="#fff" stroke={COR.navy} strokeWidth={8} />
		<circle cx={150} cy={150} r={108} fill="#EEF0F8" />
		<rect x={70} y={70} width={160} height={160} rx={24} fill="#E8B04A" stroke={COR.navy} strokeWidth={7} />
		{[1, 2, 3].map((k) => (
			<g key={k}>
				<line x1={70 + k * 40} y1={78} x2={70 + k * 40} y2={222} stroke="#B57A1E" strokeWidth={8} />
				<line x1={78} y1={70 + k * 40} x2={222} y2={70 + k * 40} stroke="#B57A1E" strokeWidth={8} />
			</g>
		))}
		<rect x={122} y={124} width={56} height={44} rx={8} fill="#FFE9A0" stroke={COR.navy} strokeWidth={4} />
	</svg>
);

export const Aparelho: React.FC<{w: number; aberto?: boolean; material?: boolean}> = ({w, aberto = false, material = false}) => {
	const grade = (y0: number, y1: number) =>
		[0, 1, 2, 3, 4, 5, 6].map((c) => (
			<line key={c} x1={40 + (320 * c) / 6} y1={y0} x2={10 + (380 * c) / 6} y2={y1} stroke="#7A7A90" strokeWidth={5} />
		));
	return (
		<svg width={w} height={(w * 300) / 400} viewBox="0 0 400 300" style={{overflow: "visible"}}>
			{aberto ? (
				<g>
					<polygon points="70,10 330,10 360,86 40,86" fill="#B8B8CC" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
					{[1, 2, 3, 4, 5].map((c) => (
						<line key={c} x1={70 + (260 * c) / 6} y1={14} x2={40 + (320 * c) / 6} y2={82} stroke="#8E8EA3" strokeWidth={5} />
					))}
					<polygon points="40,150 360,150 390,232 10,232" fill="#8E8EA3" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
					{grade(150, 232)}
					{[1, 2, 3].map((r) => {
						const y = 150 + (82 * r) / 4;
						const d = (30 * (y - 150)) / 82;
						return <line key={r} x1={40 - d} y1={y} x2={360 + d} y2={y} stroke="#7A7A90" strokeWidth={5} />;
					})}
					<rect x={10} y={232} width={380} height={56} rx={22} fill="#9A9AAE" stroke={COR.navy} strokeWidth={8} />
					{material && (
						<path
							d="M95 175 Q120 150 175 160 Q240 150 290 172 Q330 195 285 215 Q230 232 160 222 Q90 215 95 175 Z"
							fill="#F6F0DC"
							stroke={COR.navy}
							strokeWidth={6}
						/>
					)}
				</g>
			) : (
				<g>
					<rect x={30} y={170} width={340} height={104} rx={30} fill="#9A9AAE" stroke={COR.navy} strokeWidth={8} />
					<rect x={40} y={92} width={320} height={96} rx={34} fill="#B8B8CC" stroke={COR.navy} strokeWidth={8} />
					{[100, 160, 220, 280].map((x) => (
						<line key={x} x1={x} y1={106} x2={x} y2={176} stroke="#8E8EA3" strokeWidth={5} />
					))}
					{[128, 156].map((y) => (
						<line key={y} x1={54} y1={y} x2={346} y2={y} stroke="#8E8EA3" strokeWidth={5} />
					))}
					<rect x={340} y={118} width={50} height={26} rx={13} fill={COR.coral} stroke={COR.navy} strokeWidth={6} />
					<circle cx={80} cy={226} r={12} fill={COR.amarelo} stroke={COR.navy} strokeWidth={4} />
				</g>
			)}
		</svg>
	);
};

const Fumaca: React.FC<{x: number; y: number}> = ({x, y}) => (
	<svg width={220} height={300} viewBox="0 0 220 300" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		{[0, 1, 2].map((i) => (
			<path
				key={i}
				d={`M${50 + i * 55} 290 Q${20 + i * 55} 230 ${55 + i * 55} 180 Q${90 + i * 55} 130 ${50 + i * 55} 70`}
				fill="none"
				stroke="#6E6E80"
				strokeWidth={18}
				strokeLinecap="round"
				opacity={0.55}
			/>
		))}
	</svg>
);

const Lampada: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<svg width={s} height={s * 1.3} viewBox="0 0 120 156" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		{[-50, -25, 0, 25, 50].map((a) => (
			<line
				key={a}
				x1={60 + Math.sin((a * Math.PI) / 90) * 62}
				y1={58 - Math.cos((a * Math.PI) / 90) * 62}
				x2={60 + Math.sin((a * Math.PI) / 90) * 92}
				y2={58 - Math.cos((a * Math.PI) / 90) * 92}
				stroke={COR.navy}
				strokeWidth={7}
				strokeLinecap="round"
			/>
		))}
		<circle cx={60} cy={62} r={44} fill={COR.amarelo} stroke={COR.navy} strokeWidth={7} />
		<rect x={42} y={102} width={36} height={30} rx={8} fill="#B8B8CC" stroke={COR.navy} strokeWidth={6} />
		<rect x={48} y={134} width={24} height={14} rx={6} fill="#8E8EA3" stroke={COR.navy} strokeWidth={5} />
	</svg>
);

const Taca: React.FC<{w: number}> = ({w}) => (
	<svg width={w} height={(w * 240) / 200} viewBox="0 0 200 240" style={{overflow: "visible"}}>
		<path d="M40 30 L160 30 L152 110 Q140 150 100 156 Q60 150 48 110 Z" fill="#F2B705" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<path d="M40 44 Q0 44 8 84 Q16 112 52 114" fill="none" stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
		<path d="M160 44 Q200 44 192 84 Q184 112 148 114" fill="none" stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
		<rect x={88} y={154} width={24} height={36} fill="#D69E00" stroke={COR.navy} strokeWidth={6} />
		<rect x={56} y={188} width={88} height={30} rx={8} fill="#2B2D5B" stroke={COR.navy} strokeWidth={6} />
		<path d="M70 52 L70 100" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
	</svg>
);

const Cartao: React.FC<{x: number; y: number; w: number; topo: string; num: string; base: string}> = ({x, y, w, topo, num, base}) => (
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
		<div style={{fontSize: 130, lineHeight: 1.1}}>{num}</div>
		<div style={{background: COR.navy, color: "#fff", fontSize: 40, padding: "4px 0", letterSpacing: 4}}>{base}</div>
	</div>
);

const Etiqueta: React.FC<{x: number; y: number; texto: string; cor?: string; rot?: number; fonte?: number}> = ({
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

// ---------- fundos ----------

const FundoCozinha: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#FFE9C7" />
		{Array.from({length: 9}).map((_, i) => (
			<rect key={i} x={i * 120 + 30} y={240} width={60} height={560} fill="#FFD6C9" opacity={0.55} />
		))}
		{/* faixa de azulejo */}
		<rect x={0} y={640} width={W} height={180} fill="#CDEFEA" />
		{Array.from({length: 10}).map((_, i) => (
			<line key={i} x1={i * 120} y1={640} x2={i * 120} y2={820} stroke="#A9DDD6" strokeWidth={5} />
		))}
		<line x1={0} y1={730} x2={W} y2={730} stroke="#A9DDD6" strokeWidth={5} />
		{/* janela */}
		<rect x={760} y={330} width={220} height={250} rx={14} fill="#BFE6F2" stroke={COR.navy} strokeWidth={8} />
		<line x1={870} y1={330} x2={870} y2={580} stroke={COR.navy} strokeWidth={8} />
		<line x1={760} y1={455} x2={980} y2={455} stroke={COR.navy} strokeWidth={8} />
		<rect x={0} y={860} width={W} height={H - 860} fill="#C9885A" />
		{Array.from({length: 6}).map((_, i) => (
			<rect key={i} x={0} y={940 + i * 110} width={W} height={4} fill="#B67748" />
		))}
	</svg>
);

const FundoPista: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#D9F0FF" />
		{/* arquibancada */}
		<rect x={0} y={330} width={W} height={430} fill="#8FB4D9" />
		{Array.from({length: 5}).map((_, r) =>
			Array.from({length: 14}).map((__, c) => (
				<circle
					key={`${r}-${c}`}
					cx={30 + c * 78 + (r % 2) * 30}
					cy={380 + r * 70}
					r={20}
					fill={["#E8553D", "#FFE135", "#fff", "#2E8B57", "#F7A8C4"][(r + c) % 5]}
					opacity={0.85}
				/>
			)),
		)}
		<rect x={0} y={760} width={W} height={40} fill="#6C94BE" />
		<rect x={0} y={800} width={W} height={100} fill="#7BC47F" />
		<rect x={0} y={900} width={W} height={H - 900} fill="#D9694F" />
		{[1000, 1130, 1260, 1390, 1520].map((y) => (
			<rect key={y} x={0} y={y} width={W} height={7} fill="#fff" opacity={0.9} />
		))}
	</svg>
);

// ---------- quadros ----------

const CenaGanchoNike: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
			<circle cx={540} cy={900} r={340} fill="#FFF0B8" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 60,
				right: 60,
				top: 405,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 230,
				lineHeight: 1,
				letterSpacing: 10,
				textTransform: "uppercase",
				color: COR.amarelo,
				WebkitTextStroke: `20px ${COR.navy}`,
				paintOrder: "stroke fill",
				textShadow: `0 10px 0 ${COR.navy}`,
			}}
		>
			Nike
		</div>
		<div style={{position: "absolute", left: 250, top: 820}}>
			<Aparelho w={580} />
		</div>
		<div style={{position: "absolute", left: 300, top: 655}}>
			<Tenis w={480} waffle />
		</div>
		<Estrela x={110} y={640} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaProblema: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<FundoPista />
		<Bowerman x={310} pesY={1235} largura={430} expr="triste" />
		<div style={{position: "absolute", left: 500, top: 860, transform: "rotate(-8deg)"}}>
			<Tenis w={440} pesado cor="#E9E9F0" />
		</div>
		<Balao x={520} y={470} w={400}>
			Pesado demais!
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Lupa: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
	<div
		style={{
			position: "absolute",
			left: x - r,
			top: y - r,
			width: r * 2,
			height: r * 2,
			borderRadius: "50%",
			background: "#fff",
			border: `8px solid ${COR.navy}`,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			boxShadow: "0 10px 18px rgba(0,0,0,0.25)",
		}}
	>
		<WaffleComida s={r * 1.75} />
	</div>
);

const CenaCafe: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoCozinha />
		<Bowerman x={280} pesY={980} largura={440} expr="surpreso" />
		<Pos x={820} pesY={980} largura={400}>
			<Personagem tipo="cliente" expr="feliz" espelhar largura={400} {...ESPOSA} />
		</Pos>
		<Balcao />
		<Lupa x={540} y={600} r={150} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaTextura: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={880} r={460} fill="#FFD9A0" />
		</Bg>
		<div style={{position: "absolute", left: 240, top: 500}}>
			<svg width={600} height={600} viewBox="0 0 300 300" style={{overflow: "visible"}}>
				<rect x={30} y={30} width={240} height={240} rx={34} fill="#E8B04A" stroke={COR.navy} strokeWidth={7} />
				{[1, 2, 3].map((k) => (
					<g key={k}>
						<line x1={30 + k * 60} y1={38} x2={30 + k * 60} y2={262} stroke="#B57A1E" strokeWidth={9} />
						<line x1={38} y1={30 + k * 60} x2={262} y2={30 + k * 60} stroke="#B57A1E" strokeWidth={9} />
					</g>
				))}
			</svg>
		</div>
		<Etiqueta x={110} y={430} texto="Grossa nas bordas" cor={COR.amarelo} rot={-3} fonte={52} />
		<Etiqueta x={350} y={1120} texto="Fina no meio" cor="#fff" rot={2} fonte={52} />
		<Bg>
			<path d="M250 495 L330 580" stroke={COR.navy} strokeWidth={8} strokeLinecap="round" fill="none" />
			<path d="M330 580 L305 580 M330 580 L330 555" stroke={COR.navy} strokeWidth={8} strokeLinecap="round" fill="none" />
			<path d="M540 1110 L540 880" stroke={COR.navy} strokeWidth={8} strokeLinecap="round" fill="none" />
			<path d="M540 880 L518 905 M540 880 L562 905" stroke={COR.navy} strokeWidth={8} strokeLinecap="round" fill="none" />
		</Bg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaMaluco: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoCozinha />
		<Bowerman x={540} pesY={980} largura={470} expr="surpreso" bracoAlto />
		<Balcao />
		<Lampada x={680} y={380} s={160} />
		<div style={{position: "absolute", left: 70, top: 700}}>
			<Aparelho w={400} />
		</div>
		<Estrela x={120} y={470} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaUntar: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoCozinha />
		<Bowerman x={230} pesY={980} largura={430} expr="surpreso" />
		<Balcao />
		<div style={{position: "absolute", left: 360, top: 600}}>
			<Aparelho w={600} aberto material />
		</div>
		<Fumaca x={400} y={340} />
		{/* garrafa de óleo riscada */}
		<svg width={190} height={260} viewBox="0 0 220 300" style={{position: "absolute", left: 740, top: 330, overflow: "visible"}}>
			<rect x={70} y={70} width={80} height={170} rx={22} fill={COR.amarelo} stroke={COR.navy} strokeWidth={7} />
			<rect x={92} y={30} width={36} height={44} rx={8} fill="#fff" stroke={COR.navy} strokeWidth={6} />
			<rect x={82} y={130} width={56} height={56} rx={8} fill="#fff" opacity={0.7} />
			<circle cx={110} cy={150} r={104} fill="none" stroke={COR.coral} strokeWidth={16} />
			<line x1={36} y1={76} x2={184} y2={224} stroke={COR.coral} strokeWidth={16} strokeLinecap="round" />
		</svg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSolado: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#BFE6F2" />
			<circle cx={540} cy={860} r={320} fill="#D9F0FF" />
		</Bg>
		{/* solado com relevo waffle */}
		<div style={{position: "absolute", left: 250, top: 500, transform: "rotate(-10deg)"}}>
			<svg width={560} height={720} viewBox="0 0 280 360" style={{overflow: "visible"}}>
				<path
					d="M60 20 Q140 -10 220 20 Q260 40 250 110 Q244 170 224 230 Q212 290 190 330 Q150 366 100 340 Q50 310 50 240 Q50 170 36 110 Q30 50 60 20 Z"
					fill={SOLADO}
					stroke={COR.navy}
					strokeWidth={7}
				/>
				{Array.from({length: 6}).map((_, r) =>
					Array.from({length: 4}).map((__, c) => (
						<rect key={`${r}-${c}`} x={72 + c * 42} y={50 + r * 48} width={30} height={34} rx={6} fill="#D69E00" stroke={COR.navy} strokeWidth={4} />
					)),
				)}
			</svg>
		</div>
		<Etiqueta x={90} y={480} texto="Leve" cor="#fff" rot={-4} />
		<Etiqueta x={560} y={440} texto="Resistente" cor={COR.amarelo} rot={3} fonte={50} />
		<Etiqueta x={560} y={1060} texto="Mais tração" cor="#fff" rot={-3} fonte={50} />
		<Estrela x={900} y={800} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaTitulo: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<FundoPista />
		<Cartao x={90} y={440} w={290} topo="EM" num="1971" base="OREGON" />
		<div style={{position: "absolute", left: 640, top: 420}}>
			<Taca w={280} />
		</div>
		{[
			{x: 220, l: 340, e: false, cam: "#2E8B57", pele: "#B97A56", cab: "#2B1B17"},
			{x: 520, l: 380, e: true, cam: "#2E6B4F", pele: "#F2C6A0", cab: "#6B3F2A"},
			{x: 800, l: 340, e: false, cam: "#2E8B57", pele: "#8A5A3C", cab: "#1E1410"},
		].map((a, i) => (
			<Pos key={i} x={a.x} pesY={1235} largura={a.l}>
				<Personagem tipo="cliente" expr="feliz" bracoAlto espelhar={a.e} largura={a.l} camisaCor={a.cam} peleCor={a.pele} cabeloCor={a.cab} />
			</Pos>
		))}
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaWaffleTrainer: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={840} r={470} fill="#D9F0FF" />
			<Piso y={1210} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<div style={{position: "absolute", left: 170, top: 620, transform: "rotate(-7deg)"}}>
			<Tenis w={760} waffle />
		</div>
		<Etiqueta x={210} y={1010} texto="Waffle Trainer" cor={COR.amarelo} rot={-3} fonte={76} />
		<div
			style={{
				position: "absolute",
				left: 640,
				top: 410,
				width: 250,
				height: 250,
				borderRadius: "50%",
				background: COR.coral,
				border: `8px solid ${COR.navy}`,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				color: "#fff",
				textAlign: "center",
				textTransform: "uppercase",
				transform: "rotate(8deg)",
			}}
		>
			<div style={{fontSize: 74, lineHeight: 1}}>1º</div>
			<div style={{fontSize: 40, lineHeight: 1.05}}>grande</div>
			<div style={{fontSize: 40, lineHeight: 1.05}}>sucesso</div>
		</div>
		<Estrela x={110} y={520} s={90} />
		<Estrela x={930} y={880} s={60} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFecho: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoCozinha />
		<Bowerman x={290} pesY={980} largura={440} expr="feliz" />
		<Pos x={800} pesY={980} largura={410}>
			<Personagem tipo="cliente" expr="neutro" espelhar largura={410} {...ESPOSA} />
		</Pos>
		<Balcao />
		<div style={{position: "absolute", left: 300, top: 530}}>
			<Aparelho w={480} />
		</div>
		<Estrela x={900} y={440} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

// CTA: salvar e comentar
const CenaCtaNike: React.FC = () => (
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
		<Bowerman x={330} pesY={1235} largura={350} expr="feliz" bracoAlto />
		{/* ícone de salvar */}
		<svg width={170} height={210} viewBox="0 0 100 124" style={{position: "absolute", left: 600, top: 880}}>
			<path d="M14 8 L86 8 L86 116 L50 88 L14 116 Z" fill="#fff" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		</svg>
		{/* ícone de comentário */}
		<svg width={200} height={190} viewBox="0 0 120 114" style={{position: "absolute", left: 770, top: 900}}>
			<path d="M12 10 L108 10 Q114 10 114 16 L114 68 Q114 74 108 74 L56 74 L28 102 L32 74 L12 74 Q6 74 6 68 L6 16 Q6 10 12 10 Z" fill="#fff" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
			<circle cx={36} cy={42} r={7} fill={COR.navy} />
			<circle cx={60} cy={42} r={7} fill={COR.navy} />
			<circle cx={84} cy={42} r={7} fill={COR.navy} />
		</svg>
		<Marca />
	</Palco>
);

// Card final do Original: nome da empresa + Chuta a Empresa
const CenaCardNike: React.FC = () => (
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
			<div style={{fontSize: 260, fontWeight: 700, color: COR.amarelo, lineHeight: 1, letterSpacing: 8}}>Nike</div>
			<div style={{width: 160, height: 10, background: COR.branco, margin: "56px 0"}} />
			<IconeBalao size={190} redondo />
			<div style={{fontSize: 110, fontWeight: 700, color: COR.branco, lineHeight: 1.1, letterSpacing: 4, marginTop: 40}}>
				Chuta a Empresa
			</div>
		</div>
	</Palco>
);

const com = (t: LegendaTexto, Cena: React.FC): React.FC => {
	const C: React.FC = () => (
		<LegendaCtx.Provider value={t}>
			<Cena />
		</LegendaCtx.Provider>
	);
	return C;
};

export const QUADROS_NIKE: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Você vai se surpreender como a Nike criou o solado do tênis num aparelho de waffle.", Cena: com({antes: "Você vai se surpreender como a ", destaque: "Nike"}, CenaGanchoNike)},
	{n: 2, tempo: "6,1 s", titulo: "O problema", texto: "Bill Bowerman, treinador de atletismo da Universidade de Oregon, achava os calçados da época pesados demais.", Cena: com({antes: "Os calçados eram ", destaque: "pesados demais"}, CenaProblema)},
	{n: 3, tempo: "11,6 s", titulo: "O café da manhã", texto: "Numa manhã, durante o café com a família, os olhos dele pararam num waffle no prato da esposa.", Cena: com({antes: "Os olhos dele pararam num ", destaque: "waffle"}, CenaCafe)},
	{n: 4, tempo: "17,9 s", titulo: "A textura", texto: "A textura era interessante: grossa nas bordas, fina no meio, larga e leve.", Cena: com({antes: "Grossa nas bordas, ", destaque: "fina no meio"}, CenaTextura)},
	{n: 5, tempo: "22,4 s", titulo: "A ideia", texto: "Ele fez algo maluco.", Cena: com({antes: "Ele fez algo ", destaque: "maluco"}, CenaMaluco)},
	{n: 6, tempo: "23,8 s", titulo: "Esqueceu de untar", texto: "Despejou o material do solado no aparelho de waffle da esposa, mas esqueceu de untar, e o aparelho grudou e estragou.", Cena: com({antes: "Esqueceu de ", destaque: "untar", depois: ", e o aparelho estragou"}, CenaUntar)},
	{n: 7, tempo: "31 s", titulo: "O solado", texto: "Mas o que saiu da máquina era exatamente o solado que ele procurava: leve, resistente e com relevos para dar mais tração.", Cena: com({antes: "Leve, resistente e com ", destaque: "mais tração"}, CenaSolado)},
	{n: 8, tempo: "38,7 s", titulo: "1971", texto: "Mesmo assim, ele continuou testando, e em 1971 atletas de Oregon usaram os primeiros pares e ganharam o título nacional.", Cena: com({antes: "Em ", destaque: "1971", depois: ", atletas de Oregon ganharam o título"}, CenaTitulo)},
	{n: 9, tempo: "45,6 s", titulo: "Waffle Trainer", texto: "Esse solado virou o Waffle Trainer, o primeiro grande sucesso da Nike.", Cena: com({antes: "O ", destaque: "Waffle Trainer", depois: ": primeiro grande sucesso"}, CenaWaffleTrainer)},
	{n: 10, tempo: "49,8 s", titulo: "O fecho", texto: "E tudo isso começou no aparelho de waffle da esposa dele.", Cena: com({antes: "Tudo começou num aparelho de ", destaque: "waffle"}, CenaFecho)},
	{n: 11, tempo: "53,6 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui? (aparece em destaque na tela)", Cena: CenaCtaNike},
	{n: 12, tempo: "57,5 s", titulo: "Card final", texto: "Nike, Chuta a Empresa (4,5 s)", Cena: CenaCardNike},
];
