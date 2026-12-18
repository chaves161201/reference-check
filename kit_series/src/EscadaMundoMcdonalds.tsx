import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Rotulo, Nuvem, Casinha, Chao, clamp, lerp, ease, type Pose} from "./escadaLib";

// Escada, McDonald's (18/12/2026): UM mundo só (lanchonete na Califórnia, mesa do contrato/ideia, pista e avião,
// mapa dos EUA, franquias que se multiplicam) e uma câmera que anda. Cada frase = um movimento de câmera ou um
// objeto novo no MESMO cenário. Empresa secreta até a última frase: nenhum arco dourado, nenhum nome.

const N = COR.navy;
const SW = 6;
const FPS = 30;

const POSES: Pose[] = [
	[500, 760, 0.55], [500, 760, 0.56], [500, 760, 0.57], [500, 760, 0.58], // 1-4 gancho
	[100, 1000, 0.85], // 5 viaja vendendo
	[500, 900, 0.8], // 6 apaixona pela lanchonete
	[780, 880, 0.72], // 7 convence os donos
	[900, 860, 0.8], // 8 contrato cruel
	[900, 820, 0.88], // 9 quase tudo fica com quem abre
	[900, 820, 0.88], // 10 1960, 80 lojas
	[900, 800, 0.92], // 11 75 milhões de dólares
	[900, 800, 0.85], // 12 rótulo: contrato que quase te quebra
	[940, 850, 0.8], // 13 sócio aparece
	[940, 850, 0.8], // 14 esquecer a venda
	[1060, 850, 0.78], // 15 alugar terrenos bons
	[1060, 850, 0.8], // 16 sublocar com ágio
	[1060, 850, 0.82], // 17 até cinco vezes o aluguel
	[1000, 830, 0.75], // 18 rótulo: ideia que vira o jogo
	[1950, 1000, 0.68], // 19 sobe no avião
	[2250, 700, 0.5], // 20 sobrevoa o país
	[2600, 480, 0.42], // 21 perto de escolas, igrejas e bairros
	[3000, 440, 0.42], // 22 funda uma empresa
	[2800, 470, 0.46], // 23 rótulo: localização que você escolhe sozinho
	[2200, 640, 0.34], // 24 pronto, agora você tem tudo
	[2200, 600, 0.34], // 25 até que surge a dúvida
	[2200, 540, 0.32], // 26 e se o franqueado recusar pagar mais?
	[1050, 850, 0.9], // 27 ele paga, porque o ponto vale isso
	[900, 850, 0.85], // 28 virar sinônimo de ponto bom
	[700, 950, 0.62], // 29 franquias se multiplicam
	[700, 950, 0.58], // 30 você vira dono de terrenos também
	[700, 900, 0.55], // 31 rótulo: franquia que virou imobiliária
	[700, 700, 0.42], // 32 em 2025, as lojas do mundo todo
	[700, 700, 0.42], // 33 venderam 139 bilhões de dólares
	[700, 850, 0.5], // 34 tudo nasceu de um contrato
	[500, 800, 0.62], // 35 revelação
];

// ---------- pessoas ----------
const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#2F3E55", detalhe: "#C9D4E8"};
const DONO1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#C46A4A", detalhe: "#fff"};
const DONO2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"};
const SOCIO = {pele: "#F2C6A0", cabelo: "#5A4A38", roupa: "#355E4A", detalhe: COR.amarelo};
const FRANQ = {pele: "#E0B088", cabelo: "#3A2A20", roupa: "#9BD0F0", detalhe: "#fff"};

// ---------- peças locais ----------
const Mala: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-30} y={-22} width={60} height={44} rx={6} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<rect x={-14} y={-32} width={28} height={14} rx={4} fill="#8A5A3C" stroke={N} strokeWidth={5} />
	</g>
);

const Moeda: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle r={22} fill={COR.amarelo} stroke={N} strokeWidth={5} />
		<text y={9} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={28} fill={N}>
			$
		</text>
	</g>
);

