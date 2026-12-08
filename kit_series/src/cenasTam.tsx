import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {IconeBalao} from "./Logo";
import {LegendaCtx, LegendaTexto} from "./modo";
import {Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import type {Quadro} from "./Storyboard";

// Original | TAM (história 121): um quadro por frase do roteiro. Tom sóbrio, sem imagem gráfica.

const FALCO = {camisaCor: "#3B6EA5", cabeloCor: "#2B1B17", peleCor: "#F2C6A0"} as const;
const PESSOA2 = {camisaCor: "#7FD1C7", cabeloCor: "#6B3F2A", peleCor: "#E8B891"} as const;
const PESSOA3 = {camisaCor: "#E27D9A", cabeloCor: "#9A9AA8", peleCor: "#F2C6A0"} as const;
const PESSOA4 = {camisaCor: "#FFE135", cabeloCor: "#2B1B17", peleCor: "#C98F66"} as const;

const Falco: React.FC<{x: number; pesY: number; largura: number; expr?: "neutro" | "feliz" | "triste" | "pensando" | "surpreso"; bracoAlto?: boolean}> = ({
	x,
	pesY,
	largura,
	expr = "neutro",
	bracoAlto,
}) => (
	<Pos x={x} pesY={pesY} largura={largura}>
		<Personagem tipo="cliente" expr={expr} bracoAlto={bracoAlto} largura={largura} {...FALCO} />
	</Pos>
);

const Gente: React.FC<{x: number; pesY: number; largura: number; cores: {camisaCor: string; cabeloCor: string; peleCor: string}; espelhar?: boolean; expr?: "neutro" | "feliz" | "triste" | "pensando" | "surpreso"}> = ({
	x,
	pesY,
	largura,
	cores,
	espelhar,
	expr = "neutro",
}) => (
	<Pos x={x} pesY={pesY} largura={largura}>
		<Personagem tipo="cliente" expr={expr} espelhar={espelhar} largura={largura} {...cores} />
	</Pos>
);

// ---------- objetos ----------

const Aviao: React.FC<{w: number}> = ({w}) => (
	<svg width={w} height={(w * 160) / 420} viewBox="0 0 420 160" style={{overflow: "visible"}}>
		<path d="M40 70 L110 20 L140 20 L120 66 Z" fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		<path d="M30 78 Q30 54 70 54 L330 54 Q400 60 410 86 Q400 112 330 116 L70 116 Q30 116 30 78 Z" fill="#fff" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		<path d="M30 92 L410 92 L410 98 Q400 112 330 116 L70 116 Q30 116 30 98 Z" fill={COR.coral} />
		{[100, 140, 180, 220, 260, 300].map((x) => (
			<rect key={x} x={x} y={66} width={20} height={18} rx={6} fill="#BFE6F2" stroke={COR.navy} strokeWidth={4} />
		))}
		<path d="M170 100 L250 150 L300 150 L270 100 Z" fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		<path d="M330 54 L350 40 L372 40 L360 56" fill="#8E8EA3" stroke={COR.navy} strokeWidth={5} strokeLinejoin="round" />
	</svg>
);

const Etiqueta: React.FC<{x: number; y: number; texto: string; cor?: string; rot?: number; fonte?: number}> = ({x, y, texto, cor = "#fff", rot = 0, fonte = 56}) => (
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

const Poste: React.FC<{x: number; y: number; w: number; h: number; cor: string; janelas?: boolean; luz?: string}> = ({x, y, w, h, cor, janelas = true, luz = "#FFE98A"}) => (
	<g>
		<rect x={x} y={y} width={w} height={h} fill={cor} stroke={COR.navy} strokeWidth={7} />
		{janelas &&
			Array.from({length: Math.floor(h / 90)}).map((_, r) =>
				Array.from({length: Math.floor(w / 70)}).map((__, c) => (
					<rect key={`${r}-${c}`} x={x + 20 + c * 70} y={y + 24 + r * 90} width={36} height={52} rx={6} fill={luz} stroke={COR.navy} strokeWidth={4} />
				)),
			)}
	</g>
);

const Numerao: React.FC<{texto: string; y: number; cor?: string; fonte?: number}> = ({texto, y, cor = COR.amarelo, fonte = 230}) => (
	<div
		style={{
			position: "absolute",
			left: 60,
			right: 60,
			top: y,
			textAlign: "center",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: fonte,
			lineHeight: 1,
			letterSpacing: 8,
			textTransform: "uppercase",
			color: cor,
			WebkitTextStroke: `18px ${COR.navy}`,
			paintOrder: "stroke fill",
			textShadow: `0 10px 0 ${COR.navy}`,
		}}
	>
		{texto}
	</div>
);

const Cartao: React.FC<{x: number; y: number; w: number; topo: string; num: string; base: string; fonte: number; cor?: string}> = ({x, y, w, topo, num, base, fonte, cor = COR.coral}) => (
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
			textTransform: "uppercase",
		}}
	>
		<div style={{background: cor, color: "#fff", fontSize: 46, padding: "6px 0", letterSpacing: 6}}>{topo}</div>
		<div style={{fontSize: fonte, lineHeight: 1.25, padding: "14px 0"}}>{num}</div>
		<div style={{background: COR.navy, color: "#fff", fontSize: 40, padding: "4px 0", letterSpacing: 4}}>{base}</div>
	</div>
);

