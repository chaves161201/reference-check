import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardAnonima, Cartao, CtaDireto, Etq, Carro, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Anônima | locadora de veículos (história 102). Nada de nome de empresa, fundador ou marca em nenhum frame da Parte 1.

const OFF = {camisaCor: "#FFFFFF", cabeloCor: "#2B1B17", peleCor: "#F2C6A0"} as const;
const SOCIO = {camisaCor: "#3B6EA5", cabeloCor: "#1E1410", peleCor: "#B97A56"} as const;

// Envelope/documento genérico, sem logotipo.
export const Envelope: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={160 * s} height={120 * s} viewBox="0 0 160 120" style={{position: "absolute", left: x, top: y}}>
		<rect x={6} y={6} width={148} height={108} rx={8} fill="#fff" stroke={COR.navy} strokeWidth={8} />
		<path d="M10 12 L80 68 L150 12" fill="none" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
	</svg>
);

// Fachada genérica de locadora: sem nome, sem logo — só carros estacionados na frente.
export const Fachada: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 760}) => (
	<svg width={w} height={w * 0.6} viewBox="0 0 760 456" style={{position: "absolute", left: x, top: y}}>
		<rect x={40} y={120} width={680} height={336} fill="#F7E3C0" stroke={COR.navy} strokeWidth={10} />
		<path d="M20 120 L740 120 L710 36 L50 36 Z" fill={COR.coral} stroke={COR.navy} strokeWidth={10} strokeLinejoin="round" />
		<rect x={90} y={210} width={220} height={190} rx={10} fill="#BFE6F2" stroke={COR.navy} strokeWidth={8} />
		<rect x={450} y={210} width={220} height={246} rx={10} fill="#8A6B4A" stroke={COR.navy} strokeWidth={8} />
	</svg>
);

// Tabela de preços pregada na parede, sem nome de marca — só valores.
const TabelaPrecos: React.FC<{x: number; y: number}> = ({x, y}) => (
	<div
		style={{
			position: "absolute",
			left: x,
			top: y,
			width: 420,
			background: "#fff",
			border: `8px solid ${COR.navy}`,
			borderRadius: 14,
			padding: "20px 24px",
			fontFamily: FONTE,
			fontWeight: 700,
			color: COR.navy,
			transform: "rotate(-1.5deg)",
			boxShadow: "0 10px 18px rgba(0,0,0,0.25)",
		}}
	>
		{["Diária", "Semanal", "Mensal"].map((r, i) => (
			<div
				key={r}
				style={{display: "flex", justifyContent: "space-between", fontSize: 38, padding: "10px 0", borderTop: i ? `3px solid ${COR.navy}22` : undefined}}
			>
				<span>{r}</span>
				<span style={{color: COR.coral}}>{"$".repeat(i + 1)}</span>
			</div>
		))}
	</div>
);

const SetaAlta: React.FC<{x: number; y: number; w?: number; cor?: string}> = ({x, y, w = 340, cor = COR.coral}) => (
	<svg width={w} height={w * 0.6} viewBox="0 0 340 204" style={{position: "absolute", left: x, top: y}}>
		<path d="M10 190 L110 110 L170 150 L320 20" stroke={cor} strokeWidth={16} strokeLinecap="round" fill="none" />
		<path d="M250 14 L326 16 L320 92" stroke={cor} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" />
	</svg>
);

const Bomba: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={220 * s} height={320 * s} viewBox="0 0 220 320" style={{position: "absolute", left: x, top: y}}>
		<rect x={30} y={40} width={160} height={240} rx={16} fill="#fff" stroke={COR.navy} strokeWidth={10} />
		<rect x={54} y={70} width={112} height={90} rx={8} fill={COR.turquesa} stroke={COR.navy} strokeWidth={7} />
		<circle cx={110} cy={210} r={26} fill={COR.coral} stroke={COR.navy} strokeWidth={7} />
		<path d="M190 100 Q214 100 214 140 L214 260 Q214 280 196 280" fill="none" stroke={COR.navy} strokeWidth={10} strokeLinecap="round" />
	</svg>
);

