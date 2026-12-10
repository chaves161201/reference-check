import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Anônima | indústria da música e a loja digital de 99 centavos (história 143). Nada de nome de empresa, produto ou fundador em nenhum frame da Parte 1.

const EXEC = {camisaCor: "#3B6EA5", cabeloCor: "#2B1B17", peleCor: "#D9A878"} as const;
const FORA = {camisaCor: "#14142B", cabeloCor: "#3A2A22", peleCor: "#F2C6A0"} as const;

export const Computador: React.FC<{x: number; y: number; s?: number; tela?: string}> = ({x, y, s = 1, tela = "#BFE6F2"}) => (
	<svg width={300 * s} height={260 * s} viewBox="0 0 300 260" style={{position: "absolute", left: x, top: y}}>
		<rect x={20} y={10} width={260} height={180} rx={14} fill="#E8E8F2" stroke={COR.navy} strokeWidth={9} />
		<rect x={40} y={30} width={220} height={140} rx={6} fill={tela} stroke={COR.navy} strokeWidth={5} />
		<rect x={125} y={190} width={50} height={40} fill="#E8E8F2" stroke={COR.navy} strokeWidth={7} />
		<rect x={80} y={228} width={140} height={20} rx={8} fill="#E8E8F2" stroke={COR.navy} strokeWidth={7} />
	</svg>
);

// Disco genérico (CD/vinil), sem logotipo de nenhuma marca.
export const Disco: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#fff"}) => (
	<svg width={220 * s} height={220 * s} viewBox="0 0 220 220" style={{position: "absolute", left: x, top: y}}>
		<circle cx={110} cy={110} r={96} fill={cor} stroke={COR.navy} strokeWidth={10} />
		<circle cx={110} cy={110} r={60} fill="none" stroke={COR.navy} strokeWidth={4} opacity={0.4} />
		<circle cx={110} cy={110} r={34} fill={COR.coral} stroke={COR.navy} strokeWidth={8} />
		<circle cx={110} cy={110} r={9} fill={COR.navy} />
	</svg>
);

