import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {Cena, Svg} from "./cenasBarbieV2";
import {CenaTremV2, CenaOdioV2, CenaGaragem as CenaGaragemBase, CenaQuartoRatos, CenaDesenhaRatinho as CenaDesenhaRatinhoBase, SilhuetaBicho, RabiscoCoelho, MesaDesenho, CRIADOR} from "./cenasDisney";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | história 129 (Walt Disney / Mickey Mouse). Aqui o nome da empresa, do produto e das
// pessoas PODEM aparecer. Reaproveita cenas da Parte 1 nos recaps e onde a frase pede a mesma imagem; o
// resto é ilustração nova (revelação, nomes completos, Nova York, Kansas City, 1928, o império Disney).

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

// cenas reaproveitadas da Parte 1 (sem o selo, que o p2() adiciona por fora)
const CenaGaragem = CenaGaragemBase;
const CenaDesenhaRatinho = CenaDesenhaRatinhoBase;

// 1. Parte 2. (recapitula o ódio inicial, sem o gancho da Parte 1)
const CenaRecapOdio: React.FC = () => <CenaOdioV2 hook={false} />;

// 2. Lembra do criador... numa viagem de trem? (recapitula o trem)
const CenaRecapTrem: React.FC = () => <CenaTremV2 />;

// 3. Era Walt Disney mesmo.
const CenaRevelacaoNome: React.FC = () => (
	<Cena fundo="#E8553D">
		<Svg>
			<rect width={W} height={H} fill="#E8553D" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 900 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${900 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${900 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#D9452F" : "#E8553D"} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 780, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 118, lineHeight: 1.05, color: COR.amarelo, WebkitTextStroke: `10px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Walt Disney
		</div>
		<Svg>
			<Estrela x={160} y={620} s={70} />
			<Estrela x={900} y={700} s={60} />
		</Svg>
	</Cena>
);

// 4. E o personagem que ele desenhou cheio de raiva virou o Mickey Mouse.
const CenaRevelacaoMickey: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#D9B986" />
		</Svg>
		<Svg>
			<SilhuetaBicho x={540} y={900} s={2.2} cor={N} feliz />
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 1180, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 92, color: N, textTransform: "uppercase"}}>Mickey Mouse</div>
	</Cena>
);

// 5. Seu nome completo era Walter Elias Disney, e o coelho perdido se chamava Oswald.
const CenaNomesCompletos: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#7FBEE0" />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1600} s={1.05} tipo="pai" expr="neutro" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-70, -260]} bracoD={[70, -260]} />
			<RabiscoCoelho x={800} y={1200} s={1.5} />
		</Svg>
		<Etq x={60} y={440} texto="Walter Elias Disney" cor={COR.amarelo} rot={-3} fonte={42} />
		<Etq x={600} y={990} texto="Oswald" cor="#fff" rot={4} fonte={44} />
	</Cena>
);

// 7. A distribuidora ficava em Nova York, dona agora de tudo o que ele tinha criado.
const CenaDistribuidoraNY: React.FC = () => (
	<Cena fundo="#D9D4C4">
		<Svg>
			<rect width={W} height={H} fill="#D9D4C4" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#7C8DB5" />
			<g transform="translate(540,460)">
				<rect x={-140} y={0} width={280} height={900} fill="#4A4A5E" stroke={N} strokeWidth={SW} />
				{Array.from({length: 12}).map((_, i) => (
					<rect key={i} x={-108} y={40 + i * 70} width={216} height={40} fill="#8FA0D0" opacity={0.7} />
				))}
			</g>
			<RabiscoCoelho x={540} y={1360} s={1.3} />
		</Svg>
		<Etq x={60} y={440} texto="Nova York" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 8. Ela chegou a contratar os próprios animadores dele para substituí-lo no projeto.
const CenaContratouAnimadores: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#9AA3C7" />
		</Svg>
		<Svg>
			{[260, 460, 660, 860].map((x, i) => (
				<Pessoa key={i} x={x} y={1200} s={0.58} tipo="pai" expr="neutro" pele="#C98F63" cabelo="#2B1B17" roupa={[COR.turquesa, COR.amarelo, "#9C7CD1", "#3B8FD9"][i]} detalhe="#fff" tipoCabelo="curto" bracoD={[100, -300]} bracoE={[-84, -240]} />
			))}
		</Svg>
		<Etq x={60} y={440} texto="a equipe toda" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 10. O novo personagem estreou em 1928, no mesmo ano da traição que o motivou.
const CenaEstreia1928: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<path d="M 540 460 L 380 1180 L 700 1180 Z" fill="#FFF6C8" opacity={0.7} />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#D9B986" />
		</Svg>
		<Svg>
			<SilhuetaBicho x={540} y={1050} s={1.6} cor={N} feliz />
		</Svg>
		<Cartao x={230} y={500} w={620} topo="ESTREIA" num="1928" base="" numFonte={140} baseFonte={1} />
	</Cena>
);

// 12. Foi pensado, traço por traço, para combater a fama de que ratos eram perigosos.
const CenaTracoTraco: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#D9B986" />
		</Svg>
		<Svg>
			<MesaDesenho x={790} y={1540} s={1.1} papel={<SilhuetaBicho x={0} y={-30} s={0.72} cor={COR.coral} feliz />} />
			<Pessoa x={330} y={1560} s={1.1} tipo="pai" expr="pensativo" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-80, -260]} bracoD={[200, -340]} />
		</Svg>
		<Etq x={60} y={440} texto="nada de perigoso" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 13. O personagem virou a base de um império que hoje leva o nome dele, a Disney.
