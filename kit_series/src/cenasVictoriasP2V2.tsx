import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {Cena, Nuvem, PELE, Svg} from "./cenasBarbieV2";
import {
	Bandeira,
	BigBen,
	Cabide,
	CenaBritanica,
	CenaCrescimento,
	CenaDilema80,
	CenaInvencao,
	CenaSeisLojas,
	CenaSonho,
	CLIENTE,
	EMPRES,
	HOMEM,
	Sutia,
} from "./cenasVictoriasV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Victoria's Secret, versão 2 (11/12/2026). Mesmo padrão da Parte 1 v2: história com tensão e ilustração específica.
// Aqui o nome da marca, do empresário e do estado da sede PODEM aparecer.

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

const Placa: React.FC<{x: number; y: number; w: number; h: number; texto: string; fonte: number}> = ({x, y, w, h, texto, fonte}) => (
	<div style={{position: "absolute", left: x, top: y, width: w, height: h, background: N, border: `6px solid ${COR.amarelo}`, borderRadius: 12, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: fonte, letterSpacing: 3, color: COR.amarelo, lineHeight: `${h}px`, textTransform: "uppercase", whiteSpace: "nowrap"}}>
		{texto}
	</div>
);

// 2. Era a Victoria's Secret, e o empresário era Leslie Wexner.
const CenaRevelaVS: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			<rect x={80} y={560} width={920} height={440} fill="#FFE9C7" stroke={N} strokeWidth={SW + 2} />
			<path d="M 50 580 L 1030 580 L 1060 680 L 20 680 Z" fill="#E36FA0" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
			{Array.from({length: 7}).map((_, i) => (
				<path key={i} d={`M ${20 + i * 148} 680 Q ${60 + i * 148} 730 ${100 + i * 148} 680`} fill="#E36FA0" stroke={N} strokeWidth={SW} />
			))}
			<rect x={440} y={740} width={200} height={260} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={458} y={758} width={164} height={242} fill="#FFD6E8" stroke={N} strokeWidth={5} />
			<rect x={130} y={760} width={250} height={190} rx={8} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
			<rect x={700} y={760} width={250} height={190} rx={8} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
			<Sutia x={255} y={890} s={1.3} cor="#E36FA0" />
			<Sutia x={825} y={890} s={1.3} cor="#9C7CD1" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#C9C9D6" />
			<rect x={0} y={996} width={W} height={10} fill={N} />
			<Pessoa x={820} y={1190} s={1.12} tipo="pai" expr="feliz" {...EMPRES} tipoCabelo="homem" bracoD={[-120, -380]} bracoE={[-70, -240]} />
		</Svg>
		<Placa x={130} y={440} w={820} h={96} texto="Victoria's Secret" fonte={76} />
		<Etq x={110} y={1060} texto="Leslie Wexner" cor="#fff" rot={-3} fonte={58} />
	</Cena>
);

// 3. Ela nunca teve sede em Londres. A matriz sempre foi em Ohio, nos Estados Unidos.
export const CenaOhio: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#B5B5C2" />
			<rect x={0} y={996} width={W} height={10} fill={N} />
			{/* Londres, riscada */}
			<Nuvem cx={290} cy={640} rx={250} ry={150} />
			<BigBen x={250} y={760} s={0.9} />
			<g stroke={COR.coral} strokeWidth={26} strokeLinecap="round">
				<line x1={110} y1={500} x2={470} y2={780} />
				<line x1={470} y1={500} x2={110} y2={780} />
			</g>
			{/* sede em Ohio */}
			<rect x={640} y={640} width={340} height={360} fill="#9AA3C7" stroke={N} strokeWidth={SW + 2} />
			{[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={670 + c * 100} y={670 + r * 80} width={64} height={52} fill="#FFE9A8" stroke={N} strokeWidth={4} />))}
			<rect x={780} y={920} width={60} height={80} fill="#5D6A94" stroke={N} strokeWidth={SW} />
			<Bandeira x={1010} y={640} s={0.7} />
		</Svg>
		<Etq x={120} y={880} texto="Londres: nunca" cor="#fff" rot={-3} fonte={50} />
		<Etq x={610} y={560} texto="Ohio, EUA" cor={COR.amarelo} rot={2} fonte={66} />
	</Cena>
);