const Mesa: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<rect x={x - 130} y={y - 14} width={260} height={24} rx={6} fill="#B9824F" stroke={N} strokeWidth={5} />
		<rect x={x - 100} y={y + 10} width={26} height={70} fill="#8A5A3C" stroke={N} strokeWidth={4} />
		<rect x={x + 74} y={y + 10} width={26} height={70} fill="#8A5A3C" stroke={N} strokeWidth={4} />
	</g>
);

const Aviao: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -170 0 Q -170 -42 -110 -44 L 130 -44 Q 190 -40 205 0 Q 190 30 130 34 L -110 34 Q -170 34 -170 0 Z" fill="#fff" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -150 -40 L -190 -120 L -130 -120 L -80 -40 Z" fill={COR.coral} stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -20 -10 L 40 -10 L -30 80 L -70 80 Z" fill="#C9D4E8" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<circle key={i} cx={-70 + i * 36} cy={-14} r={9} fill="#BFE6F2" stroke={N} strokeWidth={3} />
		))}
	</g>
);

const Lanchonete: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 170} y={chao - 300} width={340} height={300} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
		<path d={`M ${cx - 190} ${chao - 300} L ${cx + 190} ${chao - 300} L ${cx + 190} ${chao - 230} L ${cx - 190} ${chao - 230} Z`} fill={COR.coral} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<rect key={i} x={cx - 190 + i * 64} y={chao - 300} width={32} height={70} fill="#fff" opacity={0.85} />
		))}
		<rect x={cx - 48} y={chao - 150} width={96} height={150} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<rect x={cx - 150} y={chao - 200} width={80} height={90} fill="#BFE6F2" stroke={N} strokeWidth={5} />
		<rect x={cx + 70} y={chao - 200} width={80} height={90} fill="#BFE6F2" stroke={N} strokeWidth={5} />
		<rect x={cx - 130} y={chao - 222} width={260} height={44} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
		<text x={cx} y={chao - 191} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={24} fill={N} letterSpacing={1}>
			LANCHONETE
		</text>
	</g>
);

const LanchoneteClone: React.FC<{cx: number; chao: number; cor: string}> = ({cx, chao, cor}) => (
	<g>
		<rect x={cx - 95} y={chao - 190} width={190} height={190} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
		<path d={`M ${cx - 108} ${chao - 190} L ${cx + 108} ${chao - 190} L ${cx + 108} ${chao - 150} L ${cx - 108} ${chao - 150} Z`} fill={cor} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<rect x={cx - 24} y={chao - 95} width={48} height={95} fill="#8A5A3C" stroke={N} strokeWidth={4} />
		<rect x={cx - 80} y={chao - 128} width={44} height={50} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + 36} y={chao - 128} width={44} height={50} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

// silhueta simplificada dos EUA continentais (caixa 0..100 x 0..60)
const US = "M 4 20 L 10 10 L 26 6 L 40 4 L 46 10 L 58 6 L 70 8 L 82 4 L 94 10 L 98 18 L 92 24 L 96 30 L 88 34 L 90 42 L 78 46 L 66 44 L 58 52 L 46 50 L 40 56 L 30 50 L 18 48 L 10 40 L 14 32 L 6 28 Z";
const PINOS: [number, number][] = [
	[24, 24],
	[48, 20],
	[70, 30],
	[36, 40],
];
const MAPA_X = 2850;
const MAPA_Y = 150;
const MK = 9.2;
const mp = (px: number, py: number): [number, number] => [MAPA_X + px * MK, MAPA_Y + py * MK];

