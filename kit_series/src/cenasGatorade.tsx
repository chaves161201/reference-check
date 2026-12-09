import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Anônima | bebida esportiva (história 120). Nada de nome de marca, de time ou de universidade em nenhum frame.

export const ATL = {camisaCor: "#3B6EA5", cabeloCor: "#2B1B17", peleCor: "#F2C6A0"} as const;
export const ATL2 = {camisaCor: "#C9432E", cabeloCor: "#1E1410", peleCor: "#B97A56"} as const;
export const PESQ = {camisaCor: "#FFFFFF", cabeloCor: "#3A2A20", peleCor: "#F2C6A0"} as const;

export const Garrafa: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#8FE04A"}) => (
	<svg width={200 * s} height={420 * s} viewBox="0 0 200 420" style={{position: "absolute", left: x, top: y}}>
		<rect x={70} y={6} width={60} height={40} rx={10} fill={COR.coral} stroke={COR.navy} strokeWidth={8} />
		<path d="M64 46 L136 46 L136 90 Q186 120 186 180 L186 380 Q186 408 158 408 L42 408 Q14 408 14 380 L14 180 Q14 120 64 90 Z" fill="#fff" stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
		<path d="M28 200 L172 200 L172 378 Q172 394 156 394 L44 394 Q28 394 28 378 Z" fill={cor} />
		<ellipse cx={70} cy={260} rx={10} ry={36} fill="#fff" opacity={0.55} />
	</svg>
);

