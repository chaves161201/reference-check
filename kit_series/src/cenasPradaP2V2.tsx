import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {HERDEIRA, FAMILIAR, CenaParaquedas} from "./cenasPradaV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Prada / Miuccia Prada (história 16). Aqui o nome da empresa, dos produtos e das
// pessoas PODEM aparecer. Mesmo padrão de qualidade da Parte 1: história com tensão e ilustração
// específica por cena, pessoas de pessoasV2.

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

// 1. Parte 2. Lembra da herdeira que salvou a empresa usando o material errado?
const CenaRecap: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CFE8D6" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1280} s={1.1} tipo="mae" expr="pensativo" {...HERDEIRA} bracoD={[160, -420]} bracoE={[-80, -260]} />
			<ellipse cx={680} cy={620} rx={190} ry={150} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 600,
				top: 540,
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 150,
				color: COR.coral,
			}}
		>
			?
		</div>
	</Cena>
);

// 2. Era Miuccia Prada, à frente da grife da família, a Prada.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<Cartao x={130} y={560} w={340} topo="HERDEIRA" num="MIUCCIA" base="PRADA" numFonte={76} baseFonte={60} />
		<Cartao x={520} y={800} w={430} topo="A GRIFE ERA" num="PRADA" base="" numFonte={130} baseFonte={1} />
	</Cena>
);

// 3. O nome da marca nada mais é do que o sobrenome da própria família.
const CenaNomeFamilia: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
		</Svg>
		<Svg>
			{/* placa da fachada sendo pendurada com o nome */}
			<rect x={240} y={740} width={600} height={160} rx={10} fill="#fff" stroke={N} strokeWidth={SW} />
			<line x1={340} y1={700} x2={340} y2={744} stroke={N} strokeWidth={8} />
			<line x1={740} y1={700} x2={740} y2={744} stroke={N} strokeWidth={8} />
		</Svg>
		<div style={{position: "absolute", left: 240, top: 760, width: 600, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 100, color: COR.navy, letterSpacing: 6}}>PRADA</div>
		<Etq x={70} y={430} texto="sobrenome da família" cor={COR.amarelo} rot={-2} fonte={40} />
	</Cena>
);

// 4. Em 1978, ela assumiu, em Milão, a loja de couro fundada pelo avô dela, em 1913.
const CenaOrigem: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#B8A98C" />
			<rect x={120} y={700} width={840} height={420} fill="#C9A878" stroke={N} strokeWidth={SW + 2} />
			<rect x={400} y={860} width={280} height={260} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={760} y={1180} s={0.9} tipo="pai" expr="neutro" {...FAMILIAR} bracoE={[-70, -220]} bracoD={[70, -220]} />
		</Svg>
		<Etq x={60} y={430} texto="Milão, desde 1913" cor={COR.amarelo} rot={-2} fonte={44} />
	</Cena>
);

// 5. A empresa perdia terreno para duas rivais muito mais fortes: a Gucci e a Hermès.
const CenaRivaisNomeadas: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Cartao x={110} y={620} w={420} topo="RIVAL" num="GUCCI" base="" numFonte={100} baseFonte={1} />
		<Cartao x={560} y={620} w={420} topo="RIVAL" num="HERMÈS" base="" numFonte={90} baseFonte={1} />
	</Cena>
);

// 6. As duas eram muito mais conhecidas no Brasil e no mundo inteiro.
const CenaConhecidasMundo: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<circle cx={540} cy={820} r={340} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<ellipse cx={540} cy={820} rx={340} ry={110} fill="none" stroke={N} strokeWidth={4} />
			<ellipse cx={540} cy={820} rx={140} ry={340} fill="none" stroke={N} strokeWidth={4} />
		</Svg>
		<Estrela x={420} y={740} s={0.7} />
		<Estrela x={660} y={900} s={0.8} />
		<Estrela x={700} y={700} s={0.6} />
	</Cena>
);

// 7. Foi então que ela fez a pergunta que ninguém na família ousava.
const CenaOusaPerguntarP2: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1180} s={0.92} tipo="pai" expr="surpreso" {...FAMILIAR} bracoE={[-80, -230]} bracoD={[80, -230]} />
			<Pessoa x={760} y={1180} s={1.15} tipo="mae" expr="feliz" {...HERDEIRA} bracoE={[-80, -260]} bracoD={[260, -420]} />
		</Svg>
	</Cena>
);

