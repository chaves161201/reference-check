import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Cartao, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {ESPOSA, MARIDO} from "./cenasMelittaV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Melitta Bentz / Melitta (história 76). Mesmo padrão de qualidade da Parte 1:
// história com tensão, ilustração específica por cena com pessoasV2. Aqui o nome da inventora, da
// empresa e da cidade PODEM aparecer.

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

// Jarra de vidro com pano amarrado na boca, igual à Parte 1 (reaproveitada aqui só como lembrete visual).
const JarraPanoP2: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -46 0 L -40 -120 L 40 -120 L 46 0 Z" fill="#CFE9EA" opacity={0.85} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<ellipse cx={0} cy={-120} rx={48} ry={14} fill="#F4E9D8" stroke={N} strokeWidth={5} />
		<path d="M -50 -124 Q 0 -150 50 -124" fill="none" stroke={N} strokeWidth={5} />
	</g>
);

// 1. Parte 2. Lembra da dona de casa que furou uma panela de tanto ouvir reclamação?
const CenaRecapMelitta: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1100} width={W} height={H - 1100} fill="#B8A98C" />
			<rect x={0} y={1094} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1300} s={1.05} tipo="mae" expr="pensativo" {...ESPOSA} bracoE={[-70, -260]} bracoD={[120, -350]} frente={<JarraPanoP2 x={120} y={-350} s={0.6} />} />
			<text x={820} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral} stroke={N} strokeWidth={4}>
				?
			</text>
		</Svg>
	</Cena>
);

