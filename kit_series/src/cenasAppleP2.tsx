import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Caixa, Claquete, Computador, EXE, FUN, Predio, Trofeu} from "./cenasApple";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | história 91. Revela a marca e conta o que a Parte 1 não contou.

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
			<Personagem tipo="cliente" expr="pensando" largura={400} {...FUN} />
		</Pos>
		<Predio x={640} y={800} s={0.9} />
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
		<div style={{position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 260, lineHeight: 1, letterSpacing: 4, color: COR.amarelo, WebkitTextStroke: "16px #14142B", paintOrder: "stroke fill", textShadow: "0 10px 0 #14142B"}}>
			APPLE
		</div>
		<Computador x={380} y={820} s={1.2} />
		<Estrela x={110} y={760} s={90} />
		<Estrela x={900} y={700} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaJobsSculley: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Etq x={100} y={440} texto="Steve Jobs" cor={COR.amarelo} rot={-3} fonte={64} />
		<Etq x={560} y={440} texto="John Sculley" cor="#fff" rot={2} fonte={52} />
		<Etq x={480} y={1010} texto="Ex-presidente da Pepsi" cor="#fff" rot={-2} fonte={34} />
		<Pos x={230} pesY={1190} largura={380}>
			<Personagem tipo="cliente" expr="neutro" largura={380} {...FUN} />
		</Pos>
		<Pos x={790} pesY={1190} largura={380}>
			<Personagem tipo="fabricante" expr="neutro" espelhar largura={380} {...EXE} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaBriga: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Pos x={230} pesY={1190} largura={360}>
			<Personagem tipo="cliente" expr="surpreso" largura={360} {...FUN} />
		</Pos>
		<Pos x={790} pesY={1190} largura={360}>
			<Personagem tipo="fabricante" expr="feliz" espelhar largura={360} {...EXE} />
		</Pos>
		<Balao x={300} y={450} w={480}>
			Um de nós tem que sair!
		</Balao>
		<Etq x={290} y={1010} texto="Diretoria: lado de Sculley" cor={COR.amarelo} rot={-2} fonte={38} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaUmaAcao: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#D9F0FF" />
			<Piso y={1170} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Cartao x={150} y={450} w={780} topo="VENDEU TODAS, MENOS" num="1" base="AÇÃO, PARA ACOMPANHAR OS BALANÇOS" numFonte={200} baseFonte={34} />
		<Caixa x={420} y={920} s={1.0} />
		<Estrela x={150} y={900} s={90} />
		<Estrela x={880} y={920} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCitacao: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Etq x={140} y={440} texto="A melhor coisa" cor={COR.amarelo} rot={-3} fonte={60} />
		<Etq x={150} y={550} texto="que poderia ter me acontecido" cor="#fff" rot={2} fonte={38} />
		<Pos x={400} pesY={1190} largura={330}>
			<Personagem tipo="cliente" expr="feliz" largura={330} {...FUN} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLeveza: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Etq x={110} y={420} texto="Peso do sucesso" cor="#fff" rot={-2} fonte={52} />
		<Etq x={250} y={525} texto="Leveza de um iniciante" cor={COR.amarelo} rot={2} fonte={44} />
		<Pos x={260} pesY={1190} largura={330}>
			<Personagem tipo="cliente" expr="pensando" largura={330} {...FUN} />
		</Pos>
		<Estrela x={700} y={900} s={90} />
		<Estrela x={880} y={800} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaNextPixar: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Etq x={90} y={450} texto="NeXT" cor={COR.amarelo} rot={-3} fonte={80} />
		<Etq x={470} y={470} texto="Pixar" cor="#fff" rot={3} fonte={80} />
		<Etq x={140} y={640} texto="Comprado de George Lucas" cor="#fff" rot={-2} fonte={40} />
		<Computador x={60} y={800} s={1.1} />
		<Claquete x={560} y={820} s={1.2} />
		<Etq x={520} y={1100} texto="Toy Story" cor={COR.coral} rot={2} fonte={46} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaAnos90: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Cartao x={90} y={450} w={420} topo="INÍCIO DOS" num="1990" base="ANOS" numFonte={140} baseFonte={42} />
		<Etq x={570} y={470} texto="Jobs: bem" cor={COR.amarelo} rot={2} fonte={50} />
		<Etq x={570} y={600} texto="Apple: mal" cor={COR.coral} rot={-2} fonte={50} />
		<Predio x={150} y={800} s={0.7} cor="#FFF0B8" />
		<Predio x={620} y={800} s={0.7} cor="#C9CBD8" />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLicao: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Etq x={190} y={420} texto="Parecia o fim" cor="#fff" rot={-2} fonte={56} />
		<Etq x={140} y={520} texto="Virou o começo" cor={COR.amarelo} rot={2} fonte={54} />
		<Pos x={300} pesY={1190} largura={330}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={330} {...FUN} />
		</Pos>
		<Trofeu x={660} y={900} s={0.9} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="APPLE" fonte={220} />;

