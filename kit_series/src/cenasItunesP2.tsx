import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Computador, Disco, Lampada} from "./cenasItunes";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | iTunes Music Store / Apple / Steve Jobs (história 143). Revela a marca e conta o que a Parte 1 não contou.

const FORA = {camisaCor: "#14142B", cabeloCor: "#3A2A22", peleCor: "#F2C6A0"} as const;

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

// Tocador de música genérico (sem o desenho exato de nenhum produto real).
const Tocador: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={160 * s} height={260 * s} viewBox="0 0 160 260" style={{position: "absolute", left: x, top: y}}>
		<rect x={10} y={10} width={140} height={240} rx={22} fill="#E8E8F2" stroke={COR.navy} strokeWidth={9} />
		<rect x={28} y={34} width={104} height={104} rx={8} fill={COR.turquesa} stroke={COR.navy} strokeWidth={6} />
		<circle cx={80} cy={192} r={34} fill="#fff" stroke={COR.navy} strokeWidth={7} />
		<circle cx={80} cy={192} r={7} fill={COR.navy} />
	</svg>
);

const Peixe: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={220 * s} height={140 * s} viewBox="0 0 220 140" style={{position: "absolute", left: x, top: y}}>
		<path d="M20 70 Q60 20 150 30 Q200 36 210 70 Q200 104 150 110 Q60 120 20 70 Z" fill={COR.turquesa} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<path d="M20 70 L0 40 L0 100 Z" fill={COR.turquesa} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<circle cx={150} cy={58} r={9} fill={COR.navy} />
	</svg>
);

const CenaParte2: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<div style={{position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 200, color: COR.navy, letterSpacing: 4}}>
			PARTE 2
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaRecap: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Etq x={260} y={430} texto="Lembra?" cor={COR.amarelo} rot={-3} fonte={96} />
		<Disco x={160} y={680} s={1.0} />
		<Disco x={700} y={760} s={0.8} cor="#E8E8F2" />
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
		<div style={{position: "absolute", left: 0, right: 0, top: 540, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 190, lineHeight: 1, letterSpacing: 4, color: COR.amarelo, WebkitTextStroke: `16px ${COR.navy}`, paintOrder: "stroke fill", textShadow: `0 10px 0 ${COR.navy}`}}>
			APPLE
		</div>
		<Etq x={290} y={780} texto="iTunes Music Store" cor="#fff" rot={-2} fonte={48} />
		<Computador x={400} y={900} s={1.0} />
		<Estrela x={110} y={700} s={90} />
		<Estrela x={900} y={660} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaConvenceu: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1150} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Balao x={280} y={420} w={600}>
			Eu resolvo a vida financeira de vocês.
		</Balao>
		<Pos x={540} pesY={1235} largura={340}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={340} {...FORA} />
		</Pos>
		<Disco x={120} y={1000} s={0.6} />
		<Disco x={860} y={1020} s={0.6} cor="#E8E8F2" />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaVisaoFora: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Lampada x={430} y={440} s={1.3} />
		<Etq x={110} y={880} texto="Visão de fora" cor={COR.amarelo} rot={-2} fonte={58} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaNumero2009: React.FC = () => (
	<Palco fundo="#D5D8E8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#C4C8DC" />
			<Piso y={1170} cor="#A9AEC8" linha="#989DB8" />
		</Bg>
		<Cartao x={60} y={440} w={460} topo="ATÉ 2009" num="6 BI" base="MÚSICAS VENDIDAS" numFonte={130} baseFonte={36} />
		<Disco x={700} y={760} s={0.9} />
		<Disco x={830} y={640} s={0.6} cor="#E8E8F2" />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDinheiro: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Cartao x={60} y={440} w={420} topo="POR MÚSICA" num="10¢" base="DE DÓLAR" numFonte={150} baseFonte={38} />
		<Cartao x={560} y={640} w={440} topo="PARA A EMPRESA" num="600 MI" base="DE DÓLARES" numFonte={110} baseFonte={36} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaIpod: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Tocador x={140} y={700} s={1.3} />
		<Cartao x={520} y={620} w={460} topo="VENDAS DO TOCADOR" num="170 MI" base="UNIDADES" numFonte={110} baseFonte={36} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCitacao: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1150} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Balao x={190} y={400} w={700}>
			Quem descobriu a água não foi um peixe.
		</Balao>
		<Peixe x={420} y={900} s={1.4} />
		<Etq x={120} y={1120} texto="Marshall McLuhan" cor="#fff" rot={-2} fonte={42} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLicao: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Lampada x={430} y={440} s={1.5} />
		<Etq x={100} y={900} texto="Quem resolve" cor={COR.amarelo} rot={-2} fonte={58} />
		<Etq x={160} y={1020} texto="raramente está dentro" cor="#fff" rot={2} fonte={42} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="APPLE" fonte={190} />;

