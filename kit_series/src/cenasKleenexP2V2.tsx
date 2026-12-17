import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {Cena, Nuvem, Svg} from "./cenasBarbieV2";
import {CenaCarimboFracasso, CenaTesteELoja, Caixa, GalpaoFundo, Chamines, DONO, MARKETING, CLIENTE_A, CLIENTE_B} from "./cenasKleenexV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | história 88 (Kimberly-Clark / Kleenex). Aqui o nome da empresa e do produto PODEM
// aparecer. Reaproveita cenas da Parte 1 só nos recaps; o restante é ilustração nova (regra de 11/12/2026).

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

// 1. Parte 2. (recapitula o carimbo de fracasso da Parte 1)
const CenaRecapFracasso: React.FC = () => <CenaCarimboFracasso hook={false} />;

// 2. Lembra do produto que quase foi um fracasso de vendas numa fábrica americana?
const CenaRecapLoja: React.FC = () => <CenaTesteELoja />;

// 3. Era o Kleenex, da Kimberly-Clark.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 760 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${760 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${760 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1300} width={W} height={H - 1300} fill="#E8C99A" />
			<rect x={0} y={1292} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Caixa x={540} y={1460} w={320} h={240} cor="#fff" selo="K" />
			<Estrela x={190} y={760} s={70} />
			<Estrela x={900} y={820} s={60} />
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
			Kleenex
		</div>
		<Etq x={60} y={680} texto="Kimberly-Clark" cor="#fff" rot={-4} fonte={48} />
	</Cena>
);

// 4. O nome original era Cellucoton, criado para substituir o algodão na Primeira Guerra Mundial.
const CenaCellucoton: React.FC = () => (
	<Cena fundo="#D9D4C4">
		<Svg>
			<rect width={W} height={H} fill="#D9D4C4" />
			<Chamines />
			<GalpaoFundo cor="#A39B82" />
			<rect x={0} y={1320} width={W} height={H - 1320} fill="#8C7F60" />
		</Svg>
		<Svg>
			<Caixa x={400} y={1480} w={240} h={180} cor="#fff" selo="?" />
			<g transform="translate(700,1360)">
				<rect x={-50} y={-60} width={100} height={120} rx={10} fill="#fff" stroke={N} strokeWidth={5} />
				<line x1={-50} y1={-10} x2={50} y2={-10} stroke={COR.coral} strokeWidth={8} />
				<line x1={-50} y1={30} x2={50} y2={30} stroke={COR.coral} strokeWidth={8} />
			</g>
			<Pessoa x={190} y={1680} s={0.9} tipo="pai" expr="neutro" {...DONO} chapeu="#5A4632" bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
		<Etq x={60} y={440} texto="Cellucoton" cor={COR.amarelo} rot={-3} fonte={58} />
		<Etq x={580} y={500} texto="Primeira Guerra" cor="#fff" rot={3} fonte={36} />
	</Cena>
);

// 5. Nos anos 1920, foi relançado nos Estados Unidos em caixas de 100 unidades, como removedor de maquiagem.
const CenaCaixas100: React.FC = () => (
	<Cena fundo="#F4C9D9">
		<Svg>
			<rect width={W} height={H} fill="#F4C9D9" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#D98FA8" />
		</Svg>
		<Svg>
			<Caixa x={330} y={1180} w={190} h={140} cor="#fff" selo="100" />
			<Caixa x={560} y={1200} w={190} h={140} cor="#fff" selo="100" />
			<Caixa x={790} y={1180} w={190} h={140} cor="#fff" selo="100" />
			<svg x={900} y={420} width={70} height={46} style={{position: "absolute"}}>
				<rect width={70} height={46} fill="#3B6EA5" />
				{Array.from({length: 7}).map((_, i) => (
					<polygon key={i} points={`${i * 10 + 5},0 ${i * 10 + 8},5 ${i * 10 + 2},5`} fill="#fff" />
				))}
			</svg>
		</Svg>
		<Etq x={60} y={440} texto="1920" cor={COR.amarelo} rot={-3} fonte={70} />
		<Etq x={560} y={500} texto="caixas de 100" cor="#fff" rot={3} fonte={36} />
	</Cena>
);

