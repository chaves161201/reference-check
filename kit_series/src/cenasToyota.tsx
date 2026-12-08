import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, BandeiraEUA, Piso} from "./cenasHistoria";
import {BandeiraJP, Carro, CardAnonima, Cartao, CtaDireto, Etq, FundoEscritorio, FundoRua, Fumaca, Treme, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Anônima | montadora japonesa (história 86). Nada de nome de marca, modelo ou logotipo em nenhum frame.

const REP = {camisaCor: "#3B6EA5", cabeloCor: "#2B1B17", peleCor: "#F2C6A0"} as const;
const MATRIZ = {camisaCor: "#C9432E", cabeloCor: "#1E1410", peleCor: "#F2C6A0"} as const;
export const ENG = {camisaCor: "#2E8B57", cabeloCor: "#1E1410", peleCor: "#F2C6A0"} as const;

const CenaGancho: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
			<circle cx={540} cy={900} r={340} fill="#FFF0B8" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 380,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 520,
				lineHeight: 1,
				color: COR.amarelo,
				WebkitTextStroke: `22px ${COR.navy}`,
				paintOrder: "stroke fill",
				textShadow: `0 12px 0 ${COR.navy}`,
			}}
		>
			?
		</div>
		<div style={{position: "absolute", left: 190, top: 800}}>
			<Carro w={700} cor={COR.navy} vidro="#4B4E8A" />
		</div>
		<Estrela x={110} y={620} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaEnvio: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
			<Piso y={1180} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<BandeiraJP x={90} y={440} w={300} />
			<BandeiraEUA x={690} y={440} w={300} />
			<path d="M410 560 L670 560" stroke={COR.navy} strokeWidth={14} strokeLinecap="round" />
			<path d="M630 520 L680 560 L630 600" stroke={COR.navy} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
		</svg>
		<Etq x={380} y={690} texto="1959" cor={COR.amarelo} rot={-3} fonte={96} />
		<div style={{position: "absolute", left: 220, top: 850}}>
			<Carro w={640} taxi cor={COR.amarelo} />
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

export const CenaEstrada: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<FundoRua />
		<Treme x={290} y={860} w={620} />
		<Fumaca x={60} y={720} s={1.4} />
		<div style={{position: "absolute", left: 270, top: 810}}>
			<Carro w={620} cor={COR.coral} />
		</div>
		{/* gota de óleo */}
		<svg width={90} height={120} viewBox="0 0 90 120" style={{position: "absolute", left: 740, top: 1060}}>
			<path d="M45 6 Q80 56 70 86 Q60 112 45 112 Q30 112 20 86 Q10 56 45 6 Z" fill="#2B2B3A" stroke={COR.navy} strokeWidth={5} />
		</svg>
		<Etq x={110} y={440} texto="Tremia" cor="#fff" rot={-4} fonte={60} />
		<Etq x={460} y={470} texto="Perdia potência" cor={COR.amarelo} rot={3} fonte={54} />
		<Etq x={290} y={590} texto="Queimava óleo" cor="#fff" rot={-2} fonte={54} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaChacota: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<FundoRua />
		<div style={{position: "absolute", left: 520, top: 940}}>
			<Carro w={420} cor={COR.coral} />
		</div>
		<Pos x={170} pesY={1235} largura={330}>
			<Personagem tipo="cliente" expr="feliz" largura={330} camisaCor="#7B5EA7" />
		</Pos>
		<Pos x={400} pesY={1235} largura={300}>
			<Personagem tipo="cliente" expr="feliz" espelhar largura={300} camisaCor="#2E8B57" peleCor="#F2C6A0" cabeloCor="#6B3F2A" />
		</Pos>
		<Balao x={90} y={430} w={480}>
			Ha ha ha!
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

export const CenaRepresentante: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<FundoEscritorio />
		<Pos x={300} pesY={1100} largura={400}>
			<Personagem tipo="cliente" expr="triste" largura={400} {...REP} />
		</Pos>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<rect x={0} y={900} width={W} height={26} fill="#fff" />
			<rect x={0} y={926} width={W} height={260} fill="#8A6B4A" />
			<rect x={0} y={926} width={W} height={12} fill="#6E5337" />
		</svg>
		<Balao x={470} y={390} w={560}>
			Vamos abandonar o mercado!
		</Balao>
		<div style={{position: "absolute", left: 690, top: 760}}>
			<Carro w={300} cor={COR.coral} />
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

export const CenaDiscordou: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<FundoEscritorio parede="#F3E3E0" />
		<Pos x={470} pesY={1100} largura={420}>
			<Personagem tipo="cliente" expr="surpreso" bracoAlto largura={420} {...MATRIZ} />
		</Pos>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<rect x={0} y={900} width={W} height={26} fill="#fff" />
			<rect x={0} y={926} width={W} height={260} fill="#8A6B4A" />
			<rect x={0} y={926} width={W} height={12} fill="#6E5337" />
			<BandeiraJP x={110} y={450} w={260} />
		</svg>
		<Balao x={640} y={460} w={300}>
			Não!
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
			border: `10px solid ${COR.navy}`,
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			boxShadow: "0 10px 18px rgba(0,0,0,0.25)",
		}}
	>
		<Carro w={r * 1.5} cor={COR.coral} />
	</div>
);

