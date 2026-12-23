import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Cena, Nuvem, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {AviaoHelice, Caixote, CLIENTE, DONO, Fabrica, Pino} from "./cenasSadiaV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Sadia / Transbrasil (história 142). Aqui o nome da empresa, da companhia aérea
// e das pessoas PODEM aparecer. Mesmo padrão de qualidade da Parte 1: história com tensão e ilustração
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

// 1. Parte 2. Lembra da fábrica que virou dona do céu?
const CenaRecap: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1020} width={W} height={H - 1020} fill="#9AA3C7" />
			<rect x={0} y={1014} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Fabrica x={540} y={1090} s={1.1} />
			<AviaoHelice x={760} y={560} s={0.62} />
		</Svg>
	</Cena>
);

// 2. Era a Sadia, e a companhia aérea que ela criou foi a Transbrasil.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<Cartao x={130} y={600} w={340} topo="EMPRESA" num="SADIA" base="" numFonte={88} baseFonte={1} />
		<Cartao x={520} y={800} w={430} topo="COMPANHIA AÉREA" num="TRANSBRASIL" base="" numFonte={48} baseFonte={1} />
		<svg width={220} height={200} viewBox="0 0 220 200" style={{position: "absolute", left: 340, top: 730}}>
			<path d="M 10 30 Q 110 10 190 150" fill="none" stroke={N} strokeWidth={10} strokeLinecap="round" />
			<path d="M 170 130 L 192 152 L 162 160 Z" fill={N} />
		</svg>
	</Cena>
);

// 3. O presidente da Sadia se chamava Omar Fontana, da família que fundou a empresa.
const CenaOmarFontana: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#B8A98C" />
			<rect x={0} y={1034} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.15} tipo="pai" expr="neutro" {...DONO} oculos bracoD={[90, -260]} bracoE={[-90, -260]} />
		</Svg>
		<Etq x={140} y={1050} texto="Omar Fontana" cor={COR.amarelo} rot={-2} fonte={54} />
		<Etq x={180} y={1190} texto="presidente da Sadia" cor="#fff" rot={1} fonte={34} />
	</Cena>
);

// 4. Ele olhava as estradas do Sul e pensava: se pelo chão não dava, por que não ir pelo ar?
export const CenaQuote: React.FC = () => (
	<Cena fundo="#CDB68A">
		<Svg>
			<rect width={W} height={H} fill="#CDB68A" />
			<path d="M 0 1150 Q 300 1080 540 1140 T 1080 1110" fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="34 26" opacity={0.6} />
			<rect x={0} y={1190} width={W} height={H - 1190} fill="#9C8560" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1190} s={1.0} tipo="pai" expr="pensativo" {...DONO} oculos bracoD={[80, -380]} bracoE={[-80, -380]} />
			<Pontos de={[500, 800]} para={[650, 660]} />
			<Nuvem cx={760} cy={540} rx={260} ry={150} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 540,
				top: 460,
				width: 440,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				color: N,
				fontSize: 38,
				lineHeight: 1.2,
			}}
		>
			"SE PELO CHÃO
			<br />
			NÃO DAVA, POR QUE
			<br />
			NÃO IR PELO AR?"
		</div>
	</Cena>
);

// 5. A ideia parecia loucura, mas funcionou.
const CenaLoucuraFuncionou: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 140,
				top: 520,
				transform: "rotate(-10deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "4px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				letterSpacing: 6,
				color: COR.coral,
				background: "rgba(255,246,227,0.92)",
				opacity: 0.6,
			}}
		>
			LOUCURA
		</div>
		<div
			style={{
				position: "absolute",
				left: 190,
				top: 720,
				transform: "rotate(6deg)",
				border: `12px solid ${COR.turquesa}`,
				borderRadius: 16,
				padding: "4px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				letterSpacing: 6,
				color: COR.turquesa,
				background: "rgba(255,246,227,0.95)",
			}}
		>
			FUNCIONOU
		</div>
		<Estrela x={820} y={560} s={70} />
		<Estrela x={160} y={900} s={50} />
	</Cena>
);

// 6. O avião alugado em 1952 era da Panair.
const CenaPanair: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1150} width={W} height={H - 1150} fill="#9AA3C7" />
			<rect x={0} y={1144} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<AviaoHelice x={540} y={760} s={1.0} />
		</Svg>
		<Etq x={70} y={430} texto="1952" cor={COR.amarelo} rot={-3} fonte={70} />
		<Etq x={560} y={560} texto="alugado da Panair" cor="#fff" rot={2} fonte={38} />
	</Cena>
);