export const QUADROS_APPLE_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do fundador demitido da própria empresa que depois voltou para salvá-la?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "5 s", titulo: "Revela", texto: "Era a Apple.", Cena: com({antes: "Era a ", destaque: "Apple"}, p2(CenaRevela))},
	{n: 3, tempo: "6,5 s", titulo: "Jobs e Sculley", texto: "Ele era Steve Jobs, e o executivo que ele contratou era John Sculley, então presidente da Pepsi.", Cena: com({antes: "", destaque: "Steve Jobs", depois: " e John Sculley"}, p2(CenaJobsSculley))},
	{n: 4, tempo: "12 s", titulo: "Briga", texto: "Os dois tiveram enormes desentendimentos, e a diretoria ficou do lado de Sculley, para a surpresa de Jobs.", Cena: com({antes: "A diretoria ficou do lado de ", destaque: "Sculley"}, p2(CenaBriga))},
	{n: 5, tempo: "18 s", titulo: "Uma ação", texto: "Ele vendeu todas as ações, menos uma, para acompanhar os demonstrativos financeiros.", Cena: com({antes: "Vendeu todas, ", destaque: "menos uma"}, p2(CenaUmaAcao))},
	{n: 6, tempo: "23 s", titulo: "Citação", texto: "Anos depois, disse: \"Foi a melhor coisa que poderia ter me acontecido.\"", Cena: com({antes: "\"Foi a ", destaque: "melhor coisa", depois: "\""}, p2(CenaCitacao))},
	{n: 7, tempo: "27 s", titulo: "Leveza", texto: "Segundo ele, o peso do sucesso foi substituído pela leveza de um iniciante.", Cena: com({antes: "A leveza de um ", destaque: "iniciante"}, p2(CenaLeveza))},
	{n: 8, tempo: "31 s", titulo: "NeXT e Pixar", texto: "Foi aí que fundou a NeXT, comprou o braço de computação gráfica de George Lucas e criou a Pixar, o estúdio de Toy Story.", Cena: com({antes: "Fundou a NeXT e criou a ", destaque: "Pixar"}, p2(CenaNextPixar))},
	{n: 9, tempo: "38 s", titulo: "Anos 90", texto: "No início dos anos 1990, Jobs ia bem, e a Apple, muito mal.", Cena: com({antes: "A Apple ia ", destaque: "muito mal"}, p2(CenaAnos90))},
	{n: 10, tempo: "42 s", titulo: "Lição", texto: "A demissão que parecia o fim virou o começo de um dos períodos mais criativos da vida dele.", Cena: com({antes: "O fim virou o ", destaque: "começo"}, p2(CenaLicao))},
	{n: 11, tempo: "48 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 12, tempo: "57,5 s", titulo: "Card final", texto: "Apple, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
