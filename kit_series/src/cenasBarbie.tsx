import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Anônima | história 94 (Ruth Handler / Barbie / Mattel). Nada de nome de boneca, empresa ou marca em nenhum frame.

export const MAE = {camisaCor: "#C9432E", cabeloCor: "#3A2A20", peleCor: "#E8B894"} as const;
export const FILHA = {camisaCor: "#FFE135", cabeloCor: "#2B1B17", peleCor: "#E8B894"} as const;
export const PAI = {camisaCor: "#3B6EA5", cabeloCor: "#2B1B17", peleCor: "#D6A77A"} as const;

export const Sala: React.FC = () => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		<rect width={W} height={H} fill="#FFE9C7" />
		<rect x={0} y={900} width={W} height={H - 900} fill="#E8C99A" />
		<rect x={0} y={900} width={W} height={10} fill="#D9B986" />
		<rect x={540} y={260} width={300} height={300} rx={16} fill="#fff" stroke={COR.navy} strokeWidth={10} />
		<line x1={690} y1={260} x2={690} y2={560} stroke={COR.navy} strokeWidth={8} />
		<line x1={540} y1={410} x2={840} y2={410} stroke={COR.navy} strokeWidth={8} />
	</svg>
);

export const RevistaRecorte: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={160 * s} height={200 * s} viewBox="0 0 160 200" style={{position: "absolute", left: x, top: y}}>
		<rect x={6} y={10} width={148} height={180} rx={8} fill="#fff" stroke={COR.navy} strokeWidth={7} transform="rotate(-6 80 100)" />
		<rect x={30} y={44} width={100} height={70} rx={6} fill={COR.coral} transform="rotate(-6 80 100)" />
		<circle cx={80} cy={70} r={22} fill="#F2C6A0" transform="rotate(-6 80 100)" />
	</svg>
);

export const Tesoura: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={120 * s} height={120 * s} viewBox="0 0 120 120" style={{position: "absolute", left: x, top: y, transform: "rotate(18deg)"}}>
		<circle cx={30} cy={90} r={16} fill="none" stroke={COR.navy} strokeWidth={9} />
		<circle cx={70} cy={96} r={16} fill="none" stroke={COR.navy} strokeWidth={9} />
		<path d="M38 80 L96 14" stroke={COR.coral} strokeWidth={9} strokeLinecap="round" />
		<path d="M62 86 L100 20" stroke={COR.coral} strokeWidth={9} strokeLinecap="round" />
	</svg>
);

export const Lampada: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={160 * s} height={220 * s} viewBox="0 0 160 220" style={{position: "absolute", left: x, top: y}}>
		<circle cx={80} cy={80} r={64} fill={COR.amarelo} stroke={COR.navy} strokeWidth={9} />
		<rect x={58} y={138} width={44} height={30} rx={6} fill="#CFCFD8" stroke={COR.navy} strokeWidth={6} />
		{[0, 1, 2].map((i) => (
			<line key={i} x1={20 - i * 14} y1={30 + i * 20} x2={2 - i * 14} y2={20 + i * 20} stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
		))}
	</svg>
);

export const BonecaAdulta: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#FFF6E3"}) => (
	<svg width={140 * s} height={320 * s} viewBox="0 0 140 320" style={{position: "absolute", left: x, top: y}}>
		<path d="M50 90 L90 90 L96 220 Q96 260 70 260 Q44 260 44 220 Z" fill={cor} stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		<rect x={58} y={230} width={10} height={70} fill={COR.navy} opacity={0.5} />
		<rect x={72} y={230} width={10} height={70} fill={COR.navy} opacity={0.5} />
		<circle cx={70} cy={56} r={38} fill="#F2C6A0" stroke={COR.navy} strokeWidth={6} />
		<path d="M38 50 Q70 10 102 50 Q102 30 70 24 Q38 30 38 50 Z" fill="#8A5A3C" />
	</svg>
);

export const Gaveta: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={300 * s} height={220 * s} viewBox="0 0 300 220" style={{position: "absolute", left: x, top: y}}>
		<rect x={10} y={10} width={280} height={200} rx={10} fill="#8A5A3C" stroke={COR.navy} strokeWidth={9} />
		<rect x={30} y={100} width={240} height={90} rx={8} fill="#A8744E" stroke={COR.navy} strokeWidth={8} />
		<rect x={130} y={130} width={40} height={14} rx={6} fill={COR.navy} />
	</svg>
);

