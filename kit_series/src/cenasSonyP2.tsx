import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardOriginal, CtaOriginal, Etq, com, BandeiraJP} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {PRESIDENTE, ENGENHEIRO1, ENGENHEIRO2, AparelhoSom} from "./cenasSonyV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Sony / Akio Morita (história 136). Mesmo padrão de qualidade da Parte 1: história
// com tensão, ilustração específica por cena com pessoasV2. Aqui o nome do presidente, da empresa e
// do produto PODEM aparecer.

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

// 1. Parte 2. Lembra do presidente que apostou o próprio cargo numa ideia que a equipe odiava?
const CenaRecapSony: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1300} s={1.05} tipo="pai" expr="pensativo" {...PRESIDENTE} oculos bracoE={[-70, -260]} bracoD={[120, -300]} />
			<g opacity={0.5}>
				<AparelhoSom x={760} y={1120} s={0.55} />
			</g>
			<text x={300} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral} stroke={N} strokeWidth={4}>
				?
			</text>
		</Svg>
	</Cena>
);

// 2. Era a Sony. O produto era o Walkman.
const CenaRevelacaoSony: React.FC = () => (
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
				top: 380,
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
			Sony
		</div>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 540,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 86,
				letterSpacing: 2,
				color: "#fff",
				WebkitTextStroke: `10px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			Walkman
		</div>
		<Svg>
			<AparelhoSom x={540} y={1050} s={1.2} cor="#9AA3C7" />
		</Svg>
	</Cena>
);

// 3. Quem apostou foi Akio Morita, presidente da empresa japonesa, no final dos anos 1970.
const CenaMoritaJapao: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8DBFA0" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="neutro" {...PRESIDENTE} oculos bracoE={[-70, -260]} bracoD={[80, -300]} />
			<BandeiraJP x={860} y={460} w={130} />
		</Svg>
		<Etq x={60} y={430} texto="Akio Morita" cor="#fff" rot={-3} fonte={58} />
		<Etq x={120} y={620} texto="final dos anos 1970" cor={COR.amarelo} rot={3} fonte={42} />
	</Cena>
);

// 4. A indústria toda competia por radiogravadores, mas ninguém imaginava pagar por um toca-fitas que não gravasse nada.
export const CenaRadiogravadores: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
			{/* prateleira com radiogravadores grandes e pesados */}
			<rect x={100} y={900} width={880} height={30} fill="#8A5A3C" stroke={N} strokeWidth={5} />
			{[150, 420, 690].map((x, i) => (
				<g key={i} transform={`translate(${x} 900)`}>
					<rect x={-100} y={-170} width={200} height={170} rx={10} fill="#6A6A8E" stroke={N} strokeWidth={SW} />
					<rect x={-80} y={-150} width={80} height={60} rx={6} fill="#2E2E38" stroke={N} strokeWidth={4} />
					<circle cx={40} cy={-120} r={30} fill="#4A4A66" stroke={N} strokeWidth={4} />
					<circle cx={40} cy={-120} r={14} fill="#2E2E38" />
					<rect x={-80} y={-70} width={160} height={16} rx={6} fill="#fff" />
				</g>
			))}
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 100,
				top: 420,
				transform: "rotate(-5deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 18,
				padding: "16px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 56,
				letterSpacing: 2,
				color: COR.coral,
				background: "rgba(255,255,255,0.88)",
				textAlign: "center",
				lineHeight: 1.2,
				whiteSpace: "nowrap",
			}}
		>
			TODOS QUERIAM GRAVAR.
			<br />
			ELE NÃO.
		</div>
	</Cena>
);

// 5. Anos depois, Morita admitiu: fiquei constrangido ao ver que ninguém partilhava do meu entusiasmo pelo produto.
const CenaConstrangido: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
		</Svg>
		<Balao x={60} y={400} w={960}>
			Fiquei constrangido ao ver que ninguém partilhava do meu entusiasmo pelo produto.
		</Balao>
		<Svg>
			<Pessoa x={540} y={1300} s={1.1} tipo="pai" expr="triste" {...PRESIDENTE} oculos bracoE={[-80, -260]} bracoD={[80, -260]} />
		</Svg>
	</Cena>
);

// 6. Mesmo assim, ele dizia: acredito tanto no sucesso que assumo a responsabilidade pessoal pelo projeto.
const CenaResponsabilidade: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Balao x={60} y={400} w={960}>
			Acredito tanto no sucesso que assumo a responsabilidade pessoal pelo projeto.
		</Balao>
		<Svg>
			<Pessoa x={540} y={1300} s={1.15} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoE={[-200, -400]} bracoD={[200, -400]} />
		</Svg>
	</Cena>
);

// 7. O produto venceu, e o presidente nunca precisou cumprir a promessa de sair do cargo.
const CenaNuncaSaiu: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
			{/* porta de saída com placa, riscada */}
			<rect x={700} y={700} width={220} height={430} rx={8} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<circle cx={880} cy={920} r={10} fill={COR.amarelo} />
			<rect x={730} y={760} width={160} height={60} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
			<text x={810} y={805} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={34} fill={N}>
				SAÍDA
			</text>
			<g stroke={COR.coral} strokeWidth={16} strokeLinecap="round">
				<line x1={700} y1={700} x2={920} y2={1130} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.1} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoE={[-80, -420]} bracoD={[80, -260]} />
		</Svg>
	</Cena>
);

// 8. Em 2001, chegou o substituto que tirou o Walkman do topo: o iPod.
const CenaIpod2001: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<g opacity={0.35}>
				<AparelhoSom x={320} y={960} s={0.85} cor="#8C8C9A" />
			</g>
			<g transform="translate(740 960)">
				<rect x={-70} y={-110} width={140} height={220} rx={20} fill="#fff" stroke={N} strokeWidth={SW} />
				<rect x={-52} y={-88} width={104} height={64} rx={6} fill="#CFE9EA" stroke={N} strokeWidth={4} />
				<circle cx={0} cy={60} r={22} fill="#EFEFEF" stroke={N} strokeWidth={4} />
			</g>
			<path d="M 440 960 L 600 960" stroke={N} strokeWidth={14} strokeLinecap="round" />
			<path d="M 560 930 L 600 960 L 560 990" fill="none" stroke={N} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
		<Etq x={70} y={430} texto="2001" cor={COR.amarelo} rot={-3} fonte={72} />
		<Etq x={580} y={430} texto="iPod" cor="#fff" rot={3} fonte={62} />
	</Cena>
);

// 9. Ele dizia que quem anda convencido do próprio caminho deixa escapar toda ideia nova.
const CenaCaminho: React.FC = () => (
	<Cena fundo="#BFE6F2">
		<Svg>
			<rect width={W} height={H} fill="#BFE6F2" />
			<path d="M 440 1920 L 540 760 L 640 1920 Z" fill="#D9D9E4" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			{Array.from({length: 7}).map((_, i) => (
				<rect key={i} x={525} y={1760 - i * 150} width={30} height={60} fill="#fff" transform={`skewY(0)`} />
			))}
			{/* placa de bifurcação */}
			<rect x={520} y={700} width={16} height={120} fill="#8A5A3C" stroke={N} strokeWidth={4} />
			<rect x={400} y={660} width={180} height={60} rx={8} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			<rect x={560} y={700} width={180} height={60} rx={8} fill={COR.coral} stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1850} s={1.0} tipo="pai" expr="pensativo" {...PRESIDENTE} oculos bracoE={[-70, -260]} bracoD={[70, -260]} />
		</Svg>
		<Etq x={60} y={430} texto="o próprio caminho" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 10. Foi um dos maiores sucessos de produto da história, e começou como a ideia que ninguém queria.
const CenaDesfechoSony: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 14}).map((_, i) => {
				const a = (i / 14) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1000} ${760 + Math.sin(a) * 1000} L ${540 + Math.cos(a + 0.13) * 1000} ${760 + Math.sin(a + 0.13) * 1000} Z`} fill="#FFD9A0" opacity={0.5} />;
			})}
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.0} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoE={[-70, -400]} bracoD={[60, -230]} />
			<Pessoa x={700} y={1190} s={0.9} tipo="pai" expr="feliz" {...ENGENHEIRO1} bracoD={[70, -400]} bracoE={[-60, -260]} />
			<Pessoa x={900} y={1190} s={0.86} tipo="pai" expr="feliz" {...ENGENHEIRO2} oculos bracoD={[60, -400]} bracoE={[-60, -260]} />
			<AparelhoSom x={540} y={960} s={0.6} cor="#9AA3C7" />
		</Svg>
		<Estrela x={110} y={500} s={1} />
		<Estrela x={930} y={460} s={1.1} />
	</Cena>
);

