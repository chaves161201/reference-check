import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {ENGENHEIRO, EXECUTIVO, FundoSala, TabuleiroGenerico, Notas} from "./cenasMonopolyV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Charles Darrow / Parker Brothers (história 02, Monopoly). Mesmo padrão de
// qualidade da Parte 1: história com tensão, ilustração específica por cena com pessoasV2. Aqui o
// nome de Darrow, da Parker Brothers, de Philadelphia e do próprio Monopoly PODEM aparecer.

const N = COR.navy;
const SW = 6;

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

// 1. Parte 2. Lembra do desempregado que ouviu não 52 vezes seguidas?
const CenaRecapMonopoly: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoSala />
		<Svg>
			<Pessoa x={540} y={1180} s={1.1} tipo="pai" expr="pensativo" {...ENGENHEIRO} bracoE={[-70, -260]} bracoD={[70, -260]} />
			<text x={300} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral} stroke={N} strokeWidth={4}>
				?
			</text>
		</Svg>
	</Cena>
);

// 2. O nome dele era Charles Darrow, e o jogo que ele criou era o Monopoly.
const CenaRevelacaoMonopoly: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 760 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${760 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${760 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 96, letterSpacing: 2, color: COR.amarelo, WebkitTextStroke: `12px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Charles Darrow
		</div>
		<div style={{position: "absolute", left: 0, right: 0, top: 540, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 100, letterSpacing: 2, color: "#fff", WebkitTextStroke: `11px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Monopoly
		</div>
		<Svg>
			<TabuleiroGenerico x={540} y={1360} s={1.3} />
		</Svg>
	</Cena>
);

// 3. Ninguém, nem a editora nem o próprio mercado, apostava nele, menos ele mesmo.
const CenaNinguemApostava: React.FC = () => (
	<Cena fundo="#D8D8D0">
		<Svg>
			<rect width={W} height={H} fill="#D8D8D0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#A8A89C" />
		</Svg>
		<Svg>
			{/* figuras cinzas de costas, duvidando */}
			{[220, 420, 860].map((x, i) => (
				<g key={i} transform={`translate(${x} 1120)`} opacity={0.55}>
					<rect x={-30} y={-180} width={60} height={160} fill="#8C8C86" stroke={N} strokeWidth={4} />
					<circle cx={0} cy={-210} r={32} fill="#8C8C86" stroke={N} strokeWidth={4} />
				</g>
			))}
			<Pessoa x={640} y={1190} s={1.05} tipo="pai" expr="feliz" {...ENGENHEIRO} bracoE={[-70, -260]} bracoD={[160, -340]} frente={<TabuleiroGenerico x={130} y={-340} s={0.3} />} />
		</Svg>
		<Etq x={60} y={420} texto="menos ele mesmo" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 4. Mesmo assim, ele vendeu a ideia justamente para a Parker Brothers, a mesma editora que antes tinha dito não.
const CenaVendeuParker: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
			<rect x={560} y={500} width={430} height={700} fill="#9AA3C7" stroke={N} strokeWidth={SW + 2} />
			<rect x={600} y={440} width={350} height={90} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
		</Svg>
		<div style={{position: "absolute", left: 600, top: 452, width: 350, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 36, color: N, letterSpacing: 1}}>PARKER BROTHERS</div>
		<Svg>
			<Pessoa x={320} y={1190} s={1.0} tipo="pai" expr="feliz" {...ENGENHEIRO} bracoE={[-60, -260]} bracoD={[280, -400]} />
			<Pessoa x={700} y={1190} s={1.0} tipo="pai" expr="surpreso" {...EXECUTIVO} bracoD={[-60, -260]} bracoE={[280, -400]} espelhar />
			<line x1={560} y1={940} x2={640} y2={940} stroke={N} strokeWidth={14} strokeLinecap="round" />
		</Svg>
	</Cena>
);

// 5. Antes disso, ele mesmo vendia as cópias com as próprias mãos, de porta em porta, pelas lojas de Philadelphia.
const CenaPhiladelphia: React.FC = () => (
	<Cena fundo="#BFE6F2">
		<Svg>
			<rect width={W} height={H} fill="#BFE6F2" />
			{[20, 380, 730].map((x, i) => (
				<g key={i}>
					<rect x={x} y={760} width={300} height={310} fill={["#F4A6B8", "#FFE9C7", "#BDE8C9"][i]} stroke={N} strokeWidth={SW} />
					<rect x={x + 110} y={940} width={80} height={130} fill="#6E4527" stroke={N} strokeWidth={5} />
				</g>
			))}
			<rect x={0} y={1070} width={W} height={H - 1070} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="feliz" {...ENGENHEIRO} bracoE={[-80, -260]} bracoD={[150, -330]} frente={<TabuleiroGenerico x={120} y={-330} s={0.3} />} />
		</Svg>
		<Etq x={580} y={460} texto="Philadelphia" cor={COR.amarelo} rot={3} fonte={56} />
	</Cena>
);

// 6. E as ruas desenhadas naquele tabuleiro não eram inventadas.
export const CenaRuasReais: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<TabuleiroGenerico x={540} y={960} s={1.7} />
		</Svg>
		<Etq x={60} y={430} texto="não eram inventadas" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 7. Tinham nomes de ruas de uma cidade de verdade, na costa leste dos Estados Unidos.
const CenaCostaLeste: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{/* silhueta genérica dos Estados Unidos com marcador na costa leste */}
			<path d="M 220 700 L 780 660 L 860 820 L 900 1050 L 760 1240 L 540 1300 L 320 1220 L 200 1000 Z" fill="#CDE8C9" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<circle cx={830} cy={880} r={22} fill={COR.coral} stroke={N} strokeWidth={5} />
			<path d="M 830 858 L 830 760" stroke={N} strokeWidth={6} />
		</Svg>
		<Etq x={560} y={420} texto="costa leste dos EUA" cor={COR.amarelo} rot={-2} fonte={48} />
	</Cena>
);