export const Vitrine: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={360 * s} height={420 * s} viewBox="0 0 360 420" style={{position: "absolute", left: x, top: y}}>
		<rect x={0} y={0} width={360} height={340} fill="#CFE9F5" stroke={COR.navy} strokeWidth={10} />
		<rect x={0} y={340} width={360} height={80} fill="#fff" stroke={COR.navy} strokeWidth={10} />
		<rect x={20} y={20} width={320} height={300} fill="#E8F4FA" opacity={0.6} />
	</svg>
);

export const BarracaFeira: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = COR.coral}) => (
	<svg width={300 * s} height={300 * s} viewBox="0 0 300 300" style={{position: "absolute", left: x, top: y}}>
		<path d="M0 90 L150 10 L300 90 Z" fill={cor} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		{[0, 1, 2, 3].map((i) => (
			<path key={i} d={`M${i * 75} 90 L${i * 75 + 37.5} 10 L${i * 75 + 75} 90 Z`} fill={i % 2 ? "#fff" : cor} opacity={0.9} />
		))}
		<rect x={20} y={90} width={260} height={180} fill="#fff" stroke={COR.navy} strokeWidth={8} />
	</svg>
);

export const Fabrica: React.FC<{x: number; y: number; w?: number; grande?: boolean}> = ({x, y, w = 280, grande = false}) => (
	<svg width={w} height={w * (grande ? 1.1 : 0.75)} viewBox="0 0 280 230" style={{position: "absolute", left: x, top: y}}>
		<rect x={10} y={90} width={260} height={140} fill="#fff" stroke={COR.navy} strokeWidth={9} />
		<path d="M10 90 L60 30 L110 90 Z" fill={COR.turquesa} stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
		{grande && <path d="M110 90 L160 30 L210 90 Z" fill={COR.coral} stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />}
		<rect x={200} y={40} width={26} height={70} fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} />
	</svg>
);