const CenaResposta: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFD9A0" />
		</Bg>
		{/* carta da matriz */}
		<div
			style={{
				position: "absolute",
				left: 120,
				top: 430,
				width: 840,
				height: 330,
				background: "#FFF6E3",
				border: `8px solid ${COR.navy}`,
				borderRadius: 14,
				transform: "rotate(-2deg)",
				boxShadow: "0 14px 22px rgba(0,0,0,0.25)",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 92,
				lineHeight: 1.05,
				color: COR.navy,
				textTransform: "uppercase",
				padding: "0 40px",
			}}
		>
			<span>
				A oportunidade é{" "}
				<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>excepcional</span>
			</span>
		</div>
		<Lupa x={540} y={1000} r={190} />
		<Estrela x={110} y={820} s={80} />
		<Estrela x={900} y={900} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

export const FundoGaragem: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#DCE3F2" />
		{[0, 1, 2, 3].map((i) => (
			<rect key={i} x={60 + i * 250} y={360} width={190} height={190} rx={10} fill="#C4CFE6" />
		))}
		<rect x={0} y={900} width={W} height={H - 900} fill="#8E93A8" />
		{[0, 1, 2, 3, 4].map((i) => (
			<rect key={i} x={0} y={980 + i * 110} width={W} height={4} fill="#7A7F95" />
		))}
	</svg>
);