// 8. Por que brigar em couro, quando posso usar outros materiais? (citação exata)
const CenaCitacaoCouro: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
		</Svg>
		<Balao x={60} y={420} w={960}>
			Por que brigar em couro, quando posso usar outros materiais?
		</Balao>
		<div style={{position: "absolute", left: 110, top: 1060, width: 860, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 34, color: COR.navy, letterSpacing: 2}}>MIUCCIA PRADA, 1978</div>
	</Cena>
);

// 9. A resposta veio de um náilon usado em paraquedas militares italianos.
export const CenaNylonItaliano: React.FC = () => (
	<>
		<CenaParaquedas />
		<Etq x={770} y={470} texto="Itália" cor="#fff" rot={2} fonte={44} />
	</>
);

// 10. Virou mochilas e bolsas de luxo que ninguém no setor esperava. (produto revelado)
const CenaProdutoRevelado: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
		</Svg>
		<Svg>
			{/* bolsa: alça em arco + corpo trapezoidal */}
			<path d="M 300 900 Q 300 780 380 780 L 460 780 Q 540 780 540 900 Z" fill="none" stroke={N} strokeWidth={10} />
			<path d="M 280 900 L 560 900 L 540 1100 L 300 1100 Z" fill={COR.turquesa} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			{/* mochila: corpo retangular + duas alças */}
			<rect x={680} y={850} width={220} height={260} rx={28} fill={COR.coral} stroke={N} strokeWidth={SW} />
			<path d="M 720 850 Q 710 760 760 760" fill="none" stroke={N} strokeWidth={10} />
			<path d="M 860 850 Q 870 760 820 760" fill="none" stroke={N} strokeWidth={10} />
		</Svg>
	</Cena>
);

// 11. A ideia parecia simples demais para mudar qualquer coisa.
const CenaSimplesDemais: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1220} s={0.95} tipo="pai" expr="bravo" {...FAMILIAR} bracoE={[-80, -230]} bracoD={[80, -230]} />
			<Pessoa x={780} y={1220} s={0.95} tipo="pai" expr="bravo" {...FAMILIAR} cabelo="#2B1B17" bracoE={[-80, -230]} bracoD={[80, -230]} />
		</Svg>
		<Etq x={60} y={430} texto="simples demais?" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 12. A mesma empresa que vivia do couro passou a vender o oposto dele. (antes e depois)
const CenaOpostoCouro: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<line x1={540} y1={480} x2={540} y2={1200} stroke={N} strokeWidth={6} strokeDasharray="14 10" />
		</Svg>
		<Cartao x={110} y={620} w={360} topo="ANTES" num="COURO" base="" numFonte={90} baseFonte={1} />
		<Cartao x={610} y={620} w={360} topo="DEPOIS" num="NÁILON" base="" numFonte={84} baseFonte={1} />
	</Cena>
);

// 13. A pequena loja de couro italiana virou sinônimo de luxo no mundo da moda.
const CenaSinonimoLuxo: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Estrela x={540} y={600} s={160} />
		<Estrela x={200} y={520} s={56} />
		<Estrela x={880} y={520} s={56} />
		<Cartao x={150} y={660} w={780} topo="SINÔNIMO DE" num="LUXO" base="NO MUNDO DA MODA" numFonte={150} baseFonte={38} />
	</Cena>
);

// 14. Não saber as regras foi a maior vantagem competitiva dela. (lição, citação do material)
const CenaLicao: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 100,
				top: 700,
				width: 880,
				boxSizing: "border-box",
				background: "#fff",
				border: `8px solid ${COR.navy}`,
				borderRadius: 34,
				padding: "30px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 56,
				lineHeight: 1.3,
				color: COR.navy,
				textAlign: "center",
			}}
		>
			"Não saber as regras foi a maior vantagem competitiva dela."
		</div>
	</Cena>
);

const CenaCtaPradaP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={HERDEIRA.roupa} />;
const CenaCardPrada: React.FC = () => <CardOriginal nome="PRADA" fonte={220} />;

