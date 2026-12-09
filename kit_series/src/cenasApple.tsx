import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Anônima | fundador demitido que volta (história 91). Nada de nome de marca em nenhum frame da Parte 1.

export const FUN = {camisaCor: "#14142B", cabeloCor: "#3A2A22", peleCor: "#F2C6A0"} as const;
export const EXE = {camisaCor: "#8A8AA8", cabeloCor: "#B8B8C8", peleCor: "#E8B896"} as const;

export const Predio: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#fff"}) => (
	<svg width={260 * s} height={420 * s} viewBox="0 0 260 420" style={{position: "absolute", left: x, top: y}}>
		<rect x={20} y={20} width={220} height={390} fill={cor} stroke={COR.navy} strokeWidth={9} />
		{[0, 1, 2, 3].map((r) =>
			[0, 1].map((c) => <rect key={`${r}${c}`} x={55 + c * 95} y={55 + r * 80} width={60} height={46} fill="#BFE6F2" stroke={COR.navy} strokeWidth={5} />),
		)}
		<rect x={100} y={350} width={60} height={60} fill="#8A6B4A" stroke={COR.navy} strokeWidth={5} />
	</svg>
);

export const Computador: React.FC<{x: number; y: number; s?: number; tela?: string}> = ({x, y, s = 1, tela = "#BFE6F2"}) => (
	<svg width={300 * s} height={260 * s} viewBox="0 0 300 260" style={{position: "absolute", left: x, top: y}}>
		<rect x={20} y={10} width={260} height={180} rx={14} fill="#E8E8F2" stroke={COR.navy} strokeWidth={9} />
		<rect x={40} y={30} width={220} height={140} rx={6} fill={tela} stroke={COR.navy} strokeWidth={5} />
		<rect x={125} y={190} width={50} height={40} fill="#E8E8F2" stroke={COR.navy} strokeWidth={7} />
		<rect x={80} y={228} width={140} height={20} rx={8} fill="#E8E8F2" stroke={COR.navy} strokeWidth={7} />
	</svg>
);

export const Claquete: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={300 * s} height={260 * s} viewBox="0 0 300 260" style={{position: "absolute", left: x, top: y}}>
		<rect x={20} y={80} width={260} height={160} fill="#fff" stroke={COR.navy} strokeWidth={9} />
		<path d="M14 80 L40 20 L280 50 L270 80 Z" fill={COR.navy} stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
		{[0, 1, 2, 3].map((i) => (
			<path key={i} d={`M${50 + i * 58} 28 L${28 + i * 58} 80 L${58 + i * 58} 80 L${80 + i * 58} 34 Z`} fill={COR.amarelo} />
		))}
		<line x1={50} y1={140} x2={250} y2={140} stroke={COR.navy} strokeWidth={6} />
		<line x1={50} y1={185} x2={200} y2={185} stroke={COR.navy} strokeWidth={6} />
	</svg>
);

export const Caixa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={240 * s} height={200 * s} viewBox="0 0 240 200" style={{position: "absolute", left: x, top: y}}>
		<rect x={20} y={50} width={200} height={140} fill="#D9A864" stroke={COR.navy} strokeWidth={9} />
		<path d="M10 50 L50 10 L190 10 L230 50 Z" fill="#E8C089" stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
		<rect x={90} y={50} width={60} height={26} fill="#fff" stroke={COR.navy} strokeWidth={5} />
	</svg>
);

export const Trofeu: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={240 * s} height={300 * s} viewBox="0 0 240 300" style={{position: "absolute", left: x, top: y}}>
		<path d="M60 20 L180 20 L170 130 Q166 170 120 172 Q74 170 70 130 Z" fill={COR.amarelo} stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
		<path d="M60 40 Q10 40 24 90 Q34 116 72 116 M180 40 Q230 40 216 90 Q206 116 168 116" fill="none" stroke={COR.navy} strokeWidth={9} strokeLinecap="round" />
		<rect x={104} y={172} width={32} height={60} fill={COR.amarelo} stroke={COR.navy} strokeWidth={8} />
		<rect x={64} y={232} width={112} height={44} rx={6} fill={COR.coral} stroke={COR.navy} strokeWidth={8} />
	</svg>
);

export const Seta: React.FC<{x: number; y: number; w?: number; cor?: string}> = ({x, y, w = 200, cor = COR.coral}) => (
	<svg width={w} height={w * 0.5} viewBox="0 0 200 100" style={{position: "absolute", left: x, top: y}}>
		<path d="M10 36 L110 36 L110 8 L190 50 L110 92 L110 64 L10 64 Z" fill={cor} stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
	</svg>
);

