import React from "react";
import {COR, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 16 (Miuccia Prada / Prada). Modelo novo do Instagram (12/12/2026): hook direto na
// aposta, categoria escondida (nunca "moda", "bolsa", "mochila", "couro", "Prada", "Gucci", "Hermès",
// "Milão"), sem as 3 opções. Pessoas desenhadas em src/pessoasV2.tsx (tipo "mae" para a herdeira e as
// clientes, "pai" para os familiares).

const N = COR.navy;
const SW = 6;

export const HERDEIRA = {pele: "#F2C6A0", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#FFE135"};
export const FAMILIAR = {pele: "#E0B088", cabelo: "#6B4226", roupa: "#6A6A8E", detalhe: "#fff"};
export const CLIENTE1 = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: COR.coral, detalhe: "#fff"};
export const CLIENTE2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: COR.turquesa, detalhe: "#fff"};

// Loja pequena e simples: balcão, prateleiras com caixas genéricas, sem nada que identifique o setor.
const FundoLoja: React.FC<{parede?: string}> = ({parede = "#E4E7F7"}) => (
	<Svg>
		<rect width={W} height={H} fill={parede} />
		<rect x={0} y={1120} width={W} height={H - 1120} fill="#B8A98C" />
		<rect x={60} y={980} width={960} height={150} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		{[180, 420, 660, 860].map((x, i) => (
			<rect key={i} x={x} y={900} width={70} height={70} rx={6} fill={["#D9C4A0", "#C9A878", "#D9C4A0", "#C9A878"][i]} stroke={N} strokeWidth={4} />
		))}
	</Svg>
);

// 1. Ela não entendia nada do próprio negócio. (hook: etiqueta só na tela)
const CenaHookPrada: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<FundoLoja />
		<Svg>
			<Pessoa x={540} y={1180} s={1.15} tipo="mae" expr="pensativo" {...HERDEIRA} bracoE={[-90, -260]} bracoD={[90, -260]} />
		</Svg>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaHookPradaHook: React.FC = () => <CenaHookPrada hook />;

// 2. Ainda assim, salvou a empresa quebrando toda regra do setor. (carimbo dramático)
const CenaSemRegras: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			{/* livro de regras fechado, com um X grande por cima */}
			<rect x={390} y={820} width={300} height={220} rx={10} fill="#fff" stroke={N} strokeWidth={SW} />
			<rect x={390} y={820} width={300} height={40} fill="#8C8C9A" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3].map((l) => (
				<line key={l} x1={420} y1={900 + l * 26} x2={660} y2={900 + l * 26} stroke="#C8C8D8" strokeWidth={6} />
			))}
			<g stroke={COR.coral} strokeWidth={20} strokeLinecap="round">
				<line x1={370} y1={800} x2={710} y2={1060} />
				<line x1={710} y1={800} x2={370} y2={1060} />
			</g>
			<Pessoa x={540} y={1260} s={1} tipo="mae" expr="feliz" {...HERDEIRA} bracoE={[-220, -380]} bracoD={[220, -380]} />
		</Svg>
	</Cena>
);

// 3. Em 1978, na Itália, tinha 28 anos e só vinha estudando política e teatro.
const CenaContexto: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1240} s={1.1} tipo="mae" expr="neutro" {...HERDEIRA} bracoE={[-80, -270]} bracoD={[80, -270]} />
			{/* máscaras de teatro (política e teatro) */}
			<circle cx={260} cy={620} r={70} fill="#fff" stroke={N} strokeWidth={SW} />
			<path d="M 226 610 Q 260 580 294 610" stroke={N} strokeWidth={7} fill="none" strokeLinecap="round" />
			<circle cx={236} cy={624} r={6} fill={N} />
			<circle cx={284} cy={624} r={6} fill={N} />
			<circle cx={820} cy={620} r={70} fill="#E8553D" stroke={N} strokeWidth={SW} />
			<path d="M 786 644 Q 820 672 854 644" stroke={N} strokeWidth={7} fill="none" strokeLinecap="round" />
			<circle cx={796} cy={608} r={6} fill="#fff" />
			<circle cx={844} cy={608} r={6} fill="#fff" />
		</Svg>
		<Etq x={60} y={440} texto="Itália, 1978" cor={COR.amarelo} rot={-2} fonte={48} />
	</Cena>
);

