import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {ATL, ATL2, Balde, Garrafa, Gota, Lab, Limao, PESQ, Quadra, Sol} from "./cenasGatorade";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Gatorade (história 120). Recap rápido + revela a marca + conta o que a Parte 1 não contou.
// Aqui o nome da marca, do time e da universidade PODEM aparecer (a Parte 1 já foi o "adivinha").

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
		<Balde x={290} y={820} w={520} />
		<Gota x={420} y={690} s={1.4} />
		<Gota x={640} y={660} s={1.0} />
		<Gota x={330} y={720} s={0.9} />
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
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 450,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 205,
				lineHeight: 1,
				letterSpacing: 4,
				color: COR.amarelo,
				WebkitTextStroke: `16px ${COR.navy}`,
				paintOrder: "stroke fill",
				textShadow: `0 10px 0 ${COR.navy}`,
			}}
		>
			GATORADE
		</div>
		<Garrafa x={430} y={700} s={1.1} />
		<Estrela x={110} y={760} s={90} />
		<Estrela x={900} y={700} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaUniversidade: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Lab />
		<Pos x={150} pesY={1100} largura={400}>
			<Personagem tipo="fabricante" expr="pensando" largura={400} {...PESQ} />
		</Pos>
		<Garrafa x={800} y={700} s={0.75} />
		<Etq x={290} y={470} texto="Universidade da Flórida" cor="#fff" rot={-2} fonte={58} />
		<Etq x={290} y={660} texto="Dr. Robert Cade" cor={COR.amarelo} rot={3} fonte={50} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCobaia: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Quadra />
		<Pos x={260} pesY={1180} largura={340}>
			<Personagem tipo="cliente" expr="feliz" largura={340} {...ATL} />
		</Pos>
		<Pos x={720} pesY={1180} largura={340}>
			<Personagem tipo="cliente" expr="neutro" espelhar largura={340} {...ATL2} />
		</Pos>
		<Etq x={190} y={450} texto="Florida Gators" cor={COR.amarelo} rot={-3} fonte={90} />
		<Etq x={310} y={625} texto="Time cobaia" cor="#fff" rot={2} fonte={56} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSintomas: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
		</Bg>
		<Sol x={850} y={500} r={80} />
		<Etq x={80} y={430} texto="Tonturas" cor="#fff" rot={-3} fonte={54} />
		<Etq x={130} y={545} texto="Câimbras" cor={COR.amarelo} rot={2} fonte={54} />
		<Etq x={90} y={660} texto="Dor de cabeça" cor="#fff" rot={-2} fonte={54} />
		<Cartao x={530} y={800} w={460} topo="MAIS DE" num="8" base="QUILOS NUMA PARTIDA" numFonte={170} baseFonte={32} />
		<Pos x={200} pesY={1190} largura={300}>
			<Personagem tipo="cliente" expr="triste" largura={300} {...ATL} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Jornal: React.FC = () => (
	<div
		style={{
			position: "absolute",
			left: 90,
			top: 440,
			width: 900,
			boxSizing: "border-box",
			background: "#F7F1E1",
			border: `8px solid ${COR.navy}`,
			borderRadius: 14,
			padding: "26px 36px 34px",
			textAlign: "center",
			fontFamily: FONTE,
			color: COR.navy,
			textTransform: "uppercase",
			boxShadow: "0 12px 22px rgba(0,0,0,0.25)",
			transform: "rotate(-1.5deg)",
		}}
	>
		<div style={{fontSize: 74, fontWeight: 700, letterSpacing: 4, borderBottom: `6px solid ${COR.navy}`, paddingBottom: 10}}>Miami Herald</div>
		<div style={{fontSize: 72, fontWeight: 700, lineHeight: 1.1, marginTop: 24}}>Solução miraculosa com sabor de limão</div>
	</div>
);

