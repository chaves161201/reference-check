import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Nuvem, Chao, clamp, lerp, ease, type Pose} from "./escadaLib";

// Escada, Honda (24/12/2026): UM mundo só. Da esquerda para a direita: a loja de motos grandes (vitrine com
// modelos caros e com defeito), a garagem ao lado (motos pequenas de uso interno, o telefone pra sede), o
// painel da campanha (diversão, não velocidade), o painel do resultado (bandeira americana, medidor a 50%) e,
// por fim, o globo com países se acendendo. No fechamento a câmera volta pra loja/garagem (eco do início).
// Empresa secreta até a última frase: nenhuma palavra "Honda" em tela, só "motos" e "cinquentinhas" (categoria genérica).

const N = COR.navy;
const SW = 6;
const FPS = 30;

const CX_LOJA = 500;
const CX_GARAGEM = 1200;
const CX_CARTAZ = 1850;
const CX_RESULTADO = 2500;
const CX_MUNDO = 3150;
const CHAO = 1200;

const POSES: Pose[] = [
	[850, 1000, 0.34], [850, 1000, 0.35], [850, 1000, 0.36], [850, 1000, 0.37], // 1-4 gancho: rua inteira
	[500, 1050, 0.75], [470, 1030, 0.8], [540, 1030, 0.82], [560, 1010, 0.86], [560, 1000, 0.95], [420, 1040, 0.78], [500, 920, 0.5], // 5-11 loja
	[1140, 1040, 0.75], [1200, 1020, 0.8], [1240, 1000, 0.9], [1320, 1010, 0.85], [1100, 980, 0.78], [1100, 970, 0.82], [1200, 900, 0.5], // 12-18 garagem
	[1770, 1000, 0.7], [1850, 990, 0.75], [1850, 950, 0.62], [1890, 950, 0.65], [1850, 880, 0.5], // 19-23 cartaz
	[2175, 850, 0.4], [2175, 800, 0.36], [2175, 750, 0.33], [2175, 700, 0.3], // 24-27 falsa conclusão
	[2440, 1000, 0.5], [2500, 950, 0.46], [2500, 940, 0.48], [2540, 930, 0.44], [2500, 880, 0.38], // 28-32 resultado
	[3070, 850, 0.34], [3150, 800, 0.3], // 33-34 globo
	[850, 1000, 0.4], [1200, 1000, 0.46], // 35-36 eco e revelação
];

// ---------- pessoas (sempre as mesmas, do início ao fim) ----------
const VOCE = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#2F3E55", detalhe: "#fff"};
const CLIENTE = {pele: "#F2C6A0", cabelo: "#8A5A3C", roupa: "#C9432E", detalhe: "#fff"};

// ---------- peças locais ----------
// loja: fachada com vitrine grande
const Loja: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 280} y={chao - 360} width={560} height={360} fill="#EFE6D6" stroke={N} strokeWidth={SW + 1} />
		<rect x={cx - 304} y={chao - 396} width={608} height={44} fill="#2F3E55" stroke={N} strokeWidth={SW} />
		<rect x={cx - 230} y={chao - 300} width={460} height={240} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
	</g>
);

// garagem: galpão menor, aberto na frente
const Garagem: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 240} y={chao - 300} width={480} height={300} fill="#D9D2C2" stroke={N} strokeWidth={SW + 1} />
		<rect x={cx - 264} y={chao - 330} width={528} height={40} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<rect x={cx - 190} y={chao - 240} width={380} height={240} fill="#F3E6D0" stroke={N} strokeWidth={4} />
	</g>
);

// moto grande: rodas grandes, corpo robusto, para-brisa
const MotoGrande: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#9AA3C7"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle cx={-70} cy={0} r={46} fill="#2F3E55" stroke={N} strokeWidth={5} />
		<circle cx={70} cy={0} r={46} fill="#2F3E55" stroke={N} strokeWidth={5} />
		<circle cx={-70} cy={0} r={16} fill="#C9D4E8" stroke={N} strokeWidth={3} />
		<circle cx={70} cy={0} r={16} fill="#C9D4E8" stroke={N} strokeWidth={3} />
		<rect x={-62} y={-72} width={134} height={48} rx={14} fill={cor} stroke={N} strokeWidth={5} />
		<rect x={-34} y={-84} width={66} height={18} rx={6} fill="#2F3E55" stroke={N} strokeWidth={4} />
		<rect x={40} y={-118} width={10} height={54} rx={3} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<line x1={-70} y1={-46} x2={-70} y2={-78} stroke={N} strokeWidth={6} strokeLinecap="round" />
		<line x1={46} y1={-50} x2={46} y2={-78} stroke={N} strokeWidth={6} strokeLinecap="round" />
	</g>
);

