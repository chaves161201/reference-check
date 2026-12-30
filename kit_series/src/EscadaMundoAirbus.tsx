import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {useCamera, clamp, N, Pop, Sobre, Rotulo, Nuvem, Chao, Casinha, type Pose} from "./escadaLib";

// Escada, Airbus (30/12/2026, produção noturna sessão 02:11): UM mundo só, da esquerda pra direita —
// hangar pequeno na Europa com o gigante americano no céu -> mesa das quatro bandeiras (aliança e sociedade) ->
// torres da Europa reconquistada -> oceano até os EUA -> volta ao hangar, agora cercado de fábricas.
// Nenhum nome, logo ou marca real até a última frase.

const PPF = [4, 6, 6, 6, 6, 6, 5, 6, 6, 6, 5, 5, 5, 4, 7, 6, 5, 5, 5, 5, 6, 6, 5, 6, 6, 5, 7, 5, 5, 6, 5, 4, 7, 6, 6, 5, 7, 5, 5, 6, 7];

// cenas (1 por frase). Foco = ponto do mundo que aparece em (540,760) da tela.
const POSES: Pose[] = [
	[450, 750, 0.42], [450, 750, 0.43], [450, 750, 0.44], [450, 750, 0.45], // 1-4 gancho: hangar minúsculo
	[280, 950, 0.85], [900, 350, 0.5], [900, 350, 0.55], [650, 900, 0.65], [820, 900, 0.9], [600, 650, 0.42], [600, 650, 0.42], // 5-11 inimigo errado
	[280, 950, 0.95], [300, 920, 1.05], [900, 900, 0.75], [1300, 880, 0.65], [1600, 850, 0.7], [1600, 850, 0.8], [1600, 850, 0.8], // 12-18 aliança
	[1600, 800, 0.6], [1600, 650, 0.45], [1600, 650, 0.45], [1600, 720, 0.5], // 19-22 falsa conclusão
	[1600, 900, 1.0], [1600, 880, 1.1], [1600, 780, 0.65], [1600, 750, 0.55], [1600, 700, 0.5], // 23-27 sociedade
	[2100, 700, 0.5], [2500, 650, 0.5], [2900, 600, 0.55], [2900, 600, 0.62], [2900, 600, 0.62], // 28-32 reconquista
	[3300, 700, 0.48], [3700, 750, 0.5], [4100, 650, 0.52], [4100, 650, 0.6], [4100, 650, 0.6], // 33-37 Estados Unidos
	[2200, 750, 0.28], [2200, 750, 0.28], [500, 800, 0.5], [500, 800, 0.58], // 38-41 fechamento
];

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#2F3E55", detalhe: "#fff"};
const RIVAL1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#C46A4A", detalhe: "#fff"};
const RIVAL2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"};
const RIVAL3 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#3B6EA5", detalhe: "#fff"};

// avião pequeno (fuselagem simples), cor livre
const Aviaozinho: React.FC<{x: number; y: number; s?: number; rot?: number; cor?: string}> = ({x, y, s = 1, rot = 0, cor = "#fff"}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -90 0 Q -90 -20 -58 -22 L 70 -22 Q 100 -20 108 0 Q 100 16 70 18 L -58 18 Q -90 18 -90 0 Z" fill={cor} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M -78 -20 L -100 -60 L -68 -60 L -40 -20 Z" fill={COR.coral} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M -10 -4 L 24 -4 L -14 40 L -36 40 Z" fill="#C9D4E8" stroke={N} strokeWidth={5} strokeLinejoin="round" />
	</g>
);

