import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {HOMEM, FAMILIAR1} from "./cenasMaspV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | MASP / Francisco de Assis Chateaubriand, o Chatô (história 127). Aqui o nome da
// pessoa, da instituição e das obras PODEM aparecer. Mesmo padrão de qualidade da Parte 1: história
// com tensão e ilustração específica por cena, pessoas de pessoasV2.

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

// 1. Parte 2. Lembra do homem que viu a Europa destruída e enxergou ali uma oportunidade?
const CenaRecapMasp: React.FC = () => (
	<Cena fundo="#C9C9D6">
		<Svg>
			<rect width={W} height={H} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1280} s={1.1} tipo="pai" expr="pensativo" {...HOMEM} bracoD={[160, -420]} bracoE={[-80, -260]} />
			<ellipse cx={680} cy={620} rx={190} ry={150} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<div style={{position: "absolute", left: 600, top: 540, fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral}}>?</div>
	</Cena>
);

// 2. Era Francisco de Assis Chateaubriand, o Chatô, jornalista paraibano.
const CenaRevelacaoMasp: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<Cartao x={130} y={560} w={340} topo="ERA O" num="CHATÔ" base="" numFonte={110} baseFonte={1} />
		<Cartao x={520} y={800} w={430} topo="JORNALISTA" num="PARAIBANO" base="" numFonte={78} baseFonte={1} />
	</Cena>
);

// 3. Ele usava a força do seu grupo de comunicação, os Diários Associados, para convencer São Paulo a doar.
const CenaDiariosAssociados: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			{[0, 1, 2, 3].map((i) => (
				<rect key={i} x={120 - i * 4} y={960 - i * 22} width={260} height={20} fill="#fff" stroke={N} strokeWidth={3} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 120, top: 860, width: 260, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 26, color: COR.navy, letterSpacing: 1}}>DIÁRIOS ASSOCIADOS</div>
		<Svg>
			<Pessoa x={520} y={1180} s={1} tipo="pai" expr="feliz" {...HOMEM} bracoD={[260, -420]} bracoE={[-80, -260]} />
			<Pessoa x={820} y={1180} s={0.9} tipo="mae" expr="feliz" {...FAMILIAR1} bracoE={[-70, -230]} bracoD={[70, -230]} />
		</Svg>
		<Etq x={60} y={430} texto="São Paulo" cor={COR.amarelo} rot={-2} fonte={44} />
	</Cena>
);

// 4. Com o dinheiro arrecadado, viajou à Europa com o italiano Pietro Maria Bardi.
const CenaBardi: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1180} s={1} tipo="pai" expr="feliz" {...HOMEM} bracoE={[-80, -260]} bracoD={[80, -260]} />
			<Pessoa x={700} y={1180} s={0.95} tipo="pai" expr="neutro" cabelo="#1C1C1C" roupa="#6A6A8E" pele="#E0B088" bracoE={[-80, -260]} bracoD={[80, -260]} />
		</Svg>
		<Cartao x={700} y={560} w={300} topo="ALIADO" num="BARDI" base="ITALIANO" numFonte={74} baseFonte={34} />
	</Cena>
);

// 5. Juntos, arremataram obras de Renoir, Rembrandt, Rodin, Goya, Modigliani e Cézanne. (usada na capa da Parte 2, sem nome da instituição)
export const CenaArtistas: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		{["RENOIR", "REMBRANDT", "RODIN", "GOYA", "MODIGLIANI", "CÉZANNE"].map((nome, i) => {
			const x = 120 + (i % 2) * 460;
			const y = 560 + Math.floor(i / 2) * 230;
			return (
				<div
					key={nome}
					style={{
						position: "absolute",
						left: x,
						top: y,
						width: 420,
						height: 190,
						boxSizing: "border-box",
						background: "#fff",
						border: `6px solid ${N}`,
						borderRadius: 14,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						fontFamily: FONTE,
						fontWeight: 700,
						fontSize: 42,
						color: COR.navy,
						letterSpacing: 1,
					}}
				>
					{nome}
				</div>
			);
		})}
	</Cena>
);

// 6. De Matisse, pagou 13 mil dólares.
const CenaMatisse: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={150} y={700} w={780} topo="MATISSE" num="13 MIL" base="DÓLARES" numFonte={140} baseFonte={46} />
	</Cena>
);

