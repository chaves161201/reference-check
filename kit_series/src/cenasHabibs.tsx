import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import type {Quadro} from "./Storyboard";

// Anônima | rede de fast-food (história 119). Nada de nome de marca em nenhum frame da Parte 1, nem esfiha, comida árabe ou cafezinho.

export const EST = {camisaCor: "#FFFFFF", cabeloCor: "#2B1B17", peleCor: "#F2C6A0"} as const;
export const COZ = {camisaCor: "#7FD1C7", cabeloCor: "#1E1410", peleCor: "#B97A56"} as const;

export const Esfiha: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={240 * s} height={200 * s} viewBox="0 0 240 200" style={{position: "absolute", left: x, top: y}}>
		<path d="M120 14 L226 176 L14 176 Z" fill="#E0A04A" stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
		<path d="M120 62 L186 160 L54 160 Z" fill={COR.coral} stroke={COR.navy} strokeWidth={5} strokeLinejoin="round" />
		<circle cx={104} cy={128} r={9} fill="#8FE04A" />
		<circle cx={140} cy={138} r={9} fill="#8FE04A" />
		<circle cx={122} cy={104} r={8} fill="#fff" />
	</svg>
);

export const Xicara: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={240 * s} height={200 * s} viewBox="0 0 240 200" style={{position: "absolute", left: x, top: y}}>
		<path d="M30 60 L170 60 L160 150 Q156 176 130 176 L70 176 Q44 176 40 150 Z" fill="#fff" stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
		<path d="M168 76 Q220 70 214 114 Q208 142 158 138" fill="none" stroke={COR.navy} strokeWidth={9} strokeLinecap="round" />
		<ellipse cx={100} cy={64} rx={68} ry={12} fill="#6B3F2A" stroke={COR.navy} strokeWidth={6} />
		<path d="M70 30 Q60 10 78 -4 M110 30 Q100 10 118 -4" fill="none" stroke={COR.navy} strokeWidth={7} strokeLinecap="round" opacity={0.6} />
	</svg>
);

export const Padaria: React.FC<{x: number; y: number; w?: number; triste?: boolean}> = ({x, y, w = 760, triste}) => (
	<svg width={w} height={w * 0.62} viewBox="0 0 760 470" style={{position: "absolute", left: x, top: y}}>
		<rect x={40} y={110} width={680} height={350} fill="#F7E3C0" stroke={COR.navy} strokeWidth={10} />
		<path d="M20 110 L740 110 L710 30 L50 30 Z" fill={triste ? "#8A8AA8" : COR.coral} stroke={COR.navy} strokeWidth={10} strokeLinejoin="round" />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<path key={i} d={`M${50 + i * 110} 110 Q${105 + i * 110} 160 ${160 + i * 110} 110 Z`} fill="#fff" stroke={COR.navy} strokeWidth={6} />
		))}
		<rect x={90} y={200} width={250} height={170} rx={10} fill="#BFE6F2" stroke={COR.navy} strokeWidth={8} />
		<rect x={420} y={200} width={250} height={260} rx={10} fill="#8A6B4A" stroke={COR.navy} strokeWidth={8} />
		<circle cx={640} cy={340} r={10} fill={COR.amarelo} stroke={COR.navy} strokeWidth={4} />
		<ellipse cx={215} cy={350} rx={90} ry={16} fill="#E0A04A" stroke={COR.navy} strokeWidth={6} />
		<ellipse cx={170} cy={332} rx={44} ry={26} fill="#E0A04A" stroke={COR.navy} strokeWidth={6} />
		<ellipse cx={250} cy={332} rx={44} ry={26} fill="#E0A04A" stroke={COR.navy} strokeWidth={6} />
	</svg>
);

export const Cruz: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={260 * s} height={260 * s} viewBox="0 0 260 260" style={{position: "absolute", left: x, top: y}}>
		<rect x={10} y={10} width={240} height={240} rx={36} fill="#fff" stroke={COR.navy} strokeWidth={10} />
		<rect x={100} y={44} width={60} height={172} rx={8} fill={COR.coral} />
		<rect x={44} y={100} width={172} height={60} rx={8} fill={COR.coral} />
	</svg>
);

export const Mesa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={170 * s} height={150 * s} viewBox="0 0 170 150" style={{position: "absolute", left: x, top: y}}>
		<ellipse cx={85} cy={40} rx={74} ry={26} fill="#fff" stroke={COR.navy} strokeWidth={8} />
		<line x1={85} y1={66} x2={85} y2={126} stroke={COR.navy} strokeWidth={10} />
		<line x1={46} y1={134} x2={124} y2={134} stroke={COR.navy} strokeWidth={10} strokeLinecap="round" />
	</svg>
);