// 4. A empresa da família estava em crise, perdendo para rivais muito mais fortes.
const CenaCrise: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			{/* gráfico caindo */}
			{[0, 1, 2, 3].map((i) => (
				<rect key={i} x={240 + i * 170} y={700 + i * 70} width={110} height={300 - i * 70} fill={i === 3 ? COR.coral : "#C9A878"} stroke={N} strokeWidth={5} />
			))}
			<path d="M 260 700 L 900 920" stroke={COR.coral} strokeWidth={10} strokeLinecap="round" />
			<path d="M 840 890 L 900 920 L 870 970" fill="none" stroke={COR.coral} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
		<Etq x={60} y={440} texto="em crise" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 4b. As rivais eram mais fortes, mais conhecidas, e dominavam o mercado fazia tempo.
const CenaRivaisFortes: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			{/* duas lojas grandes dos rivais, ladeando a lojinha pequena no meio */}
			<rect x={100} y={560} width={300} height={620} fill="#9AA3C7" stroke={N} strokeWidth={SW} />
			<rect x={680} y={500} width={300} height={680} fill="#7C8DB5" stroke={N} strokeWidth={SW} />
			<rect x={460} y={900} width={160} height={280} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<Estrela x={150} y={480} s={0.8} />
		<Estrela x={820} y={420} s={0.9} />
	</Cena>
);

// 5. Ela não vinha do setor, e isso parecia ser a maior fraqueza dela.
const CenaFraqueza: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1280} s={1.15} tipo="mae" expr="triste" {...HERDEIRA} bracoE={[-70, -380]} bracoD={[70, -380]} />
		</Svg>
		<Etq x={60} y={430} texto="a maior fraqueza?" cor={COR.amarelo} rot={-2} fonte={52} />
	</Cena>
);

// 6. Foi por não conhecer as regras que ela ousou perguntar o que ninguém perguntava.
const CenaOusaPerguntar: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoLoja />
		<Svg>
			<Pessoa x={300} y={1180} s={0.92} tipo="pai" expr="surpreso" {...FAMILIAR} bracoE={[-80, -230]} bracoD={[80, -230]} />
			<Pessoa x={760} y={1180} s={1.15} tipo="mae" expr="feliz" {...HERDEIRA} bracoE={[-80, -260]} bracoD={[260, -420]} />
		</Svg>
	</Cena>
);

// 7. Por que sempre usar o mesmo material, se existem outros? (citação)
const CenaPergunta: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
		</Svg>
		<Balao x={60} y={420} w={960}>
			Por que sempre usar o mesmo material, se existem outros?
		</Balao>
		<Svg>
			<Pessoa x={540} y={1300} s={1.1} tipo="mae" expr="pensativo" {...HERDEIRA} bracoE={[-80, -260]} bracoD={[80, -260]} />
		</Svg>
	</Cena>
);

// 8. Testou peça por peça, até parar diante de um tecido estranho.
const CenaTesteTecidos: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#D9B986" />
		</Svg>
		<Svg>
			{/* retalhos de tecido sobre a mesa, um deles brilhando */}
			{[
				[220, 900, "#C9A878", 0],
				[420, 940, "#9AA3C7", -8],
				[820, 900, "#D6D6E0", 10],
			].map(([x, y, c, r], i) => (
				<rect key={i} x={(x as number) - 70} y={(y as number) - 60} width={140} height={120} rx={8} fill={c as string} stroke={N} strokeWidth={5} transform={`rotate(${r} ${x} ${y})`} />
			))}
			<rect x={550} y={830} width={160} height={140} rx={8} fill="#F4F0E6" stroke={COR.amarelo} strokeWidth={8} />
		</Svg>
		<Estrela x={610} y={760} s={0.6} />
		<Etq x={60} y={440} texto="um tecido estranho" cor={COR.amarelo} rot={-2} fonte={44} />
	</Cena>
);