const CenaImperioDisney: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#7FBEE0" />
		</Svg>
		<Cartao x={140} y={460} w={800} topo="HOJE" num="DISNEY" base="um império" numFonte={110} baseFonte={44} />
		<Svg>
			<Estrela x={90} y={470} s={70} />
			<Estrela x={930} y={520} s={60} />
		</Svg>
	</Cena>
);

// 14. No fim, a traição que doeu tanto foi o empurrão que faltava.
const CenaEmpurraoFinal: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1560} s={1.1} tipo="pai" expr="feliz" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-80, -260]} bracoD={[200, -360]} frente={<SilhuetaBicho x={240} y={-380} s={0.6} cor={N} feliz />} />
			<Estrela x={800} y={950} s={60} />
			<Estrela x={920} y={1080} s={44} />
		</Svg>
	</Cena>
);

const CenaCtaDisneyP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCardDisneyP2: React.FC = () => <CardOriginal nome="Disney" fonte={190} />;

export const QUADROS_DISNEY_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2.", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecapOdio))},
	{n: 2, tempo: "1,2 s", titulo: "Lembra?", texto: "Lembra do criador que perdeu o coelho de sucesso e jurou criar algo maior numa viagem de trem?", Cena: com({antes: "Jurou criar algo maior numa ", destaque: "viagem de trem"}, p2(CenaRecapTrem))},
	{n: 3, tempo: "7,5 s", titulo: "Revelação", texto: "Era Walt Disney mesmo.", Cena: com({antes: "Era ", destaque: "Walt Disney"}, p2(CenaRevelacaoNome))},
	{n: 4, tempo: "9,5 s", titulo: "Mickey Mouse", texto: "E o personagem que ele desenhou cheio de raiva virou o Mickey Mouse.", Cena: com({antes: "Virou o ", destaque: "Mickey Mouse"}, p2(CenaRevelacaoMickey))},
	{n: 5, tempo: "14 s", titulo: "Nomes completos", texto: "Seu nome completo era Walter Elias Disney, e o coelho perdido se chamava Oswald.", Cena: com({antes: "Nome completo: ", destaque: "Walter Elias Disney"}, p2(CenaNomesCompletos))},
	{n: 6, tempo: "19 s", titulo: "Garagem, estúdio", texto: "Na garagem, ele tocava um pequeno estúdio de animação e sonhava alto.", Cena: com({antes: "Tocava um pequeno ", destaque: "estúdio de animação"}, p2(CenaGaragem))},
	{n: 7, tempo: "23 s", titulo: "Nova York", texto: "A distribuidora ficava em Nova York, dona agora de tudo o que ele tinha criado.", Cena: com({antes: "A distribuidora ficava em ", destaque: "Nova York"}, p2(CenaDistribuidoraNY))},
	{n: 8, tempo: "28 s", titulo: "Contratou a equipe", texto: "Ela chegou a contratar os próprios animadores dele para substituí-lo no projeto.", Cena: com({antes: "Contratou os animadores dele para ", destaque: "substituí-lo"}, p2(CenaContratouAnimadores))},
	{n: 9, tempo: "32,5 s", titulo: "Kansas City", texto: "O quarto cheio de ratos onde ele tinha dormido ficava em Kansas City, anos antes.", Cena: com({antes: "O quarto ficava em ", destaque: "Kansas City"}, p2(CenaQuartoRatos))},
	{n: 10, tempo: "37,5 s", titulo: "1928", texto: "O novo personagem estreou em 1928, no mesmo ano da traição que o motivou.", Cena: com({antes: "O novo personagem estreou em ", destaque: "1928"}, p2(CenaEstreia1928))},
	{n: 11, tempo: "42 s", titulo: "Íntegro e divertido", texto: "Não por acaso, o ratinho sempre foi íntegro e divertido.", Cena: com({antes: "O ratinho sempre foi ", destaque: "íntegro e divertido"}, p2(CenaDesenhaRatinho))},
	{n: 12, tempo: "45,5 s", titulo: "Traço por traço", texto: "Foi pensado, traço por traço, para combater a fama de que ratos eram perigosos.", Cena: com({antes: "Pensado para combater a fama de ", destaque: "perigosos"}, p2(CenaTracoTraco))},
	{n: 13, tempo: "50 s", titulo: "Império Disney", texto: "O personagem virou a base de um império que hoje leva o nome dele, a Disney.", Cena: com({antes: "Virou a base do império ", destaque: "Disney"}, p2(CenaImperioDisney))},
	{n: 14, tempo: "54 s", titulo: "Empurrão", texto: "No fim, a traição que doeu tanto foi o empurrão que faltava.", Cena: com({antes: "Foi o ", destaque: "empurrão que faltava"}, p2(CenaEmpurraoFinal))},
	{n: 15, tempo: "57,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaDisneyP2},
	{n: 16, tempo: "60,5 s", titulo: "Card final", texto: "Disney, Chuta a Empresa (4,5 s)", Cena: CenaCardDisneyP2},
];