// 7. O negócio deu tão certo que virou a Sadia Transportes Aéreos.
const CenaTransportesAereos: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1080} width={W} height={H - 1080} fill="#B58C5A" />
			<rect x={0} y={1074} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<AviaoHelice x={540} y={900} s={0.9} />
		</Svg>
		<Cartao x={150} y={470} w={780} topo="NOVO NOME" num="SADIA TRANSPORTES AÉREOS" base="" numFonte={56} baseFonte={1} />
	</Cena>
);

// 8. O slogan era Pelo ar, para o seu lar.
const CenaSlogan: React.FC = () => (
	<Cena fundo="#E8553D">
		<Svg>
			<rect width={W} height={H} fill={COR.coral} />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#C23D28" />
		</Svg>
		<Svg>
			<AviaoHelice x={540} y={1120} s={0.55} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 70,
				right: 70,
				top: 540,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 90,
				lineHeight: 1.18,
				color: "#fff",
				textTransform: "uppercase",
			}}
		>
			"Pelo ar,
			<br />
			<span style={{color: COR.amarelo}}>para o seu lar"</span>
		</div>
	</Cena>
);

// 9. Em 1972, a empresa virou a Transbrasil, companhia aérea independente.
const CenaTransbrasil1972: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 16}).map((_, i) => (
				<circle key={i} cx={(i * 141) % W} cy={420 + ((i * 233) % 600)} r={3} fill="#fff" opacity={0.5} />
			))}
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#2A2F45" />
		</Svg>
		<Svg>
			<AviaoHelice x={540} y={1000} s={1.05} />
			<rect x={330} y={975} width={420} height={24} fill={COR.amarelo} opacity={0.9} />
		</Svg>
		<Etq x={70} y={430} texto="1972" cor={COR.amarelo} rot={-3} fonte={80} />
		<Etq x={560} y={1150} texto="Transbrasil" cor="#fff" rot={2} fonte={54} />
		<Etq x={600} y={560} texto="voo independente" cor="#fff" rot={-2} fonte={36} />
	</Cena>
);

// 10. As estradas melhoraram nos anos 1960, com os investimentos de Juscelino Kubitschek.
const CenaJK: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<path d="M 0 1180 Q 300 1120 540 1170 T 1080 1150" fill="none" stroke="#fff" strokeWidth={16} />
			<rect x={0} y={1230} width={W} height={H - 1230} fill="#9C8560" />
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={0.9} tipo="pai" expr="feliz" {...CLIENTE} roupa="#B8A98C" bracoD={[150, -380]} bracoE={[-70, -250]} chapeu="#fff" />
			<Caixote x={320} y={1130} s={0.6} rot={-10} />
			<Caixote x={400} y={1130} s={0.6} rot={8} />
		</Svg>
		<Etq x={60} y={430} texto="anos 1960" cor={COR.amarelo} rot={-3} fonte={60} />
		<Etq x={300} y={520} texto="Juscelino Kubitschek" cor="#fff" rot={2} fonte={38} />
	</Cena>
);

// 11. A Transbrasil chegou a voar para Miami, Washington, Viena, Buenos Aires e Amsterdã.
const CenaDestinos: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 20}).map((_, i) => (
				<circle key={i} cx={(i * 121) % W} cy={(i * 197) % 1000} r={3} fill="#fff" opacity={0.5} />
			))}
		</Svg>
		<Svg>
			<AviaoHelice x={540} y={660} s={0.7} />
			<Pino x={170} y={900} cor={COR.coral} />
			<Pino x={420} y={1000} cor={COR.turquesa} />
			<Pino x={660} y={920} cor={COR.amarelo} />
			<Pino x={880} y={1010} cor="#F4A6B8" />
			<Pino x={540} y={1080} cor="#fff" />
		</Svg>
		<Etq x={70} y={810} texto="Miami" cor="#fff" rot={-3} fonte={30} />
		<Etq x={300} y={1050} texto="Washington" cor="#fff" rot={2} fonte={28} />
		<Etq x={580} y={820} texto="Viena" cor="#fff" rot={-2} fonte={30} />
		<Etq x={780} y={1060} texto="Buenos Aires" cor="#fff" rot={3} fonte={26} />
		<Etq x={420} y={1150} texto="Amsterdã" cor="#fff" rot={-2} fonte={28} />
	</Cena>
);