export const SetaBaixa: React.FC<{x: number; y: number; w?: number; cor?: string}> = ({x, y, w = 200, cor = COR.coral}) => (
	<svg width={w} height={w * 1.1} viewBox="0 0 180 200" style={{position: "absolute", left: x, top: y}}>
		<path d="M90 10 L90 150 M40 110 L90 170 L140 110" fill="none" stroke={cor} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

export const SetaCima: React.FC<{x: number; y: number; w?: number; cor?: string}> = ({x, y, w = 200, cor = COR.coral}) => (
	<svg width={w} height={w * 1.1} viewBox="0 0 180 200" style={{position: "absolute", left: x, top: y}}>
		<path d="M90 190 L90 50 M40 90 L90 30 L140 90" fill="none" stroke={cor} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

// Carimbo "fechado" sobre o disco (o Napster é um fato lateral do .md, não é a resposta do jogo).
export const Carimbo: React.FC<{x: number; y: number; texto: string}> = ({x, y, texto}) => (
	<div
		style={{
			position: "absolute",
			left: x,
			top: y,
			border: `10px solid ${COR.coral}`,
			borderRadius: 16,
			padding: "10px 28px",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 56,
			letterSpacing: 4,
			color: COR.coral,
			textTransform: "uppercase",
			transform: "rotate(-10deg)",
			background: "rgba(255,255,255,0.75)",
		}}
	>
		{texto}
	</div>
);

// Duas peças de quebra-cabeça que não se encaixam (catálogos fragmentados).
export const Quebrado: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={420 * s} height={220 * s} viewBox="0 0 420 220" style={{position: "absolute", left: x, top: y}}>
		<path d="M20 60 H150 V30 Q150 0 180 0 Q210 0 210 30 V60 H190 V140 H20 Z" fill={COR.turquesa} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<path d="M250 60 H380 V140 H250 V110 Q250 80 220 80 Q190 80 190 110" fill={COR.coral} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
	</svg>
);

// Lâmpada genérica (ideia/oportunidade).
export const Lampada: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={200 * s} height={280 * s} viewBox="0 0 200 280" style={{position: "absolute", left: x, top: y}}>
		<circle cx={100} cy={100} r={80} fill={COR.amarelo} stroke={COR.navy} strokeWidth={10} />
		<rect x={70} y={170} width={60} height={50} rx={10} fill="#E8E8F2" stroke={COR.navy} strokeWidth={8} />
		<line x1={78} y1={200} x2={122} y2={200} stroke={COR.navy} strokeWidth={6} />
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
		<Computador x={380} y={820} s={1.1} />
		<Estrela x={110} y={620} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCrisePirataria: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Disco x={120} y={500} s={1.1} />
		<Disco x={320} y={620} s={0.8} cor="#E8E8F2" />
		<SetaBaixa x={560} y={540} w={180} />
		<Etq x={580} y={900} texto="Pirataria" cor="#fff" rot={-2} fonte={58} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaMargem: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Cartao x={60} y={440} w={420} topo="MARGEM" num="20%" base="DE LUCRO" numFonte={140} baseFonte={38} />
		<Cartao x={560} y={620} w={440} topo="CAIU PARA" num="5%" base="DE LUCRO" numFonte={140} baseFonte={38} />
		<SetaBaixa x={460} y={520} w={150} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFechouNapster: React.FC = () => (
	<Palco fundo="#D5D8E8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#C4C8DC" />
			<Piso y={1170} cor="#A9AEC8" linha="#989DB8" />
		</Bg>
		<Disco x={340} y={620} s={1.4} cor="#fff" />
		<Carimbo x={300} y={680} texto="Fechado" />
		<Etq x={100} y={460} texto="Napster" cor={COR.amarelo} rot={-3} fonte={64} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaContinuou: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Disco x={140} y={760} s={0.9} />
		<Disco x={620} y={560} s={0.9} cor="#E8E8F2" />
		<Disco x={420} y={440} s={0.7} />
		<SetaCima x={760} y={700} w={190} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAdmitiu: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Cartao x={60} y={440} w={420} topo="EM" num="2002" base="SEM SOLUÇÃO" numFonte={150} baseFonte={38} />
		<Pos x={700} pesY={1235} largura={340}>
			<Personagem tipo="fabricante" expr="triste" espelhar largura={340} {...EXEC} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFragmentados: React.FC = () => (
	<Palco fundo="#D5D8E8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#C4C8DC" />
			<Piso y={1170} cor="#A9AEC8" linha="#989DB8" />
		</Bg>
		<Quebrado x={320} y={700} s={1.3} />
		<Etq x={110} y={460} texto="Catálogos" cor="#fff" rot={-2} fonte={58} />
		<Etq x={160} y={600} texto="fragmentados" cor={COR.coral} rot={2} fonte={50} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaOportunidade: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#D9F0FF" />
			<Piso y={1170} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Lampada x={420} y={440} s={1.3} />
		<Etq x={90} y={880} texto="Fora do setor" cor={COR.amarelo} rot={-2} fonte={58} />
		<Pos x={760} pesY={1235} largura={320}>
			<Personagem tipo="cliente" expr="pensando" largura={320} {...FORA} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDecisao: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Computador x={120} y={760} s={1.2} tela="#FFE98A" />
		<Balao x={420} y={420} w={540}>
			Vamos arriscar.
		</Balao>
		<Etq x={430} y={980} texto="Decisão radical" cor="#fff" rot={2} fonte={54} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPreco: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Cartao x={60} y={440} w={420} topo="CADA MÚSICA" num="99¢" base="DE DÓLAR" numFonte={150} baseFonte={40} />
		<Cartao x={560} y={640} w={440} topo="META SECRETA" num="1.000.000" base="NO PRIMEIRO ANO" numFonte={100} baseFonte={36} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLancamento: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1150} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Cartao x={60} y={440} w={420} topo="EM ABRIL DE" num="2003" base="LOJA NO AR" numFonte={140} baseFonte={38} />
		<Cartao x={560} y={640} w={440} topo="1ª SEMANA" num="1.000.000" base="VENDIDAS" numFonte={100} baseFonte={36} />
		<Estrela x={900} y={520} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const QUADROS_ITUNES: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "3 s", titulo: "Crise", texto: "No início dos anos 2000, a indústria da música enfrentava uma crise grave de pirataria.", Cena: com({antes: "A indústria da música enfrentava uma ", destaque: "crise grave de pirataria"}, CenaCrisePirataria)},
	{n: 3, tempo: "8 s", titulo: "Margem", texto: "A margem de lucro das gravadoras tinha caído de 20% para 5%.", Cena: com({antes: "A margem de lucro caiu de ", destaque: "20% para 5%"}, CenaMargem)},
	{n: 4, tempo: "13 s", titulo: "Napster", texto: "A reação foi processar usuários e fechar o Napster.", Cena: com({antes: "A reação foi fechar o ", destaque: "Napster"}, CenaFechouNapster)},
	{n: 5, tempo: "17 s", titulo: "Continuou", texto: "Deu certo com o Napster, mas a pirataria continuou crescendo nos anos seguintes.", Cena: com({antes: "Mesmo assim, ", destaque: "continuou crescendo"}, CenaContinuou)},
	{n: 6, tempo: "22 s", titulo: "2002", texto: "Em 2002, a indústria admitiu que não conseguia vencer essa briga.", Cena: com({antes: "Em ", destaque: "2002", depois: ", admitiu que não conseguia vencer"}, CenaAdmitiu)},
	{n: 7, tempo: "27 s", titulo: "Fragmentados", texto: "Tentou criar serviços próprios, mas as gravadoras rivais brigavam entre si, e os catálogos ficavam fragmentados.", Cena: com({antes: "As gravadoras brigavam entre si, e os catálogos ficavam ", destaque: "fragmentados"}, CenaFragmentados)},
	{n: 8, tempo: "33 s", titulo: "Oportunidade", texto: "Uma empresa de fora do setor, sem nenhum histórico em música, viu ali uma oportunidade.", Cena: com({antes: "Uma empresa de ", destaque: "fora do setor", depois: " viu ali uma oportunidade"}, CenaOportunidade)},
	{n: 9, tempo: "39 s", titulo: "Decisão", texto: "Comprou um pequeno software que organizava músicas no computador e tomou uma decisão radical.", Cena: com({antes: "Comprou um pequeno ", destaque: "software", depois: " e tomou uma decisão radical"}, CenaDecisao)},
	{n: 10, tempo: "44 s", titulo: "Preço", texto: "Cada música custaria 99 centavos de dólar, e a meta secreta era vender 1 milhão no primeiro ano.", Cena: com({antes: "Cada música custaria ", destaque: "99 centavos", depois: ", e a meta era vender 1 milhão"}, CenaPreco)},
	{n: 11, tempo: "49 s", titulo: "Lançamento", texto: "Em abril de 2003, a loja foi lançada e vendeu 1 milhão de músicas na primeira semana.", Cena: com({antes: "Em abril de 2003, a loja vendeu ", destaque: "1 milhão de músicas", depois: " na primeira semana"}, CenaLancamento)},
	{n: 12, tempo: "53 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCta},
	{n: 13, tempo: "57,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (4,5 s)", Cena: CardAnonima},
];

export const CapaFundoItunes: React.FC = () => (
	<>
		<Computador x={380} y={820} s={1.15} />
		<Disco x={120} y={680} s={0.7} />
		<Disco x={830} y={640} s={0.6} cor="#E8E8F2" />
		<Estrela x={110} y={560} s={80} />
		<Estrela x={910} y={600} s={70} />
	</>
);
