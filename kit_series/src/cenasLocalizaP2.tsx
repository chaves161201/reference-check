import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Fachada, Envelope} from "./cenasLocaliza";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Localiza (história 102). Revela a marca e conta o que a Parte 1 não contou.

const OFF = {camisaCor: "#FFFFFF", cabeloCor: "#2B1B17", peleCor: "#F2C6A0"} as const;
const SOCIO = {camisaCor: "#3B6EA5", cabeloCor: "#1E1410", peleCor: "#B97A56"} as const;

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

// Carro arredondado estilo "fusca", sem logotipo — só a silhueta.
const CarroRedondo: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = COR.coral}) => (
	<svg width={260 * s} height={190 * s} viewBox="0 0 260 190" style={{position: "absolute", left: x, top: y}}>
		<path d="M20 130 Q10 60 130 46 Q250 60 240 130 Z" fill={cor} stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<path d="M66 118 Q72 70 130 64 Q188 70 194 118 Z" fill="#CFE9F5" stroke={COR.navy} strokeWidth={6} strokeLinejoin="round" />
		<line x1={130} y1={64} x2={130} y2={118} stroke={COR.navy} strokeWidth={5} />
		<circle cx={76} cy={140} r={28} fill={COR.navy} />
		<circle cx={76} cy={140} r={12} fill="#B8B8CC" />
		<circle cx={184} cy={140} r={28} fill={COR.navy} />
		<circle cx={184} cy={140} r={12} fill="#B8B8CC" />
	</svg>
);

const Sofa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<svg width={420 * s} height={240 * s} viewBox="0 0 420 240" style={{position: "absolute", left: x, top: y}}>
		<rect x={30} y={90} width={360} height={110} rx={20} fill={COR.turquesa} stroke={COR.navy} strokeWidth={8} />
		<rect x={30} y={40} width={110} height={90} rx={18} fill={COR.turquesa} stroke={COR.navy} strokeWidth={8} />
		<rect x={280} y={40} width={110} height={90} rx={18} fill={COR.turquesa} stroke={COR.navy} strokeWidth={8} />
		<rect x={10} y={100} width={30} height={120} rx={12} fill="#5DB8AD" stroke={COR.navy} strokeWidth={8} />
		<rect x={380} y={100} width={30} height={120} rx={12} fill="#5DB8AD" stroke={COR.navy} strokeWidth={8} />
		<rect x={20} y={195} width={380} height={24} rx={10} fill="#5DB8AD" stroke={COR.navy} strokeWidth={8} />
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
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1150} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Etq x={300} y={440} texto="Lembra?" cor={COR.amarelo} rot={-3} fonte={96} />
		<Fachada x={500} y={640} w={460} />
		<Pos x={230} pesY={1235} largura={360}>
			<Personagem tipo="cliente" expr="pensando" largura={360} {...OFF} />
		</Pos>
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
		<div style={{position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 168, lineHeight: 1, letterSpacing: 4, color: COR.amarelo, WebkitTextStroke: `16px ${COR.navy}`, paintOrder: "stroke fill", textShadow: `0 10px 0 ${COR.navy}`}}>
			LOCALIZA
		</div>
		<Fachada x={420} y={820} w={520} />
		<Estrela x={110} y={760} s={90} />
		<Estrela x={900} y={700} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSalim: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Etq x={250} y={440} texto="Salim Mattar" cor={COR.amarelo} rot={-3} fonte={76} />
		<Etq x={330} y={600} texto="Office-boy numa construtora" cor="#fff" rot={2} fonte={42} />
		<Etq x={290} y={700} texto="Belo Horizonte" cor="#fff" rot={-2} fonte={42} />
		<Pos x={220} pesY={1235} largura={380}>
			<Personagem tipo="cliente" expr="neutro" largura={380} {...OFF} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaEpoca: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Etq x={160} y={460} texto="Alugar carro" cor={COR.amarelo} rot={-2} fonte={70} />
		<Etq x={240} y={610} texto="Ainda era raro no Brasil" cor="#fff" rot={2} fonte={46} />
		<div style={{position: "absolute", left: 300, top: 850, fontFamily: FONTE, fontWeight: 700, fontSize: 160, color: COR.coral}}>$$$</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDocumento2: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1150} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Fachada x={420} y={560} w={560} />
		<Pos x={210} pesY={1235} largura={340}>
			<Personagem tipo="cliente" expr="surpreso" largura={340} {...OFF} />
		</Pos>
		<Envelope x={330} y={1020} s={1.3} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaFuscas: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#FFE98A" />
			<Piso y={1170} cor="#EBD56F" linha="#DCC55C" />
		</Bg>
		<Cartao x={60} y={440} w={360} topo="EM" num="1973" base="CARROS USADOS" numFonte={140} baseFonte={34} />
		<CarroRedondo x={560} y={820} s={1.3} cor={COR.coral} />
		<CarroRedondo x={800} y={860} s={1.0} cor={COR.turquesa} />
		<Pos x={640} pesY={1235} largura={260}>
			<Personagem tipo="cliente" expr="feliz" largura={260} {...OFF} />
		</Pos>
		<Pos x={880} pesY={1235} largura={240}>
			<Personagem tipo="cliente" expr="feliz" espelhar largura={240} {...SOCIO} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaHorario: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Bg>
			<circle cx={540} cy={860} r={450} fill="#CFD6F0" />
			<Piso y={1170} cor="#B7BFE0" linha="#A6AFD3" />
		</Bg>
		<Cartao x={60} y={440} w={420} topo="CONCORRÊNCIA" num="8H-18H" base="SEG A SEX" numFonte={120} baseFonte={34} />
		<Etq x={540} y={660} texto="Fez diferente" cor={COR.amarelo} rot={-2} fonte={46} />
		<Pos x={850} pesY={1235} largura={300}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={300} {...SOCIO} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSofa: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFD9A0" />
			<Piso y={1170} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Sofa x={330} y={780} s={1.4} />
		<Pos x={420} pesY={1180} largura={260}>
			<Personagem tipo="cliente" expr="neutro" largura={260} {...OFF} />
		</Pos>
		<Pos x={660} pesY={1180} largura={240}>
			<Personagem tipo="cliente" expr="neutro" espelhar largura={240} {...SOCIO} />
		</Pos>
		<Etq x={120} y={500} texto="Revezavam o plantão" cor="#fff" rot={-2} fonte={48} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const SetaAlta2: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 340}) => (
	<svg width={w} height={w * 0.6} viewBox="0 0 340 204" style={{position: "absolute", left: x, top: y}}>
		<path d="M10 190 L110 110 L170 150 L320 20" stroke={COR.turquesa} strokeWidth={16} strokeLinecap="round" fill="none" />
		<path d="M250 14 L326 16 L320 92" stroke={COR.turquesa} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" />
	</svg>
);