// moto pequena (cinquentinha): rodas menores, quadro rebaixado (step-through), farol redondo
const MotoPequena: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#F4C95D"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle cx={-48} cy={0} r={28} fill="#2F3E55" stroke={N} strokeWidth={4} />
		<circle cx={48} cy={0} r={28} fill="#2F3E55" stroke={N} strokeWidth={4} />
		<circle cx={-48} cy={0} r={9} fill="#C9D4E8" stroke={N} strokeWidth={2.5} />
		<circle cx={48} cy={0} r={9} fill="#C9D4E8" stroke={N} strokeWidth={2.5} />
		<path d="M -40 -30 Q 0 -10 20 -30 L 48 -30 L 48 -42 L 26 -42 Q 0 -54 -40 -42 Z" fill={cor} stroke={N} strokeWidth={4} strokeLinejoin="round" />
		<circle cx={58} cy={-46} r={11} fill="#fff" stroke={N} strokeWidth={3.5} />
		<rect x={-16} y={-52} width={30} height={12} rx={4} fill="#2F3E55" stroke={N} strokeWidth={3} />
	</g>
);

// gota de óleo caindo
const Gota: React.FC<{x: number; y: number}> = ({x, y}) => (
	<path transform={`translate(${x} ${y})`} d="M 0 -16 Q 11 4 0 14 Q -11 4 0 -16 Z" fill="#6B5B3A" stroke={N} strokeWidth={3} />
);

// telefone antigo com fio enrolado
const Telefone: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-30} y={-14} width={60} height={28} rx={6} fill="#2F3E55" stroke={N} strokeWidth={4} />
		<rect x={-40} y={-30} width={80} height={16} rx={8} fill="#2F3E55" stroke={N} strokeWidth={4} />
		<path d="M -40 -22 Q -55 -10 -40 2 Q -25 14 -40 26" fill="none" stroke={N} strokeWidth={4} />
	</g>
);

// painel/cartaz de campanha: moldura com a pintura de alguém se divertindo numa moto pequena
const Cartaz: React.FC<{cx: number; chao: number; opacidade: number}> = ({cx, chao, opacidade}) => (
	<g opacity={opacidade}>
		<rect x={cx - 230} y={chao - 560} width={460} height={340} rx={10} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
		<line x1={cx - 200} y1={chao - 220} x2={cx - 200} y2={chao} stroke="#8A5A3C" strokeWidth={14} />
		<line x1={cx + 200} y1={chao - 220} x2={cx + 200} y2={chao} stroke="#8A5A3C" strokeWidth={14} />
		<rect x={cx - 190} y={chao - 520} width={380} height={250} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

// bandeira americana estilizada (listras + estrelas), fundo do medidor
const Bandeira: React.FC<{cx: number; cy: number; w: number; h: number}> = ({cx, cy, w, h}) => (
	<g>
		<rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill="#fff" stroke={N} strokeWidth={SW} />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<rect key={i} x={cx - w / 2} y={cy - h / 2 + (i * h) / 6} width={w} height={h / 12} fill="#C9432E" />
		))}
		<rect x={cx - w / 2} y={cy - h / 2} width={w * 0.42} height={h * 0.45} fill="#2F3E55" />
		{[0, 1, 2, 3, 4, 5].map((i) => (
			<circle key={i} cx={cx - w / 2 + 20 + (i % 3) * 26} cy={cy - h / 2 + 18 + Math.floor(i / 3) * 24} r={5} fill="#fff" />
		))}
	</g>
);

// globo estilizado: meridianos + pinos marcando países, nunca um blob liso
const Globo: React.FC<{cx: number; cy: number; r: number; acender: number}> = ({cx, cy, r, acender}) => {
	const pinos = [
		[-0.6, -0.3], [-0.2, -0.55], [0.3, -0.4], [0.62, -0.1], [0.1, 0.1], [-0.45, 0.25], [0.5, 0.42], [-0.1, 0.55], [0.3, 0.6], [-0.65, 0.15],
	];
	return (
		<g>
			<circle cx={cx} cy={cy} r={r} fill="#BFE6F2" stroke={N} strokeWidth={SW + 1} />
			{[-0.6, -0.3, 0, 0.3, 0.6].map((k) => (
				<ellipse key={k} cx={cx} cy={cy} rx={r * Math.sqrt(1 - k * k)} ry={r} fill="none" stroke={N} strokeWidth={2.5} opacity={0.55} />
			))}
			{[-0.6, -0.3, 0, 0.3, 0.6].map((k) => (
				<line key={`h${k}`} x1={cx - r} y1={cy + r * k} x2={cx + r} y2={cy + r * k} stroke={N} strokeWidth={2.5} opacity={0.4} />
			))}
			{pinos.map(([dx, dy], i) => {
				const px = cx + dx * r * 1.05;
				const py = cy + dy * r * 1.05;
				const on = i < acender;
				return (
					<g key={i} opacity={on ? 1 : 0.25}>
						<circle cx={px} cy={py} r={9} fill={on ? COR.coral : "#fff"} stroke={N} strokeWidth={3} />
					</g>
				);
			})}
		</g>
	);
};

