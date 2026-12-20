import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Svg, Nuvem} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {CHEFE, CLIENTE_B, Aparelho, Fone} from "./cenasIpod";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Apple / Steve Jobs / iPod (história 32). Mesmo padrão de qualidade da Parte 1:
// história com tensão, ilustração específica por cena com pessoasV2. Aqui os nomes de Apple, Steve
// Jobs, iMac e iPod PODEM aparecer.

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

// 1. Parte 2. Lembra do erro que virou ouro?
export const CenaRecapIpod: React.FC = () => (
	<Cena fundo="#FFE135">
		<Svg>
			<rect width={W} height={H} fill="#FFE135" />
		</Svg>
		<Svg>
			<Aparelho x={540} y={1050} s={1.4} ligado />
		</Svg>
		<Estrela x={200} y={520} s={1} />
		<Estrela x={860} y={480} s={1.1} />
	</Cena>
);
export {CenaRecapIpod as CenaCapaParte2Ipod};

// 2. Era a Apple, com o iPod.
const CenaRevelacaoIpod: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#2A2F45" : "#171A2E"} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 460, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 130, letterSpacing: 2, color: COR.amarelo, WebkitTextStroke: `12px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Apple
		</div>
		<Svg>
			<Aparelho x={540} y={1150} s={1.3} ligado />
		</Svg>
		<Etq x={420} y={1250} texto="o iPod" cor="#fff" rot={-3} fonte={44} />
	</Cena>
);

// 3. Tudo começou com o iMac, lançado no fim dos anos 1990.
const CenaIMac1990: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<g transform="rotate(-3 220 540)">
				<rect x={90} y={420} width={300} height={270} rx={12} fill="#fff" stroke={N} strokeWidth={SW + 2} />
				<rect x={90} y={420} width={300} height={72} rx={12} fill={COR.coral} stroke={N} strokeWidth={SW + 2} />
				<text x={240} y={640} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={72} fill={N}>
					1990s
				</text>
			</g>
		</Svg>
		<Svg>
			<Aparelho x={760} y={1020} s={1.2} ligado />
		</Svg>
		<Etq x={620} y={1140} texto="iMac" cor={COR.amarelo} rot={3} fonte={56} />
	</Cena>
);

// 4. Ele não tinha gravador de CD nem drive de disquete.
const CenaSemCdDisquete: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
		</Svg>
		<Svg>
			<Aparelho x={540} y={1050} s={1.4} />
		</Svg>
		<Etq x={70} y={500} texto="sem CD" cor="#fff" rot={-4} fonte={48} />
		<Etq x={620} y={560} texto="sem disquete" cor="#fff" rot={3} fonte={40} />
	</Cena>
);

// 5. A empresa tinha ignorado completamente a onda do download de música.
const CenaIgnorouOnda: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
		</Svg>
		<Svg>
			<Aparelho x={320} y={1050} s={1.1} />
			<Nuvem cx={760} cy={580} rx={220} ry={150} />
			<text x={760} y={620} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
				♪
			</text>
		</Svg>
		<div style={{position: "absolute", left: 600, top: 870, transform: "rotate(6deg)", border: `8px solid ${COR.coral}`, borderRadius: 16, padding: "8px 24px", fontFamily: FONTE, fontWeight: 700, fontSize: 56, color: COR.coral, background: "#D9F0FF"}}>
			IGNOROU
		</div>
	</Cena>
);

// 6. Steve Jobs foi investigar as reclamações pessoalmente.
const CenaJobsInvestiga: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.15} tipo="pai" expr="pensativo" {...CHEFE} bracoD={[90, -460]} bracoE={[-90, -300]} />
		</Svg>
		<Etq x={70} y={460} texto="Steve Jobs" cor="#fff" rot={-3} fonte={52} />
	</Cena>
);

