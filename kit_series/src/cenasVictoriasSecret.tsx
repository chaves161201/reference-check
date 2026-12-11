import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardAnonima, Cartao, CtaDireto, Etq, FundoEscritorio, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Anônima | rede de lingerie (história 80). Nada de nome de marca, de fundador nem do estado da sede em nenhum frame.

export const EMP = {camisaCor: "#5B4636", cabeloCor: "#2B1B17", peleCor: "#D9A066"} as const;
export const EXEC = {camisaCor: COR.navy, cabeloCor: "#3A2A20", peleCor: "#F2C6A0"} as const;
export const CLI = {camisaCor: COR.coral, cabeloCor: "#1E1410", peleCor: "#B97A56"} as const;

export const Laco: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = COR.coral}) => (
	<svg width={220 * s} height={160 * s} viewBox="0 0 220 160" style={{position: "absolute", left: x, top: y}}>
		<path d="M108 80 L24 24 Q6 14 10 44 Q14 78 60 80 Z" fill={cor} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<path d="M112 80 L196 24 Q214 14 210 44 Q206 78 160 80 Z" fill={cor} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<circle cx={110} cy={80} r={22} fill={cor} stroke={COR.navy} strokeWidth={8} />
	</svg>
);

export const Vitrines: React.FC<{x: number; y: number; w?: number; n?: number}> = ({x, y, w = 740, n = 6}) => (
	<svg width={w} height={(w / n) * 1.3} viewBox={`0 0 ${n * 120} 156`} style={{position: "absolute", left: x, top: y}}>
		{Array.from({length: n}).map((_, i) => (
			<g key={i}>
				<rect x={i * 120 + 8} y={8} width={104} height={110} rx={6} fill="#fff" stroke={COR.navy} strokeWidth={7} />
				<rect x={i * 120 + 8} y={118} width={104} height={30} fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} />
			</g>
		))}
	</svg>
);

export const Presente: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = COR.coral}) => (
	<svg width={220 * s} height={210 * s} viewBox="0 0 220 210" style={{position: "absolute", left: x, top: y}}>
		<rect x={16} y={80} width={188} height={120} fill={cor} stroke={COR.navy} strokeWidth={9} />
		<rect x={16} y={80} width={188} height={34} fill="#fff" opacity={0.3} />
		<rect x={92} y={80} width={36} height={120} fill={COR.amarelo} stroke={COR.navy} strokeWidth={6} />
		<rect x={0} y={54} width={220} height={34} fill={COR.amarelo} stroke={COR.navy} strokeWidth={7} />
		<path d="M110 54 Q60 -10 36 30 Q22 54 70 54 Z" fill={cor} stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
		<path d="M110 54 Q160 -10 184 30 Q198 54 150 54 Z" fill={cor} stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
	</svg>
);

export const NotasPerfume: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={300 * s} height={260 * s} viewBox="0 0 300 260" style={{position: "absolute", left: x, top: y}}>
		<rect x={30} y={120} width={70} height={110} rx={10} fill="#fff" stroke={COR.navy} strokeWidth={8} />
		<rect x={50} y={90} width={30} height={34} fill={COR.coral} stroke={COR.navy} strokeWidth={6} />
		<path d="M60 70 Q50 40 65 20" fill="none" stroke="#B8B8CC" strokeWidth={6} strokeLinecap="round" />
		<path d="M66 62 Q78 36 70 14" fill="none" stroke="#B8B8CC" strokeWidth={6} strokeLinecap="round" />
		<g transform="translate(150,30)">
			<circle cx={0} cy={60} r={16} fill={COR.navy} />
			<rect x={14} y={-10} width={5} height={70} fill={COR.navy} />
			<path d="M19 -10 L60 -26" stroke={COR.navy} strokeWidth={5} />
		</g>
		<g transform="translate(220,120)">
			<circle cx={0} cy={60} r={16} fill={COR.navy} />
			<rect x={14} y={-10} width={5} height={70} fill={COR.navy} />
			<path d="M19 -10 L60 -26" stroke={COR.navy} strokeWidth={5} />
		</g>
	</svg>
);

