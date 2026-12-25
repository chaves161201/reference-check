import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Nuvem, Chao, clamp, lerp, ease, type Pose} from "./escadaLib";

// Escada, Lamborghini (25/12/2026): UM mundo só. Da esquerda para a direita: a fazenda com o trator (origem),
// o escritório da rival onde você é ignorado, a garagem da vingança (construção do carro novo), o salão de
// lançamento (comparação com a rival), a linha que cresce (novos modelos) e o globo final. No fechamento a
// câmera volta pra fazenda (eco do início). Empresa e rival secretas até a última frase: nenhuma palavra
// "Lamborghini" nem "Ferrari" em tela, só "carro esportivo de luxo", "a rival", "o seu"/"o dele".

const N = COR.navy;
const SW = 6;
const FPS = 30;

const CX_FAZENDA = 500;
const CX_RIVAL = 1150;
const CX_OFICINA = 1800;
const CX_LANCAMENTO = 2450;
const CX_LINHA = 3100;
const CX_MUNDO = 3750;
const CHAO = 1200;

const POSES: Pose[] = [
	[820, 1000, 0.28], [820, 1000, 0.29], [820, 1000, 0.3], [820, 1000, 0.31], // 1-4 gancho: fazenda ao longe
	[500, 1050, 0.75], [550, 1020, 0.6], // 5-6 trator e prosperidade
	[950, 1030, 0.62], [950, 1000, 0.85], [1150, 1010, 0.55], [1150, 950, 0.65], [1150, 940, 0.68], [1150, 880, 0.5], // 7-12 compra, defeito, escritório, espera
	[1550, 1000, 0.5], [1700, 1000, 0.55], [1800, 1020, 0.72], [1850, 1000, 0.8], [1800, 980, 0.82], [1800, 900, 0.5], // 13-18 promessa, oficina, engenheiros
	[2150, 1000, 0.52], [2450, 1000, 0.68], [2450, 980, 0.75], [2450, 950, 0.58], [2450, 950, 0.6], [2450, 880, 0.44], // 19-24 lançamento, comparação
	[2775, 850, 0.4], [2775, 800, 0.36], [2775, 750, 0.33], [2775, 700, 0.3], // 25-28 falsa conclusão
	[2950, 1000, 0.5], [3050, 980, 0.5], [3100, 960, 0.48], [3150, 940, 0.46], [3100, 880, 0.4], // 29-33 linha que cresce
	[3550, 850, 0.34], [3750, 800, 0.3], // 34-35 recorde e globo
	[500, 1000, 0.4], [700, 1000, 0.46], // 36-37 eco e revelação
];

// ---------- pessoas (sempre as mesmas, do início ao fim) ----------
const VOCE = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#2F3E55", detalhe: "#fff"};
const ENGENHEIRO = {pele: "#F2C6A0", cabelo: "#8A5A3C", roupa: "#C9D4E8", detalhe: N};

// ---------- peças locais ----------
// fazenda: celeiro com telhado triangular e silo ao lado
const Fazenda: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 230} y={chao - 300} width={380} height={300} fill="#EFE6D6" stroke={N} strokeWidth={SW + 1} />
		<path d={`M ${cx - 260} ${chao - 300} L ${cx - 40} ${chao - 460} L ${cx + 180} ${chao - 300} Z`} fill="#C9432E" stroke={N} strokeWidth={SW} />
		<circle cx={cx + 260} cy={chao - 180} r={90} fill="#F3E6D0" stroke={N} strokeWidth={SW} />
		<rect x={cx + 210} y={chao - 180} width={100} height={180} fill="#F3E6D0" stroke={N} strokeWidth={SW} />
		<rect x={cx - 150} y={chao - 190} width={110} height={190} fill="#8A5A3C" stroke={N} strokeWidth={4} />
	</g>
);

