import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {Cena, Svg} from "./cenasBarbieV2";
import {
	CenaAtorContratado,
	CenaComparacaoFama,
	CenaDialogoBalao,
	CenaForaDoAr,
	CenaMapaMundial,
	CenaPlacaSemNome,
	DONO,
	Fachada,
	Palhaco,
} from "./cenasMcdonaldsV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | história 51 (McDonald's / Ronald McDonald). Aqui o nome da empresa, do personagem
// e das pessoas PODEM aparecer. Reaproveita cenas da Parte 1 quando a frase pede a mesma imagem.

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

// 1. Parte 2. (recapitula a Parte 1: o programa fora do ar)
const CenaRecapForaDoAr: React.FC = () => <CenaForaDoAr />;

// 2. Lembra do personagem que nasceu porque uma emissora cancelou um programa de TV?
const CenaRecapPlaca: React.FC = () => <CenaPlacaSemNome hook={false} />;

// 3. Era o Ronald McDonald, da rede McDonald's.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 760 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${760 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${760 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#E8C99A" />
			<rect x={0} y={1192} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Palhaco x={540} y={1270} s={1.5} expr="feliz" />
			<Estrela x={190} y={760} s={70} />
			<Estrela x={900} y={820} s={60} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 390,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 104,
				letterSpacing: 4,
				color: COR.amarelo,
				WebkitTextStroke: `12px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
				lineHeight: 1.05,
			}}
		>
			Ronald
			<br />
			McDonald
		</div>
		<Etq x={60} y={700} texto="McDonald's" cor="#fff" rot={-4} fonte={56} />
	</Cena>
);

// 4. O programa cancelado se chamava O Circo do Bozo, exibido em Washington até 1963.
const CenaCircoBozo: React.FC = () => (
	<>
		<CenaForaDoAr />
		<Etq x={60} y={430} texto="O Circo do Bozo" cor={COR.amarelo} rot={-3} fonte={48} />
		<Etq x={640} y={500} texto="Washington, 1963" cor="#fff" rot={3} fonte={36} />
	</>
);

// 5. Para não perder as crianças, o dono recontratou o próprio ator do palhaço: Willard Scott, 25 anos.
const CenaWillardScott: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<Fachada x={100} w={880} cor="#F2A33A" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#C99A62" />
			<rect x={0} y={1170} width={W} height={16} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={760} y={1300} s={1.05} tipo="pai" expr="feliz" {...DONO} bracoE={[-84, -250]} bracoD={[84, -300]} />
			<Palhaco x={320} y={1300} s={1.1} expr="feliz" />
		</Svg>
		<Etq x={60} y={440} texto="Willard Scott" cor={COR.amarelo} rot={-3} fonte={58} />
		<Etq x={620} y={500} texto="25 anos" cor="#fff" rot={3} fonte={48} />
	</Cena>
);

// 6. A frase que resolveu tudo: "Palhaço é tudo igual, a gente dá outro nome."
const CenaFraseEpoca: React.FC = () => <CenaDialogoBalao />;

// 7. Deram um nome novo ao personagem e levaram os shows para dentro das próprias lojas, em vez de depender da televisão.
const CenaNomeNovo: React.FC = () => <CenaAtorContratado />;

// 8. A ideia funcionou tão bem que a matriz global adotou o Ronald McDonald nas campanhas em todos os países.
const CenaAdocaoGlobal: React.FC = () => (
	<>
		<CenaMapaMundial />
		<Etq x={620} y={430} texto="Ronald McDonald" cor="#fff" rot={-2} fonte={40} />
	</>
);

// 9. Anos mais tarde, Willard Scott voltou à fama como apresentador de previsão do tempo na TV americana.
const CenaApresentadorTempo: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<circle cx={820} cy={560} r={110} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
			{Array.from({length: 3}).map((_, i) => (
				<ellipse key={i} cx={260 + i * 90} cy={640 + (i % 2) * 40} rx={90} ry={46} fill="#fff" stroke={N} strokeWidth={5} />
			))}
			<rect x={0} y={1240} width={W} height={H - 1240} fill="#9AA3C7" />
			<rect x={0} y={1232} width={W} height={10} fill={N} />
			<rect x={120} y={1000} width={840} height={240} rx={14} fill="#2E2E4A" stroke={N} strokeWidth={SW + 2} />
			<rect x={150} y={1026} width={780} height={190} rx={8} fill="#BFE6F2" stroke={N} strokeWidth={5} />
			<path d="M 230 1180 Q 300 1080 400 1140 Q 480 1060 580 1130 Q 660 1070 760 1160" fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
		</Svg>
		<Svg>
			<Pessoa x={380} y={1290} s={1.1} tipo="pai" expr="feliz" pele="#F2C6A0" cabelo="#2B1B17" roupa="#3B6EA5" detalhe="#fff" oculos bracoE={[-84, -250]} bracoD={[120, -420]} />
		</Svg>
		<Etq x={60} y={440} texto="anos depois" cor={COR.amarelo} rot={-3} fonte={52} />
		<Etq x={560} y={880} texto="previsão do tempo" cor="#fff" rot={3} fonte={40} />
	</Cena>
);

// 10. Uma pesquisa mostrou que o Ronald McDonald ficou mais reconhecido no mundo do que o próprio Bozo.
const CenaComparacaoRevelada: React.FC = () => <CenaComparacaoFama rotuloOriginal="Bozo" rotuloNovo="Ronald McDonald" />;

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="McDonald's" fonte={150} />;

export const QUADROS_MCDONALDS_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2.", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecapForaDoAr))},
	{n: 2, tempo: "1,2 s", titulo: "Lembra?", texto: "Lembra do personagem que nasceu porque uma emissora cancelou um programa de TV?", Cena: com({antes: "Um programa de ", destaque: "TV"}, p2(CenaRecapPlaca))},
	{n: 3, tempo: "6 s", titulo: "Revelação", texto: "Era o Ronald McDonald, da rede McDonald's.", Cena: com({antes: "Era o ", destaque: "Ronald McDonald"}, p2(CenaRevelacao))},
	{n: 4, tempo: "9 s", titulo: "O Circo do Bozo", texto: "O programa cancelado se chamava O Circo do Bozo, exibido em Washington até 1963.", Cena: com({antes: "Se chamava ", destaque: "O Circo do Bozo"}, p2(CenaCircoBozo))},
	{n: 5, tempo: "14 s", titulo: "Willard Scott", texto: "Para não perder as crianças, o dono da filial decidiu recontratar o próprio ator do palhaço: Willard Scott, de apenas 25 anos.", Cena: com({antes: "O ator: ", destaque: "Willard Scott"}, p2(CenaWillardScott))},
	{n: 6, tempo: "21,5 s", titulo: "A frase", texto: "A frase que resolveu tudo foi do gerente: palhaço é tudo igual, a gente dá outro nome.", Cena: com({antes: "A gente dá ", destaque: "outro nome"}, p2(CenaFraseEpoca))},
	{n: 7, tempo: "27 s", titulo: "Nome novo", texto: "Deram um nome novo ao personagem e levaram os shows para dentro das próprias lojas, em vez de depender da televisão.", Cena: com({antes: "Shows para dentro das ", destaque: "próprias lojas"}, p2(CenaNomeNovo))},
	{n: 8, tempo: "33,5 s", titulo: "Todos os países", texto: "A ideia funcionou tão bem que, pouco depois, a matriz global do McDonald's adotou o Ronald McDonald nas campanhas em todos os países.", Cena: com({antes: "Adotou o Ronald McDonald em ", destaque: "todos os países"}, p2(CenaAdocaoGlobal))},
	{n: 9, tempo: "41 s", titulo: "Previsão do tempo", texto: "Anos mais tarde, Willard Scott voltou à fama, agora como apresentador de previsão do tempo numa rede de TV americana.", Cena: com({antes: "Apresentador de ", destaque: "previsão do tempo"}, p2(CenaApresentadorTempo))},
	{n: 10, tempo: "47,5 s", titulo: "Mais reconhecido", texto: "Uma pesquisa mostrou que o Ronald McDonald ficou mais reconhecido no mundo do que o próprio Bozo que o inspirou.", Cena: com({antes: "Mais reconhecido no mundo do que o próprio ", destaque: "Bozo"}, p2(CenaComparacaoRevelada))},
	{n: 11, tempo: "53 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 12, tempo: "56 s", titulo: "Card final", texto: "McDonald's, Chuta a Empresa (6 s)", Cena: CenaCard},
];