export const Globo: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 170}) => (
	<svg width={r * 2} height={r * 2} viewBox="0 0 340 340" style={{position: "absolute", left: x, top: y}}>
		<circle cx={170} cy={170} r={150} fill="#D9F0FF" stroke={COR.navy} strokeWidth={10} />
		<ellipse cx={170} cy={170} rx={150} ry={56} fill="none" stroke={COR.navy} strokeWidth={6} />
		<line x1={20} y1={170} x2={320} y2={170} stroke={COR.navy} strokeWidth={6} />
		<ellipse cx={170} cy={170} rx={70} ry={150} fill="none" stroke={COR.navy} strokeWidth={6} />
		<path d="M150 90 L190 90 L190 118 L210 118 L210 150 L130 150 L130 118 L150 118 Z" fill={COR.amarelo} stroke={COR.navy} strokeWidth={6} strokeLinejoin="round" />
	</svg>
);

export const MapaEUA: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 420}) => (
	<svg width={w} height={w * 0.62} viewBox="0 0 420 260" style={{position: "absolute", left: x, top: y}}>
		<path
			d="M18 70 L70 50 L140 58 L170 40 L230 46 L270 30 L340 48 L392 70 L404 110 L370 150 L330 142 L300 176 L250 182 L210 210 L160 200 L120 220 L70 190 L40 150 L52 110 Z"
			fill="#8FD6F0"
			stroke={COR.navy}
			strokeWidth={9}
			strokeLinejoin="round"
		/>
		<path d="M200 110 l14 -22 14 22 -24 10 z" fill={COR.coral} stroke={COR.navy} strokeWidth={5} strokeLinejoin="round" />
	</svg>
);

