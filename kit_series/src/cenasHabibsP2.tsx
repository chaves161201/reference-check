import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {COZ, Cruz, EST, Esfiha, Loja, Xicara} from "./cenasHabibs";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Habib's (história 119). Revela a marca e conta o que a Parte 1 não contou.

const Selo: React.FC<{top?: number}> = ({top = 324}) => (
	<div style={{position: "absolute", left: 660, top}}>
		<Etq x={0} y={0} texto="Parte 2" cor={COR.amarelo} rot={2} fonte={46} />
	</div>
);

const p2 = (C: React.FC, top?: number): React.FC => {
	const W2: React.FC = () => (
		<>
			<C />
			<Selo top={top} />
		</>
	);
	return W2;
};

const CenaRecap: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFD9A0" />
			<Piso y={1180} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Etq x={300} y={470} texto="Lembra?" cor={COR.amarelo} rot={-3} fonte={96} />
		<Pos x={300} pesY={1190} largura={400}>
			<Personagem tipo="cliente" expr="pensando" largura={400} {...EST} />
		</Pos>
		<Loja x={640} y={900} s={1.3} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaRevela: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
			<circle cx={540} cy={900} r={340} fill="#FFF0B8" />
		</Bg>
		<div style={{position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 230, lineHeight: 1, letterSpacing: 4, color: COR.amarelo, WebkitTextStroke: "16px #14142B", paintOrder: "stroke fill", textShadow: "0 10px 0 #14142B"}}>
			HABIB'S
		</div>
		<Loja x={400} y={800} s={1.5} />
		<Estrela x={110} y={760} s={90} />
		<Estrela x={900} y={700} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAntonio: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Etq x={290} y={440} texto="Antônio" cor={COR.amarelo} rot={-3} fonte={90} />
		<Etq x={340} y={610} texto="Santa Casa de Misericórdia" cor="#fff" rot={2} fonte={40} />
		<Cruz x={760} y={780} s={0.8} />
		<Pos x={230} pesY={1190} largura={400}>
			<Personagem tipo="cliente" expr="neutro" largura={400} {...EST} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCompras: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#D9F0FF" />
			<Piso y={1170} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Loja x={60} y={720} s={1.4} />
		<Loja x={400} y={720} s={1.4} cor={COR.amarelo} />
		<Loja x={740} y={720} s={1.4} cor="#7FD1C7" />
		<Etq x={60} y={1010} texto="Lanchonete" cor="#fff" rot={-2} fonte={40} />
		<Etq x={400} y={1060} texto="Pastelaria" cor="#fff" rot={2} fonte={40} />
		<Etq x={720} y={1010} texto="Pizzaria" cor="#fff" rot={-2} fonte={40} />
		<Etq x={190} y={450} texto="Comprou 3 negócios" cor={COR.amarelo} rot={-2} fonte={62} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaInsatisfeito: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Pos x={260} pesY={1190} largura={420}>
			<Personagem tipo="cliente" expr="pensando" largura={420} {...EST} />
		</Pos>
		<Balao x={440} y={430} w={560}>
			Eu quero uma rede!
		</Balao>
		<Etq x={560} y={880} texto="Nicho diferente" cor={COR.amarelo} rot={3} fonte={50} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCozinheiro: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Pos x={200} pesY={1190} largura={400}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={400} {...EST} />
		</Pos>
		<Pos x={800} pesY={1190} largura={400}>
			<Personagem tipo="fabricante" expr="feliz" espelhar largura={400} {...COZ} />
		</Pos>
		<Balao x={250} y={440} w={580}>
			Vamos abrir uma lanchonete!
		</Balao>
		<Etq x={640} y={760} texto="Cozinheiro árabe" cor="#fff" rot={2} fonte={42} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLojasAno: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={150} y={450} w={780} topo="TODO ANO" num="25 a 30" base="LOJAS NOVAS" numFonte={170} baseFonte={46} />
		<Loja x={140} y={900} s={1.1} />
		<Loja x={400} y={920} s={1.1} cor={COR.amarelo} />
		<Loja x={660} y={900} s={1.1} cor="#fff" />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Cena2007: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Cartao x={160} y={450} w={760} topo="EM 2007" num="R$ 1 bi" base="FATURAMENTO DO GRUPO" numFonte={180} baseFonte={40} />
		<Estrela x={150} y={900} s={90} />
		<Estrela x={880} y={920} s={80} />
		<Xicara x={420} y={900} s={0.9} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaPortugues: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Etq x={170} y={450} texto="Maior rede árabe" cor={COR.amarelo} rot={-2} fonte={64} />
		<Etq x={340} y={600} texto="Criada por um português" cor="#fff" rot={2} fonte={44} />
		<Pos x={280} pesY={1190} largura={400}>
			<Personagem tipo="cliente" expr="surpreso" largura={400} {...EST} />
		</Pos>
		<Esfiha x={640} y={900} s={1.2} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaHabib: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#FFE98A" />
		</Bg>
		<Etq x={220} y={440} texto={'"Habib"'} cor={COR.amarelo} rot={-3} fonte={100} />
		<div style={{position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 130, color: COR.navy, lineHeight: 1}}>=</div>
		<Etq x={260} y={800} texto="Querido" cor="#fff" rot={3} fonte={100} />
		<svg width={220} height={200} viewBox="0 0 220 200" style={{position: "absolute", left: 430, top: 990}}>
			<path d="M110 180 C10 110 20 30 80 30 C100 30 108 44 110 54 C112 44 120 30 140 30 C200 30 210 110 110 180 Z" fill={COR.coral} stroke={COR.navy} strokeWidth={9} strokeLinejoin="round" />
		</svg>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="HABIB'S" fonte={190} />;

