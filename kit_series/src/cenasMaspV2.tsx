import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 127 (Francisco de Assis Chateaubriand / MASP). Modelo novo do Instagram
// (12/12/2026): hook direto na aposta, categoria escondida (nunca "museu", "arte", "quadros",
// "pinturas", "jornalista", "Chatô", "MASP", "Bardi", "Paraíba", "São Paulo" — reservados para a
// Parte 2). Pessoas desenhadas em src/pessoasV2.tsx (tipo "pai" para o protagonista homem).

const N = COR.navy;
const SW = 6;

export const HOMEM = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#2F3E55", detalhe: "#FFE135"};
export const FAMILIAR1 = {pele: "#F2C6A0", cabelo: "#6B4226", roupa: "#6A6A8E", detalhe: "#fff"};
export const FAMILIAR2 = {pele: "#E0B088", cabelo: "#8A8A8A", roupa: "#3B6EA5", detalhe: "#fff"};
export const DOADOR1 = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: COR.coral, detalhe: "#fff"};
export const DOADOR2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: COR.turquesa, detalhe: "#fff"};

// Ruínas genéricas de uma cidade bombardeada: escombros, prédio pela metade, sem nenhum ponto turístico reconhecível.
const FundoRuinas: React.FC = () => (
	<Svg>
		<rect width={W} height={H} fill="#C9C9D6" />
		<rect x={0} y={1180} width={W} height={H - 1180} fill="#8A8A94" />
		<rect x={80} y={700} width={220} height={480} fill="#A8A8B6" stroke={N} strokeWidth={SW} />
		<rect x={760} y={620} width={240} height={560} fill="#9A9AA8" stroke={N} strokeWidth={SW} />
		<path d="M 300 1180 L 340 940 L 420 960 L 460 1180 Z" fill="#8A8A96" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		{[0, 1, 2].map((i) => (
			<rect key={i} x={500 + i * 70} y={1060 + i * 10} width={46} height={120 - i * 10} fill="#B0B0BC" stroke={N} strokeWidth={4} />
		))}
	</Svg>
);

// 1. Em 1945, ele atravessou a Europa, inteira destruída pela guerra. (hook: etiqueta só na tela)
const CenaHookMasp: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#C9C9D6">
		<FundoRuinas />
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="triste" {...HOMEM} bracoE={[-80, -230]} bracoD={[80, -230]} />
		</Svg>
		{hook ? <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor="#fff" rot={0} fonte={32} /> : <Etq x={60} y={430} texto="1945, Europa" cor={COR.amarelo} rot={-2} fonte={48} />}
	</Cena>
);
const CenaHookMaspHook: React.FC = () => <CenaHookMasp hook />;

// 2. Em Paris, não conseguiu nem um táxi: faltava gasolina em toda parte.
const CenaSemTaxi: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#C9C9D6" />
		</Svg>
		<Svg>
			{/* carro genérico riscado com um X */}
			<rect x={320} y={880} width={440} height={200} rx={30} fill="#9AA3C7" stroke={N} strokeWidth={SW} />
			<circle cx={400} cy={1080} r={44} fill={N} />
			<circle cx={680} cy={1080} r={44} fill={N} />
			<g stroke={COR.coral} strokeWidth={22} strokeLinecap="round">
				<line x1={300} y1={840} x2={780} y2={1120} />
				<line x1={780} y1={840} x2={300} y2={1120} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={540} y={1280} s={1} tipo="pai" expr="bravo" cabelo="#8A8A8A" roupa="#3B6EA5" pele={HOMEM.pele} bracoE={[-80, -230]} bracoD={[200, -340]} />
		</Svg>
		<Etq x={60} y={440} texto="Paris: sem gasolina" cor={COR.amarelo} rot={-2} fonte={38} />
	</Cena>
);