// 2. Era a Melitta.
const CenaRevelacaoMelitta: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8C99A" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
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
				letterSpacing: 2,
				color: COR.amarelo,
				WebkitTextStroke: `14px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			Melitta
		</div>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="mae" expr="feliz" {...ESPOSA} bracoE={[-80, -260]} bracoD={[80, -420]} frente={<JarraPanoP2 x={80} y={-420} s={0.55} />} />
		</Svg>
	</Cena>
);

// 3. Ela se chamava Melitta Bentz e morava em Dresden, na Alemanha.
const CenaBentzDresden: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8DBFA0" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
			{/* skyline simples de cidade europeia, sem ponto turístico reconhecível */}
			<rect x={120} y={860} width={200} height={320} fill="#B9824F" stroke={N} strokeWidth={SW} />
			<path d="M 100 860 L 220 780 L 340 860 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={360} y={760} width={220} height={420} fill="#A9C2E8" stroke={N} strokeWidth={SW} />
			<rect x={620} y={820} width={200} height={360} fill="#B9824F" stroke={N} strokeWidth={SW} />
			<path d="M 600 820 L 720 740 L 840 820 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={860} y={900} width={160} height={280} fill="#A9C2E8" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.05} tipo="mae" expr="neutro" {...ESPOSA} bracoE={[-70, -260]} bracoD={[80, -300]} />
		</Svg>
		<Etq x={70} y={470} texto="Melitta Bentz" cor="#fff" rot={-3} fonte={56} />
		<Etq x={600} y={420} texto="Dresden, Alemanha" cor={COR.amarelo} rot={3} fonte={42} />
	</Cena>
);

// 4. O marido reclamava assim: hoje ficou forte, agora está fraco, põe menos água na próxima vez.
const CenaCitacoes: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={340} y={1190} s={1.1} tipo="pai" expr="bravo" {...MARIDO} bracoE={[-90, -260]} bracoD={[110, -400]} frente={<JarraPanoP2 x={110} y={-400} s={0.5} />} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 70,
				top: 420,
				width: 940,
				boxSizing: "border-box",
				background: "#fff",
				border: `8px solid ${COR.coral}`,
				borderRadius: 24,
				padding: "18px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				color: COR.coral,
				textAlign: "center",
				fontSize: 50,
				lineHeight: 1.25,
			}}
		>
			"HOJE FORTE. AGORA FRACO.
			<br />
			PÕE MENOS ÁGUA!"
		</div>
	</Cena>
);

// 5. Cansada, ela forrou o fundo da panela com papel mata-borrão, o mesmo tipo usado para secar tinta na época.
export const CenaMataBorrao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#B58C5A" />
			<rect x={0} y={1034} width={W} height={10} fill={N} />
			<rect x={260} y={960} width={560} height={50} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			{/* panela virada com furos, forrada de papel, e um tinteiro + pena ao lado (papel usado para secar tinta) */}
			<g transform="translate(460 940)">
				<path d="M -110 0 L -90 -90 L 90 -90 L 110 0 Z" fill="#8C8C9A" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				<path d="M -82 -82 L -64 -8 L 64 -8 L 82 -82 Z" fill="#FFF6E3" stroke={N} strokeWidth={5} />
			</g>
			<g transform="translate(720 960)">
				<rect x={-30} y={-20} width={60} height={40} rx={8} fill="#2E2E45" stroke={N} strokeWidth={4} />
				<path d="M 10 -40 L 60 -90" stroke="#6E4527" strokeWidth={8} strokeLinecap="round" />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.0} tipo="mae" expr="pensativo" {...ESPOSA} bracoE={[-80, -260]} bracoD={[140, -250]} />
		</Svg>
		<Etq x={620} y={820} texto="papel de secar tinta" cor={COR.amarelo} rot={-3} fonte={38} />
	</Cena>
);

// 6. Em 1908, registrou a invenção com o próprio nome, e a empresa nasceu dentro de casa.
const CenaRegistro: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9D9E4" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			{/* documento de registro com carimbo e assinatura */}
			<g transform="rotate(-3 540 760)">
				<rect x={320} y={600} width={440} height={330} rx={10} fill="#fff" stroke={N} strokeWidth={SW} />
				<text x={540} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={54} fill={N}>
					1908
				</text>
				<path d="M 400 770 Q 460 740 500 770 Q 560 800 620 760" fill="none" stroke={COR.coral} strokeWidth={5} strokeLinecap="round" />
				<circle cx={640} cy={860} r={46} fill="none" stroke={COR.coral} strokeWidth={8} />
				<text x={640} y={872} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={26} fill={COR.coral}>
					OK
				</text>
			</g>
		</Svg>
		<Svg>
			<Pessoa x={820} y={1190} s={0.95} tipo="mae" expr="feliz" {...ESPOSA} bracoE={[-70, -260]} bracoD={[-160, -350]} />
		</Svg>
	</Cena>
);

// 7. Em 2023, segundo a própria Melitta, o grupo faturou 2 bilhões e 149 milhões de euros.
const Cena2023: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={600} w={780} topo="2023" num="2,149 BI" base="DE EUROS FATURADOS" numFonte={130} baseFonte={36} />
		<Estrela x={110} y={540} s={1} />
		<Estrela x={920} y={500} s={1.1} />
	</Cena>
);

// 8. Em 2025, esse número subiu para 2 bilhões e 530 milhões, um crescimento de 18%.
const Cena2025: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={150} y={560} w={780} topo="2025" num="2,53 BI" base="DE EUROS (+18%)" numFonte={130} baseFonte={40} />
	</Cena>
);

// 9. Hoje, são cerca de 5 mil e 500 funcionários, em quase 75 países.
const CenaFuncionarios: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Cartao x={150} y={560} w={780} topo="HOJE" num="5.500" base="FUNCIONÁRIOS, EM 75 PAÍSES" numFonte={120} baseFonte={36} />
	</Cena>
);

// 10. A implicância de um marido virou uma das maiores empresas de alimentos e bebidas da Alemanha.
const CenaDesfecho: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={340} y={1190} s={0.95} tipo="mae" expr="feliz" {...ESPOSA} bracoE={[-70, -400]} bracoD={[60, -230]} />
			<Pessoa x={700} y={1190} s={1.0} tipo="pai" expr="feliz" {...MARIDO} bracoD={[80, -420]} bracoE={[-60, -260]} />
		</Svg>
		{[[160, 560], [920, 540], [540, 440]].map(([x, y], i) => (
			<svg key={i} width={70} height={70} viewBox="0 0 24 24" style={{position: "absolute", left: x, top: y}}>
				<path d="M12 21s-8-5.5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 11-8 11z" fill={COR.coral} stroke={N} strokeWidth={1.2} />
			</svg>
		))}
	</Cena>
);

const CenaCtaMelittaP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={MARIDO.roupa} peleCor={MARIDO.pele} cabeloCor={MARIDO.cabelo} />;
const CenaCardMelittaP2: React.FC = () => <CardOriginal nome="MELITTA" fonte={180} />;

export const QUADROS_MELITTA_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra da dona de casa que furou uma panela de tanto ouvir reclamação sobre o mesmo preparo de sempre?", Cena: com({antes: "Lembra da dona de casa que furou uma ", destaque: "panela"}, p2(CenaRecapMelitta))},
	{n: 2, tempo: "7 s", titulo: "Revelação", texto: "Era a Melitta.", Cena: com({antes: "Era a ", destaque: "Melitta"}, p2(CenaRevelacaoMelitta))},
	{n: 3, tempo: "8,2 s", titulo: "Bentz, Dresden", texto: "Ela se chamava Melitta Bentz e morava em Dresden, na Alemanha.", Cena: com({antes: "Ela se chamava ", destaque: "Melitta Bentz"}, p2(CenaBentzDresden))},
	{n: 4, tempo: "12,5 s", titulo: "As citações", texto: "O marido reclamava assim: hoje ficou forte, agora está fraco, põe menos água na próxima vez.", Cena: com({antes: "O marido reclamava: ", destaque: "hoje ficou forte, agora fraco"}, p2(CenaCitacoes))},
	{n: 5, tempo: "18 s", titulo: "Mata-borrão", texto: "Cansada, ela forrou o fundo da panela com papel mata-borrão, o mesmo tipo usado para secar tinta na época.", Cena: com({antes: "Papel ", destaque: "mata-borrão"}, p2(CenaMataBorrao))},
	{n: 6, tempo: "25 s", titulo: "1908, registro", texto: "Em 1908, registrou a invenção com o próprio nome, e a empresa nasceu dentro de casa.", Cena: com({antes: "Registrou a invenção com o ", destaque: "próprio nome"}, p2(CenaRegistro))},
	{n: 7, tempo: "30,8 s", titulo: "2023", texto: "Em 2023, segundo a própria Melitta, o grupo faturou 2 bilhões e 149 milhões de euros.", Cena: com({antes: "O grupo faturou ", destaque: "2 bilhões e 149 milhões"}, p2(Cena2023))},
	{n: 8, tempo: "36,5 s", titulo: "2025", texto: "Em 2025, esse número subiu para 2 bilhões e 530 milhões, um crescimento de 18%.", Cena: com({antes: "Um crescimento de ", destaque: "18%"}, p2(Cena2025))},
	{n: 9, tempo: "41,8 s", titulo: "Funcionários", texto: "Hoje, são cerca de 5 mil e 500 funcionários, em quase 75 países.", Cena: com({antes: "São cerca de ", destaque: "5 mil e 500 funcionários"}, p2(CenaFuncionarios))},
	{n: 10, tempo: "46 s", titulo: "Desfecho", texto: "A implicância de um marido virou uma das maiores empresas de alimentos e bebidas da Alemanha.", Cena: com({antes: "Virou uma das ", destaque: "maiores empresas"}, p2(CenaDesfecho))},
	{n: 11, tempo: "51,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaMelittaP2},
	{n: 12, tempo: "55 s", titulo: "Card final", texto: "Melitta, Chuta a Empresa", Cena: CenaCardMelittaP2},
];