// 12. A fábrica que só queria entregar carne sem estragar no caminho virou uma das maiores companhias aéreas da história do Brasil.
const CenaLicaoCarne: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			{/* produto (carne, finalmente revelado): pacote com etiqueta vermelha e listras, genérico */}
			<rect x={260} y={940} width={200} height={150} rx={10} fill="#F2A6A0" stroke={N} strokeWidth={SW} />
			<rect x={260} y={940} width={200} height={40} fill="#C9432E" stroke={N} strokeWidth={4} />
			<text x={360} y={1050} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill={N}>
				CARNE
			</text>
			<path d="M 500 1020 L 610 1020" stroke={N} strokeWidth={8} strokeLinecap="round" />
			<path d="M 590 1000 L 615 1020 L 590 1040" fill="none" stroke={N} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
			<AviaoHelice x={800} y={1000} s={0.55} />
		</Svg>
		<Estrela x={540} y={500} s={150} />
		<Cartao x={220} y={580} w={640} topo="NO BRASIL" num="UMA DAS MAIORES" base="COMPANHIAS AÉREAS DA HISTÓRIA" numFonte={62} baseFonte={30} />
	</Cena>
);

const CenaCtaSadia: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={DONO.roupa} />;
const CenaCardSadia: React.FC = () => <CardOriginal nome="SADIA" fonte={200} />;

export const QUADROS_SADIA_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra da fábrica que virou dona do céu?", Cena: com({antes: "Virou dona do ", destaque: "céu"}, p2(CenaRecap))},
	{n: 2, tempo: "4 s", titulo: "Revela", texto: "Era a Sadia, e a companhia aérea que ela criou foi a Transbrasil.", Cena: com({antes: "Era a ", destaque: "Sadia... Transbrasil"}, p2(CenaRevelacao))},
	{n: 3, tempo: "8,8 s", titulo: "Omar Fontana", texto: "O presidente da Sadia se chamava Omar Fontana, da família que fundou a empresa.", Cena: com({antes: "Se chamava ", destaque: "Omar Fontana"}, p2(CenaOmarFontana))},
	{n: 4, tempo: "13,8 s", titulo: "A frase", texto: "Ele olhava as estradas do Sul e pensava: se pelo chão não dava, por que não ir pelo ar?", Cena: com({antes: "Por que não ir ", destaque: "pelo ar?"}, p2(CenaQuote))},
	{n: 5, tempo: "20,5 s", titulo: "Loucura/funcionou", texto: "A ideia parecia loucura, mas funcionou.", Cena: com({antes: "Parecia loucura, mas ", destaque: "funcionou"}, p2(CenaLoucuraFuncionou))},
	{n: 6, tempo: "22,8 s", titulo: "Panair", texto: "O avião alugado em 1952 era da Panair.", Cena: com({antes: "Era da ", destaque: "Panair"}, p2(CenaPanair))},
	{n: 7, tempo: "25,5 s", titulo: "Transportes Aéreos", texto: "O negócio deu tão certo que virou a Sadia Transportes Aéreos.", Cena: com({antes: "Virou a ", destaque: "Sadia Transportes Aéreos"}, p2(CenaTransportesAereos))},
	{n: 8, tempo: "29,5 s", titulo: "Slogan", texto: "O slogan era Pelo ar, para o seu lar.", Cena: com({antes: "O slogan era ", destaque: "Pelo ar, para o seu lar"}, p2(CenaSlogan))},
	{n: 9, tempo: "32,5 s", titulo: "1972", texto: "Em 1972, a empresa virou a Transbrasil, companhia aérea independente.", Cena: com({antes: "Virou a ", destaque: "Transbrasil"}, p2(CenaTransbrasil1972))},
	{n: 10, tempo: "36 s", titulo: "JK", texto: "As estradas melhoraram nos anos 1960, com os investimentos de Juscelino Kubitschek.", Cena: com({antes: "Investimentos de ", destaque: "Juscelino Kubitschek"}, p2(CenaJK))},
	{n: 11, tempo: "40,4 s", titulo: "Destinos", texto: "A Transbrasil chegou a voar para Miami, Washington, Viena, Buenos Aires e Amsterdã.", Cena: com({antes: "Voar para ", destaque: "Miami, Washington, Viena..."}, p2(CenaDestinos))},
	{n: 12, tempo: "45,2 s", titulo: "Lição", texto: "A fábrica que só queria entregar carne sem estragar no caminho virou uma das maiores companhias aéreas da história do Brasil.", Cena: com({antes: "Queria entregar ", destaque: "carne"}, p2(CenaLicaoCarne))},
	{n: 13, tempo: "53,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaSadia},
	{n: 14, tempo: "56,5 s", titulo: "Card final", texto: "Sadia, Chuta a Empresa", Cena: CenaCardSadia},
];
