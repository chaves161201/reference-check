import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Nuvem, Svg, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {BIRO, FRANCES, IRMAO, AMIGO} from "./cenasBicV3";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Bic / László Biró / Marcel Bich (14/12/2026). Mesmo padrão de qualidade da Parte 1:
// história com tensão, ilustração específica por cena com pessoasV2. Aqui o nome do inventor, da empresa e
// do comprador PODEM aparecer.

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

// Caneta esferográfica simples (só pode aparecer na Parte 2; sem logotipo nem marca).
const Caneta: React.FC<{x: number; y: number; s?: number; rot?: number; cor?: string}> = ({x, y, s = 1, rot = 0, cor = "#fff"}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-18} y={-120} width={36} height={190} rx={14} fill={cor} stroke={N} strokeWidth={6} />
		<path d="M -18 70 L 0 130 L 18 70 Z" fill="#C9C9D6" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<rect x={-18} y={-120} width={36} height={30} rx={10} fill={COR.coral} stroke={N} strokeWidth={5} />
	</g>
);

// 1. Parte 2. Lembra do revisor de jornal que viu uma rotativa e teve uma ideia? (sem revelar o nome)
const CenaRecap: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<circle cx={620} cy={780} r={150} fill="#8C97B8" stroke={N} strokeWidth={SW + 2} />
			<circle cx={620} cy={780} r={80} fill="#6E7A9C" stroke={N} strokeWidth={6} />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pontos de={[380, 1000]} para={[380, 760]} />
			<Nuvem cx={300} cy={580} rx={260} ry={140} />
			<text x={300} y={610} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral}>
				?
			</text>
			<Pessoa x={380} y={1190} s={1.0} tipo="pai" expr="pensativo" {...BIRO} oculos bracoE={[-70, -260]} bracoD={[60, -300]} />
		</Svg>
	</Cena>
);

