import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {MCCONNELL, CLIENTE, RuaAntiga, Maleta, Frasco, PilhaLivros} from "./cenasAvonV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | David McConnell / Avon (história 09). Mesmo padrão de qualidade da Parte 1:
// história com tensão, ilustração específica por cena com pessoasV2. Aqui o nome de McConnell, da
// Avon e a categoria (perfume/cosméticos) PODEM aparecer.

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

// Mapa-múndi bem simplificado: continentes como blobs genéricos, cada um recolorível.
const MapaMundi: React.FC<{europa?: string; africa?: string; asia?: string; americas?: string}> = ({europa = "#9AD1A0", africa = "#9AD1A0", asia = "#9AD1A0", americas = "#9AD1A0"}) => (
	<g>
		{/* Américas */}
		<path d="M 180 480 Q 230 440 270 480 Q 300 560 260 680 Q 290 800 240 900 Q 200 820 190 700 Q 150 600 180 480 Z" fill={americas} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		{/* Europa */}
		<path d="M 540 420 Q 600 400 620 450 Q 600 500 560 490 Q 520 470 540 420 Z" fill={europa} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		{/* África */}
		<path d="M 560 520 Q 630 500 650 600 Q 660 720 600 800 Q 560 720 550 620 Z" fill={africa} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		{/* Ásia */}
		<path d="M 660 420 Q 780 400 860 460 Q 880 540 800 580 Q 700 560 660 480 Z" fill={asia} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
	</g>
);

// 1. Parte 2. Lembra do rapaz que trocou os livros por um frasco de graça?
const CenaRecapAvon: React.FC = () => (
	<Cena fundo="#E4DCC8">
		<RuaAntiga cor="#EADFC6" />
		<Svg>
			<Pessoa x={400} y={1190} s={1.05} tipo="pai" expr="pensativo" {...MCCONNELL} bracoE={[-70, -260]} bracoD={[90, -250]} frente={<Maleta x={90} y={-250} s={0.5} conteudo="frascos" />} />
			<text x={780} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={130} fill={COR.coral} stroke={N} strokeWidth={4}>
				?
			</text>
		</Svg>
	</Cena>
);

// 2. O nome dele era David McConnell. A empresa que ele criou foi a Avon.
const CenaRevelacaoAvon: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 760 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${760 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${760 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 440, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 84, letterSpacing: 2, color: COR.amarelo, WebkitTextStroke: `11px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			David McConnell
		</div>
		<div style={{position: "absolute", left: 0, right: 0, top: 920, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 160, letterSpacing: 4, color: "#fff", WebkitTextStroke: `14px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Avon
		</div>
	</Cena>
);

// 3. O frasco era uma amostra de perfume.
const CenaPerfumeReveal: React.FC = () => (
	<Cena fundo="#F2D6E4">
		<Svg>
			<rect width={W} height={H} fill="#F2D6E4" />
			<circle cx={540} cy={800} r={420} fill="#F8E4EE" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B3478A" />
		</Svg>
		<Svg>
			<g transform="translate(540 870) scale(2.4)">
				<rect x={-26} y={-16} width={52} height={78} rx={10} fill="#CDBFF0" stroke={N} strokeWidth={SW} />
				<rect x={-26} y={10} width={52} height={10} fill="#fff" opacity={0.35} />
				<rect x={-16} y={-58} width={32} height={42} fill="#E8B26C" stroke={N} strokeWidth={5} />
				<path d="M 0 -58 L -24 -92 M 0 -58 L 24 -92 M 0 -58 L 0 -98" stroke={N} strokeWidth={4} />
				<ellipse cx={-24} cy={-92} rx={9} ry={6} fill="#fff" opacity={0.5} />
				<ellipse cx={24} cy={-92} rx={9} ry={6} fill="#fff" opacity={0.5} />
			</g>
			<ellipse cx={420} cy={700} rx={90} ry={30} fill="#fff" opacity={0.5} />
			<ellipse cx={660} cy={660} rx={70} ry={24} fill="#fff" opacity={0.4} />
		</Svg>
		<Etq x={290} y={1080} texto="perfume" cor={COR.amarelo} rot={-2} fonte={70} />
	</Cena>
);

// 4. O negócio que nasceu dali viraria uma das maiores marcas de cosméticos do mundo.
const CenaMaiorCosmeticos: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
			<rect x={160} y={720} width={240} height={480} fill="#B8B8CC" stroke={N} strokeWidth={SW} />
			<rect x={440} y={560} width={260} height={640} fill="#9AA3C7" stroke={N} strokeWidth={SW + 1} />
			<rect x={740} y={400} width={280} height={800} fill="#7C8DB5" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			{/* batom genérico, agora visível (categoria revelada) */}
			<g transform="translate(300 1120) rotate(-8)">
				<rect x={-16} y={-70} width={32} height={60} rx={5} fill="#D6362B" stroke={N} strokeWidth={4} />
				<rect x={-22} y={-24} width={44} height={70} rx={6} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			</g>
			<Frasco x={880} y={1140} s={1.1} />
		</Svg>
		<Estrela x={90} y={520} s={70} />
		<Estrela x={960} y={460} s={80} />
		<Etq x={60} y={400} texto="maior marca de cosméticos" cor={COR.amarelo} rot={-2} fonte={38} />
	</Cena>
);