// 3. Foi de carroça, puxado por um cavalo magro, até o hotel.
const CenaCarroca: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#8A8A94" />
			{/* fachada do hotel, genérica, com toldo */}
			<rect x={660} y={560} width={280} height={640} fill="#E8D2A8" stroke={N} strokeWidth={SW} />
			<path d="M 660 760 L 714 680 L 940 680 L 940 760 Z" fill={COR.coral} stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			{/* cavalo magro: corpo, pescoço, cabeça e 2 pernas finas, formato simples e reconhecível */}
			<rect x={40} y={980} width={170} height={90} rx={30} fill="#B8A98C" stroke={N} strokeWidth={5} />
			<path d="M 40 1000 Q 0 960 10 900 Q 16 870 46 876 Q 56 900 46 940 Z" fill="#B8A98C" stroke={N} strokeWidth={5} strokeLinejoin="round" />
			<ellipse cx={14} cy={888} rx={22} ry={18} fill="#B8A98C" stroke={N} strokeWidth={5} />
			<rect x={60} y={1060} width={16} height={70} fill="#B8A98C" stroke={N} strokeWidth={4} />
			<rect x={150} y={1060} width={16} height={70} fill="#B8A98C" stroke={N} strokeWidth={4} />
			{/* carroça */}
			<rect x={210} y={1060} width={220} height={110} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<circle cx={250} cy={1190} r={34} fill={N} />
			<circle cx={390} cy={1190} r={34} fill={N} />
			<line x1={130} y1={1030} x2={210} y2={1030} stroke={N} strokeWidth={6} />
		</Svg>
		<Svg>
			<Pessoa x={430} y={1050} s={0.85} tipo="pai" expr="triste" {...HOMEM} bracoE={[-60, -200]} bracoD={[60, -200]} />
		</Svg>
	</Cena>
);

// 4. Em Londres, pediu bacon num restaurante chique e ouviu: só depois do Plano Marshall.
const CenaRestaurante: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			<rect x={300} y={1020} width={480} height={30} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
		</Svg>
		<Etq x={60} y={430} texto="Londres" cor={COR.amarelo} rot={-2} fonte={48} />
		<Balao x={60} y={560} w={960}>
			Só depois do Plano Marshall.
		</Balao>
		<Svg>
			<Pessoa x={400} y={1180} s={0.95} tipo="pai" expr="triste" {...HOMEM} sentada bracoE={[-70, -200]} bracoD={[70, -200]} />
			<Pessoa x={760} y={1180} s={0.95} tipo="pai" expr="neutro" cabelo="#fff" roupa="#3B3B50" pele="#E0B088" bracoE={[-70, -220]} bracoD={[70, -220]} />
		</Svg>
	</Cena>
);

// 5. Ali, teve uma ideia que pareceria loucura em outro momento.
const CenaIdeia: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={820} r={420} fill="#9BDDD4" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1300} s={1.1} tipo="pai" expr="sonhando" {...HOMEM} bracoE={[-80, -260]} bracoD={[80, -260]} />
			<circle cx={760} cy={560} r={44} fill={COR.amarelo} stroke={N} strokeWidth={6} />
			<circle cx={840} cy={480} r={24} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			<circle cx={890} cy={420} r={14} fill={COR.amarelo} stroke={N} strokeWidth={4} />
		</Svg>
	</Cena>
);

// 6. Famílias nobres, arruinadas pela guerra, queriam vender heranças valiosas.
const CenaFamiliasNobres: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1180} s={0.95} tipo="mae" expr="triste" {...FAMILIAR1} bracoE={[-70, -220]} bracoD={[70, -220]} />
			<Pessoa x={700} y={1180} s={0.95} tipo="pai" expr="triste" {...FAMILIAR2} bracoE={[-70, -220]} bracoD={[70, -220]} />
			{/* moldura ornamentada genérica, sem indicar conteúdo */}
			<rect x={120} y={700} width={220} height={280} rx={10} fill="#E8D2A8" stroke={N} strokeWidth={SW} />
			<rect x={150} y={730} width={160} height={220} fill="#C9C9D6" stroke={N} strokeWidth={3} />
		</Svg>
		<Etq x={60} y={440} texto="famílias arruinadas" cor={COR.amarelo} rot={-2} fonte={38} />
	</Cena>
);

// 7. Ele decidiu comprar aquelas heranças por preço de banana. (virada: usada na capa)
export const CenaPrecoBanana: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1200} s={1} tipo="pai" expr="feliz" {...HOMEM} bracoD={[200, -420]} bracoE={[-80, -260]} />
			<Pessoa x={760} y={1200} s={0.95} tipo="mae" expr="surpreso" {...FAMILIAR1} bracoE={[-80, -260]} bracoD={[-200, -420]} />
			{/* moedas passando de mão em mão */}
			{[0, 1, 2].map((i) => (
				<circle key={i} cx={540 + i * 20} cy={980 - i * 10} r={22} fill={COR.amarelo} stroke={N} strokeWidth={4} />
			))}
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 170,
				top: 560,
				background: "#fff",
				border: `6px solid ${COR.coral}`,
				borderRadius: 14,
				padding: "10px 24px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 44,
				color: COR.coral,
				transform: "rotate(-8deg)",
				textTransform: "uppercase",
			}}
		>
			Preço de banana
		</div>
	</Cena>
);