// 2. Era László Biró, e o invento virou a Bic Cristal.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8C99A" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.0} tipo="pai" expr="feliz" {...BIRO} oculos bracoD={[90, -420]} bracoE={[-60, -260]} />
			<Caneta x={720} y={1000} s={1.3} rot={-12} cor="#E6E6F0" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 420,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 128,
				letterSpacing: 4,
				color: COR.amarelo,
				WebkitTextStroke: `14px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			Bic Cristal
		</div>
		<Etq x={60} y={980} texto="László Biró" cor="#fff" rot={-4} fonte={48} />
	</Cena>
);

// 3. Ele via o cilindro da rotativa girar e espalhar tinta pelo papel.
const CenaCilindro: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#6E6E84" />
			<circle cx={620} cy={820} r={190} fill="#8C97B8" stroke={N} strokeWidth={SW + 2} />
			<circle cx={620} cy={820} r={100} fill="#6E7A9C" stroke={N} strokeWidth={6} />
			<rect x={300} y={940} width={420} height={18} fill="#3B6EA5" opacity={0.85} />
			<rect x={300} y={1000} width={420} height={18} fill="#3B6EA5" opacity={0.7} />
		</Svg>
		<Svg>
			<Pessoa x={880} y={1190} s={0.95} tipo="pai" expr="pensativo" {...BIRO} oculos bracoD={[-60, -300]} bracoE={[60, -260]} />
		</Svg>
	</Cena>
);

// 4. Pensou numa bolinha de aço que fizesse o mesmo, na ponta de um tubo.
export const CenaBolinha: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
			{/* esboço técnico ampliado: bolinha na ponta do tubo */}
			<rect x={300} y={660} width={360} height={60} rx={24} fill="none" stroke={N} strokeWidth={10} />
			<circle cx={660} cy={690} r={40} fill="#C9C9D6" stroke={N} strokeWidth={8} />
			<path d="M 700 690 Q 760 640 800 690 Q 760 740 700 690" fill="none" stroke={N} strokeWidth={6} strokeDasharray="4 10" />
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={1.0} tipo="pai" expr="surpreso" {...BIRO} oculos bracoE={[-90, -420]} bracoD={[50, -260]} />
		</Svg>
	</Cena>
);

// 5. Nascia a caneta esferográfica.
const CenaNasceCaneta: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={540} cy={760} r={280} fill="#2E3558" opacity={0.85} />
		</Svg>
		<Svg>
			<Caneta x={540} y={960} s={2.2} cor="#F2F2F8" />
		</Svg>
		<Estrela x={300} y={560} s={1.1} />
		<Estrela x={780} y={580} s={1} />
	</Cena>
);

// 6. Biró fugia do nazismo que avançava sobre a Hungria.
const CenaHungria: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<path d="M 1080 0 L 1080 900 L 500 900 Q 700 450 1080 0 Z" fill="#140000" opacity={0.75} />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#1C2038" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.0} tipo="pai" expr="triste" {...BIRO} oculos bracoE={[-60, -250]} bracoD={[90, -230]} frente={<rect x={70} y={-180} width={70} height={60} fill="#6E4527" stroke="#fff" strokeWidth={4} />} />
		</Svg>
		<Etq x={620} y={500} texto="Hungria" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

// 7. Na Argentina, registrou a patente sozinho.
const CenaArgentinaP2: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1150} width={W} height={H - 1150} fill="#3B7FA6" />
			<rect x={0} y={1144} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="neutro" {...BIRO} oculos bracoD={[80, -300]} bracoE={[-60, -260]} />
		</Svg>
		<Cartao x={620} y={700} w={360} topo="REGISTRO" num="PATENTE" base="ARGENTINA" numFonte={86} baseFonte={34} />
	</Cena>
);

// 8. Seu irmão e um amigo tinham ajudado a montar o primeiro protótipo, ainda em Budapeste.
const CenaBudapesteOficina: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={540} cy={760} r={260} fill="#2E3558" opacity={0.85} />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Pessoa x={340} y={1190} s={0.9} tipo="pai" expr="feliz" {...BIRO} oculos bracoD={[90, -260]} bracoE={[-30, -230]} />
			<Pessoa x={540} y={1190} s={0.9} tipo="pai" expr="surpreso" {...IRMAO} bracoE={[-80, -260]} bracoD={[40, -230]} />
			<Pessoa x={740} y={1190} s={0.9} tipo="pai" expr="feliz" {...AMIGO} bracoE={[-70, -260]} bracoD={[80, -260]} />
		</Svg>
		<Etq x={60} y={460} texto="Budapeste" cor="#fff" rot={-3} fonte={52} />
	</Cena>
);

// 9. Anos depois, vendeu os direitos por 2 milhões de dólares ao francês Marcel Bich.
const CenaVendaBich: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={0.95} tipo="pai" expr="neutro" {...BIRO} oculos bracoD={[160, -380]} bracoE={[-60, -260]} />
			<Pessoa x={720} y={1190} s={1.0} tipo="pai" expr="feliz" {...FRANCES} chapeu="#2B2B44" bracoE={[-160, -380]} bracoD={[60, -260]} />
		</Svg>
		<Cartao x={150} y={390} w={780} topo="VENDEU POR" num="US$ 2 MI" base="MARCEL BICH" numFonte={110} baseFonte={38} />
	</Cena>
);

// 10. Bich apostou no invento e tirou o H do próprio sobrenome.
const CenaTiraH: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1190} s={1.05} tipo="pai" expr="feliz" {...FRANCES} chapeu="#2B2B44" bracoD={[180, -650]} bracoE={[-40, -400]} />
		</Svg>
		<div style={{position: "absolute", left: 540, top: 600, width: 420, height: 150, background: "#fff", border: `8px solid ${N}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 92, color: N, letterSpacing: 6}}>
			BIC<span style={{color: COR.coral, textDecoration: "line-through", opacity: 0.55}}>H</span>
		</div>
	</Cena>
);

// 11. Em 1950, nascia a Bic Cristal.
const CenaLancamento1950: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
		</Svg>
		<Svg>
			<Caneta x={360} y={980} s={1.8} rot={-8} cor="#fff" />
		</Svg>
		<Cartao x={560} y={650} w={360} topo="EM" num="1950" base="NASCE A BIC CRISTAL" numFonte={130} baseFonte={32} />
	</Cena>
);

// 12. O nome do inventor sumiu.
const CenaInventorSome: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#1C2038" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="triste" pele="#8A8FB0" cabelo="#2A2E45" roupa="#3A4060" detalhe="#3A4060" bracoE={[-60, -250]} bracoD={[60, -250]} />
		</Svg>
		<Etq x={330} y={520} texto="László Biró" cor="#fff" rot={-3} fonte={50} />
	</Cena>
);

// 13. O do empresário que arriscou o dinheiro ficou em cada caneta vendida pelo mundo.
const CenaCanetaMundo: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={760} r={340} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
			<path d="M 200 760 L 880 760 M 540 420 L 540 1100" stroke="#fff" strokeWidth={4} opacity={0.5} />
		</Svg>
		<Svg>
			{[[260, 500, -10], [540, 420, 6], [820, 520, -4], [360, 980, 12], [760, 1000, -14]].map(([x, y, r], i) => (
				<Caneta key={i} x={x} y={y} s={0.6} rot={r} cor="#fff" />
			))}
		</Svg>
		<Etq x={300} y={1060} texto="Marcel Bich" cor={COR.amarelo} rot={-2} fonte={52} />
	</Cena>
);