export const QUADROS_PRADA_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Lembrete", texto: "Parte 2. Lembra da herdeira que salvou a empresa usando o material errado?", Cena: com({antes: "Lembra da herdeira que salvou a empresa usando o ", destaque: "material errado"}, p2(CenaRecap))},
	{n: 2, tempo: "4,3 s", titulo: "Revelação", texto: "Era Miuccia Prada, à frente da grife da família, a Prada.", Cena: com({antes: "Era ", destaque: "Miuccia Prada"}, p2(CenaRevelacao))},
	{n: 3, tempo: "7,9 s", titulo: "Nome da família", texto: "O nome da marca nada mais é do que o sobrenome da própria família.", Cena: com({antes: "Nada mais é do que o ", destaque: "sobrenome da própria família"}, p2(CenaNomeFamilia))},
	{n: 4, tempo: "12,8 s", titulo: "Origem", texto: "Em 1978, ela assumiu, em Milão, a loja de couro fundada pelo avô dela, em 1913.", Cena: com({antes: "Em 1978, ela assumiu, em ", destaque: "Milão"}, p2(CenaOrigem))},
	{n: 5, tempo: "18,9 s", titulo: "Rivais", texto: "A empresa perdia terreno para duas rivais muito mais fortes: a Gucci e a Hermès.", Cena: com({antes: "A empresa perdia terreno para a ", destaque: "Gucci e a Hermès"}, p2(CenaRivaisNomeadas))},
	{n: 6, tempo: "24,8 s", titulo: "Conhecidas no mundo", texto: "As duas eram muito mais conhecidas no Brasil e no mundo inteiro.", Cena: com({antes: "Mais conhecidas no ", destaque: "Brasil e no mundo"}, p2(CenaConhecidasMundo))},
	{n: 7, tempo: "28,5 s", titulo: "Ousa perguntar", texto: "Foi então que ela fez a pergunta que ninguém na família ousava.", Cena: com({antes: "Ela fez a ", destaque: "pergunta"}, p2(CenaOusaPerguntarP2))},
	{n: 8, tempo: "32,3 s", titulo: "Citação couro", texto: "Por que brigar em couro, quando posso usar outros materiais?", Cena: com({antes: "Por que brigar em ", destaque: "couro"}, p2(CenaCitacaoCouro))},
	{n: 9, tempo: "35,6 s", titulo: "Náilon italiano", texto: "A resposta veio de um náilon usado em paraquedas militares italianos.", Cena: com({antes: "Paraquedas militares ", destaque: "italianos"}, p2(CenaNylonItaliano))},
	{n: 10, tempo: "39,4 s", titulo: "Produto revelado", texto: "Virou mochilas e bolsas de luxo que ninguém no setor esperava.", Cena: com({antes: "Virou ", destaque: "mochilas e bolsas"}, p2(CenaProdutoRevelado))},
	{n: 11, tempo: "43,2 s", titulo: "Simples demais", texto: "A ideia parecia simples demais para mudar qualquer coisa.", Cena: com({antes: "Parecia ", destaque: "simples demais"}, p2(CenaSimplesDemais))},
	{n: 12, tempo: "46,3 s", titulo: "Oposto do couro", texto: "A mesma empresa que vivia do couro passou a vender o oposto dele.", Cena: com({antes: "Passou a vender o ", destaque: "oposto dele"}, p2(CenaOpostoCouro))},
	{n: 13, tempo: "50,4 s", titulo: "Sinônimo de luxo", texto: "A pequena loja de couro italiana virou sinônimo de luxo no mundo da moda.", Cena: com({antes: "Virou ", destaque: "sinônimo de luxo"}, p2(CenaSinonimoLuxo))},
	{n: 14, tempo: "55,1 s", titulo: "Lição", texto: "Não saber as regras foi a maior vantagem competitiva dela.", Cena: com({antes: "A maior ", destaque: "vantagem competitiva"}, p2(CenaLicao))},
	{n: 15, tempo: "58,6 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaPradaP2},
	{n: 16, tempo: "61,2 s", titulo: "Card final", texto: "Prada, Chuta a Empresa (4,5 s)", Cena: CenaCardPrada},
];