// 5. Só no Brasil, a marca chegou a ter mais de 350 mil representantes.
const CenaBrasil350Mil: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<circle cx={540} cy={1000} r={190} fill="#2DAF8A" stroke={N} strokeWidth={SW} />
			<ellipse cx={540} cy={1000} rx={190} ry={66} fill="none" stroke={N} strokeWidth={4} />
			<ellipse cx={540} cy={1000} rx={76} ry={190} fill="none" stroke={N} strokeWidth={4} />
			{Array.from({length: 7}).map((_, i) => {
				const a = (i / 7) * Math.PI * 2;
				return <circle key={i} cx={540 + Math.cos(a) * 110} cy={1000 + Math.sin(a) * 110} r={8} fill={COR.amarelo} />;
			})}
		</Svg>
		<Cartao x={60} y={520} w={960} topo="SÓ NO BRASIL" num="350 MIL" base="REPRESENTANTES" numFonte={110} baseFonte={40} />
	</Cena>
);

// 6. Mas o cenário mudou bastante.
const CenaMudouBastante: React.FC = () => (
	<Cena fundo="#D8D8D0">
		<Svg>
			<rect width={W} height={H} fill="#D8D8D0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#A8A89C" />
		</Svg>
		<Svg>
			<MapaMundi />
		</Svg>
		<Carimbo texto="MUDOU" x={320} y={520} rot={-8} fonte={90} />
	</Cena>
);
const Carimbo: React.FC<{texto: string; x: number; y: number; rot?: number; cor?: string; fonte?: number}> = ({texto, x, y, rot = -10, cor = COR.coral, fonte = 96}) => (
	<div style={{position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, border: `14px solid ${cor}`, borderRadius: 18, padding: "8px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: fonte, letterSpacing: 3, color: cor, background: "rgba(255,246,227,0.85)", whiteSpace: "nowrap"}}>
		{texto}
	</div>
);

// 7. No fim de 2025, a Avon vendeu quase toda a operação internacional da marca.
const CenaVendeuOperacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={140} y={480} width={800} height={600} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			{Array.from({length: 7}).map((_, i) => (
				<line key={i} x1={200} y1={580 + i * 54} x2={880} y2={580 + i * 54} stroke="#C8C8D8" strokeWidth={5} />
			))}
		</Svg>
		<div style={{position: "absolute", left: 140, top: 486, width: 800, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 44, color: COR.coral, letterSpacing: 2}}>2025</div>
		<Carimbo texto="VENDIDA" x={300} y={900} rot={-10} fonte={100} />
	</Cena>
);

// 8. Saíram Europa, África e Ásia.
const CenaSairamContinentes: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<MapaMundi europa="#B8B8CC" africa="#B8B8CC" asia="#B8B8CC" />
		</Svg>
		<Etq x={290} y={900} texto="Europa, África, Ásia" cor="#fff" rot={-2} fonte={34} />
	</Cena>
);

// 9. Ficou só com a América Latina, incluindo o Brasil.
export const CenaFicouAmericaLatina: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<MapaMundi europa="#B8B8CC" africa="#B8B8CC" asia="#B8B8CC" americas="#2DAF8A" />
		</Svg>
		<Etq x={60} y={900} texto="América Latina" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 10. De dezenas de países, sobrou só uma região do mundo.
const CenaDeDezenasPara1: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<div style={{position: "absolute", left: 60, top: 540, width: 440, borderRadius: 22, overflow: "hidden", background: "#fff", border: `6px solid ${N}`, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N}}>
			<div style={{background: "#9AA3C7", color: "#fff", fontSize: 34, padding: "6px 0", letterSpacing: 3}}>NA ÉPOCA</div>
			<div style={{fontSize: 70, lineHeight: 1.1, padding: "12px 0"}}>DEZENAS</div>
			<div style={{background: N, color: "#fff", fontSize: 28, padding: "4px 0", letterSpacing: 2}}>DE PAÍSES</div>
		</div>
		<div style={{position: "absolute", left: 580, top: 540, width: 440, borderRadius: 22, overflow: "hidden", background: "#fff", border: `6px solid ${N}`, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N}}>
			<div style={{background: COR.coral, color: "#fff", fontSize: 34, padding: "6px 0", letterSpacing: 3}}>HOJE</div>
			<div style={{fontSize: 70, lineHeight: 1.1, padding: "12px 0"}}>1 REGIÃO</div>
			<div style={{background: N, color: "#fff", fontSize: 28, padding: "4px 0", letterSpacing: 2}}>DO MUNDO</div>
		</div>
		<Svg>
			<path d="M 520 760 L 560 760" stroke={N} strokeWidth={14} strokeLinecap="round" />
			<path d="M 540 740 L 580 760 L 540 780" fill="none" stroke={N} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
	</Cena>
);

