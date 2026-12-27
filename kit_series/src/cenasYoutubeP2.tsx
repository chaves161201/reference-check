import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {Coracao, Monitor, Play, RAPAZ1, RAPAZ2} from "./cenasYoutube";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Chad Hurley e Steven Chen / YouTube (história 89). Aqui o nome da empresa, dos
// fundadores e do comprador PODEM aparecer. Mesmo padrão de qualidade da Parte 1: história com tensão
// e ilustração específica por cena, pessoas de pessoasV2.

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

// 1. Parte 2. Lembra do site de paquera que virou gigante dos vídeos?
const CenaRecap: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1.05} tipo="pai" expr="feliz" {...RAPAZ1} bracoD={[110, -480]} />
			<Pessoa x={700} y={1310} s={1.0} tipo="pai" expr="feliz" {...RAPAZ2} bracoE={[-100, -480]} />
			<Monitor x={540} y={560} s={0.95}>
				<Coracao x={0} y={-90} s={0.9} />
			</Monitor>
		</Svg>
	</Cena>
);

// 2. Era o YouTube, criado pelos americanos Chad Hurley e Steven Chen.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<Cartao x={150} y={620} w={780} topo="O SITE ERA" num="YOUTUBE" base="" numFonte={130} baseFonte={1} />
		<Cartao x={150} y={900} w={780} topo="CRIADO POR" num="HURLEY E CHEN" base="" numFonte={70} baseFonte={1} />
	</Cena>
);

// 3. Não era a primeira vez que os dois tentavam um site de relacionamentos.
const CenaNaoEraPrimeira: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
		</Svg>
		<Svg>
			{[260, 540, 820].map((cx, i) => (
				<g key={i}>
					<rect x={cx - 90} y={620} width={180} height={140} rx={16} fill="#fff" stroke={N} strokeWidth={5} />
					<Coracao x={cx} y={680} s={0.4} cor="#C9C9D6" riscado={i < 2} />
				</g>
			))}
		</Svg>
		<Etq x={70} y={430} texto="tentativa 3" cor={COR.amarelo} rot={-2} fonte={48} />
	</Cena>
);

// 4. Mas, dessa vez, eles tinham um trunfo que ninguém esperava: a própria tecnologia do site.
export const CenaTrunfo: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 12}).map((_, i) => (
				<circle key={i} cx={(i * 211) % W} cy={420 + ((i * 137) % 700)} r={3} fill="#fff" opacity={0.55} />
			))}
		</Svg>
		<Svg>
			<Monitor x={540} y={760} s={1.15}>
				<Play x={0} y={-30} s={0.95} cor={COR.amarelo} aceso />
			</Monitor>
		</Svg>
		<Estrela x={320} y={480} s={70} />
		<Estrela x={780} y={500} s={50} />
		<Etq x={70} y={430} texto="trunfo" cor={COR.amarelo} rot={-2} fonte={64} />
	</Cena>
);

// 5. Na época do lançamento, Hurley tinha 29 anos, e Chen, 27.
const CenaIdades: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1.05} tipo="pai" expr="feliz" {...RAPAZ1} bracoD={[110, -480]} />
			<Pessoa x={700} y={1310} s={1.0} tipo="pai" expr="feliz" {...RAPAZ2} bracoE={[-100, -480]} />
		</Svg>
		<Cartao x={120} y={560} w={230} topo="HURLEY" num="29" base="ANOS" numFonte={110} baseFonte={28} />
		<Cartao x={730} y={560} w={230} topo="CHEN" num="27" base="ANOS" numFonte={110} baseFonte={28} />
	</Cena>
);

// 6. Foi o Google, a gigante das buscas, quem comprou o site deles.
const CenaGoogle: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
		</Svg>
		<Svg>
			<rect x={660} y={700} width={280} height={480} fill="#8A93AE" stroke={N} strokeWidth={SW} />
			{Array.from({length: 4}).map((_, r) =>
				Array.from({length: 3}).map((__, k) => <rect key={`${r}${k}`} x={682 + k * 86} y={736 + r * 100} width={64} height={70} fill="#E8F4FF" />),
			)}
			<circle cx={800} cy={660} r={56} fill="none" stroke={COR.coral} strokeWidth={16} />
			<line x1={840} y1={700} x2={890} y2={750} stroke={COR.coral} strokeWidth={16} strokeLinecap="round" />
		</Svg>
		<Cartao x={120} y={520} w={620} topo="COMPRADOR" num="GOOGLE" base="A GIGANTE DAS BUSCAS" numFonte={100} baseFonte={30} />
	</Cena>
);