const CenaHerald: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#B8E2F5" />
			<Piso y={1180} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Jornal />
		<Limao x={130} y={900} s={1.2} />
		<Garrafa x={700} y={850} s={0.78} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSemNome: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#CFD6F0" />
			<Piso y={1180} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<div style={{position: "absolute", left: 0, right: 0, top: 420, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 480, lineHeight: 1, color: COR.amarelo, WebkitTextStroke: `20px ${COR.navy}`, paintOrder: "stroke fill", textShadow: `0 12px 0 ${COR.navy}`}}>
			?
		</div>
		<Etq x={250} y={440} texto="Ainda sem nome" cor="#fff" rot={-3} fonte={70} />
		<Garrafa x={430} y={780} s={1.0} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaReuniao: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
			<Piso y={1180} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Pos x={170} pesY={1190} largura={400}>
			<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={400} camisaCor="#7B5EA7" cabeloCor="#6B3F2A" />
		</Pos>
		<Pos x={760} pesY={1190} largura={400}>
			<Personagem tipo="fabricante" expr="pensando" espelhar largura={400} {...PESQ} />
		</Pos>
		<Balao x={330} y={460} w={560}>
			Gators + lemonade!
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaEquacao: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#FFE98A" />
		</Bg>
		<Etq x={250} y={440} texto="Gators" cor="#fff" rot={-3} fonte={90} />
		<div style={{position: "absolute", left: 0, right: 0, top: 570, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 170, color: COR.navy, lineHeight: 1}}>+</div>
		<Etq x={190} y={790} texto="lemonade" cor={COR.amarelo} rot={3} fonte={90} />
		<Limao x={700} y={770} s={0.9} />
		<div style={{position: "absolute", left: 0, right: 0, top: 1000, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 135, color: COR.coral, WebkitTextStroke: `10px ${COR.navy}`, paintOrder: "stroke fill", lineHeight: 1}}>= GATORADE</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFinal: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Etq x={90} y={440} texto="Marca preferida dos esportistas" cor="#fff" rot={-2} fonte={50} />
		<Balde x={80} y={820} w={440} />
		<Gota x={230} y={700} s={1.2} />
		<Garrafa x={640} y={640} s={1.1} />
		<Estrela x={560} y={560} s={80} />
		<Estrela x={930} y={620} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="GATORADE" fonte={170} />;

export const QUADROS_GATORADE_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra da bebida que nasceu de um balde de suor?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "4,3 s", titulo: "Revela a marca", texto: "Era o Gatorade.", Cena: com({antes: "Era o ", destaque: "Gatorade"}, p2(CenaRevela))},
	{n: 3, tempo: "5,8 s", titulo: "Universidade e Dr. Cade", texto: "Tudo começou na Universidade da Flórida, onde o doutor Robert Cade pesquisava uma bebida para repor o líquido que os atletas perdiam no esporte.", Cena: com({antes: "", destaque: "Universidade da Flórida"}, p2(CenaUniversidade))},
	{n: 4, tempo: "14,3 s", titulo: "Time cobaia", texto: "O time da universidade, o Florida Gators, serviu de cobaia.", Cena: com({antes: "O time ", destaque: "Florida Gators"}, p2(CenaCobaia))},
	{n: 5, tempo: "18,2 s", titulo: "Sintomas", texto: "Os jogadores sofriam com tonturas, câimbras e dor de cabeça, e alguns chegavam a perder mais de 8 quilos numa única partida.", Cena: com({antes: "", destaque: "tonturas, câimbras"}, p2(CenaSintomas))},
	{n: 6, tempo: "26 s", titulo: "Miami Herald", texto: "O jornal Miami Herald chamou o produto de uma solução miraculosa com sabor de limão.", Cena: com({antes: "", destaque: "Miami Herald"}, p2(CenaHerald))},
	{n: 7, tempo: "31,5 s", titulo: "Sem nome", texto: "Mas ele ainda não tinha nome.", Cena: com({antes: "Ainda sem ", destaque: "nome"}, p2(CenaSemNome))},
	{n: 8, tempo: "33,7 s", titulo: "Reunião", texto: "O doutor Cade reuniu os pesquisadores, e um deles sugeriu juntar Gators, o nome do time, com lemonade.", Cena: com({antes: "Gators com ", destaque: "lemonade"}, p2(CenaReuniao))},
	{n: 9, tempo: "40,2 s", titulo: "Gators + lemonade", texto: "Gators mais lemonade: Gatorade.", Cena: com({antes: "Gators + lemonade = ", destaque: "Gatorade"}, p2(CenaEquacao))},
	{n: 10, tempo: "42,7 s", titulo: "Marca preferida", texto: "Hoje, a marca preferida dos esportistas nasceu de um problema que parecia sem saída, e a resposta estava no próprio suor dos atletas.", Cena: com({antes: "A resposta estava no ", destaque: "suor"}, p2(CenaFinal))},
	{n: 11, tempo: "53 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 12, tempo: "57,5 s", titulo: "Card final", texto: "Gatorade, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