// 7. Viu que os clientes usavam o computador para ouvir música digital.
const CenaVerComputador: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1} tipo="pai" expr="surpreso" {...CHEFE} bracoD={[80, -460]} bracoE={[-80, -280]} />
			<Pessoa x={740} y={1310} s={1} tipo="mae" expr="feliz" {...CLIENTE_B} bracoE={[-60, -260]} bracoD={[60, -260]} />
			<Fone x={740} y={790} s={0.9} />
		</Svg>
		<Etq x={640} y={1000} texto="computador" cor={COR.amarelo} rot={-3} fonte={44} />
	</Cena>
);

// 8. Vamos criar o walkman do século 21, disse Jobs à equipe.
const CenaCitacaoJobs: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1300} s={1.05} tipo="pai" expr="feliz" {...CHEFE} bracoD={[90, -480]} bracoE={[-70, -260]} />
		</Svg>
		<Balao x={500} y={420} w={500}>
			Vamos criar o walkman do século 21.
		</Balao>
		<Etq x={640} y={1080} texto="Jobs" cor="#fff" rot={-3} fonte={48} />
	</Cena>
);

// 9. Nasceu o iPod, em outubro de 2001.
const CenaNasceuIpod: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Svg>
			<Aparelho x={540} y={1050} s={1.4} ligado />
		</Svg>
		<Etq x={370} y={1250} texto="iPod" cor={COR.amarelo} rot={-3} fonte={64} />
		<Etq x={370} y={560} texto="out 2001" cor="#fff" rot={2} fonte={40} />
	</Cena>
);

// 10. Até tirou a palavra computer do nome da empresa.
const CenaTirouComputer: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 90, color: COR.apoio}}>
			<span style={{textDecoration: "line-through", textDecorationColor: COR.coral, textDecorationThickness: 8}}>Computer</span>
		</div>
		<div style={{position: "absolute", left: 0, right: 0, top: 700, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 110, color: COR.amarelo, WebkitTextStroke: `10px ${N}`, paintOrder: "stroke fill"}}>
			Apple
		</div>
	</Cena>
);

// 11. Dos 170 milhões iniciais, chegou a mais de 450 milhões de unidades, até sair de linha em 2022.
const Cena450Milhoes: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={600} w={780} topo="ATÉ SAIR DE LINHA (2022)" num="450+ MI" base="UNIDADES, NO TOTAL" numFonte={92} baseFonte={30} />
		<Estrela x={110} y={540} s={1} />
		<Estrela x={920} y={520} s={1.1} />
	</Cena>
);

// 12. Steve Jobs morreu em 2011, mas o produto continuou presente na vida das pessoas.
const CenaJobsMorreu: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Aparelho x={700} y={1050} s={1.1} ligado />
		</Svg>
		<Etq x={120} y={520} texto="2011" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

// 13. Ficou famoso para sempre pela rodinha giratória e pelo design branco minimalista.
const CenaRodinhaDesign: React.FC = () => (
	<Cena fundo="#FFFFFF">
		<Svg>
			<rect width={W} height={H} fill="#FFFFFF" />
		</Svg>
		<Svg>
			<rect x={400} y={600} width={280} height={420} rx={28} fill="#F2F2F2" stroke={N} strokeWidth={SW} />
			<circle cx={540} cy={900} r={90} fill="#fff" stroke={N} strokeWidth={SW} />
			<circle cx={540} cy={900} r={18} fill={N} />
		</Svg>
		<Etq x={700} y={700} texto="rodinha giratória" cor={COR.amarelo} rot={3} fonte={34} />
	</Cena>
);

// 14. Tudo começou porque os clientes reclamaram de um produto.
const CenaLicaoFinal: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1300} s={1} tipo="mae" expr="feliz" {...CLIENTE_B} bracoD={[70, -260]} bracoE={[-70, -260]} />
			<Pessoa x={760} y={1300} s={1} tipo="pai" expr="feliz" {...CHEFE} bracoE={[-70, -260]} bracoD={[70, -260]} />
		</Svg>
		<Estrela x={540} y={460} s={1} />
	</Cena>
);

const CenaCtaIpod2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={CHEFE.roupa} peleCor={CHEFE.pele} cabeloCor={CHEFE.cabelo} />;
const CenaCardIpod2: React.FC = () => <CardOriginal nome="APPLE, IPOD" fonte={130} />;