export const QUADROS_HABIBS_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do estudante de medicina que teve o pai assassinado e criou uma das maiores redes de lanchonetes do Brasil?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "7 s", titulo: "Revela", texto: "Era o Habib's.", Cena: com({antes: "Era o ", destaque: "Habib's"}, p2(CenaRevela))},
	{n: 3, tempo: "8,5 s", titulo: "Antônio", texto: "O fundador se chamava Antônio e estudava medicina na Santa Casa de Misericórdia.", Cena: com({antes: "O fundador: ", destaque: "Antônio"}, p2(CenaAntonio))},
	{n: 4, tempo: "13 s", titulo: "Compras", texto: "Quando largou a medicina de vez, comprou uma lanchonete, depois uma pastelaria e depois uma pizzaria.", Cena: com({antes: "Lanchonete, ", destaque: "pastelaria", depois: ", pizzaria"}, p2(CenaCompras))},
	{n: 5, tempo: "20 s", titulo: "Insatisfeito", texto: "Mas continuava insatisfeito, porque queria uma rede e precisava de um nicho diferente.", Cena: com({antes: "Queria uma ", destaque: "rede"}, p2(CenaInsatisfeito))},
	{n: 6, tempo: "26 s", titulo: "Cozinheiro", texto: "Num dos restaurantes que assumiu, ele conheceu um cozinheiro árabe, e foi com ele que abriu a primeira lanchonete.", Cena: com({antes: "Conheceu um ", destaque: "cozinheiro árabe"}, p2(CenaCozinheiro))},
	{n: 7, tempo: "34 s", titulo: "Lojas por ano", texto: "A rede passou a inaugurar, em média, de 25 a 30 lojas novas todo ano.", Cena: com({antes: "", destaque: "25 a 30", depois: " lojas novas por ano"}, p2(CenaLojasAno))},
	{n: 8, tempo: "39 s", titulo: "2007", texto: "Em 2007, o Grupo Habib's faturou 1 bilhão de reais.", Cena: com({antes: "Em ", destaque: "2007", depois: ", 1 bilhão de reais"}, p2(Cena2007))},
	{n: 9, tempo: "42 s", titulo: "Português", texto: "E tem um detalhe curioso: a maior rede árabe do Brasil foi criada por um português.", Cena: com({antes: "Criada por um ", destaque: "português"}, p2(CenaPortugues))},
	{n: 10, tempo: "47 s", titulo: "Habib e lição", texto: "Aliás, \"habib\" significa \"querido\" em árabe. Foi uma tragédia que levou Antônio a descobrir a sua verdadeira vocação.", Cena: com({antes: "\"Habib\" = ", destaque: "querido"}, p2(CenaHabib))},
	{n: 11, tempo: "53 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 12, tempo: "57,5 s", titulo: "Card final", texto: "Habib's, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