// 9. Era feito para paraquedas militares: parecia seda, mas era leve e resistente. (virada: usada na capa)
export const CenaParaquedas: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CFE8D6" />
		</Svg>
		<Svg>
			{/* paraquedas militar: cúpula olive, linhas, carga pequena embaixo */}
			<path d="M 300 560 Q 540 400 780 560 Q 700 640 540 650 Q 380 640 300 560 Z" fill="#8C9A6B" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<path d="M 420 580 Q 540 560 660 580" fill="none" stroke={N} strokeWidth={4} />
			{[340, 420, 540, 660, 740].map((x, i) => (
				<line key={i} x1={x} y1={610} x2={540} y2={900} stroke={N} strokeWidth={4} />
			))}
			<rect x={490} y={900} width={100} height={80} rx={10} fill="#D6D6E0" stroke={N} strokeWidth={SW} />
		</Svg>
		<Etq x={60} y={440} texto="paraquedas militar" cor={COR.amarelo} rot={-2} fonte={44} />
	</Cena>
);

// 10. Usou aquele tecido de guerra para criar peças inéditas de luxo.
const CenaPecaInedita: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoLoja />
		<Svg>
			<Pessoa x={360} y={1180} s={1.1} tipo="mae" expr="feliz" {...HERDEIRA} bracoD={[200, -500]} bracoE={[-80, -260]} />
			{/* caixa com laço: peça inédita, sem revelar formato específico */}
			<rect x={620} y={760} width={220} height={180} rx={14} fill={COR.turquesa} stroke={N} strokeWidth={SW} />
			<rect x={700} y={760} width={60} height={180} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			<path d="M 700 760 Q 730 700 760 760" fill="none" stroke={N} strokeWidth={5} />
		</Svg>
		<Estrela x={900} y={700} s={0.7} />
	</Cena>
);

// 11. Dentro da própria empresa, poucos acreditavam que aquilo daria certo.
const CenaDuvida: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<FundoLoja />
		<Svg>
			<Pessoa x={300} y={1180} s={0.95} tipo="pai" expr="bravo" {...FAMILIAR} bracoE={[-80, -230]} bracoD={[80, -230]} />
			<Pessoa x={780} y={1180} s={0.95} tipo="pai" expr="bravo" {...FAMILIAR} cabelo="#2B1B17" bracoE={[-80, -230]} bracoD={[80, -230]} />
		</Svg>
		<Etq x={60} y={430} texto="ninguém acreditava" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 12. As clientes queriam praticidade sem abrir mão da elegância, e a aposta decolou.
const CenaClientes: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={280} y={1180} s={0.95} tipo="mae" expr="feliz" {...CLIENTE1} bracoE={[-80, -240]} bracoD={[80, -240]} />
			<Pessoa x={540} y={1180} s={1.05} tipo="mae" expr="feliz" {...HERDEIRA} bracoE={[-80, -260]} bracoD={[80, -260]} />
			<Pessoa x={800} y={1180} s={0.95} tipo="mae" expr="feliz" {...CLIENTE2} bracoE={[-80, -240]} bracoD={[80, -240]} />
		</Svg>
		<Estrela x={120} y={480} s={1} />
		<Estrela x={930} y={450} s={1.1} />
	</Cena>
);

// 13. O pequeno negócio da família virou uma das marcas mais cobiçadas do mundo.
const CenaMarcaCobicada: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Estrela x={540} y={600} s={160} />
		<Estrela x={200} y={520} s={56} />
		<Estrela x={880} y={520} s={56} />
		<Cartao x={150} y={660} w={780} topo="UMA DAS" num="MAIS COBIÇADAS" base="DO MUNDO" numFonte={90} baseFonte={40} />
	</Cena>
);

const CenaCtaPrada: React.FC = () => <CtaDireto tipo="cliente" camisaCor={HERDEIRA.roupa} peleCor={HERDEIRA.pele} cabeloCor={HERDEIRA.cabelo} />;