const CenaGancho: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#F9C6D6" />
			<circle cx={540} cy={900} r={340} fill="#FDE7EE" />
		</Bg>
		<div style={{position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 520, lineHeight: 1, color: COR.coral, WebkitTextStroke: `22px ${COR.navy}`, paintOrder: "stroke fill", textShadow: `0 12px 0 ${COR.navy}`}}>
			?
		</div>
		<Laco x={440} y={740} s={1.3} />
		<Estrela x={110} y={620} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDilema: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<FundoEscritorio />
		<Pos x={760} pesY={1180} largura={400}>
			<Personagem tipo="cliente" expr="pensando" largura={400} {...EXEC} />
		</Pos>
		<Etq x={70} y={470} texto="Poder no trabalho" cor="#fff" rot={-3} fonte={56} />
		<Laco x={160} y={820} s={0.9} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLojasFalidas: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<Piso y={1170} cor="#C9C9D6" linha="#B5B5C4" />
		</Bg>
		<Vitrines x={170} y={520} w={740} n={6} />
		<Cartao x={720} y={760} w={320} topo="EM 1982" num="6" base="LOJAS FALIDAS" numFonte={150} baseFonte={34} />
		<Pos x={210} pesY={1180} largura={340}>
			<Personagem tipo="fabricante" expr="pensando" largura={340} {...EMP} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPresenteHomem: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Presente x={620} y={700} s={1.2} />
		<Pos x={260} pesY={1180} largura={380}>
			<Personagem tipo="cliente" expr="neutro" bracoAlto largura={380} {...CLI} />
		</Pos>
		<Balao x={60} y={420} w={460}>
			É para ela!
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaVirada: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#F9C6D6" />
			<Piso y={1170} cor="#E8B6C9" linha="#D9A3BA" />
		</Bg>
		<Pos x={300} pesY={1180} largura={420}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={420} {...CLI} />
		</Pos>
		<Laco x={650} y={640} s={1.1} />
		<Etq x={620} y={900} texto="Luxo e sedução" cor={COR.amarelo} rot={3} fonte={54} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSom: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<FundoEscritorio parede="#F3E9D8" />
		<NotasPerfume x={120} y={560} s={1.3} />
		<Pos x={720} pesY={1180} largura={380}>
			<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={380} {...EMP} />
		</Pos>
		<Etq x={560} y={460} texto="Vivaldi e Bach" cor="#fff" rot={-2} fonte={52} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaGlamour: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<Piso y={1300} cor="#B8E2F5" linha="#A6D4EA" />
		</Bg>
		<Globo x={380} y={520} r={170} />
		<Estrela x={130} y={520} s={70} />
		<Estrela x={880} y={460} s={60} />
		<Etq x={250} y={1030} texto="Será que é europeia?" cor="#fff" rot={-2} fonte={52} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaMentira: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<Piso y={1300} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<MapaEUA x={330} y={500} w={420} />
		<Etq x={300} y={1030} texto="Sede real" cor={COR.amarelo} rot={-2} fonte={58} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFaturamento82: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
		</Bg>
		<Cartao x={150} y={620} w={780} topo="EM 1982" num="US$ 7 MI" base="DE FATURAMENTO POR ANO" numFonte={130} baseFonte={38} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFaturamento92: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#F9C6D6" />
		</Bg>
		<Cartao x={120} y={600} w={840} topo="10 ANOS DEPOIS" num="US$ 1,8 BI" base="POR ANO" numFonte={120} baseFonte={38} />
		<svg width={220} height={220} viewBox="0 0 120 120" style={{position: "absolute", left: 830, top: 520}}>
			<path d="M10 100 L40 60 L65 80 L108 20" fill="none" stroke={COR.navy} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
			<path d="M80 20 L108 20 L108 48" fill="none" stroke={COR.navy} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaHoje: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1300} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={120} y={580} w={840} topo="HOJE" num="US$ 6,5 BI" base="DE FATURAMENTO POR ANO" numFonte={120} baseFonte={36} />
		<svg width={260} height={160} viewBox="0 0 260 160" style={{position: "absolute", left: 410, top: 1080}}>
			{[40, 70, 60, 100, 130].map((h, i) => (
				<rect key={i} x={i * 50 + 6} y={150 - h} width={36} height={h} rx={6} fill={i === 4 ? COR.coral : "#fff"} stroke={COR.navy} strokeWidth={7} />
			))}
		</svg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const QUADROS_VICTORIASSECRET: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "2,5 s", titulo: "Dilema", texto: "Nos anos 1980, mulheres queriam poder no trabalho sem perder a feminilidade.", Cena: com({antes: "Queriam poder sem perder a ", destaque: "feminilidade"}, CenaDilema)},
	{n: 3, tempo: "7,7 s", titulo: "Lojas falidas", texto: "Um empresário do varejo percebeu essa brecha e, em 1982, comprou uma rede de seis lojas de lingerie falida.", Cena: com({antes: "Comprou uma rede de ", destaque: "seis lojas falidas"}, CenaLojasFalidas)},
	{n: 4, tempo: "15,3 s", titulo: "Presente", texto: "A loja original vendia para os homens comprarem para as mulheres.", Cena: com({antes: "Vendia para os ", destaque: "homens", depois: " comprarem"}, CenaPresenteHomem)},
	{n: 5, tempo: "18,9 s", titulo: "Virada", texto: "Ele passou a vender direto para a mulher, como experiência de luxo e sedução.", Cena: com({antes: "Virou experiência de ", destaque: "luxo e sedução"}, CenaVirada)},
	{n: 6, tempo: "23,2 s", titulo: "Som ambiente", texto: "Treinou os funcionários, decorou as lojas com sofisticação e colocou Vivaldi e Bach no som ambiente.", Cena: com({antes: "Música clássica: ", destaque: "Vivaldi e Bach"}, CenaSom)},
	{n: 7, tempo: "29,5 s", titulo: "Glamour europeu", texto: "A marca ficou tão associada ao glamour europeu que o público a imaginava de outro continente.", Cena: com({antes: "O público a imaginava de ", destaque: "outro continente"}, CenaGlamour)},
	{n: 8, tempo: "34,5 s", titulo: "Mentira", texto: "Era mentira: a sede sempre esteve nos Estados Unidos.", Cena: com({antes: "Era ", destaque: "mentira"}, CenaMentira)},
	{n: 9, tempo: "38 s", titulo: "7 milhões", texto: "Em 1982, a empresa faturava 7 milhões de dólares por ano.", Cena: com({antes: "Faturava ", destaque: "7 milhões de dólares"}, CenaFaturamento82)},
	{n: 10, tempo: "42,5 s", titulo: "1,8 bilhão", texto: "Dez anos depois, já passava de 1 bilhão e 800 milhões de dólares anuais.", Cena: com({antes: "Passava de ", destaque: "1 bilhão e 800 milhões"}, CenaFaturamento92)},
	{n: 11, tempo: "47,3 s", titulo: "Hoje", texto: "Hoje, fatura mais de 6 bilhões e meio de dólares por ano.", Cena: com({antes: "Hoje, fatura mais de ", destaque: "6 bilhões e meio"}, CenaHoje)},
	{n: 12, tempo: "50,6 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCta},
	{n: 13, tempo: "53 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (4,5 s)", Cena: CardAnonima},
];

export const CapaFundoVictoriasSecret: React.FC = () => (
	<>
		<Laco x={300} y={760} s={1.6} />
		<Presente x={620} y={820} s={1.0} />
		<Estrela x={110} y={640} s={80} />
		<Estrela x={900} y={700} s={60} />
	</>
);