// 11. Quem diria que, mais de cem anos depois, a mesma marca ia encolher desse jeito?
const CenaQuemDiria: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="surpreso" {...MCCONNELL} bracoE={[-170, -340]} bracoD={[170, -340]} />
		</Svg>
		<Etq x={60} y={430} texto="cem anos depois" cor={COR.amarelo} rot={-2} fonte={54} />
	</Cena>
);

// 12. Da enciclopédia ao frasco, e do mundo inteiro a quase um só continente. Até os gigantes mudam de forma.
const CenaLicaoAvon: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
		</Svg>
		<Svg>
			<PilhaLivros x={290} y={1120} s={0.6} />
			<Frasco x={790} y={1100} s={1.4} />
		</Svg>
		<Svg>
			<path d="M 440 1000 L 660 1000" stroke={N} strokeWidth={14} strokeLinecap="round" />
			<path d="M 620 980 L 660 1000 L 620 1020" fill="none" stroke={N} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
		<Etq x={60} y={460} texto="gigantes mudam de forma" cor={COR.amarelo} rot={-2} fonte={44} />
	</Cena>
);

const CenaCtaAvonP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={MCCONNELL.roupa} peleCor={MCCONNELL.pele} cabeloCor={MCCONNELL.cabelo} />;
const CenaCardAvonP2: React.FC = () => <CardOriginal nome="AVON" fonte={220} />;

export const QUADROS_AVON_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do rapaz que trocou os livros por um frasco de graça?", Cena: com({antes: "Lembra do rapaz que trocou os livros por um ", destaque: "frasco de graça"}, p2(CenaRecapAvon))},
	{n: 2, tempo: "5,8 s", titulo: "Revelação", texto: "O nome dele era David McConnell. A empresa que ele criou foi a Avon.", Cena: com({antes: "O nome dele era ", destaque: "David McConnell"}, p2(CenaRevelacaoAvon))},
	{n: 3, tempo: "12,1 s", titulo: "Perfume", texto: "O frasco era uma amostra de perfume.", Cena: com({antes: "Era uma amostra de ", destaque: "perfume"}, p2(CenaPerfumeReveal))},
	{n: 4, tempo: "14,8 s", titulo: "Maior do mundo", texto: "O negócio que nasceu dali viraria uma das maiores marcas de cosméticos do mundo.", Cena: com({antes: "Viraria uma das ", destaque: "maiores marcas"}, p2(CenaMaiorCosmeticos))},
	{n: 5, tempo: "20,5 s", titulo: "350 mil", texto: "Só no Brasil, a marca chegou a ter mais de 350 mil representantes.", Cena: com({antes: "Chegou a ter mais de ", destaque: "350 mil representantes"}, p2(CenaBrasil350Mil))},
	{n: 6, tempo: "25,6 s", titulo: "Mudou bastante", texto: "Mas o cenário mudou bastante.", Cena: com({antes: "Mas o cenário ", destaque: "mudou bastante"}, p2(CenaMudouBastante))},
	{n: 7, tempo: "27,7 s", titulo: "Vendeu operação", texto: "No fim de 2025, a Avon vendeu quase toda a operação internacional da marca.", Cena: com({antes: "Em 2025, vendeu quase toda a ", destaque: "operação internacional"}, p2(CenaVendeuOperacao))},
	{n: 8, tempo: "33,3 s", titulo: "Saíram continentes", texto: "Saíram Europa, África e Ásia.", Cena: com({antes: "Saíram ", destaque: "Europa, África e Ásia"}, p2(CenaSairamContinentes))},
	{n: 9, tempo: "35,4 s", titulo: "Ficou América Latina", texto: "Ficou só com a América Latina, incluindo o Brasil.", Cena: com({antes: "Ficou só com a ", destaque: "América Latina"}, p2(CenaFicouAmericaLatina))},
	{n: 10, tempo: "38,8 s", titulo: "Dezenas para 1", texto: "De dezenas de países, sobrou só uma região do mundo.", Cena: com({antes: "De dezenas de países, sobrou só ", destaque: "uma região"}, p2(CenaDeDezenasPara1))},
	{n: 11, tempo: "42,4 s", titulo: "Quem diria", texto: "Quem diria que, mais de cem anos depois, a mesma marca ia encolher desse jeito?", Cena: com({antes: "Mais de ", destaque: "cem anos depois"}, p2(CenaQuemDiria))},
	{n: 12, tempo: "48,2 s", titulo: "Lição", texto: "Da enciclopédia ao frasco, e do mundo inteiro a quase um só continente. Até os gigantes mudam de forma.", Cena: com({antes: "Até os ", destaque: "gigantes mudam de forma"}, p2(CenaLicaoAvon))},
	{n: 13, tempo: "55,9 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaAvonP2},
	{n: 14, tempo: "59,5 s", titulo: "Card final", texto: "Avon, Chuta a Empresa", Cena: CenaCardAvonP2},
];