const Poltronas: React.FC<{x: number; y: number; cheias: number; total?: number}> = ({x, y, cheias, total = 10}) => (
	<svg width={900} height={300} viewBox="0 0 900 300" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		{Array.from({length: total}).map((_, i) => {
			const col = i % 5;
			const lin = Math.floor(i / 5);
			const cx = 80 + col * 175;
			const cy = 30 + lin * 140;
			const cheia = i < cheias;
			return (
				<g key={i}>
					<rect x={cx} y={cy} width={110} height={100} rx={24} fill={cheia ? COR.turquesa : "#E4E4EE"} stroke={COR.navy} strokeWidth={6} />
					<rect x={cx + 12} y={cy + 66} width={86} height={40} rx={14} fill={cheia ? "#5DB8AD" : "#CFCFDD"} stroke={COR.navy} strokeWidth={5} />
					{cheia && <circle cx={cx + 55} cy={cy + 34} r={20} fill="#F2C6A0" stroke={COR.navy} strokeWidth={5} />}
				</g>
			);
		})}
	</svg>
);

const Relogio: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<svg width={s} height={s} viewBox="0 0 200 200" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		<circle cx={100} cy={100} r={90} fill="#fff" stroke={COR.navy} strokeWidth={10} />
		{[0, 90, 180, 270].map((a) => (
			<line key={a} x1={100 + Math.sin((a * Math.PI) / 180) * 70} y1={100 - Math.cos((a * Math.PI) / 180) * 70} x2={100 + Math.sin((a * Math.PI) / 180) * 80} y2={100 - Math.cos((a * Math.PI) / 180) * 80} stroke={COR.navy} strokeWidth={8} />
		))}
		<line x1={100} y1={100} x2={100} y2={44} stroke={COR.navy} strokeWidth={9} strokeLinecap="round" />
		<line x1={100} y1={100} x2={140} y2={100} stroke={COR.coral} strokeWidth={9} strokeLinecap="round" />
		<circle cx={100} cy={100} r={9} fill={COR.navy} />
	</svg>
);

const Fone: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<svg width={s} height={s} viewBox="0 0 200 200" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		<circle cx={100} cy={100} r={90} fill={COR.amarelo} stroke={COR.navy} strokeWidth={10} />
		<path d="M50 112 Q50 44 100 44 Q150 44 150 112" fill="none" stroke={COR.navy} strokeWidth={12} strokeLinecap="round" />
		<rect x={38} y={100} width={28} height={52} rx={12} fill={COR.coral} stroke={COR.navy} strokeWidth={7} />
		<rect x={134} y={100} width={28} height={52} rx={12} fill={COR.coral} stroke={COR.navy} strokeWidth={7} />
		<path d="M148 150 Q140 166 108 166" fill="none" stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
		<circle cx={104} cy={166} r={9} fill={COR.navy} />
	</svg>
);

const Coracao: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
	<svg width={s} height={s} viewBox="0 0 100 100" style={{position: "absolute", left: x, top: y, overflow: "visible"}}>
		<path d="M50 88 Q8 56 14 30 Q22 8 50 30 Q78 8 86 30 Q92 56 50 88 Z" fill={COR.coral} stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
	</svg>
);

// ---------- quadros ----------