// 14. A lição: quem teve a ideia nem sempre é quem fica com o crédito dela.
const CenaLicao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={0.95} tipo="pai" expr="pensativo" {...BIRO} oculos bracoD={[70, -260]} bracoE={[-50, -230]} />
			<Pessoa x={760} y={1190} s={1.0} tipo="pai" expr="feliz" {...FRANCES} chapeu="#2B2B44" bracoE={[-70, -420]} bracoD={[60, -260]} />
		</Svg>
		<div style={{position: "absolute", left: 100, top: 440, width: 880, boxSizing: "border-box", background: N, borderRadius: 30, padding: "26px 30px", textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: "#fff", textTransform: "uppercase"}}>
			<div style={{fontSize: 54, lineHeight: 1.2, color: COR.amarelo}}>A ideia</div>
			<div style={{fontSize: 34, lineHeight: 1.3, fontWeight: 600}}>nem sempre fica com o crédito</div>
		</div>
	</Cena>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={FRANCES.roupa} peleCor={FRANCES.pele} cabeloCor={FRANCES.cabelo} />;
const CenaCard: React.FC = () => <CardOriginal nome="BIC" fonte={220} />;

export const QUADROS_BIC_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do revisor de jornal que viu uma rotativa e teve uma ideia?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "5,5 s", titulo: "Revela", texto: "Era László Biró, e o invento virou a Bic Cristal.", Cena: com({antes: "Era ", destaque: "László Biró"}, p2(CenaRevelacao))},
	{n: 3, tempo: "9 s", titulo: "Cilindro", texto: "Ele via o cilindro da rotativa girar e espalhar tinta pelo papel.", Cena: com({antes: "Via o ", destaque: "cilindro da rotativa"}, p2(CenaCilindro))},
	{n: 4, tempo: "13 s", titulo: "Bolinha", texto: "Pensou numa bolinha de aço que fizesse o mesmo, na ponta de um tubo.", Cena: com({antes: "Pensou numa ", destaque: "bolinha de aço"}, p2(CenaBolinha))},
	{n: 5, tempo: "18 s", titulo: "Nasce a caneta", texto: "Nascia a caneta esferográfica.", Cena: com({antes: "Nascia a ", destaque: "caneta esferográfica"}, p2(CenaNasceCaneta))},
	{n: 6, tempo: "20 s", titulo: "Hungria", texto: "Biró fugia do nazismo que avançava sobre a Hungria.", Cena: com({antes: "Fugia do nazismo sobre a ", destaque: "Hungria"}, p2(CenaHungria))},
	{n: 7, tempo: "24 s", titulo: "Argentina", texto: "Na Argentina, registrou a patente sozinho.", Cena: com({antes: "Na ", destaque: "Argentina"}, p2(CenaArgentinaP2))},
	{n: 8, tempo: "27 s", titulo: "Budapeste", texto: "Seu irmão e um amigo tinham ajudado a montar o primeiro protótipo, ainda em Budapeste.", Cena: com({antes: "Ainda em ", destaque: "Budapeste"}, p2(CenaBudapesteOficina))},
	{n: 9, tempo: "32 s", titulo: "Marcel Bich", texto: "Anos depois, vendeu os direitos por 2 milhões de dólares ao francês Marcel Bich.", Cena: com({antes: "Ao francês ", destaque: "Marcel Bich"}, p2(CenaVendaBich))},
	{n: 10, tempo: "37 s", titulo: "Tira o H", texto: "Bich apostou no invento e tirou o H do próprio sobrenome.", Cena: com({antes: "Tirou o ", destaque: "H"}, p2(CenaTiraH))},
	{n: 11, tempo: "41 s", titulo: "1950", texto: "Em 1950, nascia a Bic Cristal.", Cena: com({antes: "Em ", destaque: "1950"}, p2(CenaLancamento1950))},
	{n: 12, tempo: "43,5 s", titulo: "Inventor some", texto: "O nome do inventor sumiu.", Cena: com({antes: "O nome do inventor ", destaque: "sumiu"}, p2(CenaInventorSome))},
	{n: 13, tempo: "45,5 s", titulo: "Pelo mundo", texto: "O do empresário que arriscou o dinheiro ficou em cada caneta vendida pelo mundo.", Cena: com({antes: "Ficou em cada caneta vendida ", destaque: "pelo mundo"}, p2(CenaCanetaMundo))},
	{n: 14, tempo: "50 s", titulo: "Lição", texto: "A lição: quem teve a ideia nem sempre é quem fica com o crédito dela.", Cena: com({antes: "Nem sempre fica com o ", destaque: "crédito"}, p2(CenaLicao))},
	{n: 15, tempo: "54,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 16, tempo: "58 s", titulo: "Card final", texto: "Bic, Chuta a Empresa", Cena: CenaCard},
];