const CenaGancho: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
			<circle cx={540} cy={900} r={340} fill="#FFF0B8" />
		</Bg>
		<div style={{position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 520, lineHeight: 1, color: COR.amarelo, WebkitTextStroke: "22px #14142B", paintOrder: "stroke fill", textShadow: "0 12px 0 #14142B"}}>
			?
		</div>
		<Computador x={380} y={800} s={1.1} />
		<Estrela x={110} y={620} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDemitido: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Cartao x={60} y={440} w={440} topo="EM" num="1985" base="DEMITIDO" numFonte={150} baseFonte={44} />
		<Predio x={780} y={800} s={0.8} />
		<Pos x={570} pesY={1190} largura={340}>
			<Personagem tipo="cliente" expr="triste" largura={360} {...FUN} />
		</Pos>
		<Caixa x={140} y={1000} s={0.9} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDiretoria: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Etq x={80} y={440} texto="Diretoria" cor="#fff" rot={-2} fonte={64} />
		<Pos x={230} pesY={1190} largura={340}>
			<Personagem tipo="cliente" expr="triste" largura={340} {...FUN} />
		</Pos>
		<Pos x={760} pesY={1190} largura={380}>
			<Personagem tipo="fabricante" expr="feliz" espelhar largura={380} {...EXE} />
		</Pos>
		<Balao x={480} y={440} w={500}>
			Ficamos com ele!
		</Balao>
		<Etq x={640} y={1000} texto="O executivo" cor={COR.amarelo} rot={2} fonte={36} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAcoes: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Cartao x={60} y={450} w={460} topo="VENDEU" num="QUASE" base="TODAS AS AÇÕES" numFonte={120} baseFonte={42} />
		<Pos x={780} pesY={1190} largura={360}>
			<Personagem tipo="cliente" expr="triste" largura={360} {...FUN} />
		</Pos>
		<svg width={420} height={300} viewBox="0 0 420 300" style={{position: "absolute", left: 90, top: 860}}>
			<path d="M20 40 L120 130 L190 80 L330 220" fill="none" stroke={COR.coral} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
			<path d="M260 220 L340 230 L330 150" fill="none" stroke={COR.coral} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPercebeu: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Pos x={400} pesY={1190} largura={420}>
			<Personagem tipo="cliente" expr="pensando" largura={420} {...FUN} />
		</Pos>
		<Balao x={190} y={430} w={640}>
			Talvez não seja tão ruim.
		</Balao>
		<Estrela x={140} y={900} s={80} />
		<Estrela x={900} y={900} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaExilio: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#D9F0FF" />
			<Piso y={1170} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Etq x={170} y={450} texto="Durante o exílio" cor="#fff" rot={-2} fonte={58} />
		<Etq x={230} y={590} texto="Outra empresa" cor={COR.amarelo} rot={2} fonte={64} />
		<Computador x={110} y={800} s={1.5} />
		<Predio x={700} y={740} s={0.9} cor="#FFF0B8" />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Cena1986: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={70} y={450} w={470} topo="EM 1986" num="US$ 10 mi" base="COMPUTAÇÃO GRÁFICA" numFonte={110} baseFonte={36} />
		<Claquete x={600} y={620} s={1.3} />
		<Etq x={160} y={960} texto="Do famoso cineasta" cor="#fff" rot={-2} fonte={46} />
		<Estrela x={900} y={520} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFilme: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Etq x={90} y={440} texto="1º filme feito" cor={COR.amarelo} rot={-3} fonte={66} />
		<Etq x={140} y={580} texto="todo em computador" cor="#fff" rot={2} fonte={56} />
		<Computador x={120} y={780} s={1.6} tela="#FFE98A" />
		<Claquete x={640} y={860} s={1.0} />
		<Estrela x={880} y={700} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCrise: React.FC = () => (
	<Palco fundo="#D5D8E8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#C4C8DC" />
			<Piso y={1170} cor="#A9AEC8" linha="#989DB8" />
		</Bg>
		<Predio x={600} y={700} s={1.0} cor="#C9CBD8" />
		<Etq x={90} y={440} texto="Empresa paralisada" cor="#fff" rot={-2} fonte={54} />
		<Etq x={150} y={580} texto="Crise financeira e criativa" cor={COR.coral} rot={2} fonte={40} />
		<svg width={420} height={300} viewBox="0 0 420 300" style={{position: "absolute", left: 100, top: 800}}>
			<path d="M20 40 L120 130 L190 80 L330 220" fill="none" stroke={COR.coral} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
			<path d="M260 220 L340 230 L330 150" fill="none" stroke={COR.coral} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCompra: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Predio x={90} y={700} s={0.95} cor="#C9CBD8" />
		<Seta x={400} y={880} w={240} />
		<Predio x={720} y={700} s={0.95} cor="#FFF0B8" />
		<Etq x={160} y={450} texto="Comprou a empresa dele" cor={COR.amarelo} rot={-2} fonte={52} />
		<Etq x={250} y={600} texto="Sistema operacional" cor="#fff" rot={2} fonte={46} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaVolta: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Etq x={110} y={440} texto="Marca mais valiosa" cor={COR.amarelo} rot={-3} fonte={66} />
		<Etq x={600} y={580} texto="do mundo" cor="#fff" rot={2} fonte={60} />
		<Pos x={250} pesY={1190} largura={400}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={420} {...FUN} />
		</Pos>
		<Trofeu x={660} y={880} s={1.0} />
		<Estrela x={130} y={760} s={90} />
		<Estrela x={910} y={700} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const QUADROS_APPLE: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "3 s", titulo: "Demitido", texto: "Em 1985, um fundador foi demitido da empresa que ele mesmo havia criado.", Cena: com({antes: "Em ", destaque: "1985", depois: ", demitido da própria empresa"}, CenaDemitido)},
	{n: 3, tempo: "7 s", titulo: "Diretoria", texto: "A diretoria ficou do lado do executivo que ele próprio tinha contratado para ajudar a administrar.", Cena: com({antes: "A diretoria ficou do lado do ", destaque: "executivo"}, CenaDiretoria)},
	{n: 4, tempo: "13 s", titulo: "Ações", texto: "Ele ficou arrasado e vendeu quase todas as suas ações da empresa.", Cena: com({antes: "Vendeu ", destaque: "quase todas", depois: " as ações"}, CenaAcoes)},
	{n: 5, tempo: "17 s", titulo: "Percebeu", texto: "Mas, com o tempo, percebeu que a demissão não era de todo ruim.", Cena: com({antes: "Percebeu que ", destaque: "não era de todo ruim"}, CenaPercebeu)},
	{n: 6, tempo: "21 s", titulo: "Exílio", texto: "Durante esse exílio, ele fundou outra empresa de computadores.", Cena: com({antes: "No exílio, fundou ", destaque: "outra empresa"}, CenaExilio)},
	{n: 7, tempo: "25 s", titulo: "1986", texto: "Em 1986, comprou o braço de computação gráfica de um famoso cineasta por 10 milhões de dólares e o transformou em estúdio.", Cena: com({antes: "Em ", destaque: "1986", depois: ", US$ 10 milhões"}, Cena1986)},
	{n: 8, tempo: "31 s", titulo: "Filme", texto: "Esse estúdio lançou o primeiro filme feito totalmente em computador, e vieram outros grandes sucessos.", Cena: com({antes: "O ", destaque: "primeiro filme", depois: " todo em computador"}, CenaFilme)},
	{n: 9, tempo: "37 s", titulo: "Crise", texto: "Enquanto isso, a empresa que o havia expulsado estava paralisada por uma crise financeira e criativa.", Cena: com({antes: "A empresa estava ", destaque: "paralisada"}, CenaCrise)},
	{n: 10, tempo: "43 s", titulo: "Compra", texto: "Então ela comprou a empresa dele, para ter acesso ao seu inovador sistema operacional.", Cena: com({antes: "Comprou a empresa dele pelo ", destaque: "sistema operacional"}, CenaCompra)},
	{n: 11, tempo: "48 s", titulo: "Volta", texto: "Com a compra, ele voltou e a transformou na marca mais valiosa do mundo.", Cena: com({antes: "A ", destaque: "marca mais valiosa", depois: " do mundo"}, CenaVolta)},
	{n: 12, tempo: "53 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCta},
	{n: 13, tempo: "57,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (4,5 s)", Cena: CardAnonima},
];

export const CapaFundoApple: React.FC = () => (
	<>
		<Predio x={120} y={760} s={1.1} cor="#fff" />
		<Computador x={500} y={940} s={1.1} />
		<Estrela x={110} y={560} s={80} />
		<Estrela x={910} y={600} s={70} />
	</>
);