const Relogio: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={240 * s} height={240 * s} viewBox="0 0 240 240" style={{position: "absolute", left: x, top: y}}>
		<circle cx={120} cy={120} r={108} fill="#fff" stroke={COR.navy} strokeWidth={12} />
		<circle cx={120} cy={120} r={10} fill={COR.navy} />
		<line x1={120} y1={120} x2={120} y2={48} stroke={COR.navy} strokeWidth={10} strokeLinecap="round" />
		<line x1={120} y1={120} x2={172} y2={150} stroke={COR.navy} strokeWidth={10} strokeLinecap="round" />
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
		<div style={{position: "absolute", left: 220, top: 820}}>
			<Carro w={640} cor={COR.navy} vidro="#4B4E8A" />
		</div>
		<Estrela x={110} y={620} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDocumento: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1150} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Fachada x={420} y={560} w={560} />
		<Etq x={110} y={440} texto="Anos 1960" cor="#fff" rot={-3} fonte={56} />
		<Pos x={210} pesY={1235} largura={340}>
			<Personagem tipo="cliente" expr="neutro" largura={340} {...OFF} />
		</Pos>
		<Envelope x={330} y={1020} s={1.3} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaTabela: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<TabelaPrecos x={560} y={420} />
		<Pos x={260} pesY={1235} largura={380}>
			<Personagem tipo="cliente" expr="pensando" largura={380} {...OFF} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPensou: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Pos x={300} pesY={1190} largura={420}>
			<Personagem tipo="cliente" expr="surpreso" largura={420} {...OFF} />
		</Pos>
		<Balao x={440} y={400} w={560}>
			Um dia vou ter um negócio desses!
		</Balao>
		<Estrela x={110} y={980} s={80} />
		<Estrela x={900} y={520} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAbriu: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1150} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Cartao x={60} y={440} w={400} topo="EM" num="1973" base="NOVO NEGÓCIO" numFonte={150} baseFonte={38} />
		<Fachada x={560} y={620} w={480} />
		<Pos x={640} pesY={1235} largura={300}>
			<Personagem tipo="cliente" expr="feliz" largura={300} {...OFF} />
		</Pos>
		<Pos x={880} pesY={1235} largura={280}>
			<Personagem tipo="cliente" expr="feliz" espelhar largura={280} {...SOCIO} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCrise: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Bomba x={120} y={700} s={1.2} />
		<SetaAlta x={520} y={560} w={420} />
		<Etq x={550} y={980} texto="Crise do petróleo" cor="#fff" rot={-2} fonte={50} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDiferenciais: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<SetaAlta x={90} y={470} w={360} cor={COR.navy} />
		<Etq x={470} y={520} texto="Diferenciais" cor={COR.amarelo} rot={3} fonte={64} />
		<Pos x={300} pesY={1235} largura={360}>
			<Personagem tipo="cliente" expr="pensando" largura={360} {...OFF} />
		</Pos>
		<Pos x={740} pesY={1235} largura={300}>
			<Personagem tipo="cliente" expr="pensando" espelhar largura={300} {...SOCIO} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Cena24h: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={60} y={440} w={360} topo="ABERTO" num="24H" base="TODO DIA" numFonte={140} baseFonte={38} />
		<Cartao x={460} y={440} w={360} topo="A SEMANA" num="7" base="DIAS" numFonte={150} baseFonte={38} />
		<div style={{position: "absolute", left: 820, top: 900}}>
			<Carro w={260} cor={COR.amarelo} />
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAluguelHora: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Relogio x={140} y={460} s={1.3} />
		<Etq x={460} y={520} texto="Aluguel por hora" cor="#fff" rot={-3} fonte={54} />
		<Etq x={430} y={660} texto="Inédito no país" cor={COR.amarelo} rot={2} fonte={46} />
		<div style={{position: "absolute", left: 620, top: 900}}>
			<Carro w={380} cor={COR.coral} />
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFrota: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
		</Bg>
		<Cartao x={60} y={460} w={420} topo="DE" num="6" base="CARROS" numFonte={160} baseFonte={40} />
		<Cartao x={560} y={620} w={460} topo="EM 5 ANOS, PARA" num="500" base="CARROS" numFonte={130} baseFonte={40} />
		<div style={{position: "absolute", left: 120, top: 900}}>
			<Carro w={220} cor={COR.coral} />
		</div>
		<div style={{position: "absolute", left: 340, top: 940}}>
			<Carro w={220} cor={COR.amarelo} />
		</div>
		<div style={{position: "absolute", left: 560, top: 980}}>
			<Carro w={220} cor={COR.turquesa} />
		</div>
		<Estrela x={900} y={1020} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaMaior: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1130} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<rect x={420} y={760} width={260} height={370} fill="#fff" stroke={COR.navy} strokeWidth={9} />
			<text x={550} y={1000} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={220} fill={COR.navy}>1</text>
		</svg>
		<Etq x={70} y={430} texto="América Latina" cor="#fff" rot={-2} fonte={56} />
		<Etq x={120} y={660} texto="No seu setor" cor={COR.amarelo} rot={2} fonte={48} />
		<div style={{position: "absolute", left: 700, top: 900}}>
			<Carro w={300} cor={COR.coral} />
		</div>
		<Estrela x={900} y={480} s={80} />
		<Estrela x={900} y={640} s={60} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const QUADROS_LOCALIZA: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "3 s", titulo: "Documento", texto: "Nos anos 1960, um office-boy de 17 anos entregou um documento numa locadora de veículos.", Cena: com({antes: "O office-boy entregou um documento numa ", destaque: "locadora de veículos"}, CenaDocumento)},
	{n: 3, tempo: "8 s", titulo: "Tabela", texto: "Parou diante da tabela de preços na parede e fez a conta de cabeça.", Cena: com({antes: "Parou diante da ", destaque: "tabela de preços"}, CenaTabela)},
	{n: 4, tempo: "13 s", titulo: "Pensou", texto: "O resultado foi tão alto que ele pensou: um dia vou ter um negócio desses.", Cena: com({antes: "Pensou: ", destaque: "um dia vou ter um negócio desses"}, CenaPensou)},
	{n: 5, tempo: "18 s", titulo: "1973", texto: "Anos depois, em 1973, conseguiu financiamento e abriu sua própria locadora, com um sócio.", Cena: com({antes: "Em ", destaque: "1973", depois: ", abriu sua própria locadora"}, CenaAbriu)},
	{n: 6, tempo: "24 s", titulo: "Crise", texto: "Mas escolheu o pior momento possível: a maior crise do petróleo da história.", Cena: com({antes: "O pior momento possível: a maior ", destaque: "crise do petróleo"}, CenaCrise)},
	{n: 7, tempo: "29 s", titulo: "Diferenciais", texto: "Os preços dos combustíveis dispararam, e os dois tiveram que criar diferenciais para sobreviver.", Cena: com({antes: "Tiveram que criar ", destaque: "diferenciais", depois: " para sobreviver"}, CenaDiferenciais)},
	{n: 8, tempo: "34 s", titulo: "24h", texto: "Passaram a atender 24 horas por dia, os 7 dias da semana, com o tanque sempre cheio.", Cena: com({antes: "Atendiam ", destaque: "24 horas", depois: " por dia, os 7 dias da semana"}, Cena24h)},
	{n: 9, tempo: "40 s", titulo: "Aluguel por hora", texto: "E criaram o aluguel por hora, algo que ninguém fazia no país.", Cena: com({antes: "Criaram o ", destaque: "aluguel por hora"}, CenaAluguelHora)},
	{n: 10, tempo: "44 s", titulo: "Frota", texto: "Em 5 anos, a frota saltou de 6 para 500 carros.", Cena: com({antes: "Em 5 anos, a frota saltou de 6 para ", destaque: "500 carros"}, CenaFrota)},
	{n: 11, tempo: "48 s", titulo: "Maior", texto: "A locadora chegou a ser a maior da América Latina no seu setor.", Cena: com({antes: "Chegou a ser a ", destaque: "maior da América Latina"}, CenaMaior)},
	{n: 12, tempo: "52 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCta},
	{n: 13, tempo: "55 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (4,5 s)", Cena: CardAnonima},
];

export const CapaFundoLocaliza: React.FC = () => (
	<>
		<Fachada x={150} y={780} w={780} />
		<Estrela x={110} y={560} s={80} />
		<Estrela x={910} y={600} s={70} />
	</>
);