const CenaGanchoTam: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#BFE0F7" />
			<circle cx={540} cy={900} r={340} fill="#D9F0FF" />
		</Bg>
		<Numerao texto="TAM" y={405} fonte={260} />
		<div style={{position: "absolute", left: 150, top: 820, transform: "rotate(-6deg)"}}>
			<Aviao w={780} />
		</div>
		<Etiqueta x={200} y={1060} texto="Pior acidente da história" cor={COR.amarelo} rot={-2} fonte={56} />
		<Estrela x={120} y={640} s={80} />
		<Estrela x={900} y={600} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAcidente: React.FC = () => (
	<Palco fundo="#A9B8D6">
		<Bg>
			<rect width={W} height={H} fill="#A9B8D6" />
			<circle cx={820} cy={520} r={90} fill="#E8E1F2" opacity={0.8} />
			<Poste x={60} y={900} w={140} h={290} cor="#8E8EA3" luz="#C9C9DA" />
			<Poste x={230} y={820} w={140} h={370} cor="#9A9AAE" luz="#C9C9DA" />
			<Poste x={680} y={860} w={140} h={330} cor="#8E8EA3" luz="#C9C9DA" />
			<Poste x={850} y={940} w={140} h={250} cor="#9A9AAE" luz="#C9C9DA" />
			<rect x={470} y={760} width={50} height={430} fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} />
			<rect x={430} y={700} width={130} height={80} rx={14} fill="#BFE6F2" stroke={COR.navy} strokeWidth={7} />
			<Piso y={1190} cor="#6C7390" linha="#5B6280" />
		</Bg>
		<div style={{position: "absolute", left: 190, top: 480, transform: "rotate(14deg)"}}>
			<Aviao w={640} />
		</div>
		<Etiqueta x={140} y={410} texto="31 · 10 · 1996" cor="#fff" rot={-2} fonte={60} />
		<Etiqueta x={560} y={1040} texto="Congonhas" cor={COR.amarelo} rot={2} fonte={52} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaOcupacao: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={900} width={W} height={H - 900} fill="#C9885A" />
		</Bg>
		<Poltronas x={90} y={620} cheias={3} />
		<Numerao texto="-70%" y={400} cor={COR.coral} fonte={190} />
		<Etiqueta x={640} y={890} texto="Ocupação" cor="#fff" rot={-2} fonte={52} />
		<Falco x={240} pesY={1185} largura={290} expr="pensando" />
		<Etiqueta x={420} y={1090} texto="Luiz Eduardo Falco" cor={COR.amarelo} rot={2} fonte={46} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCarro: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<rect width={W} height={H} fill="#D9F0FF" />
			<Poste x={40} y={620} w={140} h={560} cor="#8FB4D9" />
			<Poste x={210} y={720} w={140} h={460} cor="#A5C6E6" />
			<Poste x={700} y={660} w={140} h={520} cor="#8FB4D9" />
			<Poste x={870} y={760} w={140} h={420} cor="#A5C6E6" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#4B5068" />
			{[40, 260, 480, 700, 920].map((x) => (
				<rect key={x} x={x} y={1120} width={120} height={14} fill="#fff" />
			))}
			<rect x={150} y={900} width={640} height={150} rx={50} fill={COR.coral} stroke={COR.navy} strokeWidth={8} />
			<path d="M250 900 Q290 790 380 790 L560 790 Q640 800 690 900 Z" fill="#BFE6F2" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
			<line x1={470} y1={794} x2={470} y2={898} stroke={COR.navy} strokeWidth={8} />
			<circle cx={290} cy={1050} r={56} fill="#2B2D5B" stroke={COR.navy} strokeWidth={8} />
			<circle cx={650} cy={1050} r={56} fill="#2B2D5B" stroke={COR.navy} strokeWidth={8} />
			<circle cx={290} cy={1050} r={22} fill="#B8B8CC" />
			<circle cx={650} cy={1050} r={22} fill="#B8B8CC" />
			<circle cx={390} cy={850} r={36} fill="#F2C6A0" stroke={COR.navy} strokeWidth={6} />
			<path d="M356 838 Q390 806 426 838" fill="#2B1B17" stroke={COR.navy} strokeWidth={5} />
		</Bg>
		<Numerao texto="5" y={400} fonte={300} />
		<Etiqueta x={300} y={700} texto="decisões" cor="#fff" rot={-2} fonte={64} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaVoosSac: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<rect width={W} height={H} fill="#FFF0B8" />
			<rect x={0} y={640} width={W} height={10} fill="#F2B705" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#E9D58A" />
		</Bg>
		<Relogio x={110} y={440} s={240} />
		<div style={{position: "absolute", left: 400, top: 480, transform: "rotate(-8deg)"}}>
			<Aviao w={520} />
		</div>
		<Etiqueta x={140} y={690} texto="Voos no horário" cor="#fff" rot={-2} fonte={56} />
		<Fone x={130} y={800} s={250} />
		<Coracao x={420} y={850} s={110} />
		<Etiqueta x={430} y={980} texto="SAC para as famílias" cor={COR.amarelo} rot={2} fonte={50} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaHotel: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<rect width={W} height={H} fill="#D9F0FF" />
			<Poste x={250} y={470} w={560} h={720} cor="#F7C59F" />
			<rect x={330} y={430} width={400} height={80} rx={14} fill={COR.navy} />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<div style={{position: "absolute", left: 340, top: 432, width: 380, lineHeight: "80px", textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 58, letterSpacing: 10, color: COR.amarelo}}>HOTEL</div>
		<Gente x={200} pesY={1200} largura={260} cores={PESSOA2} expr="triste" />
		<Gente x={410} pesY={1200} largura={260} cores={PESSOA3} espelhar expr="neutro" />
		<Gente x={640} pesY={1200} largura={260} cores={PESSOA4} expr="neutro" />
		<Gente x={850} pesY={1200} largura={260} cores={FALCO} espelhar expr="feliz" />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSeguro: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={800} r={470} fill="#FFD9A0" />
		</Bg>
		<Cartao x={70} y={800} w={400} topo="A lei exigia" num="US$ 15 mil" base="por família" fonte={72} cor="#6E6E80" />
		<Cartao x={560} y={720} w={420} topo="A TAM ofereceu" num="US$ 150 mil" base="por família" fonte={72} />
		<div
			style={{
				position: "absolute",
				left: 410,
				top: 400,
				width: 260,
				height: 260,
				borderRadius: "50%",
				background: COR.amarelo,
				border: `8px solid ${COR.navy}`,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 130,
				color: COR.navy,
			}}
		>
			10x
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Calendario: React.FC<{x: number; y: number; w: number; texto: string; sub: string; cor?: string}> = ({x, y, w, texto, sub, cor = COR.coral}) => (
	<div style={{position: "absolute", left: x, top: y, width: w, borderRadius: 24, overflow: "hidden", background: "#fff", border: `8px solid ${COR.navy}`, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: COR.navy, textTransform: "uppercase"}}>
		<div style={{background: cor, color: "#fff", fontSize: 54, padding: "8px 0", letterSpacing: 6}}>{sub}</div>
		<div style={{fontSize: 200, lineHeight: 1.1}}>{texto}</div>
	</div>
);