// 6. Mas muita gente achava um desperdício gastar algo descartável bem depois de uma guerra.
const CenaDesperdicio: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1320} width={W} height={H - 1320} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1460} s={1.05} tipo="mae" expr="triste" {...CLIENTE_A} tipoCabelo={CLIENTE_A.tc} bracoE={[-30, -260]} bracoD={[90, -420]} frente={<rect x={70} y={-460} width={110} height={60} rx={14} fill="#fff" stroke={N} strokeWidth={5} />} />
			<Nuvem cx={300} cy={620} rx={180} ry={110} />
		</Svg>
		<div style={{position: "absolute", left: 150, top: 560, width: 300, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 40, lineHeight: 1.2}}>DESPERDÍCIO?</div>
		<Etq x={620} y={440} texto="pós-guerra" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 7. Era um mundo em reconstrução, e ninguém queria parecer estar desperdiçando dinheiro.
const CenaReconstrucao: React.FC = () => (
	<Cena fundo="#BFE6F2">
		<Svg>
			<rect width={W} height={H} fill="#BFE6F2" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
			{[160, 460, 760].map((x, i) => (
				<g key={i}>
					<rect x={x} y={760} width={160} height={440} fill="#D9D4C4" stroke={N} strokeWidth={5} opacity={0.8} />
					<g stroke="#8A4B2B" strokeWidth={6}>
						<line x1={x - 20} y1={1200} x2={x + 180} y2={1160} />
						<line x1={x - 20} y1={1120} x2={x + 180} y2={1080} />
						<line x1={x - 10} y1={760} x2={x - 10} y2={1200} />
						<line x1={x + 170} y1={740} x2={x + 170} y2={1180} />
					</g>
				</g>
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1300} s={0.85} tipo="pai" expr="neutro" {...MARKETING} chapeu="#8A4B2B" bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
		<Etq x={60} y={440} texto="reconstrução" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 8. Como última tentativa, o time de marketing perguntou às poucas compradoras o que elas realmente faziam com o produto.
const CenaUltimaTentativa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#D9B986" />
			<rect x={180} y={1000} width={720} height={240} rx={14} fill="#fff" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1400} s={0.95} tipo="pai" expr="pensativo" {...MARKETING} oculos bracoD={[150, -420]} bracoE={[-84, -250]} />
			<Pessoa x={700} y={1420} s={0.95} tipo="mae" expr="neutro" {...CLIENTE_B} tipoCabelo={CLIENTE_B.tc} bracoE={[-70, -240]} bracoD={[70, -240]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 180,
				top: 440,
				transform: "rotate(-6deg)",
				border: `10px solid ${COR.coral}`,
				borderRadius: 14,
				padding: "6px 24px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 50,
				letterSpacing: 2,
				color: COR.coral,
				background: "rgba(255,233,199,0.9)",
			}}
		>
			ÚLTIMA TENTATIVA
		</div>
	</Cena>
);

// 9. A resposta: usavam para assoar o nariz, não para remover maquiagem.
const CenaRespostaNariz: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<rect x={0} y={1360} width={W} height={H - 1360} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1440}
				s={1.15}
				tipo="mae"
				expr="triste"
				{...CLIENTE_A}
				tipoCabelo={CLIENTE_A.tc}
				bracoE={[-30, -260]}
				bracoD={[90, -700]}
				frente={<rect x={70} y={-760} width={120} height={70} rx={16} fill="#fff" stroke={N} strokeWidth={5} />}
			/>
			<circle cx={480} cy={700} r={10} fill="#E8553D" opacity={0.7} />
			<circle cx={500} cy={660} r={7} fill="#E8553D" opacity={0.6} />
		</Svg>
		<Etq x={60} y={440} texto="assoando o nariz" cor={COR.amarelo} rot={-3} fonte={36} />
	</Cena>
);

// 10. A empresa trocou o nome e lançou uma campanha com uma frase que ficou famosa:
const CenaCampanhaFamosa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1360} width={W} height={H - 1360} fill="#D9B986" />
			<rect x={200} y={700} width={680} height={520} fill="#F4E4C7" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1460} s={1.0} tipo="pai" expr="feliz" {...MARKETING} bracoD={[170, -520]} bracoE={[-84, -250]} />
		</Svg>
		<div style={{position: "absolute", left: 220, top: 760, width: 640, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 90, lineHeight: 1.1, textTransform: "uppercase"}}>Kleenex</div>
	</Cena>
);

// 11. Não ponha um resfriado no bolso. Use Kleenex.
const CenaFraseFamosa: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B58C5A" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 100,
				top: 460,
				width: 880,
				background: "#fff",
				border: `7px solid ${N}`,
				borderRadius: 40,
				padding: "30px 40px",
				fontFamily: FONTE,
				fontWeight: 700,
				color: N,
				fontSize: 56,
				lineHeight: 1.25,
				textAlign: "center",
			}}
		>
			“Não ponha um resfriado no bolso. Use Kleenex.”
			<div
				style={{
					position: "absolute",
					bottom: -40,
					left: 140,
					width: 0,
					height: 0,
					borderLeft: "26px solid transparent",
					borderRight: "26px solid transparent",
					borderTop: `40px solid ${N}`,
				}}
			/>
		</div>
		<Svg>
			<Pessoa x={540} y={1330} s={1.1} tipo="mae" expr="feliz" {...CLIENTE_B} tipoCabelo={CLIENTE_B.tc} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
	</Cena>
);