const CenaLicao: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<SetaAlta2 x={120} y={480} w={360} />
		<Etq x={480} y={560} texto="Virou crescimento" cor={COR.amarelo} rot={2} fonte={54} />
		<Pos x={300} pesY={1235} largura={380}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={380} {...OFF} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="LOCALIZA" fonte={190} />;

export const QUADROS_LOCALIZA_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Parte 2", texto: "Parte 2.", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaParte2))},
	{n: 2, tempo: "1 s", titulo: "Lembra", texto: "Lembra do office-boy que viu a tabela de preços numa locadora e decidiu que um dia teria o próprio negócio?", Cena: com({antes: "", destaque: "Lembra?"}, p2(CenaRecap))},
	{n: 3, tempo: "8 s", titulo: "Revela", texto: "Era a Localiza Rent a Car.", Cena: com({antes: "Era a ", destaque: "Localiza Rent a Car"}, p2(CenaRevela))},
	{n: 4, tempo: "10 s", titulo: "Salim Mattar", texto: "O rapaz se chamava Salim Mattar, e tinha 17 anos quando trabalhava como office-boy numa construtora, em Belo Horizonte.", Cena: com({antes: "O rapaz: ", destaque: "Salim Mattar"}, p2(CenaSalim))},
	{n: 5, tempo: "17 s", titulo: "Época", texto: "Na época, alugar carro ainda era raro no Brasil, e os preços eram muito altos.", Cena: com({antes: "Alugar carro ", destaque: "ainda era raro"}, p2(CenaEpoca))},
	{n: 6, tempo: "22 s", titulo: "Documento", texto: "Foi entregando um documento ali perto que ele viu a tal tabela de preços.", Cena: com({antes: "Entregando um ", destaque: "documento"}, p2(CenaDocumento2))},
	{n: 7, tempo: "27 s", titulo: "Fuscas", texto: "Em 1973, comprou Fuscas usados e abriu a locadora junto com um sócio.", Cena: com({antes: "Em ", destaque: "1973", depois: ", comprou Fuscas usados"}, p2(CenaFuscas))},
	{n: 8, tempo: "32 s", titulo: "Horário", texto: "Enquanto a concorrência só abria de segunda a sexta, das 8 às 18 horas, a dupla decidiu fazer diferente.", Cena: com({antes: "A concorrência abria só ", destaque: "8h às 18h"}, p2(CenaHorario))},
	{n: 9, tempo: "39 s", titulo: "Sofá", texto: "Os dois mesmos dormiam num sofá dentro da locadora, revezando o plantão a qualquer hora do dia ou da noite.", Cena: com({antes: "Dormiam num ", destaque: "sofá", depois: ", revezando o plantão"}, p2(CenaSofa))},
	{n: 10, tempo: "46 s", titulo: "Lição", texto: "A crise que quase impediu o negócio foi exatamente o que o fez crescer.", Cena: com({antes: "A crise quase impediu, mas foi o que o fez ", destaque: "crescer"}, p2(CenaLicao))},
	{n: 11, tempo: "51 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 12, tempo: "56 s", titulo: "Card final", texto: "Localiza, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];

export const CapaFundoLocalizaP2: React.FC = () => (
	<>
		<Fachada x={150} y={780} w={780} />
		<Estrela x={110} y={560} s={80} />
		<Estrela x={910} y={600} s={70} />
	</>
);