// o gigante americano: silhueta enorme no céu, com a etiqueta "90%"
const Gigante: React.FC<{x: number; y: number; s?: number; t: number; de: number}> = ({x, y, s = 1, t, de}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -230 0 Q -230 -56 -148 -58 L 174 -58 Q 254 -54 274 0 Q 254 40 174 46 L -148 46 Q -230 46 -230 0 Z" fill="#9AA3C7" stroke={N} strokeWidth={8} strokeLinejoin="round" />
		<path d="M -200 -54 L -256 -160 L -170 -160 L -106 -54 Z" fill="#7E87A8" stroke={N} strokeWidth={8} strokeLinejoin="round" />
		<Pop t={t} de={de} ox={40} oy={-100}>
			<g transform="translate(40 -120) rotate(-5)">
				<rect x={-90} y={-40} width={180} height={78} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={6} />
				<text y={10} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={56} fill={N}>
					90%
				</text>
			</g>
		</Pop>
	</g>
);

// hangar pequeno (teto curvo), cor da faixa livre
const Hangar: React.FC<{cx: number; chao: number; w?: number; h?: number; cor?: string}> = ({cx, chao, w = 460, h = 680, cor = COR.coral}) => (
	<g>
		<path d={`M ${cx - w / 2} ${chao} L ${cx - w / 2} ${chao - h + 120} Q ${cx - w / 2} ${chao - h} ${cx} ${chao - h} Q ${cx + w / 2} ${chao - h} ${cx + w / 2} ${chao - h + 120} L ${cx + w / 2} ${chao} Z`} fill="#D9D2C2" stroke={N} strokeWidth={9} />
		<path d={`M ${cx - w / 2 - 14} ${chao - h + 140} Q ${cx - w / 2 - 14} ${chao - h - 24} ${cx} ${chao - h - 24} Q ${cx + w / 2 + 14} ${chao - h - 24} ${cx + w / 2 + 14} ${chao - h + 140}`} fill="none" stroke={cor} strokeWidth={20} />
		{/* portão/abertura do hangar, grande o bastante pra uma pessoa de pé */}
		<rect x={cx - 130} y={chao - 580} width={260} height={560} fill="#2F3E55" stroke={N} strokeWidth={7} />
		<line x1={cx} y1={chao - 580} x2={cx} y2={chao} stroke={N} strokeWidth={5} opacity={0.5} />
	</g>
);

// bandeira num mastro (3 faixas), cor1/cor2/cor3 de cima pra baixo (ou esquerda-direita se vertical)
const Bandeira: React.FC<{x: number; y: number; cores: [string, string, string]; vertical?: boolean}> = ({x, y, cores, vertical}) => (
	<g transform={`translate(${x} ${y})`}>
		<line x1={0} y1={0} x2={0} y2={-340} stroke={N} strokeWidth={7} />
		{vertical ? (
			<g>
				{cores.map((c, i) => (
					<rect key={i} x={i * 30} y={-340} width={30} height={80} fill={c} stroke={N} strokeWidth={3} />
				))}
				<rect x={0} y={-340} width={90} height={80} fill="none" stroke={N} strokeWidth={5} />
			</g>
		) : (
			<g>
				{cores.map((c, i) => (
					<rect key={i} x={0} y={-340 + i * 26.7} width={120} height={26.7} fill={c} stroke={N} strokeWidth={2} />
				))}
				<rect x={0} y={-340} width={120} height={80} fill="none" stroke={N} strokeWidth={5} />
			</g>
		)}
	</g>
);

// torre treliçada (França), simples, sem nome
const TorreTrelica: React.FC<{x: number; chao: number; s?: number}> = ({x, chao, s = 1}) => (
	<g transform={`translate(${x} ${chao}) scale(${s})`}>
		<path d="M -100 0 L -16 -360 L 16 -360 L 100 0 Z" fill="none" stroke={N} strokeWidth={10} strokeLinejoin="round" />
		<path d="M -72 -70 L 72 -70 M -52 -160 L 52 -160 M -32 -250 L 32 -250 M -14 -330 L 14 -330" stroke={N} strokeWidth={7} />
		<path d="M -100 0 L 16 -360 M 100 0 L -16 -360" stroke={N} strokeWidth={6} opacity={0.7} />
	</g>
);