// 12. A lição: às vezes, o público não usa o produto do jeito que a empresa imaginou, e tudo bem.
const CenaLicao: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1360} width={W} height={H - 1360} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1460} s={1.05} tipo="pai" expr="sonhando" {...DONO} bracoE={[-84, -250]} bracoD={[84, -250]} />
			<Nuvem cx={540} cy={700} rx={220} ry={140} />
			<circle cx={620} cy={620} r={16} fill={COR.amarelo} stroke={N} strokeWidth={5} />
		</Svg>
		<div style={{position: "absolute", left: 130, top: 540, width: 300, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 38, lineHeight: 1.2}}>O CLIENTE DECIDE</div>
	</Cena>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="Kleenex" fonte={190} />;

export const QUADROS_KLEENEX_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2.", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecapFracasso))},
	{n: 2, tempo: "1,2 s", titulo: "Lembra?", texto: "Lembra do produto que quase foi um fracasso de vendas numa fábrica americana?", Cena: com({antes: "Quase foi um ", destaque: "fracasso de vendas"}, p2(CenaRecapLoja))},
	{n: 3, tempo: "6,5 s", titulo: "Revelação", texto: "Era o Kleenex, da Kimberly-Clark.", Cena: com({antes: "Era o ", destaque: "Kleenex"}, p2(CenaRevelacao))},
	{n: 4, tempo: "9 s", titulo: "Cellucoton", texto: "O nome original era Cellucoton, criado para substituir o algodão na Primeira Guerra Mundial.", Cena: com({antes: "O nome original era ", destaque: "Cellucoton"}, p2(CenaCellucoton))},
	{n: 5, tempo: "14,5 s", titulo: "Caixas de 100", texto: "Nos anos 1920, foi relançado nos Estados Unidos em caixas de 100 unidades, como removedor de maquiagem.", Cena: com({antes: "Em caixas de ", destaque: "100 unidades"}, p2(CenaCaixas100))},
	{n: 6, tempo: "20,5 s", titulo: "Desperdício", texto: "Mas muita gente achava um desperdício gastar algo descartável bem depois de uma guerra.", Cena: com({antes: "Muita gente achava um ", destaque: "desperdício"}, p2(CenaDesperdicio))},
	{n: 7, tempo: "25,5 s", titulo: "Reconstrução", texto: "Era um mundo em reconstrução, e ninguém queria parecer estar desperdiçando dinheiro.", Cena: com({antes: "Um mundo em ", destaque: "reconstrução"}, p2(CenaReconstrucao))},
	{n: 8, tempo: "29,5 s", titulo: "Última tentativa", texto: "Como última tentativa, o time de marketing perguntou às poucas compradoras o que elas realmente faziam com o produto.", Cena: com({antes: "Como ", destaque: "última tentativa"}, p2(CenaUltimaTentativa))},
	{n: 9, tempo: "36 s", titulo: "A resposta", texto: "A resposta: usavam para assoar o nariz, não para remover maquiagem.", Cena: com({antes: "Usavam para assoar o ", destaque: "nariz"}, p2(CenaRespostaNariz))},
	{n: 10, tempo: "40,5 s", titulo: "Campanha famosa", texto: "A empresa trocou o nome e lançou uma campanha com uma frase que ficou famosa:", Cena: com({antes: "Uma campanha com uma frase que ficou ", destaque: "famosa"}, p2(CenaCampanhaFamosa))},
	{n: 11, tempo: "45,5 s", titulo: "A frase", texto: "Não ponha um resfriado no bolso. Use Kleenex.", Cena: com({antes: "", destaque: "Não ponha um resfriado no bolso. Use Kleenex."}, p2(CenaFraseFamosa))},
	{n: 12, tempo: "48,5 s", titulo: "A lição", texto: "A lição: às vezes, o público não usa o produto do jeito que a empresa imaginou, e tudo bem.", Cena: com({antes: "A lição: às vezes, o público não usa o produto do jeito que a empresa ", destaque: "imaginou"}, p2(CenaLicao))},
	{n: 13, tempo: "55 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 14, tempo: "58 s", titulo: "Card final", texto: "Kleenex, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