const CenaCtaSonyP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={PRESIDENTE.roupa} peleCor={PRESIDENTE.pele} cabeloCor={PRESIDENTE.cabelo} />;
const CenaCardSonyP2: React.FC = () => <CardOriginal nome="SONY" fonte={210} />;

export const QUADROS_SONY_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do presidente que apostou o próprio cargo numa ideia que a equipe odiava?", Cena: com({antes: "Lembra do presidente que apostou o próprio ", destaque: "cargo"}, p2(CenaRecapSony))},
	{n: 2, tempo: "6 s", titulo: "Revelação", texto: "Era a Sony. O produto era o Walkman.", Cena: com({antes: "Era a ", destaque: "Sony"}, p2(CenaRevelacaoSony))},
	{n: 3, tempo: "8,8 s", titulo: "Morita, Japão", texto: "Quem apostou foi Akio Morita, presidente da empresa japonesa, no final dos anos 1970.", Cena: com({antes: "Quem apostou foi ", destaque: "Akio Morita"}, p2(CenaMoritaJapao))},
	{n: 4, tempo: "13,8 s", titulo: "Radiogravadores", texto: "A indústria toda competia por radiogravadores, mas ninguém imaginava pagar por um toca-fitas que não gravasse nada.", Cena: com({antes: "A indústria toda competia por ", destaque: "radiogravadores"}, p2(CenaRadiogravadores))},
	{n: 5, tempo: "20 s", titulo: "Constrangido", texto: "Anos depois, Morita admitiu: fiquei constrangido ao ver que ninguém partilhava do meu entusiasmo pelo produto.", Cena: com({antes: "Morita admitiu: fiquei ", destaque: "constrangido"}, p2(CenaConstrangido))},
	{n: 6, tempo: "25,8 s", titulo: "Responsabilidade", texto: "Mesmo assim, ele dizia: acredito tanto no sucesso que assumo a responsabilidade pessoal pelo projeto.", Cena: com({antes: "Assumo a ", destaque: "responsabilidade pessoal"}, p2(CenaResponsabilidade))},
	{n: 7, tempo: "31 s", titulo: "Nunca saiu", texto: "O produto venceu, e o presidente nunca precisou cumprir a promessa de sair do cargo.", Cena: com({antes: "O presidente ", destaque: "nunca precisou"}, p2(CenaNuncaSaiu))},
	{n: 8, tempo: "36 s", titulo: "iPod, 2001", texto: "Em 2001, chegou o substituto que tirou o Walkman do topo: o iPod.", Cena: com({antes: "O substituto que tirou o Walkman do topo: o ", destaque: "iPod"}, p2(CenaIpod2001))},
	{n: 9, tempo: "40,6 s", titulo: "O caminho", texto: "Ele dizia que quem anda convencido do próprio caminho deixa escapar toda ideia nova.", Cena: com({antes: "Quem anda convencido do próprio ", destaque: "caminho"}, p2(CenaCaminho))},
	{n: 10, tempo: "45 s", titulo: "Desfecho", texto: "Foi um dos maiores sucessos de produto da história, e começou como a ideia que ninguém queria.", Cena: com({antes: "Começou como a ideia que ", destaque: "ninguém queria"}, p2(CenaDesfechoSony))},
	{n: 11, tempo: "50,6 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaSonyP2},
	{n: 12, tempo: "54,1 s", titulo: "Card final", texto: "Sony, Chuta a Empresa", Cena: CenaCardSonyP2},
];