// 7. Na época, o negócio virou o maior portal de vídeos do mundo.
const CenaMaiorPortal: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Estrela x={540} y={580} s={150} />
		<Cartao x={180} y={660} w={720} topo="NA ÉPOCA" num="Nº 1" base="MAIOR PORTAL DE VÍDEOS DO MUNDO" numFonte={130} baseFonte={30} />
	</Cena>
);

// 8. Uma das maiores plataformas de conteúdo de toda a história da internet.
const CenaHistoriaInternet: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Svg>
			<circle cx={540} cy={820} r={260} fill="#2A2F45" stroke={N} strokeWidth={SW} />
			<path d="M 340 680 Q 540 600 740 680 Q 620 820 740 960 Q 540 1040 340 960 Q 460 820 340 680 Z" fill="#3A4060" />
			{[0, 1, 2].map((i) => {
				const a = (i / 3) * Math.PI * 2;
				return <Play key={i} x={540 + Math.cos(a) * 380} y={820 + Math.sin(a) * 380} s={0.5} cor="#fff" />;
			})}
		</Svg>
		<Etq x={70} y={430} texto="história da internet" cor={COR.amarelo} rot={-2} fonte={38} />
	</Cena>
);

// 9. E olha que tudo começou como um site de namoro fracassado.
const CenaComecouNamoro: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Coracao x={540} y={700} s={1.1} cor="#C9C9D6" riscado />
		</Svg>
		<Etq x={70} y={430} texto="fracassado" cor={COR.amarelo} rot={-3} fonte={58} />
	</Cena>
);

// 10. Hurley e Chen nunca mais voltaram ao mundo dos aplicativos de namoro.
const CenaNuncaMaisVoltaram: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1.05} tipo="pai" expr="feliz" {...RAPAZ1} bracoD={[110, -480]} espelhar />
			<Pessoa x={700} y={1310} s={1.0} tipo="pai" expr="feliz" {...RAPAZ2} bracoE={[-100, -480]} espelhar />
			<Coracao x={540} y={560} s={0.6} cor="#C9C9D6" />
		</Svg>
		<Etq x={70} y={430} texto="nunca mais" cor={COR.amarelo} rot={-2} fonte={56} />
	</Cena>
);

// 11. A ironia é que o produto que eles queriam esconder, o vídeo, foi o que salvou tudo.
const CenaIronia: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
		</Svg>
		<Svg>
			<Play x={540} y={780} s={1.3} cor="#fff" aceso />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 1080,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				color: COR.coral,
				textTransform: "uppercase",
			}}
		>
			ironia
		</div>
	</Cena>
);

// 12. Hoje, o YouTube fatura mais do que a Disney, e é a maior empresa de mídia do mundo.
const CenaMaiorMidiaRevelada: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Svg>
			<rect x={300} y={520} width={140} height={580} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
			<rect x={480} y={820} width={140} height={280} fill="#8A93AE" stroke={N} strokeWidth={SW} />
		</Svg>
		<Etq x={290} y={440} texto="youtube" cor={COR.amarelo} rot={-2} fonte={38} />
		<Etq x={480} y={1120} texto="disney" cor="#fff" rot={0} fonte={38} />
	</Cena>
);

// 13. A lição ficou: às vezes, o produto errado esconde a ideia certa.
const CenaLicao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.15} tipo="pai" expr="pensativo" {...RAPAZ1} bracoD={[90, -420]} bracoE={[-90, -420]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 480,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 140,
				color: COR.turquesa,
			}}
		>
			💡
		</div>
		<Etq x={70} y={430} texto="a lição" cor={COR.amarelo} rot={-2} fonte={56} />
	</Cena>
);