// 7. Muita gente o chamou de louco por gastar fortunas em plena crise.
const CenaChamadoLouco: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1220} s={0.95} tipo="pai" expr="bravo" cabelo="#8A8A8A" roupa="#3B3B50" pele="#E0B088" bracoE={[-80, -230]} bracoD={[80, -230]} />
			<Pessoa x={780} y={1220} s={0.95} tipo="mae" expr="bravo" {...FAMILIAR1} bracoE={[-80, -230]} bracoD={[80, -230]} />
		</Svg>
		<Etq x={60} y={430} texto="louco?" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 8. A revista Time cunhou um apelido: Pirata da Paraíba.
const CenaTimeApelido: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={300} y={560} width={480} height={620} rx={14} fill="#fff" stroke={N} strokeWidth={SW} />
			<rect x={330} y={600} width={420} height={70} fill={COR.coral} />
		</Svg>
		<div style={{position: "absolute", left: 300, top: 614, width: 480, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 44, color: "#fff", letterSpacing: 2}}>TIME</div>
		<div style={{position: "absolute", left: 330, top: 760, width: 420, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 68, color: COR.navy, letterSpacing: 1, textTransform: "uppercase", lineHeight: 1.2}}>Pirata da Paraíba</div>
	</Cena>
);

// 9. Disse que ele roubava Cézannes dos ricos para dar aos pobres. (citação)
const CenaCitacaoCezanne: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
		</Svg>
		<Balao x={60} y={420} w={960}>
			"Rouba Cézannes dos ricos para dar aos pobres."
		</Balao>
		<div style={{position: "absolute", left: 110, top: 1060, width: 860, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 34, color: COR.navy, letterSpacing: 2}}>REVISTA TIME, 1947</div>
	</Cena>
);

// 10. Com aquelas obras, fundou o MASP, em São Paulo.
const CenaFundacaoMasp: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CFE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			<rect x={200} y={760} width={680} height={420} fill="#E8D2A8" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={240 + i * 130} y={800} width={40} height={360} fill="#fff" stroke={N} strokeWidth={4} />
			))}
			<rect x={160} y={700} width={760} height={60} fill={N} />
		</Svg>
		<div style={{position: "absolute", left: 160, top: 700, width: 760, height: 60, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 40, color: "#fff", letterSpacing: 6}}>MASP</div>
		<Etq x={60} y={430} texto="São Paulo" cor={COR.amarelo} rot={-2} fonte={48} />
	</Cena>
);

// 11. Hoje é considerado o museu de arte mais importante do Hemisfério Sul.
const CenaMuseuHemisferio: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CFE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			<rect x={200} y={760} width={680} height={420} fill="#E8D2A8" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={240 + i * 130} y={800} width={40} height={360} fill="#fff" stroke={N} strokeWidth={4} />
			))}
		</Svg>
		<Estrela x={150} y={620} s={0.8} />
		<Estrela x={900} y={580} s={0.9} />
		<Etq x={60} y={430} texto="museu de arte" cor={COR.amarelo} rot={-2} fonte={40} />
	</Cena>
);

// 12. Reúne mais de 11 mil obras, de nomes como Picasso e Velásquez.
const CenaAcervoNomeado: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Estrela x={540} y={560} s={120} />
		<Cartao x={150} y={620} w={780} topo="MAIS DE" num="11 MIL" base="OBRAS" numFonte={130} baseFonte={40} />
		<div style={{position: "absolute", left: 150, top: 980, width: 780, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 40, color: COR.navy, letterSpacing: 2}}>PICASSO · VELÁSQUEZ</div>
	</Cena>
);

// 13. Ele pagou um preço alto pela ousadia, mas criou algo que ainda existe. (lição/desfecho)
const CenaLicaoMasp: React.FC = () => (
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
			"Pagou um preço alto pela ousadia, mas criou algo que ainda existe."
		</div>
	</Cena>
);

const CenaCtaMaspP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={HOMEM.roupa} peleCor={HOMEM.pele} cabeloCor={HOMEM.cabelo} />;
const CenaCardMasp: React.FC = () => <CardOriginal nome="MASP" fonte={220} />;