const CenaTresMeses: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#C9885A" />
		</Bg>
		<Calendario x={120} y={420} w={300} texto="3" sub="meses" />
		<div style={{position: "absolute", left: 480, top: 470, fontFamily: FONTE, fontWeight: 700, fontSize: 70, color: COR.navy, textTransform: "uppercase", width: 480, textAlign: "center", lineHeight: 1.1}}>
			Ocupação <span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>normal</span>
		</div>
		<Poltronas x={90} y={760} cheias={10} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAcoes: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<rect width={W} height={H} fill="#D9F0FF" />
			<rect x={100} y={560} width={820} height={560} rx={26} fill="#fff" stroke={COR.navy} strokeWidth={8} />
			{[0, 1, 2, 3].map((i) => (
				<line key={i} x1={130} y1={640 + i * 120} x2={890} y2={640 + i * 120} stroke="#D6DCEC" strokeWidth={4} />
			))}
			<line x1={130} y1={1030} x2={890} y2={1030} stroke={COR.navy} strokeWidth={6} strokeDasharray="14 14" />
			<polyline points="140,1030 300,1010 430,980 560,900 700,760 860,640" fill="none" stroke={COR.turquesa} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
			<polyline points="140,1030 300,1010 430,980 560,900 700,760 860,640" fill="none" stroke={COR.navy} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
			<circle cx={860} cy={640} r={20} fill={COR.amarelo} stroke={COR.navy} strokeWidth={7} />
		</Bg>
		<Numerao texto="+12%" y={400} cor={COR.turquesa} fonte={170} />
		<Etiqueta x={150} y={1060} texto="Dia do acidente" cor="#fff" rot={-2} fonte={40} />
		<Etiqueta x={620} y={1060} texto="6 meses" cor={COR.amarelo} rot={2} fonte={48} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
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

