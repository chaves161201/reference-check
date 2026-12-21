import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {Cena, Svg, Nuvem, Pontos} from "./cenasBarbieV2";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {JOVEM, GARIMPEIRO, COSTUREIRO, Rolo, Pepita} from "./cenasLevi";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Levi Strauss / Levi's. Aqui o nome da marca, do produto e das pessoas PODE aparecer.
// Selo "PARTE 2" em todas as cenas, exceto CTA e card.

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

// Calça simples (o produto, que agora pode aparecer).
const Calca: React.FC<{x: number; y: number; w?: number; cor?: string}> = ({x, y, w = 220, cor = "#3B6EA5"}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d={`M ${-w / 2} ${-w * 1.1} L ${w / 2} ${-w * 1.1} L ${w * 0.42} ${w * 0.5} L ${w * 0.08} ${w * 0.5} L 0 ${-w * 0.1} L ${-w * 0.08} ${w * 0.5} L ${-w * 0.42} ${w * 0.5} Z`} fill={cor} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<rect x={-w / 2} y={-w * 1.22} width={w} height={w * 0.16} rx={8} fill={cor} stroke={N} strokeWidth={SW} />
	</g>
);

// 1. Parte 2.
const CenaAbreP2: React.FC = () => (
	<Cena fundo={COR.navy}>
		<Svg>
			<rect width={W} height={H} fill={COR.navy} />
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 820, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 170, color: COR.amarelo, textTransform: "uppercase"}}>Parte 2</div>
	</Cena>
);

// 2. Lembra do rolo de lona que ninguém mais queria comprar?
const CenaLembrete: React.FC = () => (
	<Cena fundo="#E8D9C0">
		<Svg>
			<rect width={W} height={H} fill="#E8D9C0" />
		</Svg>
		<Svg>
			<Rolo x={540} y={1050} w={240} rot={-10} />
		</Svg>
		<Etq x={620} y={700} texto="?" cor={COR.amarelo} rot={-4} fonte={110} />
	</Cena>
);