export const QUADROS_MASP_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Lembrete", texto: "Parte 2. Lembra do homem que viu a Europa destruída e enxergou ali uma oportunidade?", Cena: com({antes: "Lembra do homem que viu a Europa destruída e enxergou ali uma ", destaque: "oportunidade"}, p2(CenaRecapMasp))},
	{n: 2, tempo: "5,4 s", titulo: "Revelação", texto: "Era Francisco de Assis Chateaubriand, o Chatô, jornalista paraibano.", Cena: com({antes: "Era Francisco de Assis Chateaubriand, o ", destaque: "Chatô"}, p2(CenaRevelacaoMasp))},
	{n: 3, tempo: "9,6 s", titulo: "Diários Associados", texto: "Ele usava a força do seu grupo de comunicação, os Diários Associados, para convencer São Paulo a doar.", Cena: com({antes: "O seu grupo de comunicação, os ", destaque: "Diários Associados"}, p2(CenaDiariosAssociados))},
	{n: 4, tempo: "15,1 s", titulo: "Bardi", texto: "Com o dinheiro arrecadado, viajou à Europa com o italiano Pietro Maria Bardi.", Cena: com({antes: "Com o italiano Pietro Maria ", destaque: "Bardi"}, p2(CenaBardi))},
	{n: 5, tempo: "19,6 s", titulo: "Artistas", texto: "Juntos, arremataram obras de Renoir, Rembrandt, Rodin, Goya, Modigliani e Cézanne.", Cena: com({antes: "Arremataram obras de ", destaque: "Renoir, Rembrandt, Rodin"}, p2(CenaArtistas))},
	{n: 6, tempo: "26,8 s", titulo: "Matisse", texto: "De Matisse, pagou 13 mil dólares.", Cena: com({antes: "De Matisse, pagou ", destaque: "13 mil dólares"}, p2(CenaMatisse))},
	{n: 7, tempo: "29,0 s", titulo: "Chamado de louco", texto: "Muita gente o chamou de louco por gastar fortunas em plena crise.", Cena: com({antes: "Muita gente o chamou de ", destaque: "louco"}, p2(CenaChamadoLouco))},
	{n: 8, tempo: "33,0 s", titulo: "Pirata da Paraíba", texto: "A revista Time cunhou um apelido: Pirata da Paraíba.", Cena: com({antes: "A revista Time cunhou um apelido: ", destaque: "Pirata da Paraíba"}, p2(CenaTimeApelido))},
	{n: 9, tempo: "36,6 s", titulo: "Citação", texto: "Disse que ele roubava Cézannes dos ricos para dar aos pobres.", Cena: com({antes: "Disse que ele roubava Cézannes dos ricos para dar aos ", destaque: "pobres"}, p2(CenaCitacaoCezanne))},
	{n: 10, tempo: "39,7 s", titulo: "Fundação do MASP", texto: "Com aquelas obras, fundou o MASP, em São Paulo.", Cena: com({antes: "Com aquelas obras, fundou o ", destaque: "MASP"}, p2(CenaFundacaoMasp))},
	{n: 11, tempo: "42,5 s", titulo: "Museu, Hemisfério Sul", texto: "Hoje é considerado o museu de arte mais importante do Hemisfério Sul.", Cena: com({antes: "Hoje é considerado o ", destaque: "museu de arte mais importante"}, p2(CenaMuseuHemisferio))},
	{n: 12, tempo: "46,2 s", titulo: "Acervo nomeado", texto: "Reúne mais de 11 mil obras, de nomes como Picasso e Velásquez.", Cena: com({antes: "De nomes como ", destaque: "Picasso e Velásquez"}, p2(CenaAcervoNomeado))},
	{n: 13, tempo: "50,3 s", titulo: "Lição", texto: "Ele pagou um preço alto pela ousadia, mas criou algo que ainda existe.", Cena: com({antes: "Mas criou algo que ainda ", destaque: "existe"}, p2(CenaLicaoMasp))},
	{n: 14, tempo: "54,1 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaMaspP2},
	{n: 15, tempo: "56,8 s", titulo: "Card final", texto: "MASP, Chuta a Empresa (4,5 s)", Cena: CenaCardMasp},
];