// 7b. Pareceu loucura, mas ele seguiu. (frase curta e seca, virada reforçada)
const CenaLoucuraSeguiu: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1260} s={1.15} tipo="pai" expr="feliz" {...HOMEM} bracoE={[-220, -380]} bracoD={[220, -380]} cabecaRot={-6} />
		</Svg>
		<Etq x={60} y={440} texto="loucura?" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 8. Usou o próprio grupo de comunicação para arrecadar doações no Brasil.
const CenaDoacoes: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			{/* pilha de jornais genéricos */}
			{[0, 1, 2, 3].map((i) => (
				<rect key={i} x={120 - i * 4} y={960 - i * 22} width={220} height={20} fill="#fff" stroke={N} strokeWidth={3} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={420} y={1180} s={1.05} tipo="pai" expr="feliz" {...HOMEM} bracoD={[260, -420]} bracoE={[-80, -260]} />
			<Pessoa x={760} y={1180} s={0.9} tipo="mae" expr="feliz" {...DOADOR1} bracoE={[-70, -230]} bracoD={[70, -230]} />
			<Pessoa x={880} y={1180} s={0.85} tipo="pai" expr="feliz" {...DOADOR2} bracoE={[-70, -220]} bracoD={[70, -220]} />
		</Svg>
	</Cena>
);

// 9. Viajou à Europa e arrematou peça após peça.
const CenaViagemCompras: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={340} y={1180} s={1} tipo="pai" expr="feliz" {...HOMEM} bracoE={[-80, -260]} bracoD={[80, -260]} />
			{/* mala se enchendo de caixas pequenas */}
			<rect x={560} y={960} width={340} height={220} rx={16} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			{[0, 1, 2].map((i) => (
				<rect key={i} x={590 + i * 100} y={880} width={80} height={80} rx={8} fill={[COR.turquesa, COR.coral, COR.amarelo][i]} stroke={N} strokeWidth={4} />
			))}
		</Svg>
	</Cena>
);

// 10. Pagou 14 mil dólares por uma peça e 45 mil dólares por um lote de 50.
const CenaValores: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={70} y={600} w={400} topo="UMA PEÇA" num="14 MIL" base="DÓLARES" numFonte={100} baseFonte={38} />
		<Cartao x={520} y={600} w={400} topo="LOTE DE 50" num="45 MIL" base="DÓLARES" numFonte={100} baseFonte={38} />
	</Cena>
);

// 11. Uma revista americana o apelidou de pirata, por roubar dos ricos e dar aos pobres. (momento humano: a crítica)
const CenaPirata: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			{/* revista genérica, capa em branco com a palavra PIRATA */}
			<rect x={300} y={560} width={480} height={620} rx={14} fill="#fff" stroke={N} strokeWidth={SW} />
			<rect x={330} y={600} width={420} height={70} fill={COR.coral} />
		</Svg>
		<div style={{position: "absolute", left: 300, top: 614, width: 480, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 44, color: "#fff", letterSpacing: 2}}>REVISTA</div>
		<div style={{position: "absolute", left: 300, top: 760, width: 480, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 110, color: COR.navy, letterSpacing: 2, textTransform: "uppercase"}}>"PIRATA"</div>
		<div style={{position: "absolute", left: 340, top: 980, width: 400, textAlign: "center", fontFamily: FONTE, fontWeight: 600, fontSize: 36, color: COR.navy, lineHeight: 1.3}}>Rouba dos ricos, dá aos pobres</div>
	</Cena>
);

// 12. O que ele criou é hoje o mais importante do tipo no Hemisfério Sul.
const CenaInstituicao: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CFE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			{/* fachada grande, genérica, com colunas */}
			<rect x={200} y={760} width={680} height={420} fill="#E8D2A8" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={240 + i * 130} y={800} width={40} height={360} fill="#fff" stroke={N} strokeWidth={4} />
			))}
			<rect x={160} y={700} width={760} height={60} fill={N} />
		</Svg>
		<Estrela x={150} y={620} s={0.8} />
		<Estrela x={900} y={580} s={0.9} />
		<Etq x={60} y={440} texto="hemisfério sul" cor={COR.amarelo} rot={-2} fonte={40} />
	</Cena>
);

// 13. Reúne mais de 11 mil peças.
const CenaAcervo: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Estrela x={540} y={600} s={160} />
		<Estrela x={200} y={520} s={56} />
		<Estrela x={880} y={520} s={56} />
		<Cartao x={150} y={660} w={780} topo="MAIS DE" num="11 MIL" base="PEÇAS" numFonte={140} baseFonte={44} />
	</Cena>
);