export const MundoMcdonalds: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const frame = useCurrentFrame();
	const t = frame / FPS;
	const A = (i: number) => S[i - 1];
	const cenaDe = (tt: number) => {
		let i = 0;
		while (i < POSES.length - 1 && tt >= S[i + 1]) i++;
		return i;
	};

	const ci = cenaDe(t);
	const cur = POSES[ci];
	const prev = POSES[Math.max(0, ci - 1)];
	const k = ci === 0 ? 1 : ease(clamp((t - S[ci]) / 0.8));
	const prog = clamp((t - S[ci]) / Math.max(0.5, S[ci + 1] - S[ci]));
	const fx = lerp(prev[0], cur[0], k);
	const fy = lerp(prev[1], cur[1], k);
	const z = Math.exp(lerp(Math.log(prev[2]), Math.log(cur[2]), k)) * (1 + 0.03 * prog);
	const vw = W / z;
	const vh = H / z;
	const vx = fx - 540 / z;
	const vy = fy - 760 / z;

	const aviaoPos = (() => {
		if (t < A(20)) return {x: 2300, y: 1150, rot: 0};
		const p = ease(clamp((t - A(20)) / 2.2));
		return {x: lerp(2300, 2850, p), y: lerp(1150, 420, p) - Math.sin(p * Math.PI) * 60, rot: lerp(0, -20, Math.min(1, p * 2))};
	})();

	const franqueado = t >= A(27) && t < A(29);

	// você: um só personagem, de pé diante da lanchonete e depois sentado à mesa (cenas 6 a 18)
	const voceMesa = (() => {
		if (t < A(6) || t >= A(19)) return null;
		const x = t < A(8) ? 300 : 740;
		const expr = t < A(8) ? (t < A(7) ? "sonhando" : "feliz") : t < A(9) ? "pensativo" : t < A(13) ? "triste" : "surpreso";
		return {x, expr: expr as "sonhando" | "feliz" | "pensativo" | "triste" | "surpreso"};
	})();

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={10000} height={3800} fill="#CFE8F7" />
				<Nuvem x={-200} y={-160} s={1.3} />
				<Nuvem x={600} y={-220} s={1} />
				<Nuvem x={1700} y={-900} s={1.1} />
				<Nuvem x={2600} y={-1000} s={1} />
				<Chao />

				<Lanchonete cx={500} chao={1200} />

				{/* você caminha vendendo (cena 5) */}
				{t >= A(5) && t < A(6) && (() => {
					const x = lerp(-150, 230, ease(clamp((t - A(5)) / 1.2)));
					return <Pessoa x={x} y={1200} s={0.85} tipo="pai" expr="neutro" {...VOCE} bracoD={[70, -230]} frente={<Mala x={70} y={-230} />} />;
				})()}

				{/* você: diante da lanchonete, apaixonado, depois sentado à mesa (cena 6 a 18, um personagem só) */}
				{voceMesa && <Pessoa x={voceMesa.x} y={1200} s={0.8} tipo="pai" expr={voceMesa.expr} {...VOCE} />}

				{/* donos da lanchonete (cena 7 a 12) */}
				{t >= A(7) && t < A(13) && (
					<>
						<Pop t={t} de={A(7)} ox={1020} oy={1200}>
							<Pessoa x={1020} y={1200} s={0.78} tipo="pai" expr={t < A(9) ? "neutro" : "bravo"} {...DONO1} />
						</Pop>
						<Pop t={t} de={A(7) + 0.2} ox={1150} oy={1200}>
							<Pessoa x={1150} y={1200} s={0.78} tipo="mae" expr={t < A(9) ? "neutro" : "bravo"} {...DONO2} />
						</Pop>
					</>
				)}

				{/* mesa do contrato / ideia (cenas 8 a 18, some antes das franquias) */}
				{t < A(19) && <Mesa x={890} y={1200} />}

				{/* papel do contrato, com a fatia de 98% marcada (cenas 8-12) */}
				<Pop t={t} de={A(8)} ate={A(13)} ox={890} oy={1150}>
					<g transform="translate(890 1150)">
						<rect x={-80} y={-110} width={160} height={110} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
						<rect x={-62} y={-92} width={124} height={26} rx={4} fill={COR.coral} />
						<text y={-74} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={22} fill="#fff">
							98%
						</text>
						<rect x={-62} y={-58} width={124} height={14} rx={3} fill={N} opacity={0.18} />
						<rect x={-62} y={-36} width={16} height={14} rx={3} fill={COR.turquesa} />
						<text x={6} y={-25} fontFamily={FONTE} fontWeight={700} fontSize={16} fill={N}>
							pra você
						</text>
					</g>
				</Pop>

				{/* sócio aparece na mesa (cena 13 em diante, no lugar dos donos) */}
				{t >= A(13) && t < A(19) && (
					<Pop t={t} de={A(13)} ox={1040} oy={1200}>
						<Pessoa x={1040} y={1200} s={0.78} tipo="pai" expr="feliz" {...SOCIO} oculos />
					</Pop>
				)}

				{/* planta de terrenos na mesa, com o ágio marcado (cenas 15-18) */}
				<Pop t={t} de={A(15)} ate={A(19)} ox={890} oy={1150}>
					<g transform="translate(890 1150)">
						<rect x={-90} y={-120} width={180} height={120} rx={6} fill="#EFE6D6" stroke={N} strokeWidth={5} />
						{[0, 1].map((r) =>
							[0, 1].map((c) => <rect key={`${r}${c}`} x={-70 + c * 90} y={-100 + r * 50} width={70} height={40} fill="#7FD1C7" stroke={N} strokeWidth={3} />)
						)}
					</g>
				</Pop>
				<Pop t={t} de={A(17)} ate={A(19)} ox={890} oy={1150}>
					<g transform="translate(850 1046) rotate(-5)">
						<rect x={-60} y={-24} width={120} height={40} rx={6} fill={COR.amarelo} stroke={N} strokeWidth={5} />
						<text y={6} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={22} fill={N}>
							x5
						</text>
					</g>
				</Pop>

				{/* pista e avião */}
				<rect x={2050} y={1180} width={500} height={40} fill="#8C93A8" stroke={N} strokeWidth={5} />
				<Aviao x={aviaoPos.x} y={aviaoPos.y} rot={aviaoPos.rot} s={0.6} />
				{t >= A(19) && t < A(20) && <Pessoa x={2150} y={1200} s={0.75} tipo="pai" expr="feliz" {...VOCE} />}

				{/* mapa dos EUA com pinos (cenas 20 em diante) */}
				<Pop t={t} de={A(20) + 0.3} ox={MAPA_X + 50 * MK} oy={MAPA_Y + 300}>
					<g>
						<rect x={MAPA_X - 60} y={MAPA_Y - 60} width={100 * MK + 120} height={60 * MK + 120} rx={36} fill="#fff" opacity={0.6} stroke={N} strokeWidth={6} />
						<path d={US} transform={`translate(${MAPA_X} ${MAPA_Y}) scale(${MK})`} fill="#9BD0F0" stroke={N} strokeWidth={0.8} strokeLinejoin="round" />
						{PINOS.map(([px, py], j) => {
							const [cx, cy] = mp(px, py);
							const acesa = t >= A(21) + 0.3 * j;
							return (
								<g key={j} opacity={acesa ? 1 : 0.15}>
									<circle cx={cx} cy={cy} r={16} fill={COR.amarelo} stroke={N} strokeWidth={4} />
									{acesa && <Casinha x={cx} y={cy - 4} s={0.9} />}
								</g>
							);
						})}
					</g>
				</Pop>
				{/* selo "empresa fundada" (cena 22) */}
				<Pop t={t} de={A(22) + 0.2} ate={A(24)} ox={3000} oy={620}>
					<g transform="translate(3000 600)">
						<path d="M 0 0 Q -70 -80 -70 -120 Q -70 -190 0 -190 Q 70 -190 70 -120 Q 70 -80 0 0 Z" fill={COR.turquesa} stroke={N} strokeWidth={7} strokeLinejoin="round" />
						<circle cx={0} cy={-122} r={26} fill="#fff" stroke={N} strokeWidth={6} />
					</g>
				</Pop>

				{/* checks da falsa conclusão (cena 24) */}
				{[
					{x: 1600, y: 1000},
					{x: 3000, y: 350},
				].map((c, i) => (
					<Pop key={i} t={t} de={A(24) + 0.2 + 0.25 * i} ate={A(26) - 0.1} ox={c.x} oy={c.y}>
						<g transform={`translate(${c.x} ${c.y})`}>
							<circle r={100} fill="#7FD1C7" stroke={N} strokeWidth={9} />
							<path d="M -46 4 L -10 40 L 52 -36" fill="none" stroke={N} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
						</g>
					</Pop>
				))}
				{/* interrogação gigante (cena 26) */}
				<Pop t={t} de={A(26)} ate={A(27) - 0.05} ox={2200} oy={470}>
					<text x={2200} y={610} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={700} fill={COR.amarelo} stroke={N} strokeWidth={18} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* franqueado paga (cenas 27-28) */}
				{franqueado && (
					<Pop t={t} de={A(27)} ox={1150} oy={1200}>
						<Pessoa x={1150} y={1200} s={0.75} tipo="pai" expr="feliz" {...FRANQ} bracoD={[40, -260]} frente={<Moeda x={40} y={-260} s={1.2} />} />
					</Pop>
				)}

				{/* franquias se multiplicando (cenas 29-30) */}
				{[
					{x: 200, c: "#7FD1C7"},
					{x: 870, c: "#C9A6F4"},
					{x: 1130, c: "#F4C95D"},
					{x: 1400, c: "#F4A6B8"},
				].map((l, i) => (
					<Pop key={i} t={t} de={A(29) + 0.15 * i} ox={l.x} oy={1200}>
						<LanchoneteClone cx={l.x} chao={1200} cor={l.c} />
					</Pop>
				))}

				{/* você, orgulhoso, de volta diante da lanchonete original (cenas 29 em diante) */}
				{t >= A(29) && <Pessoa x={400} y={1200} s={0.85} tipo="pai" expr="feliz" {...VOCE} />}
			</svg>

			{/* véu escuro para o número final (cenas 32-33) e véu amarelo da revelação (35) */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: N,
					opacity: interpolate(t, [A(32), A(32) + 0.5, A(34) - 0.1, A(34) + 0.4], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: COR.amarelo,
					opacity: interpolate(t, [A(35), A(35) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA DE" num="QUASE 140 BI" base="DE DÓLARES POR ANO" numFonte={130} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(6) + 0.1} ate={A(8)} oy={450}>
				<Etq x={70} y={430} texto="Califórnia, anos 1950" cor={COR.amarelo} rot={-3} fonte={48} />
			</Sobre>
			<Sobre t={t} de={A(12) + 0.1} ate={A(13)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o contrato que quase te quebra" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.1} ate={A(19)} oy={450}>
				<Rotulo texto="Essa é a ideia que vira o jogo" />
			</Sobre>
			<Sobre t={t} de={A(23) + 0.1} ate={A(24)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a localização que você escolhe" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(31) + 0.1} ate={A(32)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a franquia que virou imobiliária" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(32) + 0.2} ate={A(34) - 0.05} oy={650}>
				<Cartao x={110} y={480} w={860} topo="EM 2025, O SISTEMA VENDEU" num="139 BI" base="DE DÓLARES NO MUNDO" numFonte={150} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(34) + 0.2} ate={A(35)} oy={450}>
				<Etq x={70} y={430} texto="um contrato que quase quebrou tudo" cor="#fff" rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(35) + 0.1} oy={780}>
				<div
					style={{
						position: "absolute",
						left: 90,
						top: 560,
						width: 900,
						padding: "36px 20px",
						background: "#fff",
						border: `10px solid ${N}`,
						borderRadius: 24,
						textAlign: "center",
						transform: "rotate(-2deg)",
					}}
				>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 118, color: COR.coral, lineHeight: 1.05}}>O McDONALD'S</div>
				</div>
				<Estrela x={110} y={440} s={110} />
				<Estrela x={880} y={420} s={100} />
				<Estrela x={900} y={1040} s={110} />
				<Estrela x={90} y={1000} s={90} />
			</Sobre>
			{!sem && <Marca />}
		</AbsoluteFill>
	);
};