const CenaEmpresaAno: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#FFE98A" />
			<circle cx={540} cy={820} r={340} fill="#FFF0B8" />
		</Bg>
		<div style={{position: "absolute", left: 300, top: 520}}>
			<Taca w={480} />
		</div>
		<Etiqueta x={170} y={420} texto="8 meses depois" cor="#fff" rot={-3} fonte={58} />
		<Etiqueta x={140} y={1090} texto="Empresa do Ano" cor={COR.amarelo} rot={2} fonte={78} />
		<Estrela x={110} y={700} s={100} />
		<Estrela x={860} y={650} s={90} />
		<Estrela x={820} y={940} s={60} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCtaTam: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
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
		<Falco x={330} pesY={1260} largura={300} expr="feliz" bracoAlto />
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

const CenaCardTam: React.FC = () => (
	<Palco fundo={COR.navy}>
		<div style={{position: "absolute", left: 80, right: 140, top: 0, bottom: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", fontFamily: FONTE, textTransform: "uppercase"}}>
			<div style={{fontSize: 260, fontWeight: 700, color: COR.amarelo, lineHeight: 1, letterSpacing: 8}}>TAM</div>
			<div style={{width: 160, height: 10, background: COR.branco, margin: "56px 0"}} />
			<IconeBalao size={190} redondo />
			<div style={{fontSize: 110, fontWeight: 700, color: COR.branco, lineHeight: 1.1, letterSpacing: 4, marginTop: 40}}>Chuta a Empresa</div>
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

export {CenaGanchoTam, Aviao as AviaoExport};
export const QUADROS_TAM: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Você vai se surpreender como a TAM reagiu ao pior acidente da sua história.", Cena: com({antes: "Como a ", destaque: "TAM", depois: " reagiu ao pior acidente"}, CenaGanchoTam)},
	{n: 2, tempo: "", titulo: "O acidente", texto: "Em 31 de outubro de 1996, um Fokker 100 da TAM caiu perto do aeroporto de Congonhas e 99 pessoas morreram.", Cena: com({antes: "Em 1996, ", destaque: "99 pessoas", depois: " morreram"}, CenaAcidente)},
	{n: 3, tempo: "", titulo: "Queda de 70%", texto: "A ocupação caiu 70%, e a empresa ficou nas mãos do diretor Luiz Eduardo Falco.", Cena: com({antes: "A ocupação caiu ", destaque: "70%"}, CenaOcupacao)},
	{n: 4, tempo: "", titulo: "No carro", texto: "Ainda no carro, Falco já tomou cinco decisões.", Cena: com({antes: "Falco já tomou ", destaque: "cinco decisões"}, CenaCarro)},
	{n: 5, tempo: "", titulo: "Voos e SAC", texto: "Mandou os voos saírem no horário e dedicou todas as atendentes do SAC às famílias.", Cena: com({antes: "Todo o SAC para as ", destaque: "famílias"}, CenaVoosSac)},
	{n: 6, tempo: "", titulo: "O hotel", texto: "Alugou o hotel inteiro em frente ao aeroporto e levou psicólogos, padres, pastores e rabinos para confortar os parentes.", Cena: com({antes: "Alugou o ", destaque: "hotel inteiro"}, CenaHotel)},
	{n: 7, tempo: "", titulo: "Seguros", texto: "Nos seguros, ofereceu 10 vezes o exigido por lei: US$ 150 mil por família, e não US$ 15 mil.", Cena: com({antes: "", destaque: "10 vezes", depois: " o exigido por lei"}, CenaSeguro)},
	{n: 8, tempo: "", titulo: "3 meses", texto: "Em 3 meses, a ocupação voltou ao normal.", Cena: com({antes: "Em 3 meses, ocupação ", destaque: "normal"}, CenaTresMeses)},
	{n: 9, tempo: "", titulo: "6 meses", texto: "Em 6 meses, as ações valiam 12% a mais do que no dia do acidente.", Cena: com({antes: "As ações valiam ", destaque: "12% a mais"}, CenaAcoes)},
	{n: 10, tempo: "", titulo: "8 meses", texto: "Em 8 meses, a TAM foi eleita Empresa do Ano pela revista Exame.", Cena: com({antes: "", destaque: "Empresa do Ano"}, CenaEmpresaAno)},
	{n: 11, tempo: "", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaTam},
	{n: 12, tempo: "", titulo: "Card final", texto: "TAM, Chuta a Empresa (4,5 s)", Cena: CenaCardTam},
];