// torre com relógio redondo (Reino Unido), simples
const TorreRelogio: React.FC<{x: number; chao: number; s?: number}> = ({x, chao, s = 1}) => (
	<g transform={`translate(${x} ${chao}) scale(${s})`}>
		<rect x={-50} y={-340} width={100} height={340} fill="#D9D2C2" stroke={N} strokeWidth={8} />
		<circle cx={0} cy={-280} r={46} fill="#fff" stroke={N} strokeWidth={7} />
		<line x1={0} y1={-280} x2={0} y2={-310} stroke={N} strokeWidth={5} strokeLinecap="round" />
		<line x1={0} y1={-280} x2={20} y2={-270} stroke={N} strokeWidth={5} strokeLinecap="round" />
		<path d="M -50 -340 L 0 -400 L 50 -340 Z" fill={COR.turquesa} stroke={N} strokeWidth={7} strokeLinejoin="round" />
	</g>
);

// prédio com arcos (Espanha), simples
const PredioArco: React.FC<{x: number; chao: number; s?: number}> = ({x, chao, s = 1}) => (
	<g transform={`translate(${x} ${chao}) scale(${s})`}>
		<rect x={-110} y={-260} width={220} height={260} fill="#F4C95D" stroke={N} strokeWidth={8} />
		{[-70, -10, 50].map((dx) => (
			<path key={dx} d={`M ${dx} 0 L ${dx} -140 Q ${dx + 20} -180 ${dx + 40} -140 L ${dx + 40} 0 Z`} fill="#BFE6F2" stroke={N} strokeWidth={5} />
		))}
		<path d="M -110 -260 L 0 -320 L 110 -260 Z" fill={COR.coral} stroke={N} strokeWidth={7} strokeLinejoin="round" />
	</g>
);

// portal clássico de colunas (Alemanha), simples
const PortalColunas: React.FC<{x: number; chao: number; s?: number}> = ({x, chao, s = 1}) => (
	<g transform={`translate(${x} ${chao}) scale(${s})`}>
		<rect x={-130} y={-40} width={260} height={40} fill="#9AA3C7" stroke={N} strokeWidth={7} />
		{[-100, -40, 20, 80].map((dx) => (
			<rect key={dx} x={dx} y={-240} width={30} height={200} fill="#D9D2C2" stroke={N} strokeWidth={6} />
		))}
		<rect x={-140} y={-280} width={280} height={44} fill="#9AA3C7" stroke={N} strokeWidth={7} />
	</g>
);

// estátua simples (torcha erguida) representando os EUA, sem marca
const Estatua: React.FC<{x: number; chao: number; s?: number}> = ({x, chao, s = 1}) => (
	<g transform={`translate(${x} ${chao}) scale(${s})`}>
		<rect x={-50} y={-70} width={100} height={70} fill="#D9D2C2" stroke={N} strokeWidth={7} />
		<path d="M -36 -70 Q -40 -260 0 -300 Q 40 -260 36 -70 Z" fill={COR.turquesa} stroke={N} strokeWidth={8} strokeLinejoin="round" />
		<circle cx={0} cy={-330} r={26} fill="#F2C6A0" stroke={N} strokeWidth={6} />
		<line x1={30} y1={-300} x2={70} y2={-380} stroke={COR.turquesa} strokeWidth={14} strokeLinecap="round" />
		<path d="M 60 -392 L 70 -420 L 80 -392 Q 70 -380 60 -392 Z" fill={COR.amarelo} stroke={N} strokeWidth={5} strokeLinejoin="round" />
	</g>
);

// emblema novo (abstrato, não é a marca real): dois arcos que se cruzam, sem texto
const Emblema: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle r={70} fill="#fff" stroke={N} strokeWidth={8} />
		<path d="M -40 20 Q 0 -60 40 20 Q 0 -10 -40 20 Z" fill={COR.coral} stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -40 -20 Q 0 60 40 -20 Q 0 10 -40 -20 Z" fill={COR.amarelo} stroke={N} strokeWidth={6} strokeLinejoin="round" />
	</g>
);