// trator: rodas grandes atrás, pequenas na frente, corpo e cano de escape
const Trator: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle cx={-50} cy={0} r={60} fill="#2F3E55" stroke={N} strokeWidth={6} />
		<circle cx={-50} cy={0} r={24} fill="#C9D4E8" stroke={N} strokeWidth={3} />
		<circle cx={70} cy={16} r={28} fill="#2F3E55" stroke={N} strokeWidth={5} />
		<circle cx={70} cy={16} r={10} fill="#C9D4E8" stroke={N} strokeWidth={2.5} />
		<rect x={-70} y={-96} width={110} height={70} rx={10} fill="#C9432E" stroke={N} strokeWidth={5} />
		<rect x={10} y={-60} width={70} height={36} rx={6} fill="#C9432E" stroke={N} strokeWidth={5} />
		<rect x={-20} y={-150} width={12} height={58} fill="#8A5A3C" stroke={N} strokeWidth={3} />
	</g>
);

// pilha de moedas (prosperidade)
const Moedas: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{[0, 1, 2].map((i) => (
			<ellipse key={i} cx={0} cy={-i * 16} rx={44} ry={16} fill={COR.amarelo} stroke={N} strokeWidth={4} />
		))}
	</g>
);

// carro esportivo: cunha baixa, 2 rodas, aba traseira; `acento` desenha pequenos "chifres" estilizados na frente
const CarroEsportivo: React.FC<{x: number; y: number; s?: number; cor?: string; acento?: number}> = ({x, y, s = 1, cor = "#9AA3C7", acento = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -120 0 Q -130 -42 -70 -52 L -20 -78 L 60 -78 L 110 -40 Q 132 -30 130 0 Z" fill={cor} stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<rect x={-18} y={-74} width={76} height={30} rx={8} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={92} y={-34} width={28} height={14} rx={3} fill={N} opacity={0.6} />
		<circle cx={-66} cy={6} r={34} fill="#2F3E55" stroke={N} strokeWidth={5} />
		<circle cx={74} cy={6} r={34} fill="#2F3E55" stroke={N} strokeWidth={5} />
		<circle cx={-66} cy={6} r={12} fill="#C9D4E8" stroke={N} strokeWidth={2.5} />
		<circle cx={74} cy={6} r={12} fill="#C9D4E8" stroke={N} strokeWidth={2.5} />
		{acento > 0 && (
			<g opacity={acento} transform="translate(-72 -78)">
				<path d="M -14 0 Q -22 -26 -4 -34" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />
				<path d="M 14 0 Q 22 -26 4 -34" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />
			</g>
		)}
	</g>
);

// chave/ferramenta cruzada com um X (defeito na embreagem)
const AvisoDefeito: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y}) rotate(-8)`}>
		<rect x={-82} y={-32} width={164} height={58} rx={8} fill={COR.amarelo} stroke={N} strokeWidth={5} />
		<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill={N}>
			EMBREAGEM
		</text>
	</g>
);

// escritório da rival: fachada séria, porta fechada
const Escritorio: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 260} y={chao - 420} width={520} height={420} fill="#D9D2C2" stroke={N} strokeWidth={SW + 1} />
		<rect x={cx - 284} y={chao - 450} width={568} height={40} fill="#2F3E55" stroke={N} strokeWidth={SW} />
		<rect x={cx - 50} y={chao - 180} width={100} height={180} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<rect x={cx - 200} y={chao - 340} width={110} height={110} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + 90} y={chao - 340} width={110} height={110} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

// banco de espera + relógio de parede (os ponteiros andam com o tempo de espera)
const SalaEspera: React.FC<{cx: number; chao: number; progresso: number}> = ({cx, chao, progresso}) => {
	const ang = progresso * 540;
	return (
		<g>
			<rect x={cx - 170} y={chao - 120} width={340} height={40} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={5} />
			<circle cx={cx} cy={chao - 300} r={64} fill="#fff" stroke={N} strokeWidth={6} />
			<line x1={cx} y1={chao - 300} x2={cx} y2={chao - 340} stroke={N} strokeWidth={5} strokeLinecap="round" transform={`rotate(${ang} ${cx} ${chao - 300})`} />
			<line x1={cx} y1={chao - 300} x2={cx + 24} y2={chao - 300} stroke={N} strokeWidth={4} strokeLinecap="round" transform={`rotate(${ang * 2.2} ${cx} ${chao - 300})`} />
		</g>
	);
};

// galpão/oficina: aberto na frente, bancada de ferramentas
const Garagem: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 250} y={chao - 310} width={500} height={310} fill="#EFE6D6" stroke={N} strokeWidth={SW + 1} />
		<rect x={cx - 274} y={chao - 340} width={548} height={40} fill="#C9432E" stroke={N} strokeWidth={SW} />
		<rect x={cx - 190} y={chao - 230} width={380} height={230} fill="#2F3E55" opacity={0.15} stroke={N} strokeWidth={4} />
	</g>
);

// chassi em construção (esqueleto de carro, sem carroceria)
const Chassi: React.FC<{x: number; y: number; opacidade: number}> = ({x, y, opacidade}) => (
	<g transform={`translate(${x} ${y})`} opacity={opacidade} fill="none" stroke={N} strokeWidth={6} strokeLinecap="round">
		<line x1={-110} y1={0} x2={110} y2={0} />
		<line x1={-70} y1={0} x2={-40} y2={-60} />
		<line x1={40} y1={0} x2={70} y2={-60} />
		<line x1={-40} y1={-60} x2={70} y2={-60} />
		<circle cx={-66} cy={6} r={30} stroke={N} strokeWidth={5} />
		<circle cx={74} cy={6} r={30} stroke={N} strokeWidth={5} />
	</g>
);

// painel de lançamento: moldura com cortina e holofote
const Palco: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 280} y={chao - 40} width={560} height={40} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<path d={`M ${cx - 280} ${chao - 600} L ${cx - 280} ${chao - 40}`} stroke={N} strokeWidth={0} />
		<path d={`M ${cx - 300} ${chao - 600} Q ${cx - 220} ${chao - 500} ${cx - 300} ${chao - 40} Z`} fill="#C9432E" stroke={N} strokeWidth={SW} />
		<path d={`M ${cx + 300} ${chao - 600} Q ${cx + 220} ${chao - 500} ${cx + 300} ${chao - 40} Z`} fill="#C9432E" stroke={N} strokeWidth={SW} />
	</g>
);

// painel comparativo: duas barras (a sua cresce, a da rival fica parada)
const PainelComparacao: React.FC<{cx: number; chao: number; crescer: number}> = ({cx, chao, crescer}) => (
	<g>
		<rect x={cx - 150} y={chao - 240} width={70} height={240 * 0.55} fill="#9AA3C7" stroke={N} strokeWidth={5} transform={`translate(0 ${240 - 240 * 0.55})`} />
		<rect x={cx + 80} y={chao - 240} width={70} height={240 * crescer} fill={COR.coral} stroke={N} strokeWidth={5} transform={`translate(0 ${240 - 240 * crescer})`} />
	</g>
);

// linha de montagem: trilho com carros crescendo em tamanho
const LinhaMontagem: React.FC<{cx: number; chao: number; cor?: string}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 320} y={chao + 4} width={640} height={16} fill="#8A5A3C" />
		{[0, 1, 2, 3, 4].map((i) => (
			<circle key={i} cx={cx - 300 + i * 150} cy={chao + 12} r={5} fill={N} />
		))}
	</g>
);

// globo estilizado: meridianos + pinos marcando colecionadores pelo mundo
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

export const MundoLamborghini: React.FC<{inicios: number[]}> = ({inicios: S}) => {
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

	const naRival = t >= A(9) && t < A(13);
	const naOficina = t >= A(13) && t < A(19);
	const noLancamento = t >= A(19) && t < A(25);
	const naLinha = t >= A(29) && t < A(34);
	const noEco = t >= A(36);

	const esperaProg = clamp((t - A(10)) / Math.max(0.1, A(12) - A(10)));
	const crescerBarra = t < A(22) ? 0 : t < A(23) ? lerp(0, 0.95, ease(clamp((t - A(22)) / 0.8))) : 0.95;
	const acenderPinos = t < A(34) ? 0 : t < A(34) + 0.4 ? 3 : t < A(35) ? 6 : t < A(35) + 0.5 ? 9 : 10;

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={11000} height={3800} fill="#CFE8F7" />
				<Nuvem x={-100} y={-200} s={1.2} />
				<Nuvem x={900} y={-320} s={1} />
				<Nuvem x={1800} y={-900} s={1.1} />
				<Nuvem x={2700} y={-700} s={1} />
				<Nuvem x={3600} y={-1050} s={1.15} />
				<Chao />

				{/* fazenda, à esquerda */}
				<Fazenda cx={CX_FAZENDA} chao={CHAO} />
				<Trator x={CX_FAZENDA - 60} y={CHAO} s={0.95} />
				{/* moedas de prosperidade (cena 6) */}
				<Pop t={t} de={A(6)} ate={A(7)} ox={CX_FAZENDA + 220} oy={CHAO - 60}>
					<Moedas x={CX_FAZENDA + 220} y={CHAO - 60} s={1.1} />
				</Pop>
				{/* você, sempre o mesmo personagem */}
				<Pessoa x={CX_FAZENDA - 220} y={CHAO} s={0.85} tipo="pai" expr={t < A(6) ? "neutro" : "feliz"} {...VOCE} />

				{/* o carro esportivo comprado (cena 7), estacionado entre a fazenda e a rival */}
				{t >= A(7) && t < A(13) && (
					<g>
						<CarroEsportivo x={CX_FAZENDA + 520} y={CHAO} s={0.9} cor="#9AA3C7" />
						{t >= A(8) && t < A(9) && <AvisoDefeito x={CX_FAZENDA + 520} y={CHAO - 160} />}
					</g>
				)}

				{/* escritório da rival */}
				<Escritorio cx={CX_RIVAL} chao={CHAO} />
				{naRival && <SalaEspera cx={CX_RIVAL} chao={CHAO} progresso={esperaProg} />}
				{naRival && (
					<Pessoa x={CX_RIVAL - 60} y={CHAO} s={0.8} tipo="pai" expr={t < A(10) ? "pensativo" : t < A(12) ? "triste" : "bravo"} {...VOCE} sentada={t >= A(10) && t < A(12)} />
				)}

				{/* oficina da vingança */}
				<Garagem cx={CX_OFICINA} chao={CHAO} />
				<Chassi x={CX_OFICINA} y={CHAO - 40} opacidade={naOficina || noLancamento ? 1 : 0} />
				{naOficina && (
					<Pessoa x={CX_OFICINA - 180} y={CHAO} s={0.8} tipo="pai" expr="pensativo" {...VOCE} bracoD={[60, -280]} />
				)}
				{/* engenheiros recrutados (cena 16-17) */}
				{t >= A(16) && (
					<>
						<Pop t={t} de={A(16)} ox={CX_OFICINA + 150} oy={CHAO}>
							<Pessoa x={CX_OFICINA + 150} y={CHAO} s={0.78} tipo="mae" expr="surpreso" {...ENGENHEIRO} />
						</Pop>
						<Pop t={t} de={A(16) + 0.2} ox={CX_OFICINA + 230} oy={CHAO}>
							<Pessoa x={CX_OFICINA + 230} y={CHAO} s={0.78} tipo="pai" expr="feliz" {...ENGENHEIRO} cabelo="#2B1B17" />
						</Pop>
					</>
				)}
				{/* etiqueta "salário maior" (cena 17) */}
				<Pop t={t} de={A(17) + 0.1} ate={A(18)} ox={CX_OFICINA + 190} oy={CHAO - 420}>
					<g transform={`translate(${CX_OFICINA + 190} ${CHAO - 440}) rotate(-4)`}>
						<rect x={-130} y={-34} width={260} height={56} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={5} />
						<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill={N}>
							SALÁRIO MAIOR
						</text>
					</g>
				</Pop>

				{/* salão de lançamento */}
				<Palco cx={CX_LANCAMENTO} chao={CHAO} />
				{t >= A(20) && (
					<Pop t={t} de={A(20)} ox={CX_LANCAMENTO} oy={CHAO}>
						<CarroEsportivo x={CX_LANCAMENTO} y={CHAO} s={1.1} cor={COR.coral} acento={t >= A(21) ? clamp((t - A(21)) / 0.6) : 0} />
					</Pop>
				)}
				{/* silhueta da rival ao lado, pra comparação (cena 22) */}
				{t >= A(22) && t < A(25) && <CarroEsportivo x={CX_LANCAMENTO - 420} y={CHAO} s={0.85} cor="#9AA3C7" />}
				{noLancamento && t >= A(22) && <PainelComparacao cx={CX_LANCAMENTO - 420} chao={CHAO - 420} crescer={crescerBarra} />}
				{noLancamento && <Pessoa x={CX_LANCAMENTO + 260} y={CHAO} s={0.8} tipo="pai" expr="feliz" {...VOCE} />}

				{/* interrogação gigante da falsa conclusão */}
				<Pop t={t} de={A(26) - 0.2} ate={A(29) - 0.1} ox={2775} oy={400}>
					<text x={2775} y={540} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={640} fill={COR.amarelo} stroke={N} strokeWidth={18} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* linha que não para de crescer: carros maiores e mais numerosos */}
				<LinhaMontagem cx={CX_LINHA} chao={CHAO} />
				{[0, 1, 2].map((i) => (
					<Pop key={i} t={t} de={A(29) + 0.25 * i} ox={CX_LINHA - 180 + i * 180} oy={CHAO}>
						<CarroEsportivo x={CX_LINHA - 180 + i * 180} y={CHAO} s={0.55 + i * 0.12} cor={i === 2 ? COR.coral : i === 1 ? "#F4C95D" : "#7FD1C7"} acento={1} />
					</Pop>
				))}
				{naLinha && <Pessoa x={CX_LINHA + 280} y={CHAO} s={0.8} tipo="mae" expr="surpreso" {...ENGENHEIRO} bracoD={[-60, -260]} />}

				{/* globo, por fim */}
				{t >= A(30) && <Globo cx={CX_MUNDO} cy={CHAO - 420} r={340} acender={acenderPinos} />}

				{/* eco do início: volta pra fazenda, você feliz, o carro de resultado ao lado */}
				{noEco && (
					<>
						<Trator x={CX_FAZENDA - 60} y={CHAO} s={0.95} />
						<CarroEsportivo x={CX_FAZENDA + 420} y={CHAO} s={0.9} cor={COR.coral} acento={1} />
						<Pessoa x={CX_FAZENDA + 650} y={CHAO} s={0.85} tipo="pai" expr="feliz" {...VOCE} />
					</>
				)}
			</svg>

			{/* véu escuro para o número final e véu amarelo da revelação */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: N,
					opacity: interpolate(t, [A(34), A(34) + 0.5, A(35) + 0.6, A(36) - 0.1], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: COR.amarelo,
					opacity: interpolate(t, [A(37), A(37) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={90} y={520} w={900} topo="UMA MARCA COM" num="3+ BI €" base="EM VENDAS EM 2025" numFonte={120} baseFonte={36} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(5) + 0.3} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="Início dos anos 1960" cor={COR.amarelo} rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(12) + 0.1} ate={A(13)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o cliente que ninguém ouviu" cor={COR.amarelo} rot={-3} fonte={30} />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.1} ate={A(19)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a garagem da vingança" cor={COR.amarelo} rot={-3} fonte={34} />
			</Sobre>
			<Sobre t={t} de={A(24) + 0.1} ate={A(25)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o carro que não devia existir" cor={COR.amarelo} rot={-3} fonte={30} />
			</Sobre>
			<Sobre t={t} de={A(33) + 0.1} ate={A(34)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a linha que não para de crescer" cor={COR.amarelo} rot={-3} fonte={28} />
			</Sobre>
			<Sobre t={t} de={A(34) + 0.2} ate={A(36) - 0.05} oy={650}>
				<Cartao x={110} y={480} w={860} topo="EM 2025, BATEU RECORDE DE" num="3,2 BI €" base="EM VENDAS" numFonte={118} baseFonte={34} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.3} ate={A(37)} oy={450}>
				<Etq x={70} y={430} texto="um cliente mal atendido" cor="#fff" rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(37) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 118, color: COR.coral, lineHeight: 1.05}}>A LAMBORGHINI</div>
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