// 7. Então não mudou o produto. Mudou o que o produto significava.
const CenaMesmoProduto: React.FC = () => (
	<Cena fundo="#E8E0D0">
		<Svg>
			<rect x={0} y={0} width={540} height={H} fill="#D9CDB3" />
			<rect x={540} y={0} width={540} height={H} fill="#F7C6CF" />
			<rect x={0} y={950} width={540} height={H - 950} fill="#9C8B6B" />
			<rect x={540} y={950} width={540} height={H - 950} fill="#C9C9D6" />
			<rect x={0} y={944} width={W} height={12} fill={N} />
			<line x1={540} y1={380} x2={540} y2={950} stroke={N} strokeWidth={8} />
			<Pessoa x={270} y={1190} s={0.95} tipo="pai" expr="triste" {...HOMEM} bracoD={[150, -380]} bracoE={[-84, -240]} frente={<Cabide x={160} y={-300} s={0.7} />} />
			<Pessoa x={810} y={1190} s={0.95} tipo="mae" expr="feliz" {...CLIENTE("#2F8F83")} tipoCabelo="rabo" bracoD={[-150, -380]} bracoE={[84, -240]} frente={<Cabide x={-160} y={-300} s={0.7} />} />
			<Estrela x={900} y={560} s={50} />
			<Estrela x={640} y={640} s={40} />
		</Svg>
		<Etq x={60} y={430} texto="só para eles" cor="#fff" rot={-3} fonte={46} />
		<Etq x={600} y={430} texto="para elas" cor={COR.amarelo} rot={3} fonte={46} />
		<Etq x={290} y={620} texto="mesmo produto" cor="#fff" rot={-2} fonte={52} />
	</Cena>
);

// 9. No som ambiente, Vivaldi, Beethoven e Bach.
const CenaCompositores: React.FC = () => (
	<Cena fundo="#F2D6E4">
		<Svg>
			<rect width={W} height={H} fill="#F2D6E4" />
			{Array.from({length: 11}).map((_, i) => (
				<rect key={i} x={i * 100} y={380} width={50} height={560} fill="#EBC3D8" opacity={0.7} />
			))}
			<rect x={0} y={940} width={W} height={H - 940} fill="#7A3B56" />
			<rect x={0} y={934} width={W} height={12} fill={N} />
			<g transform="translate(0 -30)">
			{["Vivaldi", "Beethoven", "Bach"].map((nome, i) => (
				<g key={nome}>
					<rect x={70 + i * 330} y={470} width={260} height={320} rx={10} fill="#E8B26C" stroke={N} strokeWidth={SW + 2} />
					<rect x={96 + i * 330} y={496} width={208} height={268} fill="#FFF6E3" stroke={N} strokeWidth={5} />
					<circle cx={200 + i * 330} cy={620} r={46} fill={PELE} stroke={N} strokeWidth={5} />
					<path d={`M ${150 + i * 330} 610 Q ${130 + i * 330} 560 ${200 + i * 330} 566 Q ${270 + i * 330} 560 ${250 + i * 330} 610 Q ${262 + i * 330} 700 ${232 + i * 330} 704 L ${168 + i * 330} 704 Q ${138 + i * 330} 700 ${150 + i * 330} 610 Z`} fill="#E5E5EA" stroke={N} strokeWidth={5} opacity={0.95} />
					<circle cx={200 + i * 330} cy={628} r={40} fill={PELE} stroke={N} strokeWidth={5} />
					<circle cx={186 + i * 330} cy={624} r={4} fill={N} />
					<circle cx={214 + i * 330} cy={624} r={4} fill={N} />
					<path d={`M ${186 + i * 330} 646 Q ${200 + i * 330} 654 ${214 + i * 330} 646`} stroke={N} strokeWidth={4} fill="none" />
					<rect x={96 + i * 330} y={720} width={208} height={44} fill="#2F3E55" />
				</g>
			))}
			</g>
			{/* notas musicais */}
			<g fill={N}>
				<ellipse cx={160} cy={880} rx={20} ry={14} transform="rotate(-20 160 880)" />
				<rect x={174} y={820} width={6} height={60} />
				<ellipse cx={520} cy={860} rx={20} ry={14} transform="rotate(-20 520 860)" />
				<rect x={534} y={800} width={6} height={60} />
				<ellipse cx={900} cy={880} rx={20} ry={14} transform="rotate(-20 900 880)" />
				<rect x={914} y={820} width={6} height={60} />
			</g>
			<Pessoa x={540} y={1190} s={0.7} tipo="mae" expr="sonhando" {...CLIENTE("#E36FA0")} tipoCabelo="ondas" bracoD={[84, -235]} bracoE={[-84, -235]} />
		</Svg>
		{["Vivaldi", "Beethoven", "Bach"].map((nome, i) => (
			<div key={nome} style={{position: "absolute", left: 96 + i * 330 + 10, top: 690, width: 188, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 34, color: "#fff", letterSpacing: 1, textTransform: "uppercase", lineHeight: "44px"}}>
				{nome}
			</div>
		))}
	</Cena>
);

