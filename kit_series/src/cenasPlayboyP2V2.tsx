import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {
	AMIGO_V,
	Cena,
	CenaFabricaFalida,
	CenaNomeOcupado,
	CenaPensaFabrica,
	Dolares,
	EDITOR_V,
	Maquina,
	PELE_EDITOR,
	Svg,
} from "./cenasPlayboyV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Hugh Hefner / Playboy, versão 2 (regra de 11/12/2026). Aqui o nome da revista,
// de Hefner e da modelo PODEM aparecer. Continua sem nudez: ilustração plana, family-safe.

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

// Capa de revista com título de verdade (a Parte 2 pode nomear a marca).
const CapaNomeada: React.FC<{x: number; y: number; s?: number; rot?: number; titulo: string; cor?: string; tituloFonte?: number}> = ({x, y, s = 1, rot = 0, titulo, cor = "#F4A6B8", tituloFonte = 42}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-130} y={-180} width={260} height={360} rx={10} fill="#fff" stroke={N} strokeWidth={SW} />
		<rect x={-130} y={-180} width={260} height={74} fill={cor} stroke={N} strokeWidth={SW} />
		<text x={0} y={-132} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={tituloFonte} fill={N}>
			{titulo}
		</text>
		<rect x={-96} y={-70} width={192} height={230} rx={8} fill="#E4D9C8" stroke={N} strokeWidth={5} />
		<circle cx={0} cy={-20} r={46} fill="#D8C9B3" stroke={N} strokeWidth={4} />
		<path d="M -52 160 Q 0 100 52 160 L 60 204 L -60 204 Z" fill="#D8C9B3" stroke={N} strokeWidth={4} strokeLinejoin="round" />
	</g>
);