const CenaCtaMasp: React.FC = () => <CtaDireto tipo="cliente" camisaCor={HOMEM.roupa} peleCor={HOMEM.pele} cabeloCor={HOMEM.cabelo} />;

export const BASE_MASP_V2: Quadro[] = [
	{n: 1, tempo: "0 s", titulo: "Hook", texto: "Em 1945, ele atravessou a Europa, inteira destruída pela guerra.", Cena: com({antes: "Em 1945, ele atravessou a Europa, inteira ", destaque: "destruída pela guerra"}, CenaHookMaspHook)},
	{n: 2, tempo: "4,1 s", titulo: "Sem táxi", texto: "Em Paris, não conseguiu nem um táxi: faltava gasolina em toda parte.", Cena: com({antes: "Em Paris, não conseguiu nem um ", destaque: "táxi"}, CenaSemTaxi)},
	{n: 3, tempo: "7,9 s", titulo: "Carroça", texto: "Foi de carroça, puxado por um cavalo magro, até o hotel.", Cena: com({antes: "Foi de ", destaque: "carroça"}, CenaCarroca)},
	{n: 4, tempo: "11,2 s", titulo: "Restaurante", texto: "Em Londres, pediu bacon num restaurante chique e ouviu: só depois do Plano Marshall.", Cena: com({antes: "Só depois do ", destaque: "Plano Marshall"}, CenaRestaurante)},
	{n: 5, tempo: "16,3 s", titulo: "A ideia", texto: "Ali, teve uma ideia que pareceria loucura em outro momento.", Cena: com({antes: "Teve uma ideia que pareceria ", destaque: "loucura"}, CenaIdeia)},
	{n: 6, tempo: "19,7 s", titulo: "Famílias nobres", texto: "Famílias nobres, arruinadas pela guerra, queriam vender heranças valiosas.", Cena: com({antes: "Famílias nobres, arruinadas pela guerra, queriam vender ", destaque: "heranças valiosas"}, CenaFamiliasNobres)},
	{n: 7, tempo: "24,2 s", titulo: "Preço de banana", texto: "Ele decidiu comprar aquelas heranças por preço de banana.", Cena: com({antes: "Ele decidiu comprar aquelas heranças por ", destaque: "preço de banana"}, CenaPrecoBanana)},
	{n: 8, tempo: "27,3 s", titulo: "Loucura?", texto: "Pareceu loucura, mas ele seguiu.", Cena: com({antes: "Pareceu ", destaque: "loucura"}, CenaLoucuraSeguiu)},
	{n: 9, tempo: "29,4 s", titulo: "Doações", texto: "Usou o próprio grupo de comunicação para arrecadar doações no Brasil.", Cena: com({antes: "Para arrecadar ", destaque: "doações"}, CenaDoacoes)},
	{n: 10, tempo: "33,2 s", titulo: "Viagem e compras", texto: "Viajou à Europa e arrematou peça após peça.", Cena: com({antes: "Viajou à Europa e arrematou ", destaque: "peça após peça"}, CenaViagemCompras)},
	{n: 11, tempo: "36,2 s", titulo: "Valores", texto: "Pagou 14 mil dólares por uma peça e 45 mil dólares por um lote de 50.", Cena: com({antes: "Pagou ", destaque: "14 mil dólares"}, CenaValores)},
	{n: 12, tempo: "41,2 s", titulo: "Pirata", texto: "Uma revista americana o apelidou de pirata, por roubar dos ricos e dar aos pobres.", Cena: com({antes: "O apelidou de ", destaque: "pirata"}, CenaPirata)},
	{n: 13, tempo: "45,9 s", titulo: "A instituição", texto: "O que ele criou é hoje o mais importante do tipo no Hemisfério Sul.", Cena: com({antes: "É hoje o ", destaque: "mais importante do tipo"}, CenaInstituicao)},
	{n: 14, tempo: "49,5 s", titulo: "Acervo", texto: "Reúne mais de 11 mil peças.", Cena: com({antes: "Reúne mais de ", destaque: "11 mil peças"}, CenaAcervo)},
	{n: 15, tempo: "51,4 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaMasp},
	{n: 16, tempo: "54,0 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para o TikTok Parte 1): a certa + 2 instituições de arte conhecidas no Brasil, fama parecida.
export const OPCOES_MASP: [string, string, string] = ["Pinacoteca de São Paulo", "Instituto Inhotim", "MASP"];