const CenaGancho: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFD9A0" />
			<circle cx={540} cy={900} r={340} fill="#FFE9C7" />
		</Bg>
		<div style={{position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 520, lineHeight: 1, color: COR.amarelo, WebkitTextStroke: `22px ${COR.navy}`, paintOrder: "stroke fill", textShadow: `0 12px 0 ${COR.navy}`}}>
			?
		</div>
		<BonecaAdulta x={470} y={760} s={1.1} />
		<Estrela x={110} y={620} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSala: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Sala />
		<Pos x={280} pesY={1200} largura={400}>
			<Personagem tipo="cliente" expr="neutro" largura={400} {...MAE} />
		</Pos>
		<Pos x={700} pesY={1260} largura={260}>
			<Personagem tipo="cliente" expr="feliz" largura={260} {...FILHA} />
		</Pos>
		<Etq x={620} y={600} texto="Anos 1950" cor="#fff" rot={-3} fonte={60} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaRecorte: React.FC = () => (
	<Palco fundo="#FFF0D6">
		<Bg>
			<Piso y={1230} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Pos x={620} pesY={1300} largura={280}>
			<Personagem tipo="cliente" expr="feliz" largura={280} {...FILHA} />
		</Pos>
		<RevistaRecorte x={150} y={700} s={1.3} />
		<RevistaRecorte x={330} y={560} s={0.9} />
		<Tesoura x={320} y={850} s={1.1} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPercebeu: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#CFD6F0" />
		</Bg>
		<Pos x={400} pesY={1230} largura={420}>
			<Personagem tipo="cliente" expr="pensando" largura={420} {...MAE} />
		</Pos>
		<Lampada x={650} y={420} s={1.1} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCriou: React.FC = () => (
	<Palco fundo="#DCE9C9">
		<Bg>
			<Piso y={1230} cor="#A9C783" linha="#98B873" />
		</Bg>
		<Pos x={260} pesY={1300} largura={400}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={400} {...MAE} />
		</Pos>
		<BonecaAdulta x={620} y={760} s={1.2} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaGaveta: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#CFD6F0" />
		</Bg>
		<Pos x={780} pesY={1230} largura={380}>
			<Personagem tipo="cliente" expr="triste" largura={380} {...PAI} />
		</Pos>
		<Gaveta x={60} y={780} s={1.1} />
		<Balao x={60} y={420} w={480}>
			Caro demais!
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaVitrine: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<Piso y={1280} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Vitrine x={430} y={360} s={1.1} />
		<BonecaAdulta x={540} y={480} s={0.95} />
		<Pos x={180} pesY={1340} largura={340}>
			<Personagem tipo="cliente" expr="surpreso" largura={340} {...MAE} />
		</Pos>
		<Etq x={620} y={300} texto="Europa, 1956" cor="#fff" rot={-3} fonte={56} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaReferencia: React.FC = () => (
	<Palco fundo="#FFF0D6">
		<Bg>
			<Piso y={1230} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<BonecaAdulta x={260} y={620} s={1.1} />
		<div style={{position: "absolute", left: 0, right: 0, top: 740, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 120, color: COR.navy}}>=</div>
		<BonecaAdulta x={620} y={620} s={1.1} cor="#FFE135" />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFeira: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<Piso y={1280} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<BarracaFeira x={120} y={420} s={1.0} />
		<BarracaFeira x={560} y={460} s={0.85} cor={COR.turquesa} />
		<Cartao x={700} y={760} w={320} topo="LANÇAMENTO" num="1959" base="FEIRA DE BRINQUEDOS" numFonte={120} baseFonte={34} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFabrica: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<Piso y={1280} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Fabrica x={60} y={900} w={220} />
		<svg width={160} height={100} viewBox="0 0 160 100" style={{position: "absolute", left: 360, top: 980}}>
			<path d="M10 70 L150 70 M110 20 L150 70 M110 120 L150 70" fill="none" stroke={COR.navy} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<Fabrica x={580} y={680} w={420} grande />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaUnidades: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={80} y={470} w={920} topo="VENDIDAS ATÉ HOJE" num="+1 BI" base="UNIDADES" numFonte={220} baseFonte={48} />
		<Estrela x={150} y={1150} s={80} />
		<Estrela x={900} y={1100} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={MAE.camisaCor} peleCor={MAE.peleCor} cabeloCor={MAE.cabeloCor} />;

export const QUADROS_BARBIE: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "2,2 s", titulo: "Sala", texto: "No início dos anos 1950, nos Estados Unidos, uma mãe observava a filha de 10 anos brincando na sala.", Cena: com({antes: "Uma mãe observava a filha de ", destaque: "10 anos"}, CenaSala)},
	{n: 3, tempo: "8,4 s", titulo: "Recorte", texto: "Em vez de bonecas bebê, a menina preferia recortar imagens de mulheres adultas de revistas.", Cena: com({antes: "A menina preferia ", destaque: "recortar revistas"}, CenaRecorte)},
	{n: 4, tempo: "13,8 s", titulo: "Percebeu", texto: "A mãe percebeu algo: as crianças não sonhavam só em ser mães, sonhavam com o futuro.", Cena: com({antes: "As crianças sonhavam com o ", destaque: "futuro"}, CenaPercebeu)},
	{n: 5, tempo: "19,2 s", titulo: "Criou a boneca", texto: "Ela própria decidiu desenvolver uma boneca com corpo e rosto de mulher adulta.", Cena: com({antes: "Desenvolveu uma ", destaque: "boneca adulta"}, CenaCriou)},
	{n: 6, tempo: "23,8 s", titulo: "Gaveta", texto: "Mas o projeto saiu caro demais, e o marido engavetou a ideia.", Cena: com({antes: "O marido ", destaque: "engavetou a ideia"}, CenaGaveta)},
	{n: 7, tempo: "27,8 s", titulo: "Vitrine", texto: "Anos depois, numa viagem à Europa, a mãe viu numa vitrine exatamente o que havia imaginado: uma boneca adulta, já pronta.", Cena: com({antes: "Numa vitrine na ", destaque: "Europa"}, CenaVitrine)},
	{n: 8, tempo: "35,2 s", titulo: "Referência", texto: "Usou aquilo como referência.", Cena: com({antes: "Usou como ", destaque: "referência"}, CenaReferencia)},
	{n: 9, tempo: "36,4 s", titulo: "Feira", texto: "De volta aos Estados Unidos, lançou o produto em 1959, numa feira de brinquedos.", Cena: com({antes: "Lançou o produto em ", destaque: "1959"}, CenaFeira)},
	{n: 10, tempo: "40,8 s", titulo: "Fábrica", texto: "O sucesso foi tão grande que a fábrica de casinhas de madeira do casal virou uma gigante do setor de brinquedos.", Cena: com({antes: "A fábrica virou uma ", destaque: "gigante do setor"}, CenaFabrica)},
	{n: 11, tempo: "48 s", titulo: "1 bilhão", texto: "Até hoje, mais de 1 bilhão de unidades já foram vendidas.", Cena: com({antes: "Mais de ", destaque: "1 bilhão de unidades"}, CenaUnidades)},
	{n: 12, tempo: "52 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCta},
	{n: 13, tempo: "56,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (4,5 s)", Cena: CardAnonima},
];

export const CapaFundoBarbie: React.FC = () => (
	<>
		<BonecaAdulta x={420} y={680} s={1.3} />
		<RevistaRecorte x={150} y={820} s={1.0} />
		<Estrela x={110} y={640} s={80} />
		<Estrela x={880} y={600} s={70} />
	</>
);