// 2. Era a Playboy, criada por Hugh Hefner.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => {
				const a = (i / 16) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1100} ${760 + Math.sin(a) * 1100} L ${540 + Math.cos(a + 0.12) * 1100} ${760 + Math.sin(a + 0.12) * 1100} Z`} fill="#FFD36E" opacity={0.5} />;
			})}
			<CapaNomeada x={540} y={760} s={1.5} titulo="PLAYBOY" cor={COR.amarelo} tituloFonte={56} />
		</Svg>
		<Etq x={640} y={1120} texto="Hugh Hefner" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

// 3. Ele trabalhava numa revista infantil chamada Children's Activities quando teve a ideia.
const CenaChildrensActivities: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
			<rect x={300} y={880} width={480} height={90} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<g transform="translate(400 800) rotate(-4)">
				<rect x={-70} y={-90} width={140} height={150} rx={6} fill={COR.turquesa} stroke={N} strokeWidth={5} />
				<circle cx={0} cy={-40} r={28} fill="#fff" stroke={N} strokeWidth={3} />
			</g>
			<Maquina x={840} y={880} s={0.8} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" sentada expr="neutro" {...EDITOR_V} oculos bracoE={[-100, -200]} bracoD={[100, -200]} />
		</Svg>
		<Etq x={420} y={420} texto="Children's Activities" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 4. O nome original seria Stag Party, mas a revista já existia.
const CenaStagParty: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<CapaNomeada x={540} y={820} s={1.2} titulo="STAG PARTY" cor="#F4A6B8" tituloFonte={40} />
			<g stroke={COR.coral} strokeWidth={16} strokeLinecap="round">
				<line x1={420} y1={660} x2={660} y2={990} />
				<line x1={660} y1={660} x2={420} y2={990} />
			</g>
		</Svg>
	</Cena>
);

// 5. Hefner rabiscou outras opções: Top Hat, Bachelor, Gentlemen.
const CenaOutrosNomes: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
			<rect x={140} y={600} width={620} height={460} rx={10} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			{["TOP HAT", "BACHELOR", "GENTLEMEN"].map((t, i) => (
				<g key={i} transform={`translate(190 ${690 + i * 120})`}>
					<text x={0} y={0} fontFamily={FONTE} fontWeight={700} fontSize={50} fill={N}>
						{t}
					</text>
					<line x1={-10} y1={-18} x2={500} y2={14} stroke={COR.coral} strokeWidth={8} strokeLinecap="round" />
				</g>
			))}
		</Svg>
		<Svg>
			<Pessoa x={870} y={1150} s={0.9} tipo="pai" expr="pensativo" {...EDITOR_V} oculos bracoE={[-80, -130]} bracoD={[80, -130]} />
		</Svg>
	</Cena>
);

// 6. Nenhuma convenceu. Foi um amigo quem sugeriu Playboy.
const CenaSugestaoNomeada: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8DBFA0" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1190} s={1.0} tipo="pai" expr="pensativo" {...EDITOR_V} oculos bracoE={[-90, -150]} bracoD={[90, -150]} />
			<Pessoa x={720} y={1190} s={1.05} tipo="pai" expr="feliz" {...AMIGO_V} bracoE={[-50, -400]} bracoD={[90, -150]} />
		</Svg>
		<div style={{position: "absolute", left: 600, top: 540, background: "#fff", border: `6px solid ${N}`, borderRadius: 30, padding: "14px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: 60, color: N}}>
			PLAYBOY?
		</div>
	</Cena>
);

// 9. Hefner aceitou mesmo assim.
const CenaAceitouNomeado: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 14}).map((_, i) => {
				const a = (i / 14) * Math.PI * 2;
				return <path key={i} d={`M 540 820 L ${540 + Math.cos(a) * 1200} ${820 + Math.sin(a) * 1200} L ${540 + Math.cos(a + 0.13) * 1200} ${820 + Math.sin(a + 0.13) * 1200} Z`} fill="#FFD9A0" opacity={0.5} />;
			})}
			<CapaNomeada x={540} y={850} s={1.5} titulo="PLAYBOY" cor="#2DAF8A" tituloFonte={56} />
		</Svg>
	</Cena>
);

// 10. A modelo da primeira capa, comprada por quinhentos dólares, era Marilyn Monroe, ainda no início da carreira.
const CenaMarilyn: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8C99A" />
			<Dolares x={260} y={950} s={1.2} />
			<CapaNomeada x={620} y={960} s={0.95} titulo="PLAYBOY" cor="#9C7CD1" tituloFonte={36} />
		</Svg>
		<Etq x={440} y={420} texto="Marilyn Monroe" cor={COR.amarelo} rot={-3} fonte={54} />
		<Etq x={200} y={520} texto="início de carreira" cor="#fff" rot={3} fonte={38} />
	</Cena>
);

// 11. Anos depois, Hefner resumiu o próprio projeto numa frase:
const CenaResumoIntro: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.2} tipo="pai" expr="pensativo" {...EDITOR_V} oculos bracoE={[-110, -260]} bracoD={[110, -260]} cabecaRot={-4} />
		</Svg>
		<Etq x={300} y={460} texto="anos depois" cor="#fff" rot={-3} fonte={60} />
	</Cena>
);

// 12. A revista era de estilo de vida, em que o sexo tinha um papel importante. (citação)
const CenaCitacao: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 100,
				right: 100,
				top: 640,
				background: "#fff",
				border: `8px solid ${N}`,
				borderRadius: 40,
				padding: "44px 48px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 58,
				lineHeight: 1.25,
				color: N,
				textAlign: "center",
			}}
		>
			"Uma revista de estilo de vida, em que o sexo tem um papel importante."
		</div>
		<div style={{position: "absolute", left: 0, right: 0, top: 1060, textAlign: "center", fontFamily: FONTE, fontWeight: 600, fontSize: 44, color: N}}>— Hugh Hefner</div>
	</Cena>
);

// 13. De uma revista quase sem nome, nasceu um dos maiores impérios editoriais do mundo.
const CenaImperioNomeado: React.FC = () => (
	<Cena fundo="#D9F0E0">
		<Svg>
			<rect width={W} height={H} fill="#D9F0E0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<rect x={150} y={640} width={780} height={380} rx={10} fill="#B9824F" stroke={N} strokeWidth={SW + 2} />
			{[220, 460, 700].map((x, i) => (
				<CapaNomeada key={i} x={x} y={870} s={0.6} titulo="PLAYBOY" cor={["#F4A6B8", COR.amarelo, "#9C7CD1"][i]} tituloFonte={26} />
			))}
		</Svg>
		<Svg>
			{[
				{x: 200, r: "#3B4C66"},
				{x: 400, r: "#C9432E"},
				{x: 650, r: "#2F8F83"},
				{x: 880, r: "#9C7CD1"},
			].map((p, i) => (
				<Pessoa key={i} x={p.x} y={1190} s={0.62} tipo="pai" expr="feliz" pele={PELE_EDITOR} cabelo="#2B1B17" roupa={p.r} detalhe="#fff" bracoD={[70, -200]} bracoE={[-70, -200]} />
			))}
		</Svg>
		<Estrela x={110} y={560} s={70} />
		<Estrela x={930} y={520} s={60} />
	</Cena>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={EDITOR_V.roupa} peleCor={EDITOR_V.pele} cabeloCor={EDITOR_V.cabelo} />;
const CenaCard: React.FC = () => <CardOriginal nome="PLAYBOY" />;

export const QUADROS_PLAYBOY_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do editor que juntou quinhentos dólares para lançar uma revista nova?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaNomeOcupado))},
	{n: 2, tempo: "5,2 s", titulo: "Revela", texto: "Era a Playboy, criada por Hugh Hefner.", Cena: com({antes: "Era a ", destaque: "Playboy"}, p2(CenaRevelacao))},
	{n: 3, tempo: "7,8 s", titulo: "Children's Activities", texto: "Ele trabalhava numa revista infantil chamada Children's Activities quando teve a ideia.", Cena: com({antes: "Revista infantil chamada ", destaque: "Children's Activities"}, p2(CenaChildrensActivities))},
	{n: 4, tempo: "12,2 s", titulo: "Stag Party", texto: "O nome original seria Stag Party, mas a revista já existia.", Cena: com({antes: "O nome original seria ", destaque: "Stag Party"}, p2(CenaStagParty))},
	{n: 5, tempo: "16,2 s", titulo: "Outros nomes", texto: "Hefner rabiscou outras opções: Top Hat, Bachelor, Gentlemen.", Cena: com({antes: "Rabiscou outras opções: ", destaque: "Top Hat, Bachelor, Gentlemen"}, p2(CenaOutrosNomes))},
	{n: 6, tempo: "19,4 s", titulo: "Sugestão", texto: "Nenhuma convenceu. Foi um amigo quem sugeriu Playboy.", Cena: com({antes: "Um amigo sugeriu ", destaque: "Playboy"}, p2(CenaSugestaoNomeada))},
	{n: 7, tempo: "22,8 s", titulo: "Fábrica de carro", texto: "Hefner achava que era nome de uma fábrica de carros.", Cena: com({antes: "Achava que era nome de ", destaque: "fábrica de carros"}, p2(CenaPensaFabrica))},
	{n: 8, tempo: "26,2 s", titulo: "Fábrica faliu", texto: "O amigo respondeu: não é mais, a fábrica faliu.", Cena: com({antes: "", destaque: "Não é mais, a fábrica faliu"}, p2(CenaFabricaFalida))},
	{n: 9, tempo: "29,4 s", titulo: "Aceitou", texto: "Hefner aceitou mesmo assim.", Cena: com({antes: "Hefner ", destaque: "aceitou mesmo assim"}, p2(CenaAceitouNomeado))},
	{n: 10, tempo: "31,2 s", titulo: "Marilyn Monroe", texto: "A modelo da primeira capa, comprada por quinhentos dólares, era Marilyn Monroe, ainda no início da carreira.", Cena: com({antes: "A modelo era ", destaque: "Marilyn Monroe"}, p2(CenaMarilyn))},
	{n: 11, tempo: "37,2 s", titulo: "Anos depois", texto: "Anos depois, Hefner resumiu o próprio projeto numa frase:", Cena: com({antes: "Anos depois, Hefner resumiu numa ", destaque: "frase"}, p2(CenaResumoIntro))},
	{n: 12, tempo: "40,2 s", titulo: "Citação", texto: "A revista era de estilo de vida, em que o sexo tinha um papel importante.", Cena: com({antes: "Uma revista de ", destaque: "estilo de vida"}, p2(CenaCitacao))},
	{n: 13, tempo: "45,6 s", titulo: "Império", texto: "De uma revista quase sem nome, nasceu um dos maiores impérios editoriais do mundo.", Cena: com({antes: "Nasceu um dos maiores ", destaque: "impérios editoriais"}, p2(CenaImperioNomeado))},
	{n: 14, tempo: "50,2 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 15, tempo: "53,2 s", titulo: "Card final", texto: "Playboy, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