export const MundoHonda: React.FC<{inicios: number[]}> = ({inicios: S}) => {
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

	const naLoja = t >= A(5) && t < A(12);
	const noResultado = t >= A(28) && t < A(33);
	const noEco = t >= A(35);

	const acenderPinos = t < A(33) ? 0 : t < A(33) + 0.4 ? 3 : t < A(34) ? 6 : t < A(34) + 0.5 ? 9 : 10;
	const medidor = t < A(28) ? 0 : t < A(29) ? lerp(0, 0.5, ease(clamp((t - A(28)) / 0.8))) : 0.5;

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={11000} height={3800} fill="#CFE8F7" />
				<Nuvem x={-100} y={-200} s={1.2} />
				<Nuvem x={900} y={-320} s={1} />
				<Nuvem x={1800} y={-900} s={1.1} />
				<Nuvem x={2700} y={-700} s={1} />
				<Nuvem x={3300} y={-1050} s={1.15} />
				<Chao />

				{/* loja de motos grandes, à esquerda */}
				<Loja cx={CX_LOJA} chao={CHAO} />
				<MotoGrande x={CX_LOJA - 170} y={CHAO} s={1.05} cor="#9AA3C7" />
				<MotoGrande x={CX_LOJA + 170} y={CHAO} s={1.05} cor="#C9432E" />
				{/* preço "CARO" na moto (cena 8) */}
				<Pop t={t} de={A(8)} ate={A(9) + 0.2} ox={CX_LOJA + 170} oy={CHAO - 210}>
					<g transform={`translate(${CX_LOJA + 170} ${CHAO - 210}) rotate(-6)`}>
						<rect x={-80} y={-32} width={160} height={58} rx={8} fill={COR.amarelo} stroke={N} strokeWidth={5} />
						<text y={6} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={38} fill={N}>
							CARO
						</text>
					</g>
				</Pop>
				{/* óleo vazando (cena 9) */}
				{t >= A(9) && t < A(10) && (
					<g>
						<Gota x={CX_LOJA - 170 + 36} y={CHAO - 40 + (((t - A(9)) * 2.4) % 1) * 40} />
						<Gota x={CX_LOJA - 170 - 30} y={CHAO - 40 + ((((t - A(9)) + 0.4) * 2.4) % 1) * 40} />
						<ellipse cx={CX_LOJA - 170} cy={CHAO + 12} rx={46} ry={10} fill="#6B5B3A" opacity={0.6} />
					</g>
				)}
				{/* você: triste indo embora (cena 10) e voltando a cada dia */}
				{naLoja && (
					<Pessoa
						x={t < A(10) ? CX_LOJA + 10 : lerp(CX_LOJA + 10, CX_LOJA - 380, ease(clamp((t - A(10)) / 1.2)))}
						y={CHAO}
						s={0.85}
						tipo="pai"
						expr={t < A(8) ? "neutro" : t < A(10) ? "triste" : "triste"}
						{...VOCE}
						espelhar
					/>
				)}

				{/* garagem com motos pequenas, ao lado */}
				<Garagem cx={CX_GARAGEM} chao={CHAO} />
				<Pop t={t} de={A(12)} ox={CX_GARAGEM - 90} oy={CHAO - 20}>
					<MotoPequena x={CX_GARAGEM - 90} y={CHAO - 20} s={1.0} cor="#F4C95D" />
				</Pop>
				<Pop t={t} de={A(12) + 0.2} ox={CX_GARAGEM + 40} oy={CHAO - 20}>
					<MotoPequena x={CX_GARAGEM + 40} y={CHAO - 20} s={1.0} cor="#7FD1C7" />
				</Pop>
				{/* etiqueta "uso interno" (cena 14) */}
				<Pop t={t} de={A(14) + 0.2} ate={A(15)} ox={CX_GARAGEM - 25} oy={CHAO - 260}>
					<g transform={`translate(${CX_GARAGEM - 25} ${CHAO - 280})`}>
						<rect x={-115} y={-34} width={230} height={56} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
						<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill={N} letterSpacing={2}>
							USO INTERNO
						</text>
					</g>
				</Pop>
				{/* cliente curioso (cena 15) */}
				{t >= A(15) && t < A(19) && (
					<Pop t={t} de={A(15)} ox={CX_GARAGEM + 190} oy={CHAO}>
						<Pessoa x={CX_GARAGEM + 190} y={CHAO} s={0.75} tipo="mae" expr="surpreso" {...CLIENTE} bracoD={[-70, -300]} />
					</Pop>
				)}
				{/* você no telefone com a sede (cenas 16-17) */}
				{t >= A(16) && t < A(19) && (
					<Pessoa x={CX_GARAGEM - 170} y={CHAO} s={0.85} tipo="pai" expr={t < A(17) ? "pensativo" : "feliz"} {...VOCE} bracoD={[70, -400]} frente={<Telefone x={70} y={-410} s={0.9} />} />
				)}
				{/* tags da fala "consegui pedidos / cinquentinhas" (cena 17) */}
				<Pop t={t} de={A(17) + 0.1} ate={A(18)} ox={CX_GARAGEM - 170} oy={CHAO - 540}>
					<g transform={`translate(${CX_GARAGEM - 170} ${CHAO - 560})`}>
						<rect x={-108} y={-34} width={216} height={56} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={5} />
						<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill={N}>
							25 PEDIDOS
						</text>
					</g>
				</Pop>
				<Pop t={t} de={A(17) + 0.4} ate={A(18)} ox={CX_GARAGEM - 170} oy={CHAO - 450}>
					<g transform={`translate(${CX_GARAGEM - 170} ${CHAO - 470}) rotate(4)`}>
						<rect x={-130} y={-30} width={260} height={50} rx={10} fill="#fff" stroke={N} strokeWidth={5} />
						<text y={7} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={28} fill={N} letterSpacing={1}>
							CINQUENTINHAS
						</text>
					</g>
				</Pop>

				{/* painel/cartaz da campanha, mais à frente */}
				<Cartaz cx={CX_CARTAZ} chao={CHAO} opacidade={t < A(19) ? 0.3 : 1} />
				{/* X no catálogo grande, check na moto pequena (cena 20) */}
				<Pop t={t} de={A(20)} ate={A(21)} ox={CX_CARTAZ - 60} oy={CHAO - 390}>
					<g transform={`translate(${CX_CARTAZ - 60} ${CHAO - 390})`}>
						<line x1={-34} y1={-34} x2={34} y2={34} stroke={COR.coral} strokeWidth={14} strokeLinecap="round" />
						<line x1={34} y1={-34} x2={-34} y2={34} stroke={COR.coral} strokeWidth={14} strokeLinecap="round" />
					</g>
				</Pop>
				{/* pintura: moto pequena + pessoa feliz no painel (cena 21) */}
				<Pop t={t} de={A(21) + 0.1} ox={CX_CARTAZ} oy={CHAO - 390}>
					<g>
						<MotoPequena x={CX_CARTAZ - 50} y={CHAO - 360} s={0.8} cor={COR.amarelo} />
						<Pessoa x={CX_CARTAZ - 50} y={CHAO - 400} s={0.55} tipo="pai" expr="feliz" {...VOCE} roupa="#C9432E" sentada />
					</g>
				</Pop>
				{/* mais gente se divertindo no painel (cena 22) */}
				{[0, 1].map((i) => (
					<Pop key={i} t={t} de={A(22) + 0.2 * i} ox={CX_CARTAZ + 90 + i * 70} oy={CHAO - 400}>
						<Pessoa x={CX_CARTAZ + 90 + i * 70} y={CHAO - 400} s={0.4} tipo={i ? "mae" : "pai"} expr="feliz" {...(i ? CLIENTE : VOCE)} sentada />
					</Pop>
				))}

				{/* interrogação gigante da falsa conclusão (cenas 24-27) */}
				<Pop t={t} de={A(26) - 0.2} ate={A(28) - 0.1} ox={2175} oy={400}>
					<text x={2175} y={540} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={640} fill={COR.amarelo} stroke={N} strokeWidth={18} paintOrder="stroke">
						?
					</text>
				</Pop>
				{/* checks: a cinquentinha já vende (cena 24) */}
				{[0, 1].map((i) => (
					<Pop key={i} t={t} de={A(24) + 0.15 * i} ate={A(25)} ox={2080 + i * 190} oy={900}>
						<g transform={`translate(${2080 + i * 190} ${900})`}>
							<circle r={70} fill="#7FD1C7" stroke={N} strokeWidth={8} />
							<path d="M -32 2 L -8 28 L 36 -26" fill="none" stroke={N} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
						</g>
					</Pop>
				))}

				{/* painel-resultado: bandeira americana + medidor a 50% */}
				<Bandeira cx={CX_RESULTADO} cy={CHAO - 420} w={420} h={300} />
				<rect x={CX_RESULTADO - 210} y={CHAO - 170} width={420} height={70} fill="#fff" stroke={N} strokeWidth={SW} />
				<rect x={CX_RESULTADO - 210} y={CHAO - 170} width={420 * medidor} height={70} fill={COR.coral} />
				{noResultado && (
					<text x={CX_RESULTADO} y={CHAO - 120} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={44} fill={N}>
						{Math.round(medidor * 100)}%
					</text>
				)}
				{[0, 1, 2, 3, 4].map((i) => (
					<Pop key={i} t={t} de={A(30) + 0.1 * i} ox={CX_RESULTADO - 160 + i * 80} oy={CHAO - 220}>
						<MotoPequena x={CX_RESULTADO - 160 + i * 80} y={CHAO - 220} s={0.42} cor={i % 2 ? "#F4C95D" : "#7FD1C7"} />
					</Pop>
				))}
				{/* troféu (cena 31) */}
				<Pop t={t} de={A(31)} ox={CX_RESULTADO} oy={CHAO - 560}>
					<g transform={`translate(${CX_RESULTADO} ${CHAO - 560})`}>
						<path d="M -50 -40 Q -50 20 0 20 Q 50 20 50 -40 Z" fill={COR.amarelo} stroke={N} strokeWidth={6} strokeLinejoin="round" />
						<rect x={-18} y={20} width={36} height={26} fill={COR.amarelo} stroke={N} strokeWidth={5} />
						<rect x={-40} y={46} width={80} height={16} rx={4} fill={COR.amarelo} stroke={N} strokeWidth={5} />
					</g>
				</Pop>
				{noResultado && <Pessoa x={CX_RESULTADO + 240} y={CHAO} s={0.8} tipo="pai" expr="feliz" {...VOCE} />}

				{/* globo, por fim */}
				{t >= A(31) && <Globo cx={CX_MUNDO} cy={CHAO - 420} r={340} acender={acenderPinos} />}

				{/* eco do início: volta pra loja/garagem com motos pequenas em destaque, você feliz */}
				{noEco && (
					<>
						<MotoPequena x={CX_GARAGEM - 90} y={CHAO - 20} s={1.0} cor="#F4C95D" />
						<MotoPequena x={CX_GARAGEM + 40} y={CHAO - 20} s={1.0} cor="#7FD1C7" />
						<Pessoa x={CX_GARAGEM + 200} y={CHAO} s={0.85} tipo="pai" expr="feliz" {...VOCE} />
					</>
				)}
			</svg>

			{/* véu escuro para o número final e véu amarelo da revelação */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: N,
					opacity: interpolate(t, [A(33), A(33) + 0.5, A(34) + 0.6, A(35) - 0.1], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: COR.amarelo,
					opacity: interpolate(t, [A(36), A(36) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA COM" num="500+ MI" base="DE MOTOS FABRICADAS" numFonte={128} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(5) + 0.3} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="Estados Unidos, 1959" cor={COR.amarelo} rot={-3} fonte={48} />
			</Sobre>
			<Sobre t={t} de={A(11) + 0.1} ate={A(12)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o produto que ninguém queria" cor={COR.amarelo} rot={-3} fonte={34} />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.1} ate={A(19)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a moto que não podia vender" cor={COR.amarelo} rot={-3} fonte={34} />
			</Sobre>
			<Sobre t={t} de={A(23) + 0.2} ate={A(24)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a aposta que ninguém esperava" cor={COR.amarelo} rot={-3} fonte={32} />
			</Sobre>
			<Sobre t={t} de={A(32) + 0.1} ate={A(33)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a moto mais vendida do mundo" cor={COR.amarelo} rot={-3} fonte={32} />
			</Sobre>
			<Sobre t={t} de={A(33) + 0.2} ate={A(35) - 0.05} oy={650}>
				<Cartao x={130} y={480} w={820} topo="HOJE, A MARCA JÁ FABRICOU" num="500+ MI" base="DE MOTOS NO MUNDO" numFonte={120} baseFonte={36} />
			</Sobre>
			<Sobre t={t} de={A(35) + 0.3} ate={A(36)} oy={450}>
				<Etq x={70} y={430} texto="um produto proibido de vender" cor="#fff" rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, lineHeight: 1.05}}>A HONDA</div>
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
