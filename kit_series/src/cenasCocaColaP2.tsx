import React from "react";
import {COR, FONTE, H, W} from "./base";
import {CardOriginal, CtaOriginal, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {
	CenaAprovado,
	CenaCacauErrado,
	CenaConcorrentes,
	CenaEscuro,
	CenaFabricaVidro,
	CenaIcone,
	CenaMuseu,
	CenaPlantasNome,
	CenaTeaser,
	DESIGNER,
	GarrafaAnonima,
} from "./cenasCocaColaV2";
import {Cena, PELE, Svg} from "./cenasBarbieV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Coca-Cola, a garrafa (história 65), versão 2 (12/12/2026). Mesmo padrão da Parte 1: história
// com tensão e ilustração específica por cena. Aqui o nome da empresa, do produto e das pessoas PODEM aparecer.
// Reaproveita cenas da Parte 1 quando a frase pede a mesma imagem (regra da etapa 6), com o selo "PARTE 2" e,
// quando a frase revela algo novo, um rótulo com o nome por cima da cena.

const N = COR.navy;

const Selo: React.FC<{top?: number}> = ({top = 324}) => (
	<div style={{position: "absolute", left: 660, top}}>
		<Etq x={0} y={0} texto="Parte 2" cor={COR.amarelo} rot={2} fonte={46} />
	</div>
);
export const p2 = (C: React.FC, top?: number): React.FC => {
	const W2: React.FC = () => (
		<>
			<C />
			<Selo top={top} />
		</>
	);
	return W2;
};

// Rótulo flutuante com o nome, por cima de uma cena já existente (mesmo recurso de CenaFeiraBarbie/CenaMattel).
export const comRotulo = (C: React.FC, texto: string, left: number, top: number, w: number, fonte = 60): React.FC => {
	const R: React.FC = () => (
		<>
			<C />
			<div
				style={{
					position: "absolute",
					left,
					top,
					width: w,
					textAlign: "center",
					background: N,
					border: `6px solid ${COR.amarelo}`,
					borderRadius: 12,
					fontFamily: FONTE,
					fontWeight: 700,
					fontSize: fonte,
					letterSpacing: 6,
					color: COR.amarelo,
					lineHeight: "1.3",
					padding: "10px 0",
				}}
			>
				{texto}
			</div>
		</>
	);
	return R;
};

// 2. Era a Coca-Cola!
export const CenaRevelacaoCoca: React.FC = () => (
	<Cena fundo="#E8553D">
		<Svg>
			<rect width={W} height={H} fill="#E8553D" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 1040 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${1040 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${1040 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#F2704F" : "#E8553D"} />
			))}
		</Svg>
		<GarrafaAnonima x={540} y={1100} s={1.5} vidro="#fff" brilho />
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 400,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 128,
				letterSpacing: 4,
				color: "#fff",
				WebkitTextStroke: `14px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			Coca-Cola
		</div>
	</Cena>
);

// 4. Virou tão difícil que até o consumidor se confundia na hora de comprar.
const CenaConsumidorConfuso: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
			{Array.from({length: 2}).map((_, r) =>
				Array.from({length: 5}).map((__, c) => <GarrafaAnonima key={`${r}-${c}`} x={180 + c * 180} y={1080 + r * 10} s={0.46} vidro="#BFE6F2" brilho={false} />),
			)}
		</Svg>
		<Svg>
			<Pessoa x={870} y={1190} s={0.86} tipo="mae" expr="triste" pele={PELE} cabelo="#4A2F1C" roupa="#F4A6B8" detalhe="#fff" tipoCabelo="ondas" bracoD={[-70, -350]} bracoE={[70, -260]} cabecaRot={-6} />
		</Svg>
		<Etq x={60} y={430} texto="qual é a certa?" cor={COR.amarelo} rot={-3} fonte={50} />
	</Cena>
);

export const CenaCtaP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={DESIGNER.roupa} peleCor={PELE} cabeloCor={DESIGNER.cabelo} />;
export const CenaCardP2: React.FC = () => <CardOriginal nome="COCA-COLA" fonte={140} />;

export const QUADROS_COCACOLA_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra da garrafa inconfundível, nascida de um erro de biblioteca?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaTeaser))},
	{n: 2, tempo: "4,1 s", titulo: "Revela", texto: "Era a Coca-Cola!", Cena: com({antes: "Era a ", destaque: "Coca-Cola"}, p2(CenaRevelacaoCoca))},
	{n: 3, tempo: "5,1 s", titulo: "153 concorrentes", texto: "Em 1917, a empresa enfrentava 153 concorrentes, e seu presidente, Asa Cadler, foi direto ao ponto:", Cena: com({antes: "O presidente, ", destaque: "Asa Cadler"}, p2(CenaConcorrentes))},
	{n: 4, tempo: "10,7 s", titulo: "Reconhecível no escuro", texto: "a embalagem tinha que ser inconfundível, reconhecível mesmo no escuro.", Cena: com({antes: "Reconhecível mesmo no ", destaque: "escuro"}, p2(CenaEscuro))},
	{n: 5, tempo: "14,4 s", titulo: "Consumidor confuso", texto: "Virou tão difícil que até o consumidor se confundia na hora de comprar.", Cena: com({antes: "O consumidor se ", destaque: "confundia"}, p2(CenaConsumidorConfuso))},
	{n: 6, tempo: "19 s", titulo: "Root Glass Company", texto: "Encomendou o design à Root Glass Company, fábrica de vidro de Indiana.", Cena: com({antes: "À ", destaque: "Root Glass Company"}, p2(CenaFabricaVidro))},
	{n: 7, tempo: "23,6 s", titulo: "Noz de cola e coca", texto: "A equipe quis basear o formato na noz de cola e na folha de coca, as plantas do nome.", Cena: com({antes: "Noz de cola e ", destaque: "folha de coca"}, p2(CenaPlantasNome))},
	{n: 8, tempo: "29,9 s", titulo: "Trouxe cacau", texto: "Só que o assistente enviado à biblioteca confundiu tudo e trouxe a ilustração de um cacau.", Cena: com({antes: "Trouxe a ilustração de um ", destaque: "cacau"}, p2(CenaCacauErrado))},
	{n: 9, tempo: "35,3 s", titulo: "Ninguém percebeu", texto: "Ninguém percebeu: nem o designer, nem os donos, nem a própria Coca-Cola, e o erro ficou.", Cena: com({antes: "Nem a própria ", destaque: "Coca-Cola"}, p2(CenaAprovado))},
	{n: 10, tempo: "40,8 s", titulo: "Warhol e MoMA", texto: "Hoje aquela garrafa é tema de um quadro de Andy Warhol, em exposição permanente no MoMA de Nova York.", Cena: com({antes: "Um quadro de ", destaque: "Andy Warhol"}, p2(comRotulo(CenaMuseu, "ANDY WARHOL · MoMA", 40, 1128, 560, 38)))},
	{n: 11, tempo: "47,3 s", titulo: "Lição", texto: "Um erro de pesquisa virou a embalagem mais famosa do mundo.", Cena: com({antes: "Virou a embalagem mais ", destaque: "famosa do mundo"}, p2(CenaIcone))},
	{n: 12, tempo: "51,2 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaP2},
	{n: 13, tempo: "54,7 s", titulo: "Card final", texto: "Coca-Cola, Chuta a Empresa", Cena: CenaCardP2},
];