const CenaEngenheiros: React.FC = () => (
	<Palco fundo="#DCE3F2">
		<FundoGaragem />
		<Cartao x={365} y={430} w={350} topo="SÃO" num="3" base="RAZÕES" numFonte={150} />
		<div style={{position: "absolute", left: 340, top: 860}}>
			<Carro w={400} cor={COR.coral} />
		</div>
		<Pos x={150} pesY={1235} largura={320}>
			<Personagem tipo="cliente" expr="pensando" largura={320} {...ENG} />
		</Pos>
		<Pos x={930} pesY={1235} largura={320}>
			<Personagem tipo="cliente" expr="pensando" espelhar largura={320} {...ENG} camisaCor="#3B6EA5" />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CartaoIcone: React.FC<{x: number; titulo: string; sub: string; delay: number; children: React.ReactNode}> = ({x, titulo, sub, delay, children}) => {
	const f = useCurrentFrame();
	const t = interpolate(f, [delay, delay + 10], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic)});
	return (
		<div
			style={{
				position: "absolute",
				left: x,
				top: 440 + (1 - t) * 40,
				opacity: t,
				width: 310,
				height: 640,
				borderRadius: 24,
				overflow: "hidden",
				background: "#fff",
				border: `6px solid ${COR.navy}`,
				fontFamily: FONTE,
				fontWeight: 700,
				color: COR.navy,
				textAlign: "center",
			}}
		>
			<div style={{height: 400, display: "flex", alignItems: "center", justifyContent: "center"}}>{children}</div>
			<div style={{background: COR.coral, color: "#fff", height: 234, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 12px", textTransform: "uppercase"}}>
				<div style={{fontSize: 50, lineHeight: 1.05}}>{titulo}</div>
				<div style={{fontSize: 34, lineHeight: 1.1, fontWeight: 600, marginTop: 10, color: "#FFE135"}}>{sub}</div>
			</div>
		</div>
	);
};

const CenaRazoes: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={850} r={470} fill="#FFD9A0" />
		</Bg>
		<CartaoIcone x={50} titulo="Ruas estreitas" sub="e não estradas longas" delay={0}>
			<svg width={240} height={300} viewBox="0 0 240 300">
				<rect x={10} y={30} width={80} height={260} rx={8} fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} />
				<rect x={150} y={30} width={80} height={260} rx={8} fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} />
				<rect x={90} y={30} width={60} height={260} fill="#6E6E84" />
				<line x1={120} y1={280} x2={120} y2={240} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
				<line x1={120} y1={210} x2={120} y2={170} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
				<line x1={120} y1={140} x2={120} y2={100} stroke="#fff" strokeWidth={7} strokeLinecap="round" />
				<rect x={30} y={70} width={30} height={30} fill="#FFE135" stroke={COR.navy} strokeWidth={4} />
				<rect x={30} y={140} width={30} height={30} fill="#FFE135" stroke={COR.navy} strokeWidth={4} />
				<rect x={180} y={70} width={30} height={30} fill="#FFE135" stroke={COR.navy} strokeWidth={4} />
				<rect x={180} y={140} width={30} height={30} fill="#FFE135" stroke={COR.navy} strokeWidth={4} />
			</svg>
		</CartaoIcone>
		<CartaoIcone x={385} titulo="Corpo menor" sub="e não o do americano" delay={135}>
			<svg width={250} height={300} viewBox="0 0 250 300">
				<g stroke={COR.navy} strokeWidth={7}>
					<circle cx={170} cy={60} r={36} fill="#B97A56" />
					<rect x={134} y={100} width={72} height={190} rx={30} fill="#3B6EA5" />
					<circle cx={66} cy={160} r={32} fill="#F2C6A0" />
					<rect x={32} y={196} width={68} height={94} rx={28} fill={COR.coral} />
				</g>
				<path d="M20 22 L20 292 M10 40 L20 22 L30 40" stroke={COR.navy} strokeWidth={0} fill="none" />
			</svg>
		</CartaoIcone>
		<CartaoIcone x={720} titulo="Confiança" sub="o que o americano queria" delay={228}>
			<svg width={230} height={290} viewBox="0 0 230 290">
				<path d="M115 14 L206 46 Q210 160 115 276 Q20 160 24 46 Z" fill={COR.turquesa} stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
				<path d="M68 148 L104 186 L164 102" fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		</CartaoIcone>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaNovosModelos: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1130} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<BandeiraEUA x={420} y={420} w={240} />
		</svg>
		<div style={{position: "absolute", left: 40, top: 760}}>
			<Carro w={560} cor={COR.turquesa} />
		</div>
		<div style={{position: "absolute", left: 470, top: 900}}>
			<Carro w={560} cor={COR.amarelo} />
		</div>
		<Etq x={190} y={640} texto="Novos modelos" cor="#fff" rot={-3} fonte={64} />
		<Estrela x={110} y={470} s={90} />
		<Estrela x={900} y={560} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaVendas: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={80} y={450} w={420} topo="EM" num="1967" base="38 MIL POR ANO" numFonte={150} baseFonte={42} />
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			{[0, 1, 2, 3].map((i) => (
				<rect key={i} x={560 + i * 100} y={1100 - 150 - i * 110} width={80} height={150 + i * 110} rx={10} fill={i === 3 ? COR.amarelo : "#fff"} stroke={COR.navy} strokeWidth={7} />
			))}
			<path d="M560 700 L900 520" stroke={COR.coral} strokeWidth={14} strokeLinecap="round" />
			<path d="M850 500 L915 512 L880 570" stroke={COR.coral} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
		</svg>
		<div style={{position: "absolute", left: 90, top: 880}}>
			<Carro w={400} cor={COR.coral} />
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const QUADROS_TOYOTA: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "3 s", titulo: "O envio", texto: "Em 1959, uma montadora japonesa levou aos Estados Unidos o carro favorito dos taxistas do Japão.", Cena: com({antes: "Em ", destaque: "1959", depois: ", o carro favorito dos taxistas"}, CenaEnvio)},
	{n: 3, tempo: "8 s", titulo: "Estrada", texto: "Só que ele tremia nas longas estradas americanas, perdia potência e queimava óleo.", Cena: com({antes: "Tremia, perdia potência e queimava ", destaque: "óleo"}, CenaEstrada)},
	{n: 4, tempo: "13 s", titulo: "Chacota", texto: "Virou motivo de chacota.", Cena: com({antes: "Virou motivo de ", destaque: "chacota"}, CenaChacota)},
	{n: 5, tempo: "15 s", titulo: "Representante", texto: "O representante nos Estados Unidos pediu para a matriz abandonar o mercado antes de queimar a marca de vez.", Cena: com({antes: "Pediu para ", destaque: "abandonar", depois: " o mercado"}, CenaRepresentante)},
	{n: 6, tempo: "21 s", titulo: "Discordou", texto: "A matriz discordou.", Cena: com({antes: "A matriz ", destaque: "discordou"}, CenaDiscordou)},
	{n: 7, tempo: "23 s", titulo: "A resposta", texto: "Respondeu que era uma oportunidade excepcional: cada carro rodando nos Estados Unidos mostrava o que precisava melhorar.", Cena: com({antes: "Uma oportunidade ", destaque: "excepcional"}, CenaResposta)},
	{n: 8, tempo: "28 s", titulo: "Engenheiros", texto: "Os engenheiros fizeram uma autópsia do fracasso e descobriram três razões.", Cena: com({antes: "Uma ", destaque: "autópsia", depois: " do fracasso"}, CenaEngenheiros)},
	{n: 9, tempo: "32 s", titulo: "As razões", texto: "Ele foi feito para ruas estreitas, não para as longas estradas americanas. Para o corpo menor dos japoneses, não dos americanos. E os americanos preferiam marcas que passavam confiança.", Cena: com({antes: "Os americanos preferiam ", destaque: "confiança"}, CenaRazoes)},
	{n: 10, tempo: "39 s", titulo: "Novos modelos", texto: "Com essas lições, criou novos modelos pensados para o mercado americano.", Cena: com({antes: "Criou ", destaque: "novos modelos", depois: " para os EUA"}, CenaNovosModelos)},
	{n: 11, tempo: "43 s", titulo: "1967", texto: "Em 1967, ela vendia cerca de 38 mil unidades por ano, e o número nunca parou de crescer.", Cena: com({antes: "Em ", destaque: "1967", depois: ", cerca de 38 mil por ano"}, CenaVendas)},
	{n: 12, tempo: "50 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCta},
	{n: 13, tempo: "57,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (4,5 s)", Cena: CardAnonima},
];