// 10. Wexner resumiu tudo numa frase: as mulheres precisam de roupa de baixo, mas desejam lingerie.
const CenaCitacao: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#C9C9D6" />
			<rect x={0} y={996} width={W} height={10} fill={N} />
			<Pessoa x={250} y={1190} s={0.85} tipo="pai" expr="feliz" {...EMPRES} tipoCabelo="homem" bracoD={[150, -370]} bracoE={[-70, -240]} />
			<path d="M 330 880 L 430 790 L 470 850 Z" fill="#fff" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		</Svg>
		<div style={{position: "absolute", left: 130, top: 420, width: 820, padding: "30px 34px", background: "#fff", border: `8px solid ${N}`, borderRadius: 40, fontFamily: FONTE, fontWeight: 700, fontSize: 58, lineHeight: 1.1, color: N, textAlign: "center", textTransform: "uppercase"}}>
			“As mulheres <span style={{color: "#6A6A8E"}}>precisam</span> de roupa de baixo, mas{" "}
			<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, color: COR.coral, padding: "0 6px"}}>desejam</span> lingerie.”
		</div>
		<Etq x={560} y={1060} texto="Leslie Wexner" cor="#fff" rot={3} fonte={50} />
	</Cena>
);

// 11. E ele preferia o negócio do que elas desejam, e não do que elas precisam.
const CenaDesejo: React.FC = () => (
	<Cena fundo="#F2D6E4">
		<Svg>
			<rect width={W} height={H} fill="#F2D6E4" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#7A3B56" />
			<rect x={0} y={994} width={W} height={12} fill={N} />
			{/* porta cinza: o que elas precisam */}
			<rect x={70} y={500} width={300} height={494} fill="#B5B5C2" stroke={N} strokeWidth={SW + 2} />
			<rect x={100} y={540} width={240} height={430} fill="#9C9CAC" stroke={N} strokeWidth={5} />
			<g stroke={COR.coral} strokeWidth={22} strokeLinecap="round">
				<line x1={130} y1={640} x2={310} y2={860} />
				<line x1={310} y1={640} x2={130} y2={860} />
			</g>
			{/* porta rosa brilhante: o que elas desejam */}
			<rect x={650} y={500} width={360} height={494} fill="#E36FA0" stroke={N} strokeWidth={SW + 2} />
			<rect x={684} y={540} width={292} height={430} fill="#FFD6E8" stroke={N} strokeWidth={5} />
			<circle cx={940} cy={780} r={14} fill={COR.amarelo} stroke={N} strokeWidth={4} />
			<Estrela x={700} y={420} s={60} />
			<Estrela x={930} y={440} s={50} />
			<Estrela x={820} y={380} s={44} />
			<Sutia x={830} y={780} s={1.4} cor="#E36FA0" />
			<Pessoa x={520} y={1190} s={0.95} tipo="pai" expr="feliz" {...EMPRES} tipoCabelo="homem" espelhar bracoD={[110, -300]} bracoE={[-84, -240]} />
		</Svg>
		<Etq x={60} y={380} texto="o que elas precisam" cor="#fff" rot={-3} fonte={42} />
		<Etq x={560} y={1030} texto="o que elas desejam" cor={COR.amarelo} rot={2} fonte={46} />
	</Cena>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor="#E36FA0" peleCor={PELE} cabeloCor="#4A2F1C" />;
const CenaCard: React.FC = () => <CardOriginal nome="VICTORIA'S SECRET" fonte={110} />;

export const QUADROS_VS_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra da marca que todo mundo jurava ser britânica?", Cena: com({antes: "Todo mundo jurava ser ", destaque: "britânica"}, p2(CenaBritanica))},
	{n: 2, tempo: "4 s", titulo: "Revela", texto: "Era a Victoria's Secret, e o empresário era Leslie Wexner.", Cena: com({antes: "O empresário, ", destaque: "Leslie Wexner"}, p2(CenaRevelaVS))},
	{n: 3, tempo: "7 s", titulo: "Ohio", texto: "Ela nunca teve sede em Londres. A matriz sempre foi em Ohio, nos Estados Unidos.", Cena: com({antes: "A matriz sempre foi em ", destaque: "Ohio"}, p2(CenaOhio))},
	{n: 4, tempo: "12 s", titulo: "Deixava", texto: "E a empresa deixava todo mundo acreditar na versão britânica.", Cena: com({antes: "A empresa ", destaque: "deixava"}, p2(CenaInvencao))},
	{n: 5, tempo: "16 s", titulo: "1982", texto: "Wexner era do varejo e comprou aquela rede de seis lojas em 1982.", Cena: com({antes: "Em 1982, ", destaque: "seis lojas"}, p2(CenaSeisLojas))},
	{n: 6, tempo: "21 s", titulo: "Dilema", texto: "Ele enxergou o dilema das executivas: poder sem perder a feminilidade.", Cena: com({antes: "Poder sem perder a ", destaque: "feminilidade"}, p2(CenaDilema80))},
	{n: 7, tempo: "26 s", titulo: "Mesmo produto", texto: "Então não mudou o produto. Mudou o que o produto significava.", Cena: com({antes: "Mudou o que o produto ", destaque: "significava"}, p2(CenaMesmoProduto))},
	{n: 8, tempo: "30 s", titulo: "Sonho", texto: "Tudo passou a acrescentar valor, sonho, sedução e magia às peças.", Cena: com({antes: "Valor, ", destaque: "sonho"}, p2(CenaSonho))},
	{n: 9, tempo: "34 s", titulo: "Música", texto: "No som ambiente, Vivaldi, Beethoven e Bach.", Cena: com({antes: "Vivaldi, ", destaque: "Beethoven"}, p2(CenaCompositores))},
	{n: 10, tempo: "37 s", titulo: "Citação", texto: "Wexner resumiu tudo numa frase: as mulheres precisam de roupa de baixo, mas desejam lingerie.", Cena: com({antes: "Precisam de roupa de baixo, mas ", destaque: "desejam lingerie"}, p2(CenaCitacao))},
	{n: 11, tempo: "42 s", titulo: "Desejo", texto: "E ele preferia o negócio do que elas desejam, e não do que elas precisam.", Cena: com({antes: "O que elas ", destaque: "desejam"}, p2(CenaDesejo))},
	{n: 12, tempo: "47 s", titulo: "Lição", texto: "Foi entender o desejo, e não só a necessidade, que transformou seis lojas falidas num negócio de bilhões.", Cena: com({antes: "Seis lojas falidas, ", destaque: "bilhões"}, p2(CenaCrescimento))},
	{n: 13, tempo: "53 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 14, tempo: "57,5 s", titulo: "Card final", texto: "Victoria's Secret, Chuta a Empresa", Cena: CenaCard},
];