export const QUADROS_IPOD_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do erro que virou ouro?", Cena: com({antes: "Lembra do erro que ", destaque: "virou ouro"}, p2(CenaRecapIpod))},
	{n: 2, tempo: "2,9 s", titulo: "Revelação", texto: "Era a Apple, com o iPod.", Cena: com({antes: "Era a ", destaque: "Apple"}, p2(CenaRevelacaoIpod))},
	{n: 3, tempo: "4,5 s", titulo: "iMac, 1990s", texto: "Tudo começou com o iMac, lançado no fim dos anos 1990.", Cena: com({antes: "Tudo começou com o ", destaque: "iMac"}, p2(CenaIMac1990))},
	{n: 4, tempo: "8 s", titulo: "Sem CD nem disquete", texto: "Ele não tinha gravador de CD nem drive de disquete.", Cena: com({antes: "Gravador de ", destaque: "CD nem drive de disquete"}, p2(CenaSemCdDisquete))},
	{n: 5, tempo: "10,8 s", titulo: "Ignorou a onda", texto: "A empresa tinha ignorado completamente a onda do download de música.", Cena: com({antes: "Tinha ", destaque: "ignorado completamente"}, p2(CenaIgnorouOnda))},
	{n: 6, tempo: "14,2 s", titulo: "Jobs investiga", texto: "Steve Jobs foi investigar as reclamações pessoalmente.", Cena: com({antes: "", destaque: "Steve Jobs"}, p2(CenaJobsInvestiga))},
	{n: 7, tempo: "17,6 s", titulo: "Computador", texto: "Viu que os clientes usavam o computador para ouvir música digital.", Cena: com({antes: "Usavam o ", destaque: "computador"}, p2(CenaVerComputador))},
	{n: 8, tempo: "21,2 s", titulo: "Citação", texto: "Vamos criar o walkman do século 21, disse Jobs à equipe.", Cena: com({antes: "Vamos criar o ", destaque: "walkman do século 21"}, p2(CenaCitacaoJobs))},
	{n: 9, tempo: "25 s", titulo: "Nasceu o iPod", texto: "Nasceu o iPod, em outubro de 2001.", Cena: com({antes: "Nasceu o ", destaque: "iPod"}, p2(CenaNasceuIpod))},
	{n: 10, tempo: "27,6 s", titulo: "Computer", texto: "Até tirou a palavra computer do nome da empresa.", Cena: com({antes: "Até tirou a palavra ", destaque: "computer"}, p2(CenaTirouComputer))},
	{n: 11, tempo: "30,4 s", titulo: "450 milhões", texto: "Dos 170 milhões iniciais, chegou a mais de 450 milhões de unidades, até sair de linha em 2022.", Cena: com({antes: "Chegou a mais de ", destaque: "450 milhões"}, p2(Cena450Milhoes))},
	{n: 12, tempo: "38 s", titulo: "Jobs morreu", texto: "Steve Jobs morreu em 2011, mas o produto continuou presente na vida das pessoas.", Cena: com({antes: "Steve Jobs morreu em ", destaque: "2011"}, p2(CenaJobsMorreu))},
	{n: 13, tempo: "43,2 s", titulo: "Rodinha e design", texto: "Ficou famoso para sempre pela rodinha giratória e pelo design branco minimalista.", Cena: com({antes: "Pela ", destaque: "rodinha giratória"}, p2(CenaRodinhaDesign))},
	{n: 14, tempo: "47,9 s", titulo: "Lição final", texto: "Tudo começou porque os clientes reclamaram de um produto.", Cena: com({antes: "Porque os clientes ", destaque: "reclamaram de um produto"}, p2(CenaLicaoFinal))},
	{n: 15, titulo: "CTA", tempo: "50,7 s", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaIpod2},
	{n: 16, titulo: "Card final", tempo: "54,5 s", texto: "Apple / iPod, Chuta a Empresa", Cena: CenaCardIpod2},
];