export const QUADROS_ITUNES_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Parte 2", texto: "Parte 2.", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaParte2))},
	{n: 2, tempo: "1 s", titulo: "Lembra", texto: "Lembra da indústria que passou anos tentando resolver uma crise e não conseguiu?", Cena: com({antes: "", destaque: "Lembra?"}, p2(CenaRecap))},
	{n: 3, tempo: "6 s", titulo: "Revela", texto: "Quem resolveu foi a Apple, com uma loja criada por Steve Jobs: o iTunes Music Store.", Cena: com({antes: "Quem resolveu foi a ", destaque: "Apple"}, p2(CenaRevela))},
	{n: 4, tempo: "12 s", titulo: "Convenceu", texto: "Ele convenceu as principais gravadoras com uma proposta que elas não podiam recusar: resolver, de vez, a vida financeira delas.", Cena: com({antes: "Convenceu as gravadoras: ", destaque: "resolveria a vida financeira delas"}, p2(CenaConvenceu))},
	{n: 5, tempo: "19 s", titulo: "Visão de fora", texto: "Foi essa visão de fora que permitiu negociar com gravadoras que brigavam entre si.", Cena: com({antes: "Foi a ", destaque: "visão de fora"}, p2(CenaVisaoFora))},
	{n: 6, tempo: "24 s", titulo: "2009", texto: "Até 2009, a loja já tinha vendido mais de 6 bilhões de músicas ao redor do mundo.", Cena: com({antes: "Até 2009, vendeu mais de ", destaque: "6 bilhões de músicas"}, p2(CenaNumero2009))},
	{n: 7, tempo: "30 s", titulo: "Dinheiro", texto: "Com 10 centavos de dólar ficando para a Apple em cada música vendida, isso deu 600 milhões de dólares.", Cena: com({antes: "Isso deu ", destaque: "600 milhões de dólares"}, p2(CenaDinheiro))},
	{n: 8, tempo: "37 s", titulo: "Tocador", texto: "O sucesso da loja também impulsionou o tocador de música da empresa, que chegou a 170 milhões de unidades vendidas.", Cena: com({antes: "O tocador de música chegou a ", destaque: "170 milhões de unidades"}, p2(CenaIpod))},
	{n: 9, tempo: "44 s", titulo: "Citação", texto: "Há uma frase do pensador Marshall McLuhan que resume bem essa história: quem descobriu a água não foi um peixe.", Cena: com({antes: "", destaque: "Quem descobriu a água não foi um peixe"}, p2(CenaCitacao))},
	{n: 10, tempo: "51 s", titulo: "Lição", texto: "Quem resolve o problema de um setor quase nunca é quem já está dentro dele.", Cena: com({antes: "Quem resolve quase nunca está ", destaque: "dentro dele"}, p2(CenaLicao))},
	{n: 11, tempo: "55 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 12, tempo: "59 s", titulo: "Card final", texto: "Apple, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