const CenaCtaYoutubeP2: React.FC = () => <CtaOriginal tipo="fabricante" camisaCor={RAPAZ1.roupa} />;
const CenaCardYoutubeP2: React.FC = () => <CardOriginal nome="YOUTUBE" fonte={190} />;

export const QUADROS_YOUTUBE_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Lembrete", texto: "Parte 2. Lembra do site de paquera que virou gigante dos vídeos?", Cena: com({antes: "Virou ", destaque: "gigante dos vídeos"}, p2(CenaRecap))},
	{n: 2, tempo: "4,9 s", titulo: "Revelação", texto: "Era o YouTube, criado pelos americanos Chad Hurley e Steven Chen.", Cena: com({antes: "Era o ", destaque: "YouTube"}, p2(CenaRevelacao))},
	{n: 3, tempo: "8,4 s", titulo: "Não era a primeira", texto: "Não era a primeira vez que os dois tentavam um site de relacionamentos.", Cena: com({antes: "Não era a ", destaque: "primeira vez"}, p2(CenaNaoEraPrimeira))},
	{n: 4, tempo: "12,7 s", titulo: "Trunfo", texto: "Mas, dessa vez, eles tinham um trunfo que ninguém esperava: a própria tecnologia do site.", Cena: com({antes: "Eles tinham um ", destaque: "trunfo"}, p2(CenaTrunfo))},
	{n: 5, tempo: "18,5 s", titulo: "Idades", texto: "Na época do lançamento, Hurley tinha 29 anos, e Chen, 27.", Cena: com({antes: "Hurley tinha ", destaque: "29 anos, e Chen, 27"}, p2(CenaIdades))},
	{n: 6, tempo: "22,2 s", titulo: "Google", texto: "Foi o Google, a gigante das buscas, quem comprou o site deles.", Cena: com({antes: "Foi o ", destaque: "Google"}, p2(CenaGoogle))},
	{n: 7, tempo: "25,8 s", titulo: "Maior portal", texto: "Na época, o negócio virou o maior portal de vídeos do mundo.", Cena: com({antes: "Virou o ", destaque: "maior portal de vídeos"}, p2(CenaMaiorPortal))},
	{n: 8, tempo: "29,5 s", titulo: "História da internet", texto: "Uma das maiores plataformas de conteúdo de toda a história da internet.", Cena: com({antes: "De toda a ", destaque: "história da internet"}, p2(CenaHistoriaInternet))},
	{n: 9, tempo: "33,3 s", titulo: "Começou namoro", texto: "E olha que tudo começou como um site de namoro fracassado.", Cena: com({antes: "Site de namoro ", destaque: "fracassado"}, p2(CenaComecouNamoro))},
	{n: 10, tempo: "36,8 s", titulo: "Nunca mais", texto: "Hurley e Chen nunca mais voltaram ao mundo dos aplicativos de namoro.", Cena: com({antes: "Chen ", destaque: "nunca mais"}, p2(CenaNuncaMaisVoltaram))},
	{n: 11, tempo: "40,5 s", titulo: "Ironia", texto: "A ironia é que o produto que eles queriam esconder, o vídeo, foi o que salvou tudo.", Cena: com({antes: "Foi o que ", destaque: "salvou tudo"}, p2(CenaIronia))},
	{n: 12, tempo: "46 s", titulo: "Maior mídia", texto: "Hoje, o YouTube fatura mais do que a Disney, e é a maior empresa de mídia do mundo.", Cena: com({antes: "Mais do que a ", destaque: "Disney"}, p2(CenaMaiorMidiaRevelada))},
	{n: 13, tempo: "51,8 s", titulo: "Lição", texto: "A lição ficou: às vezes, o produto errado esconde a ideia certa.", Cena: com({antes: "O produto errado esconde a ", destaque: "ideia certa"}, p2(CenaLicao))},
	{n: 14, tempo: "55 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaYoutubeP2},
	{n: 15, tempo: "57,5 s", titulo: "Card final", texto: "YouTube, Chuta a Empresa (4,5 s)", Cena: CenaCardYoutubeP2},
];