export const Loja: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = COR.coral}) => (
	<svg width={200 * s} height={190 * s} viewBox="0 0 200 190" style={{position: "absolute", left: x, top: y}}>
		<rect x={16} y={60} width={168} height={118} fill="#fff" stroke={COR.navy} strokeWidth={8} />
		<path d="M6 60 L194 60 L178 14 L22 14 Z" fill={cor} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<rect x={74} y={104} width={52} height={74} fill="#8A6B4A" stroke={COR.navy} strokeWidth={6} />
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
		<Loja x={400} y={820} s={1.3} />
		<Estrela x={110} y={620} s={90} />
		<Estrela x={900} y={560} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPai: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Padaria x={160} y={560} w={760} triste />
		<Etq x={200} y={440} texto="Assalto à padaria" cor="#fff" rot={-2} fonte={58} />
		<Pos x={820} pesY={1180} largura={300}>
			<Personagem tipo="cliente" expr="triste" largura={300} {...EST} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaObrigado: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Etq x={110} y={440} texto="Faculdade" cor="#fff" rot={-3} fonte={62} />
		<Etq x={470} y={500} texto="Padaria" cor={COR.amarelo} rot={3} fonte={62} />
		<Pos x={240} pesY={1190} largura={380}>
			<Personagem tipo="cliente" expr="pensando" largura={380} {...EST} />
		</Pos>
		<Padaria x={560} y={760} w={440} />
		<Etq x={540} y={650} texto="Plano: até vender" cor="#fff" rot={-2} fonte={44} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSonho: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Cruz x={600} y={560} s={1.0} />
		<Etq x={110} y={440} texto="O sonho dele" cor="#fff" rot={-3} fonte={62} />
		<Pos x={300} pesY={1190} largura={400}>
			<Personagem tipo="cliente" expr="pensando" largura={400} {...EST} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaGosto: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Pos x={300} pesY={1190} largura={420}>
			<Personagem tipo="cliente" expr="surpreso" largura={420} {...EST} />
		</Pos>
		<Balao x={470} y={430} w={520}>
			Eu gosto disso!
		</Balao>
		<Loja x={720} y={900} s={1.0} />
		<Estrela x={110} y={980} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSegunda: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Cruz x={380} y={470} s={1.1} />
		<svg width={420} height={420} viewBox="0 0 340 340" style={{position: "absolute", left: 330, top: 450}}>
			<circle cx={170} cy={170} r={150} fill="none" stroke={COR.coral} strokeWidth={26} />
			<line x1={64} y1={276} x2={276} y2={64} stroke={COR.coral} strokeWidth={26} strokeLinecap="round" />
		</svg>
		<Etq x={90} y={900} texto="Por vontade própria" cor={COR.amarelo} rot={-2} fonte={48} />
		<Pos x={800} pesY={1190} largura={340}>
			<Personagem tipo="cliente" expr="feliz" largura={340} {...EST} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Cidade: React.FC = () => (
	<svg width={W} height={500} viewBox={`0 0 ${W} 500`} style={{position: "absolute", left: 0, top: 640}}>
		{[0, 1, 2, 3, 4, 5, 6].map((i) => (
			<rect key={i} x={20 + i * 150} y={120 + (i % 3) * 70} width={130} height={380 - (i % 3) * 70} fill={i % 2 ? "#C9D3F0" : "#B7BFE0"} stroke={COR.navy} strokeWidth={6} />
		))}
	</svg>
);

const Cena1988: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1150} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Cidade />
		<Cartao x={80} y={440} w={420} topo="EM" num="1988" base="SÃO PAULO" numFonte={150} baseFonte={42} />
		<Loja x={620} y={900} s={1.5} />
		<Estrela x={800} y={620} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaMesas: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Cartao x={90} y={440} w={440} topo="APENAS" num="10" base="MESAS" numFonte={170} baseFonte={46} />
		{[0, 1, 2, 3, 4].map((i) => (
			<Mesa key={i} x={90 + i * 190} y={900 + (i % 2) * 80} s={0.9} />
		))}
		<Loja x={640} y={470} s={0.9} />
		<Loja x={800} y={640} s={0.6} cor={COR.amarelo} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaNumeros: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
		</Bg>
		<Cartao x={60} y={460} w={450} topo="EM 2007" num="305" base="LANCHONETES" numFonte={150} baseFonte={40} />
		<Cartao x={560} y={620} w={460} topo="FATURAMENTO" num="R$ 1 bi" base="POR ANO" numFonte={120} baseFonte={42} />
		<Loja x={160} y={900} s={0.7} />
		<Loja x={330} y={920} s={0.7} cor={COR.amarelo} />
		<Loja x={500} y={940} s={0.7} cor="#7FD1C7" />
		<Estrela x={900} y={1000} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSegundaMaior: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1130} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<rect x={400} y={820} width={280} height={310} fill="#E8E8F2" stroke={COR.navy} strokeWidth={9} />
			<rect x={120} y={700} width={280} height={430} fill="#fff" stroke={COR.navy} strokeWidth={9} />
			<rect x={680} y={980} width={280} height={150} fill="#E8E8F2" stroke={COR.navy} strokeWidth={9} />
			<text x={540} y={970} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={150} fill={COR.navy}>2</text>
			<text x={260} y={900} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={150} fill={COR.navy}>1</text>
			<text x={820} y={1090} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.navy}>3</text>
		</svg>
		<Etq x={60} y={470} texto="Fast-food do Brasil, 2007" cor="#fff" rot={-2} fonte={60} />
		<Loja x={440} y={600} s={1.0} cor={COR.amarelo} />
		<Estrela x={150} y={580} s={80} />
		<Estrela x={900} y={640} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const QUADROS_HABIBS: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "3 s", titulo: "Pai", texto: "Um estudante de medicina teve o pai morto num assalto à padaria da família, em São Paulo.", Cena: com({antes: "O pai morto num ", destaque: "assalto", depois: " à padaria"}, CenaPai)},
	{n: 3, tempo: "9 s", titulo: "Obrigado", texto: "Ele foi obrigado a largar a faculdade e assumir o negócio. O plano era provisório: manter a padaria funcionando até vender.", Cena: com({antes: "Largou a faculdade para ", destaque: "assumir a padaria"}, CenaObrigado)},
	{n: 4, tempo: "16 s", titulo: "Sonho", texto: "A padaria era o sustento da família, mas todos sabiam que o sonho dele era ser médico.", Cena: com({antes: "O sonho era ser ", destaque: "médico"}, CenaSonho)},
	{n: 5, tempo: "19 s", titulo: "Gosto", texto: "Mas, com o tempo, ele percebeu que algo tinha mudado: tinha tomado gosto pelo comércio.", Cena: com({antes: "Tomou gosto pelo ", destaque: "comércio"}, CenaGosto)},
	{n: 6, tempo: "25 s", titulo: "Segunda vez", texto: "Largou a medicina pela segunda vez, agora por vontade própria.", Cena: com({antes: "Largou a medicina ", destaque: "por vontade própria"}, CenaSegunda)},
	{n: 7, tempo: "29 s", titulo: "1988", texto: "Em 1988, ele inaugurou em São Paulo uma lanchonete.", Cena: com({antes: "Em ", destaque: "1988", depois: ", uma nova lanchonete"}, Cena1988)},
	{n: 8, tempo: "36 s", titulo: "Mesas", texto: "Os clientes lotaram o pequeno estabelecimento, que tinha apenas 10 mesas. O sucesso foi tão grande que ele foi inaugurando filiais.", Cena: com({antes: "Apenas ", destaque: "10 mesas", depois: " e muitas filiais"}, CenaMesas)},
	{n: 9, tempo: "45 s", titulo: "Números", texto: "Em 2007, eram 305 lanchonetes e 1 bilhão de reais de faturamento por ano.", Cena: com({antes: "Em ", destaque: "2007", depois: ": 305 lanchonetes, 1 bilhão de reais"}, CenaNumeros)},
	{n: 10, tempo: "50 s", titulo: "Segunda maior", texto: "Na época, era a segunda maior rede de fast-food do Brasil, atrás de uma única gigante americana.", Cena: com({antes: "Na época, a ", destaque: "segunda maior", depois: " rede de fast-food"}, CenaSegundaMaior)},
	{n: 11, tempo: "56 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCta},
	{n: 12, tempo: "57,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (4,5 s)", Cena: CardAnonima},
];

export const CapaFundoHabibs: React.FC = () => (
	<>
		<Padaria x={150} y={780} w={780} />
		<Estrela x={110} y={560} s={80} />
		<Estrela x={910} y={600} s={70} />
	</>
);