export const BASE_PRADA_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Ela não entendia nada do próprio negócio.", Cena: com({antes: "Ela não entendia nada do ", destaque: "próprio negócio"}, CenaHookPradaHook)},
	{n: 2, tempo: "2,2 s", titulo: "Sem regras", texto: "Ainda assim, salvou a empresa quebrando toda regra do setor.", Cena: com({antes: "Salvou a empresa ", destaque: "quebrando toda regra"}, CenaSemRegras)},
	{n: 3, tempo: "5,3 s", titulo: "Contexto", texto: "Em 1978, na Itália, tinha 28 anos e só vinha estudando política e teatro.", Cena: com({antes: "Em 1978, na ", destaque: "Itália"}, CenaContexto)},
	{n: 4, tempo: "10,5 s", titulo: "Crise", texto: "A empresa da família estava em crise, perdendo para rivais muito mais fortes.", Cena: com({antes: "A empresa da família estava ", destaque: "em crise"}, CenaCrise)},
	{n: 5, tempo: "14,5 s", titulo: "Rivais fortes", texto: "As rivais eram mais fortes, mais conhecidas, e dominavam o mercado fazia tempo.", Cena: com({antes: "As rivais eram ", destaque: "mais fortes"}, CenaRivaisFortes)},
	{n: 6, tempo: "19,6 s", titulo: "Fraqueza", texto: "Ela não vinha do setor, e isso parecia ser a maior fraqueza dela.", Cena: com({antes: "Isso parecia ser a ", destaque: "maior fraqueza dela"}, CenaFraqueza)},
	{n: 7, tempo: "24,5 s", titulo: "Ousa perguntar", texto: "Foi por não conhecer as regras que ela ousou perguntar o que ninguém perguntava.", Cena: com({antes: "Ela ousou ", destaque: "perguntar"}, CenaOusaPerguntar)},
	{n: 8, tempo: "28,6 s", titulo: "A pergunta", texto: "Por que sempre usar o mesmo material, se existem outros?", Cena: com({antes: "Por que sempre usar o mesmo ", destaque: "material"}, CenaPergunta)},
	{n: 9, tempo: "32,8 s", titulo: "Teste de tecidos", texto: "Testou peça por peça, até parar diante de um tecido estranho.", Cena: com({antes: "Até parar diante de um ", destaque: "tecido estranho"}, CenaTesteTecidos)},
	{n: 10, tempo: "37,3 s", titulo: "Paraquedas", texto: "Era feito para paraquedas militares: parecia seda, mas era leve e resistente.", Cena: com({antes: "Era feito para ", destaque: "paraquedas militares"}, CenaParaquedas)},
	{n: 11, tempo: "41,9 s", titulo: "Peça inédita", texto: "Usou aquele tecido de guerra para criar peças inéditas de luxo.", Cena: com({antes: "Para criar ", destaque: "peças inéditas"}, CenaPecaInedita)},
	{n: 12, tempo: "45,9 s", titulo: "Dúvida", texto: "Dentro da própria empresa, poucos acreditavam que aquilo daria certo.", Cena: com({antes: "", destaque: "Poucos acreditavam"}, CenaDuvida)},
	{n: 13, tempo: "49,4 s", titulo: "Clientes", texto: "As clientes queriam praticidade sem abrir mão da elegância, e a aposta decolou.", Cena: com({antes: "E a aposta ", destaque: "decolou"}, CenaClientes)},
	{n: 14, tempo: "53,1 s", titulo: "Marca cobiçada", texto: "O pequeno negócio da família virou uma das marcas mais cobiçadas do mundo.", Cena: com({antes: "Virou uma das ", destaque: "marcas mais cobiçadas"}, CenaMarcaCobicada)},
	{n: 15, tempo: "56,4 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaPrada},
	{n: 16, tempo: "58,9 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para o TikTok Parte 1): a certa + 2 grifes de luxo conhecidas no Brasil.
export const OPCOES_PRADA: [string, string, string] = ["Gucci", "Prada", "Versace"];