export const MundoAirbus: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const {t, viewBox} = useCamera(POSES, S);
	const A = (i: number) => S[i - 1];

	// avião cruzando o oceano (cenas 34-35)
	const aviaoOceano = (() => {
		if (t < A(34)) return {x: 3450, y: 820, rot: -6};
		const p = clamp((t - A(34)) / (A(35) - A(34) + 0.3));
		return {x: 3450 + p * 560, y: 820 - Math.sin(p * Math.PI) * 60, rot: -6 + p * 4};
	})();

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={viewBox} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={12000} height={3800} fill="#CFE8F7" />
				{/* céu e nuvens */}
				{[[0, 40, 1], [800, -60, 1.1], [1700, 10, 1], [2600, -80, 1.2], [3400, 30, 1], [4200, -30, 1.1]].map(([x, y, s], i) => (
					<Nuvem key={i} x={x} y={y} s={s} />
				))}
				<Chao xa={-500} xb={4600} y={1200} />

				{/* ===== ZONA A: hangar pequeno, o gigante no céu ===== */}
				<Hangar cx={400} chao={1200} cor={COR.coral} />
				{/* você no hangar, mexendo num avião pequeno (frases 5-11) */}
				{t >= A(5) && t < A(12) && (
					<>
						<Aviaozinho x={340} y={1200} s={0.7} cor="#fff" />
						<Pessoa x={420} y={1200} s={0.85} tipo="pai" expr={t < A(6) ? "feliz" : t < A(8) ? "surpreso" : t < A(10) ? "pensativo" : "triste"} {...VOCE} bracoD={t < A(6) ? [80, -300] : undefined} />
					</>
				)}
				{/* hangar do vizinho, também pequeno (frases 8-11) */}
				{t >= A(8) && t < A(12) && (
					<Pop t={t} de={A(8)} ate={A(12)} ox={820} oy={1200}>
						<g>
							<Hangar cx={820} chao={1200} w={340} h={520} cor={COR.turquesa} />
							<Pessoa x={820} y={1200} s={0.7} tipo="mae" expr="neutro" {...RIVAL1} espelhar />
						</g>
					</Pop>
				)}
				{/* o gigante americano no céu */}
				{t < A(12) && <Gigante x={900} y={160} s={1.15} t={t} de={A(7)} />}

				{/* ===== ZONA B: mesa das quatro bandeiras (aliança e sociedade) ===== */}
				{/* você com o telefone (frases 12-13) */}
				{t >= A(12) && t < A(14) && <Pessoa x={400} y={1200} s={0.85} tipo="pai" expr="pensativo" {...VOCE} bracoD={[90, -380]} frente={<g transform="translate(96 -392)"><ellipse rx={28} ry={38} fill="#2F3E55" stroke={N} strokeWidth={5} /></g>} />}
				{/* mesa */}
				<rect x={1600 - 230} y={1165} width={460} height={34} fill="#FFF6E3" stroke={N} strokeWidth={7} />
				{/* quatro bandeiras, uma por frase (16-17) */}
				{[
					{x: 1300, cores: ["#2F3E55", "#fff", COR.coral] as [string, string, string], vertical: true},
					{x: 1370, cores: ["#1C1C1C", COR.coral, COR.amarelo] as [string, string, string], vertical: false},
					{x: 1830, cores: [COR.coral, COR.amarelo, COR.coral] as [string, string, string], vertical: false},
					{x: 1900, cores: [COR.turquesa, "#fff", COR.coral] as [string, string, string], vertical: true},
				].map((b, i) => (
					<Pop key={i} t={t} de={A(16) + 0.2 * i} ox={b.x} oy={1150}>
						<Bandeira x={b.x} y={1172} cores={b.cores} vertical={b.vertical} />
					</Pop>
				))}
				{/* dois rivais sentados à mesa (frases 16 em diante) */}
				{t >= A(16) && t < A(28) && (
					<>
						<Pessoa x={1440} y={1200} s={0.7} tipo="mae" sentada expr="neutro" {...RIVAL2} espelhar />
						<Pessoa x={1760} y={1200} s={0.7} tipo="pai" sentada expr="neutro" {...RIVAL3} />
					</>
				)}
				{/* você de pé diante da mesa (frases 14 em diante) */}
				{t >= A(14) && t < A(28) && <Pessoa x={1600} y={1250} s={0.8} tipo="pai" expr={t < A(19) ? "pensativo" : t < A(23) ? "neutro" : "feliz"} {...VOCE} bracoD={t >= A(23) && t < A(25) ? [90, -300] : undefined} />}
				{/* documento e mãos assinando (frase 23) */}
				<Pop t={t} de={A(23)} ate={A(28)} ox={1600} oy={1130}>
					<g transform="translate(1600 1130)">
						<rect x={-80} y={-30} width={160} height={70} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
						<line x1={-50} y1={-10} x2={30} y2={-10} stroke={N} strokeWidth={3} />
						<line x1={-50} y1={10} x2={30} y2={10} stroke={N} strokeWidth={3} />
					</g>
				</Pop>
				{/* quatro fábricas pequenas aparecendo em volta da mesa (frase 25) */}
				{[
					{x: 1310, cor: "#2F3E55"},
					{x: 1410, cor: COR.coral},
					{x: 1790, cor: COR.turquesa},
					{x: 1890, cor: COR.amarelo},
				].map((f, i) => (
					<Pop key={i} t={t} de={A(25) + 0.15 * i} ox={f.x} oy={1150}>
						<Casinha x={f.x} y={1150} s={1.3} cor={f.cor} />
					</Pop>
				))}
				{/* emblema novo da sociedade (frase 27) */}
				<Pop t={t} de={A(27)} ox={1600} oy={850}>
					<Emblema x={1600} y={850} s={1.1} />
				</Pop>

				{/* ===== ZONA C: torres da Europa reconquistada ===== */}
				<TorreTrelica x={2300} chao={1200} s={0.95} />
				<TorreRelogio x={2550} chao={1200} s={0.95} />
				<PredioArco x={2820} chao={1200} s={0.95} />
				<PortalColunas x={3080} chao={1200} s={0.9} />
				{/* aviões pousando em cada torre (frase 30) */}
				{[2300, 2550, 2820, 3080].map((x, i) => (
					<Pop key={i} t={t} de={A(30) + 0.18 * i} ox={x} oy={980}>
						<Aviaozinho x={x} y={980} s={0.55} cor={[COR.coral, COR.amarelo, COR.turquesa, "#fff"][i]} rot={-8} />
					</Pop>
				))}
				{/* você sobrevoando a Europa reconquistada (frases 28-32) */}
				{t >= A(28) && t < A(33) && <Aviaozinho x={2700} y={700} s={0.75} cor="#fff" rot={-4} />}

				{/* ===== FALSA CONCLUSÃO: checks + interrogação ===== */}
				{[
					{x: 1300, y: 650},
					{x: 1900, y: 600},
				].map((c, i) => (
					<Pop key={i} t={t} de={A(19) + 0.2 + 0.25 * i} ate={A(23)} ox={c.x} oy={c.y}>
						<g transform={`translate(${c.x} ${c.y})`}>
							<circle r={70} fill={COR.turquesa} stroke={N} strokeWidth={8} />
							<path d="M -32 2 L -8 28 L 36 -26" fill="none" stroke={N} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
						</g>
					</Pop>
				))}
				<Pop t={t} de={A(20)} ate={A(23) - 0.1} ox={1600} oy={300}>
					<text x={1600} y={420} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={700} fill={COR.amarelo} stroke={N} strokeWidth={18} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* ===== ZONA D: oceano até os Estados Unidos ===== */}
				<rect x={3280} y={1200} width={620} height={720} fill="#8FC9E8" stroke={N} strokeWidth={6} />
				{Array.from({length: 7}).map((_, i) => (
					<path key={i} d={`M 3280 ${1260 + i * 90} Q 3440 ${1230 + i * 90} 3600 ${1260 + i * 90} Q 3760 ${1290 + i * 90} 3900 ${1260 + i * 90}`} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
				))}
				<Aviaozinho x={aviaoOceano.x} y={aviaoOceano.y} rot={aviaoOceano.rot} s={0.85} cor="#fff" />
				<Estatua x={4150} chao={1200} s={0.95} />
				<rect x={4260} y={880} width={110} height={320} fill="#D9D2C2" stroke={N} strokeWidth={7} />
				{/* o gigante, agora em terreno próprio (frase 36) */}
				<Pop t={t} de={A(36)} ox={4150} oy={500}>
					<g transform="translate(4150 500) scale(0.5)">
						<path d="M -230 0 Q -230 -56 -148 -58 L 174 -58 Q 254 -54 274 0 Q 254 40 174 46 L -148 46 Q -230 46 -230 0 Z" fill="#9AA3C7" stroke={N} strokeWidth={8} strokeLinejoin="round" />
					</g>
				</Pop>
				{/* você chegando aos Estados Unidos (frases 35-37) */}
				{t >= A(35) && <Aviaozinho x={4050} y={950} s={0.65} cor="#fff" rot={-6} />}

				{/* ===== fechamento: hangar cercado de fábricas das quatro bandeiras ===== */}
				{t >= A(40) &&
					[
						{x: 230, cor: "#2F3E55"},
						{x: 600, cor: COR.coral},
						{x: 170, cor: COR.turquesa},
						{x: 660, cor: COR.amarelo},
					].map((f, i) => (
						<Pop key={i} t={t} de={A(40) + 0.15 * i} ox={f.x} oy={1150}>
							<Casinha x={f.x} y={1150} s={1.4} cor={f.cor} />
						</Pop>
					))}
				{t >= A(40) && (
					<>
						<Aviaozinho x={500} y={1250} s={0.5} cor={COR.amarelo} />
						<Aviaozinho x={300} y={1260} s={0.45} cor={COR.turquesa} />
					</>
				)}
				{t >= A(40) && <Pessoa x={420} y={1200} s={0.85} tipo="pai" expr="feliz" {...VOCE} bracoD={[90, -350]} bracoE={[-90, -350]} />}
			</svg>

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={90} y={520} w={900} topo="UMA EMPRESA DE" num="QUASE 70 BI" base="DE EUROS POR ANO" numFonte={120} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(11) + 0.1} ate={A(12)} oy={450}>
				<Rotulo texto="Esse é o inimigo errado" />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.1} ate={A(19)} oy={450}>
				<Rotulo texto="Essa é a aliança improvável" />
			</Sobre>
			<Sobre t={t} de={A(27) + 0.1} ate={A(28)} oy={450}>
				<Rotulo texto="Essa é a nova sociedade" />
			</Sobre>
			<Sobre t={t} de={A(32) + 0.1} ate={A(33)} oy={450}>
				<Rotulo texto="Essa é a reconquista" />
			</Sobre>
			<Sobre t={t} de={A(37) + 0.1} ate={A(38)} oy={450}>
				<Rotulo texto="Essa é a virada nos EUA" />
			</Sobre>
			<Sobre t={t} de={A(38) + 0.1} ate={A(40) - 0.05} oy={650}>
				<Cartao x={110} y={480} w={860} topo="EM 2024, FATUROU" num="QUASE 70 BI" base="DE EUROS" numFonte={120} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(41) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, lineHeight: 1.05}}>A AIRBUS</div>
				</div>
				<Estrela x={110} y={440} s={110} />
				<Estrela x={880} y={420} s={100} />
				<Estrela x={900} y={1040} s={110} />
				<Estrela x={90} y={1000} s={90} />
			</Sobre>
			<div style={{position: "absolute", inset: 0, background: N, opacity: interpolate(t, [A(38), A(38) + 0.5, A(40) - 0.1, A(40) + 0.4], [0, 0.55, 0.55, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />
			{!sem && <Marca />}
		</AbsoluteFill>
	);
};

export const PPF_AIRBUS = PPF;