// 8. Décadas depois, o jogo já soma mais de 275 milhões de cópias vendidas, publicado em 47 idiomas. (DADOS ATUAIS)
const CenaCartaoCopias: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Cartao x={150} y={620} w={780} topo="DÉCADAS DEPOIS" num="+275 MI" base="CÓPIAS, EM 47 IDIOMAS" numFonte={118} baseFonte={36} />
	</Cena>
);

// 9. A mesma editora que quase jogou a ideia no lixo nunca mais parou de lucrar com ela.
const CenaEditoraLucra: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={560} y={760} width={400} height={430} fill="#9AA3C7" stroke={N} strokeWidth={SW + 2} />
			<Notas x={760} y={900} s={0.8} n={6} />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.0} tipo="pai" expr="feliz" {...EXECUTIVO} bracoE={[-80, -260]} bracoD={[200, -360]} />
		</Svg>
		<Estrela x={700} y={620} s={70} />
		<Etq x={60} y={440} texto="nunca mais parou" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 10. A lição ficou clara: ser rejeitado não significa estar errado.
const CenaLicaoMonopoly: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1300} s={1.15} tipo="pai" expr="feliz" {...ENGENHEIRO} bracoE={[-200, -420]} bracoD={[200, -420]} />
			<path d="M 540 480 L 562 536 L 622 536 L 574 572 L 592 630 L 540 594 L 488 630 L 506 572 L 458 536 L 518 536 Z" fill={COR.amarelo} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		</Svg>
	</Cena>
);

const CenaCtaMonopolyP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={ENGENHEIRO.roupa} peleCor={ENGENHEIRO.pele} cabeloCor={ENGENHEIRO.cabelo} />;
const CenaCardMonopolyP2: React.FC = () => <CardOriginal nome="MONOPOLY" fonte={190} />;

export const QUADROS_MONOPOLY_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do desempregado que ouviu não 52 vezes seguidas?", Cena: com({antes: "Lembra do desempregado que ouviu ", destaque: "não 52 vezes"}, p2(CenaRecapMonopoly))},
	{n: 2, tempo: "4,6 s", titulo: "Revelação", texto: "O nome dele era Charles Darrow, e o jogo que ele criou era o Monopoly.", Cena: com({antes: "O nome dele era ", destaque: "Charles Darrow"}, p2(CenaRevelacaoMonopoly))},
	{n: 3, tempo: "10,2 s", titulo: "Ninguém apostava", texto: "Ninguém, nem a editora nem o próprio mercado, apostava nele, menos ele mesmo.", Cena: com({antes: "Apostava nele, ", destaque: "menos ele mesmo"}, p2(CenaNinguemApostava))},
	{n: 4, tempo: "14,8 s", titulo: "Vendeu à Parker", texto: "Mesmo assim, ele vendeu a ideia justamente para a Parker Brothers, a mesma editora que antes tinha dito não.", Cena: com({antes: "Vendeu a ideia para a ", destaque: "Parker Brothers"}, p2(CenaVendeuParker))},
	{n: 5, tempo: "21,8 s", titulo: "Philadelphia", texto: "Antes disso, ele mesmo vendia as cópias com as próprias mãos, de porta em porta, pelas lojas de Philadelphia.", Cena: com({antes: "De porta em porta, pelas lojas de ", destaque: "Philadelphia"}, p2(CenaPhiladelphia))},
	{n: 6, tempo: "28,8 s", titulo: "Ruas reais", texto: "E as ruas desenhadas naquele tabuleiro não eram inventadas.", Cena: com({antes: "As ruas do tabuleiro ", destaque: "não eram inventadas"}, p2(CenaRuasReais))},
	{n: 7, tempo: "31,8 s", titulo: "Costa leste", texto: "Tinham nomes de ruas de uma cidade de verdade, na costa leste dos Estados Unidos.", Cena: com({antes: "Uma cidade de verdade, na ", destaque: "costa leste"}, p2(CenaCostaLeste))},
	{n: 8, tempo: "36,8 s", titulo: "275 milhões", texto: "Décadas depois, o jogo já soma mais de 275 milhões de cópias vendidas, publicado em 47 idiomas.", Cena: com({antes: "Mais de ", destaque: "275 milhões"}, p2(CenaCartaoCopias))},
	{n: 9, tempo: "43 s", titulo: "Editora lucra", texto: "A mesma editora que quase jogou a ideia no lixo nunca mais parou de lucrar com ela.", Cena: com({antes: "Nunca mais parou de ", destaque: "lucrar com ela"}, p2(CenaEditoraLucra))},
	{n: 10, tempo: "49,4 s", titulo: "A lição", texto: "A lição ficou clara: ser rejeitado não significa estar errado.", Cena: com({antes: "Ser rejeitado não significa ", destaque: "estar errado"}, p2(CenaLicaoMonopoly))},
	{n: 11, tempo: "53,4 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaMonopolyP2},
	{n: 12, tempo: "57 s", titulo: "Card final", texto: "Monopoly, Chuta a Empresa", Cena: CenaCardMonopolyP2},
];