export const Sol: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 120}) => (
	<svg width={r * 4} height={r * 4} viewBox="-200 -200 400 400" style={{position: "absolute", left: x - r * 2, top: y - r * 2}}>
		{Array.from({length: 12}).map((_, i) => (
			<line key={i} x1={0} y1={-150} x2={0} y2={-190} stroke={COR.navy} strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 30})`} />
		))}
		<circle r={110} fill={COR.amarelo} stroke={COR.navy} strokeWidth={10} />
	</svg>
);

export const Balde: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 360}) => (
	<svg width={w} height={w * 0.8} viewBox="0 0 360 290" style={{position: "absolute", left: x, top: y}}>
		<path d="M50 70 Q180 -10 310 70" fill="none" stroke={COR.navy} strokeWidth={10} strokeLinecap="round" />
		<path d="M30 70 L330 70 L295 270 Q292 284 278 284 L82 284 Q68 284 65 270 Z" fill="#B8B8CC" stroke={COR.navy} strokeWidth={10} strokeLinejoin="round" />
		<ellipse cx={180} cy={70} rx={150} ry={20} fill="#8FD6F0" stroke={COR.navy} strokeWidth={8} />
	</svg>
);

export const Gota: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={60 * s} height={84 * s} viewBox="0 0 60 84" style={{position: "absolute", left: x, top: y}}>
		<path d="M30 4 Q56 40 50 58 Q44 78 30 78 Q16 78 10 58 Q4 40 30 4 Z" fill="#8FD6F0" stroke={COR.navy} strokeWidth={5} />
	</svg>
);

export const Limao: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={220 * s} height={170 * s} viewBox="0 0 220 170" style={{position: "absolute", left: x, top: y}}>
		<path d="M14 85 Q40 20 110 20 Q180 20 206 85 Q180 150 110 150 Q40 150 14 85 Z" fill={COR.amarelo} stroke={COR.navy} strokeWidth={9} />
		<path d="M200 70 Q214 54 206 40" fill="none" stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
		<ellipse cx={110} cy={70} rx={50} ry={18} fill="#fff" opacity={0.4} />
	</svg>
);

export const Quadra: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#BFE6F2" />
		<rect x={0} y={900} width={W} height={H - 900} fill="#6FBF73" />
		{[0, 1, 2, 3, 4].map((i) => (
			<rect key={i} x={0} y={940 + i * 70} width={W} height={34} fill={i % 2 ? "#6FBF73" : "#5FB065"} />
		))}
		<rect x={0} y={900} width={W} height={8} fill="#fff" />
	</svg>
);

export const Lab: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#E4E7F7" />
		<rect x={0} y={900} width={W} height={26} fill="#fff" />
		<rect x={0} y={926} width={W} height={260} fill="#8A6B4A" />
		<rect x={0} y={926} width={W} height={12} fill="#6E5337" />
	</svg>
);

const CenaGancho: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
			<circle cx={540} cy={900} r={340} fill="#FFF0B8" />
		</Bg>
		<div style={{position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 520, lineHeight: 1, color: COR.amarelo, WebkitTextStroke: `22px ${COR.navy}`, paintOrder: "stroke fill", textShadow: `0 12px 0 ${COR.navy}`}}>
			?
		</div>
		<Garrafa x={430} y={760} s={1.1} />
		<Estrela x={110} y={620} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaMortes: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
		</Bg>
		<Sol x={820} y={470} r={90} />
		<Cartao x={80} y={470} w={540} topo="EM 5 ANOS" num="20" base="ATLETAS MORTOS" numFonte={190} baseFonte={46} />
		<Etq x={250} y={900} texto="Década de 1960" cor={COR.amarelo} rot={-3} fonte={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaHospital: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#CFD6F0" />
		</Bg>
		<Cartao x={90} y={470} w={540} topo="NUM FIM DE SEMANA" num="25" base="JOGADORES HOSPITALIZADOS" numFonte={190} baseFonte={40} />
		<svg width={260} height={260} viewBox="0 0 260 260" style={{position: "absolute", left: 770, top: 440, transform: "scale(0.75)"}}>
			<rect x={10} y={10} width={240} height={240} rx={36} fill="#fff" stroke={COR.navy} strokeWidth={10} />
			<rect x={100} y={44} width={60} height={172} rx={8} fill={COR.coral} />
			<rect x={44} y={100} width={172} height={60} rx={8} fill={COR.coral} />
		</svg>
		<Pos x={800} pesY={1180} largura={340}>
			<Personagem tipo="cliente" expr="triste" largura={340} {...ATL} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAgua: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#B8E2F5" />
			<Piso y={1170} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<svg width={300} height={420} viewBox="0 0 300 420" style={{position: "absolute", left: 100, top: 520}}>
			<path d="M30 20 L270 20 L240 400 L60 400 Z" fill="#fff" stroke={COR.navy} strokeWidth={10} strokeLinejoin="round" />
			<path d="M42 130 L258 130 L240 388 L60 388 Z" fill="#8FD6F0" />
		</svg>
		<svg width={340} height={340} viewBox="0 0 340 340" style={{position: "absolute", left: 80, top: 480}}>
			<circle cx={170} cy={170} r={150} fill="none" stroke={COR.coral} strokeWidth={26} />
			<line x1={64} y1={276} x2={276} y2={64} stroke={COR.coral} strokeWidth={26} strokeLinecap="round" />
		</svg>
		<Pos x={640} pesY={1180} largura={380}>
			<Personagem tipo="cliente" expr="triste" largura={380} {...ATL2} />
		</Pos>
		<Balao x={560} y={430} w={420}>
			Ai, a barriga!
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaBalde: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Quadra />
		<Pos x={300} pesY={1180} largura={420}>
			<Personagem tipo="cliente" expr="neutro" bracoAlto largura={420} {...ATL} />
		</Pos>
		<Gota x={300} y={800} s={1.1} />
		<Gota x={330} y={880} s={0.8} />
		<Balde x={620} y={900} w={380} />
		<Etq x={140} y={470} texto="Torcendo a roupa" cor="#fff" rot={-3} fonte={58} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Chip: React.FC<{x: number; y: number; t: string; cor: string; rot: number}> = ({x, y, t, cor, rot}) => <Etq x={x} y={y} texto={t} cor={cor} rot={rot} fonte={56} />;

const CenaAnalise: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Lab />
		<Pos x={150} pesY={1100} largura={400}>
			<Personagem tipo="fabricante" expr="pensando" largura={400} {...PESQ} />
		</Pos>
		<div style={{position: "absolute", left: 620, top: 540, width: 320, height: 320, borderRadius: "50%", background: "#fff", border: `10px solid ${COR.navy}`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 18px rgba(0,0,0,0.25)"}}>
			<svg width={170} height={230} viewBox="0 0 60 84">
				<path d="M30 4 Q56 40 50 58 Q44 78 30 78 Q16 78 10 58 Q4 40 30 4 Z" fill="#8FD6F0" stroke={COR.navy} strokeWidth={3} />
			</svg>
		</div>
		<Chip x={470} y={410} t="Sódio" cor="#fff" rot={-3} />
		<Chip x={560} y={900} t="Potássio" cor={COR.amarelo} rot={3} />
		<Chip x={330} y={560} t="Magnésio" cor="#fff" rot={-2} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaGostoRuim: React.FC = () => (
	<Palco fundo="#DCE9C9">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#C6DDA6" />
			<Piso y={1170} cor="#A9C783" linha="#98B873" />
		</Bg>
		<Garrafa x={700} y={640} s={1.0} cor="#6E8A3A" />
		<Pos x={280} pesY={1180} largura={420}>
			<Personagem tipo="cliente" expr="surpreso" largura={420} {...ATL} />
		</Pos>
		<Balao x={90} y={430} w={500}>
			Que gosto horrível!
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAcucar: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Pos x={180} pesY={1180} largura={420}>
			<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={420} camisaCor="#7B5EA7" cabeloCor="#6B3F2A" />
		</Pos>
		<Balao x={500} y={420} w={480}>
			Açúcar e limão!
		</Balao>
		<Limao x={640} y={820} s={1.1} />
		<svg width={260} height={160} viewBox="0 0 260 160" style={{position: "absolute", left: 700, top: 1010}}>
			{[[20, 90], [100, 90], [60, 30], [150, 40]].map(([x, y], i) => (
				<rect key={i} x={x} y={y} width={60} height={60} rx={8} fill="#fff" stroke={COR.navy} strokeWidth={7} />
			))}
		</svg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaTemporada: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={80} y={450} w={420} topo="EM" num="1966" base="MELHOR EM 61 ANOS" numFonte={150} baseFonte={42} />
		<svg width={360} height={460} viewBox="0 0 360 460" style={{position: "absolute", left: 600, top: 580}}>
			<path d="M80 30 L280 30 L270 190 Q260 270 180 280 Q100 270 90 190 Z" fill={COR.amarelo} stroke={COR.navy} strokeWidth={12} strokeLinejoin="round" />
			<path d="M80 60 Q10 60 20 120 Q30 170 92 180" fill="none" stroke={COR.navy} strokeWidth={12} strokeLinecap="round" />
			<path d="M280 60 Q350 60 340 120 Q330 170 268 180" fill="none" stroke={COR.navy} strokeWidth={12} strokeLinecap="round" />
			<rect x={160} y={280} width={40} height={70} fill={COR.navy} />
			<rect x={100} y={350} width={160} height={50} rx={8} fill={COR.coral} stroke={COR.navy} strokeWidth={10} />
		</svg>
		<Etq x={110} y={900} texto="Perdeu sem a bebida" cor="#fff" rot={-3} fonte={52} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaNome: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFD9A0" />
		</Bg>
		<Etq x={90} y={470} texto="Nome do time" cor="#fff" rot={-3} fonte={66} />
		<div style={{position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 200, color: COR.navy, lineHeight: 1}}>+</div>
		<Etq x={190} y={860} texto="Sabor da bebida" cor={COR.amarelo} rot={3} fonte={66} />
		<div style={{position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, WebkitTextStroke: `10px ${COR.navy}`, paintOrder: "stroke fill", lineHeight: 1}}>= ?</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLider: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1130} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<rect x={400} y={760} width={280} height={370} fill="#fff" stroke={COR.navy} strokeWidth={9} />
			<rect x={120} y={900} width={280} height={230} fill="#E8E8F2" stroke={COR.navy} strokeWidth={9} />
			<rect x={680} y={980} width={280} height={150} fill="#E8E8F2" stroke={COR.navy} strokeWidth={9} />
			<text x={540} y={900} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={150} fill={COR.navy}>1</text>
			<text x={260} y={1040} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.navy}>2</text>
			<text x={820} y={1090} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.navy}>3</text>
		</svg>
		<Garrafa x={445} y={420} s={0.8} />
		<Estrela x={150} y={560} s={90} />
		<Estrela x={900} y={600} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const QUADROS_GATORADE: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "3 s", titulo: "Mortes", texto: "Nos primeiros 5 anos da década de 1960, pelo menos 20 atletas americanos morreram de calor.", Cena: com({antes: "Pelo menos ", destaque: "20 atletas", depois: " morreram de calor"}, CenaMortes)},
	{n: 3, tempo: "9 s", titulo: "Hospital", texto: "Num único fim de semana, 25 jogadores foram hospitalizados.", Cena: com({antes: "Em um fim de semana, ", destaque: "25", depois: " hospitalizados"}, CenaHospital)},
	{n: 4, tempo: "12 s", titulo: "Água", texto: "Beber muita água não resolvia: causava cólicas fortes.", Cena: com({antes: "Muita água causava ", destaque: "cólicas"}, CenaAgua)},
	{n: 5, tempo: "15 s", titulo: "Balde", texto: "Numa universidade, os jogadores torciam as roupas, e o suor caía num balde.", Cena: com({antes: "O suor caía num ", destaque: "balde"}, CenaBalde)},
	{n: 6, tempo: "20 s", titulo: "Análise", texto: "Os pesquisadores analisaram o suor: água, sódio, potássio, magnésio e sais. Criaram uma bebida com eles.", Cena: com({antes: "Analisaram o ", destaque: "suor"}, CenaAnalise)},
	{n: 7, tempo: "26 s", titulo: "Gosto ruim", texto: "Só que ela tinha um gosto horrível. Um jogador disse que poderia fazer até uma larva engasgar.", Cena: com({antes: "Um gosto ", destaque: "horrível"}, CenaGostoRuim)},
	{n: 8, tempo: "34 s", titulo: "Açúcar e limão", texto: "A esposa do líder da equipe sugeriu açúcar e limões.", Cena: com({antes: "Açúcar e ", destaque: "limões"}, CenaAcucar)},
	{n: 9, tempo: "38 s", titulo: "Temporada", texto: "Em 1966, o time teve a melhor temporada em 61 anos. No único jogo sem a bebida, perdeu.", Cena: com({antes: "Em ", destaque: "1966", depois: ", melhor temporada em 61 anos"}, CenaTemporada)},
	{n: 10, tempo: "46 s", titulo: "O nome", texto: "O nome veio da mistura do nome do time com o sabor da bebida.", Cena: com({antes: "O nome veio de ", destaque: "uma mistura"}, CenaNome)},
	{n: 11, tempo: "50 s", titulo: "Líder", texto: "Hoje, ela é a líder mundial entre as bebidas isotônicas.", Cena: com({antes: "Hoje, a ", destaque: "líder mundial"}, CenaLider)},
	{n: 12, tempo: "53 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCta},
	{n: 13, tempo: "57,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (4,5 s)", Cena: CardAnonima},
];

export const CapaFundoGatorade: React.FC = () => (
	<>
		<Balde x={160} y={820} w={520} />
		<Gota x={380} y={720} s={1.4} />
		<Gota x={470} y={640} s={1.0} />
		<Garrafa x={700} y={760} s={1.1} />
		<Estrela x={110} y={640} s={80} />
	</>
);