// 3. Era da Levi's. (revelação)
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 900 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${900 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${900 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 600, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 150, letterSpacing: 4, color: COR.amarelo, WebkitTextStroke: `16px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Levi's
		</div>
		<Svg>
			<Calca x={540} y={1400} w={260} cor="#3B6EA5" />
		</Svg>
		<Estrela x={110} y={500} s={70} />
		<Estrela x={900} y={1250} s={70} />
	</Cena>
);

// 4. O jovem era Levi Strauss, um imigrante bávaro.
const CenaNomeJovem: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8D9C0" />
			<rect x={0} y={1174} width={W} height={8} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1250} s={1.3} tipo="pai" expr="neutro" {...JOVEM} bracoE={[-70, -300]} bracoD={[70, -300]} />
		</Svg>
		<Etq x={70} y={430} texto="Levi Strauss" cor="#fff" rot={-3} fonte={66} />
	</Cena>
);

// 5. ...em plena Corrida do Ouro, dividia a Califórnia com mais de 300 mil pessoas atrás de fortuna.
const CenaMultidao: React.FC = () => {
	const cores = ["#E8553D", "#3B8FD9", "#9C7CD1", "#2DAF8A", "#F2A33A", "#8A5A3C"];
	return (
		<Cena fundo="#CFE8F7">
			<Svg>
				<rect width={W} height={H} fill="#CFE8F7" />
				<path d="M -20 760 L 220 540 L 420 700 L 680 480 L 1100 700 L 1100 1000 L -20 1000 Z" fill="#B58C5A" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				<rect x={0} y={1000} width={W} height={H - 1000} fill="#E8D9C0" />
			</Svg>
			<Svg>
				{Array.from({length: 10}).map((_, i) => (
					<Pessoa key={i} x={70 + i * 100} y={1230 + (i % 2) * 70} s={0.42} tipo="pai" expr="neutro" pele="#C98F63" cabelo="#5A3A24" roupa={cores[i % cores.length]} detalhe="#fff" bracoE={[-50, -140]} bracoD={[50, -140]} />
				))}
			</Svg>
			<Etq x={620} y={430} texto="+300 mil pessoas" cor={COR.amarelo} rot={-3} fonte={48} />
		</Cena>
	);
};

// 6. O pedido completo do garimpeiro foi esse:
const CenaGarimpeiroFala: React.FC = () => (
	<Cena fundo="#E8D9C0">
		<Svg>
			<rect width={W} height={H} fill="#E8D9C0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8A5A3C" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1250} s={1.2} tipo="pai" expr="bravo" {...GARIMPEIRO} chapeu="#C9432E" bracoE={[-90, -260]} bracoD={[90, -200]} />
		</Svg>
	</Cena>
);

// 7. "O senhor tem calças? As minhas rasgaram. Preciso de outras bem resistentes."
const CenaCitacaoGarimpeiro: React.FC = () => (
	<Cena fundo="#E8D9C0">
		<Svg>
			<rect width={W} height={H} fill="#E8D9C0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8A5A3C" />
		</Svg>
		<Svg>
			<Pontos de={[600, 760]} para={[520, 610]} />
			<Nuvem cx={400} cy={540} rx={300} ry={160} />
		</Svg>
		<div style={{position: "absolute", left: 150, top: 450, width: 500, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 38, lineHeight: 1.25}}>
			"O SENHOR TEM CALÇAS? AS MINHAS RASGARAM. PRECISO DE OUTRAS BEM RESISTENTES."
		</div>
		<Svg>
			<Pessoa x={540} y={1250} s={1.2} tipo="pai" expr="bravo" {...GARIMPEIRO} chapeu="#C9432E" bracoE={[-90, -260]} bracoD={[90, -200]} />
		</Svg>
	</Cena>
);

// 8. Foi esse pedido que levou Levi ao alfaiate e, depois, em 1873, às primeiras calças feitas com aquela lona grossa, pensada para barracas, não para o corpo de ninguém.
const CenaPrimeiraCalca: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1250} s={1} tipo="pai" expr="feliz" {...JOVEM} bracoE={[-60, -280]} bracoD={[80, -460]} />
			<Pessoa x={700} y={1250} s={1} tipo="pai" expr="surpreso" {...COSTUREIRO} oculos bracoE={[-80, -260]} bracoD={[70, -420]} />
			<Calca x={500} y={1120} w={200} cor="#8A6B4A" />
		</Svg>
		<Etq x={70} y={430} texto="1873" cor={COR.amarelo} rot={-3} fonte={76} />
	</Cena>
);

// 9. Anos mais tarde, a marca já chegou a vender mais de 1 bilhão de peças por geração.
const CenaBilhaoP2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Cartao x={150} y={500} w={780} topo="POR GERAÇÃO" num="+1 BILHÃO" base="PEÇAS VENDIDAS" numFonte={150} baseFonte={42} />
		<Svg>
			<Calca x={300} y={1400} w={160} cor="#3B6EA5" />
			<Calca x={540} y={1430} w={190} cor="#2F3E55" />
			<Calca x={790} y={1400} w={160} cor="#5A7A9C" />
		</Svg>
		<Estrela x={110} y={520} s={70} />
		<Estrela x={930} y={580} s={70} />
	</Cena>
);

// 10. Passados mais de 150 anos, a peça criada por ele é celebrada por estilistas do mundo inteiro.
const CenaPassarela: React.FC = () => (
	<Cena fundo={COR.navy}>
		<Svg>
			<rect width={W} height={H} fill={COR.navy} />
			<ellipse cx={540} cy={1250} rx={600} ry={120} fill="#1E1E3A" />
			<rect x={0} y={1250} width={W} height={H - 1250} fill="#0E0E20" />
		</Svg>
		<Svg>
			<circle cx={540} cy={700} r={260} fill="#FFE9C7" opacity={0.18} />
			<Pessoa x={540} y={1250} s={1.3} tipo="pai" expr="feliz" {...JOVEM} roupa="#2F3E55" bracoE={[-60, -300]} bracoD={[60, -300]} />
		</Svg>
		<Etq x={70} y={430} texto="+150 anos" cor={COR.amarelo} rot={-3} fonte={60} />
		<Estrela x={900} y={560} s={70} />
		<Estrela x={150} y={620} s={60} />
	</Cena>
);

// 11. O próprio Yves Saint-Laurent resumiu o que aquilo virou:
const CenaEstilista: React.FC = () => (
	<Cena fundo="#F7E6EF">
		<Svg>
			<rect width={W} height={H} fill="#F7E6EF" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2B1B2E" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1250} s={1.25} tipo="pai" expr="pensativo" pele="#F2C6A0" cabelo="#2B1B17" roupa="#2B1B2E" detalhe="#E8553D" oculos chapeu="#2B1B2E" bracoE={[-60, -300]} bracoD={[70, -260]} />
		</Svg>
		<Etq x={70} y={430} texto="Yves Saint-Laurent" cor="#fff" rot={-3} fonte={48} />
	</Cena>
);

// 12. "Eu só tenho um arrependimento na vida: não ter inventado o jeans."
const CenaCitacaoEstilista: React.FC = () => (
	<Cena fundo="#F7E6EF">
		<Svg>
			<rect width={W} height={H} fill="#F7E6EF" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2B1B2E" />
		</Svg>
		<Svg>
			<Pontos de={[600, 760]} para={[500, 610]} />
			<Nuvem cx={380} cy={540} rx={310} ry={160} />
		</Svg>
		<div style={{position: "absolute", left: 130, top: 460, width: 500, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 40, lineHeight: 1.25}}>
			"SÓ TENHO UM ARREPENDIMENTO: NÃO TER INVENTADO O JEANS."
		</div>
		<Svg>
			<Pessoa x={540} y={1250} s={1.25} tipo="pai" expr="pensativo" pele="#F2C6A0" cabelo="#2B1B17" roupa="#2B1B2E" detalhe="#E8553D" oculos chapeu="#2B1B2E" bracoE={[-60, -300]} bracoD={[70, -260]} />
		</Svg>
	</Cena>
);

// 13. A lição ficou: o material errado só precisava do pedido certo.
const CenaLicaoP2: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1250} s={1.05} tipo="pai" expr="feliz" {...JOVEM} bracoD={[200, -420]} bracoE={[-70, -260]} />
			<Pessoa x={720} y={1250} s={1.1} tipo="pai" expr="feliz" {...GARIMPEIRO} chapeu="#C9432E" bracoE={[-200, -420]} bracoD={[70, -260]} />
			<Pepita x={540} y={1360} s={1.2} />
		</Svg>
	</Cena>
);

const CenaCtaOriginalLevi: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;

export const BASE_LEVI_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Parte 2", texto: "Parte 2.", Cena: com({antes: "", destaque: "Parte 2"}, CenaAbreP2)},
	{n: 2, tempo: "1 s", titulo: "Lembrete", texto: "Lembra do rolo de lona que ninguém mais queria comprar?", Cena: p2(com({antes: "Lembra do ", destaque: "rolo de lona"}, CenaLembrete))},
	{n: 3, tempo: "4,5 s", titulo: "Revelação", texto: "Era da Levi's.", Cena: p2(com({antes: "Era da ", destaque: "Levi's"}, CenaRevelacao))},
	{n: 4, tempo: "6 s", titulo: "Levi Strauss", texto: "O jovem era Levi Strauss, um imigrante bávaro.", Cena: p2(com({antes: "O jovem era ", destaque: "Levi Strauss"}, CenaNomeJovem))},
	{n: 5, tempo: "8,5 s", titulo: "300 mil", texto: "Em plena Corrida do Ouro, dividia a Califórnia com mais de 300 mil pessoas atrás de fortuna.", Cena: p2(com({antes: "Dividia a Califórnia com ", destaque: "300 mil pessoas"}, CenaMultidao))},
	{n: 6, tempo: "15 s", titulo: "O pedido", texto: "O pedido completo do garimpeiro foi esse:", Cena: p2(com({antes: "O pedido completo do ", destaque: "garimpeiro"}, CenaGarimpeiroFala))},
	{n: 7, tempo: "17,5 s", titulo: "Citação do garimpeiro", texto: "O senhor tem calças? As minhas rasgaram. Preciso de outras bem resistentes.", Cena: p2(com({antes: "", destaque: "preciso de outras bem resistentes"}, CenaCitacaoGarimpeiro))},
	{n: 8, tempo: "21,5 s", titulo: "1873", texto: "Foi esse pedido que levou Levi ao alfaiate e, depois, em 1873, às primeiras calças feitas com aquela lona grossa, pensada para barracas, não para o corpo de ninguém.", Cena: p2(com({antes: "Em 1873, nasceram as ", destaque: "primeiras calças"}, CenaPrimeiraCalca))},
	{n: 9, tempo: "31 s", titulo: "1 bilhão", texto: "Anos mais tarde, a marca já chegou a vender mais de 1 bilhão de peças por geração.", Cena: p2(com({antes: "Já chegou a vender ", destaque: "mais de 1 bilhão"}, CenaBilhaoP2))},
	{n: 10, tempo: "37 s", titulo: "150 anos", texto: "Passados mais de 150 anos, a peça criada por ele é celebrada por estilistas do mundo inteiro.", Cena: p2(com({antes: "É celebrada por ", destaque: "estilistas do mundo inteiro"}, CenaPassarela))},
	{n: 11, tempo: "43 s", titulo: "Yves Saint-Laurent", texto: "O próprio Yves Saint-Laurent resumiu o que aquilo virou:", Cena: p2(com({antes: "", destaque: "Yves Saint-Laurent"}, CenaEstilista))},
	{n: 12, tempo: "46 s", titulo: "Citação", texto: "Eu só tenho um arrependimento na vida: não ter inventado o jeans.", Cena: p2(com({antes: "Não ter inventado o ", destaque: "jeans"}, CenaCitacaoEstilista))},
	{n: 13, tempo: "50 s", titulo: "Lição", texto: "A lição ficou: o material errado só precisava do pedido certo.", Cena: p2(com({antes: "O material errado só precisava do ", destaque: "pedido certo"}, CenaLicaoP2))},
	{n: 14, tempo: "53,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaOriginalLevi},
	{n: 15, tempo: "57,5 s", titulo: "Card final", texto: "LEVI'S, Chuta a Empresa (4,5 s)", Cena: () => <CardOriginal nome="LEVI'S" />},
];
