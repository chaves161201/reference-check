import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Nuvem, Chao, clamp, lerp, ease, type Pose} from "./escadaLib";

// Escada, Jacuzzi (23/12/2026): UM mundo só. Da esquerda para a direita: a oficina da família (hélices de
// avião + bombas de irrigação empilhadas), a casa ao lado (banheiro com a banheira), a fábrica (linha de
// produção) e, por fim, o mapa-múndi com hotéis e spas se acendendo. Câmera anda entre esses pontos; no
// fechamento ela volta pra oficina/casa (eco do início) com o mapa visível ao fundo. Empresa secreta até a
// última frase: nenhuma palavra "Jacuzzi" em tela, só "banheira" (categoria genérica).

const N = COR.navy;
const SW = 6;
const FPS = 30;

const CX_OFICINA = 550;
const CX_CASA = 1250;
const CX_FABRICA = 1950;
const CX_MAPA = 2700;
const CHAO = 1200;

const POSES: Pose[] = [
	[1250, 1000, 0.34], [1250, 1000, 0.35], [1250, 1000, 0.36], [1250, 1000, 0.37], // 1-4 gancho (oficina+casa à vista)
	[CX_OFICINA, 1130, 0.78], // 5 você nasce na família
	[CX_OFICINA - 20, 1110, 0.84], // 6 hélices de avião
	[CX_OFICINA + 90, 1130, 0.8], // 7 bombas de irrigação
	[CX_CASA - 60, 1120, 0.84], // 8 parente com artrite
	[CX_CASA - 60, 1110, 0.9], // 9 hidroterapia
	[CX_CASA - 40, 1130, 0.78], // 10 clínica longe e cara
	[CX_CASA - 60, 1120, 0.9], // 11 decide tratar em casa
	[CX_CASA - 60, 1000, 0.54], // 12 rótulo: cura na oficina
	[CX_CASA + 120, 1100, 0.86], // 13 pega uma bomba
	[CX_CASA + 140, 1080, 1.0], // 14 fixa fora da banheira
	[CX_CASA + 140, 1070, 1.05], // 15 bomba empurra água
	[CX_CASA + 150, 1060, 1.1], // 16 cria jatos
	[CX_CASA + 60, 1080, 0.95], // 17 alivia pernas
	[CX_CASA + 60, 1080, 0.95], // 18 relaxa costas
	[CX_CASA + 100, 1090, 0.9], // 19 funciona melhor
	[CX_CASA + 100, 980, 0.5], // 20 rótulo: banheira virou tratamento
	[CX_CASA + 20, 1100, 0.84], // 21 parente melhorou
	[CX_CASA + 20, 1100, 0.84], // 22 resolveu em casa
	[CX_CASA + 400, 900, 0.42], // 23 dúvida, sobe
	[CX_CASA + 400, 880, 0.46], // 24 por que não vender
	[CX_FABRICA - 80, 1120, 0.72], // 25 decide ir além
	[CX_FABRICA, 1110, 0.78], // 26 produto de verdade
	[CX_FABRICA, 1100, 0.84], // 27 linha de fábrica
	[CX_MAPA - 150, 1000, 0.5], // 28 hotéis de luxo
	[CX_MAPA - 50, 990, 0.5], // 29 spas também
	[CX_MAPA + 50, 990, 0.5], // 30 casas comuns
	[CX_MAPA, 950, 0.42], // 31 resumo alívio vira luxo
	[CX_MAPA, 880, 0.36], // 32 rótulo: banheira vira negócio
	[CX_MAPA, 820, 0.3], // 33 hoje a marca chega
	[CX_MAPA, 800, 0.28], // 34 100 países
	[CX_CASA, 1000, 0.4], // 35 tudo nasceu numa banheira caseira (eco do início)
	[CX_CASA + 100, 1060, 0.62], // 36 revelação
];

// ---------- pessoas (sempre as mesmas, do início ao fim) ----------
const VOCE = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#2F3E55", detalhe: "#9AA3C7"};
const PARENTE = {pele: "#F2C6A0", cabelo: "#8A5A3C", roupa: "#C9432E", detalhe: "#fff"};
const OPERARIO = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: COR.turquesa, detalhe: "#fff"};

// ---------- peças locais ----------
// oficina: parede com hélices e bombas empilhadas, telhado industrial
const Oficina: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 260} y={chao - 360} width={520} height={360} fill="#EFE6D6" stroke={N} strokeWidth={SW + 1} />
		<path d={`M ${cx - 280} ${chao - 360} L ${cx} ${chao - 440} L ${cx + 280} ${chao - 360} Z`} fill="#9AA3C7" stroke={N} strokeWidth={SW} />
		<rect x={cx - 220} y={chao - 240} width={110} height={100} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + 110} y={chao - 240} width={110} height={100} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx - 40} y={chao - 180} width={80} height={180} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
	</g>
);

// hélice de avião: dois dedos opostos num cubo central, pendurada na parede
const Helice: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 20}) => (
	<g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
		<ellipse cx={0} cy={-70} rx={24} ry={72} fill="#C9D4E8" stroke={N} strokeWidth={5} />
		<ellipse cx={0} cy={70} rx={24} ry={72} fill="#C9D4E8" stroke={N} strokeWidth={5} />
		<circle r={16} fill="#8A5A3C" stroke={N} strokeWidth={5} />
	</g>
);

// bomba de irrigação: tanque cilíndrico com cano e roda de válvula
const Bomba: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-30} y={-90} width={60} height={90} rx={10} fill="#9AA3C7" stroke={N} strokeWidth={5} />
		<rect x={-18} y={-104} width={36} height={16} fill="#2F3E55" stroke={N} strokeWidth={4} />
		<circle cx={0} cy={-60} r={14} fill="none" stroke={N} strokeWidth={5} />
		<rect x={24} y={-66} width={46} height={14} fill="#8A5A3C" stroke={N} strokeWidth={4} />
	</g>
);

// casa simples (fachada + telhado) com um retângulo de janela do banheiro
const Casa: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 230} y={chao - 300} width={460} height={300} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
		<path d={`M ${cx - 254} ${chao - 300} L ${cx} ${chao - 400} L ${cx + 254} ${chao - 300} Z`} fill={COR.coral} stroke={N} strokeWidth={SW} />
		<rect x={cx - 40} y={chao - 180} width={80} height={180} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<rect x={cx - 190} y={chao - 240} width={100} height={90} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + 90} y={chao - 240} width={100} height={90} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

// banheira: cuba oval com pezinhos (silhueta de banheira, não cápsula), bomba montada em cima no centro
// (longe das pessoas, que ficam dos dois lados) e jatos bem visíveis saltando da água quando ativa.
const Banheira: React.FC<{x: number; y: number; comBomba?: boolean; jatos?: boolean}> = ({x, y, comBomba, jatos}) => (
	<g transform={`translate(${x} ${y})`}>
		{/* pezinhos */}
		<rect x={-108} y={-6} width={14} height={22} rx={4} fill="#8A5A3C" stroke={N} strokeWidth={3} />
		<rect x={94} y={-6} width={14} height={22} rx={4} fill="#8A5A3C" stroke={N} strokeWidth={3} />
		{/* corpo da banheira */}
		<rect x={-130} y={-78} width={260} height={84} rx={26} fill="#fff" stroke={N} strokeWidth={SW} />
		<rect x={-108} y={-64} width={216} height={56} rx={18} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		{/* bomba montada no centro de trás, acima da borda, bem separada das pessoas dos lados */}
		{comBomba && (
			<g transform="translate(0 -78)">
				<rect x={-28} y={-36} width={30} height={36} rx={4} fill="#8A5A3C" stroke={N} strokeWidth={4} />
				<rect x={-34} y={-94} width={68} height={62} rx={8} fill="#9AA3C7" stroke={N} strokeWidth={6} />
				<circle cx={0} cy={-63} r={14} fill="none" stroke={N} strokeWidth={5} />
			</g>
		)}
		{jatos &&
			[-70, -24, 24, 70].map((d) => (
				<g key={d}>
					<path d={`M ${d} -58 L ${d - 8} -96 L ${d + 8} -126 L ${d} -158`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
					<path d={`M ${d} -58 L ${d - 8} -96 L ${d + 8} -126 L ${d} -158`} fill="none" stroke={COR.turquesa} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
					<circle cx={d - 10} cy={-168} r={9} fill="#fff" stroke={COR.turquesa} strokeWidth={4} />
					<circle cx={d + 14} cy={-150} r={6} fill="#fff" stroke={COR.turquesa} strokeWidth={4} />
				</g>
			))}
	</g>
);

// fábrica: galpão maior com esteira e banheiras saindo em série
const Fabrica: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 320} y={chao - 340} width={640} height={340} fill="#EFE6D6" stroke={N} strokeWidth={SW + 1} />
		<rect x={cx - 344} y={chao - 376} width={688} height={42} fill="#2F3E55" stroke={N} strokeWidth={SW} />
		{[-220, -60, 100, 260].map((d) => (
			<rect key={d} x={cx + d - 20} y={chao - 240} width={40} height={60} fill="#BFE6F2" stroke={N} strokeWidth={3} />
		))}
	</g>
);

// mapa-múndi estilizado: globo com meridianos + pinos marcando países, nunca um blob liso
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

export const MundoJacuzzi: React.FC<{inicios: number[]}> = ({inicios: S}) => {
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

	// você: sempre o mesmo, posição muda por bloco (oficina / ao lado da banheira / fábrica)
	const exprVoceCasa1 = t < A(8) ? "neutro" : t < A(10) ? "pensativo" : t < A(11) ? "triste" : "pensativo";
	const naOficina = t >= A(5) && t < A(8);
	const naCasa1 = t >= A(8) && t < A(13);
	const naBanheira = t >= A(13) && t < A(23);
	const naDuvida = t >= A(23) && t < A(25);
	const naFabrica = t >= A(25) && t < A(28);
	const noMapa = t >= A(28) && t < A(35);
	const noEco = t >= A(35);

	const acenderPinos = t < A(28) ? 0 : t < A(29) ? 2 : t < A(30) ? 4 : t < A(31) ? 6 : t < A(34) ? 8 : 10;

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={11000} height={3800} fill="#CFE8F7" />
				<Nuvem x={-100} y={-200} s={1.2} />
				<Nuvem x={900} y={-320} s={1} />
				<Nuvem x={1800} y={-900} s={1.1} />
				<Nuvem x={2800} y={-1050} s={1} />
				<Chao />

				{/* oficina da família, à esquerda */}
				<Oficina cx={CX_OFICINA} chao={CHAO} />
				<Helice x={CX_OFICINA - 140} y={CHAO - 260} s={0.75} />
				<Helice x={CX_OFICINA + 150} y={CHAO - 250} s={0.65} rot={-15} />
				<Bomba x={CX_OFICINA - 40} y={CHAO} s={0.9} />
				<Bomba x={CX_OFICINA + 40} y={CHAO} s={0.9} />
				{naOficina && <Pessoa x={CX_OFICINA} y={CHAO} s={0.85} tipo="pai" expr="neutro" {...VOCE} bracoD={[70, -300]} />}

				{/* casa, ao lado da oficina */}
				<Casa cx={CX_CASA} chao={CHAO} />
				{naCasa1 && (
					<>
						<Pessoa x={CX_CASA - 110} y={CHAO} s={0.8} tipo="pai" expr="triste" {...PARENTE} sentada bracoD={[40, -150]} />
						<Pessoa x={CX_CASA + 10} y={CHAO} s={0.85} tipo="pai" expr={exprVoceCasa1} {...VOCE} />
					</>
				)}

				{/* banheiro: a banheira com a bomba fixada e os jatos (cenas 13-24) */}
				{(naBanheira || naDuvida) && (
					<>
						<Banheira x={CX_CASA + 120} y={CHAO - 70} comBomba={t >= A(14)} jatos={t >= A(16) && t < A(21)} />
						<Pessoa
							x={CX_CASA - 60}
							y={CHAO}
							s={0.8}
							tipo="pai"
							expr={t < A(17) ? "pensativo" : t < A(21) ? "surpreso" : "feliz"}
							{...PARENTE}
							sentada
							bracoD={[30, -140]}
						/>
						<Pessoa x={CX_CASA + 260} y={CHAO} s={0.78} tipo="pai" expr={t < A(21) ? "pensativo" : "feliz"} {...VOCE} />
					</>
				)}

				{/* fábrica, depois da oficina/casa */}
				<Fabrica cx={CX_FABRICA} chao={CHAO} />
				{(naFabrica || noMapa) &&
					[0, 1, 2].map((i) => (
						<Pop key={i} t={t} de={A(26) + 0.15 * i} ox={CX_FABRICA - 180 + i * 180} oy={CHAO - 70}>
							<Banheira x={CX_FABRICA - 180 + i * 180} y={CHAO - 70} jatos={false} />
						</Pop>
					))}
				{naFabrica && <Pessoa x={CX_FABRICA + 260} y={CHAO} s={0.78} tipo="pai" expr="feliz" {...OPERARIO} />}

				{/* globo com hotéis/spas se acendendo, à direita */}
				{t >= A(26) && <Globo cx={CX_MAPA} cy={CHAO - 420} r={340} acender={acenderPinos} />}
				{noMapa && (
					<>
						<Pop t={t} de={A(28)} ox={CX_MAPA - 260} oy={CHAO - 760}>
							<g transform={`translate(${CX_MAPA - 260} ${CHAO - 760})`}>
								<rect x={-40} y={-70} width={80} height={70} fill="#FFF6E3" stroke={N} strokeWidth={4} />
								<rect x={-46} y={-86} width={92} height={20} fill={COR.amarelo} stroke={N} strokeWidth={3} />
							</g>
						</Pop>
						<Pop t={t} de={A(29)} ox={CX_MAPA + 220} oy={CHAO - 740}>
							<g transform={`translate(${CX_MAPA + 220} ${CHAO - 740})`}>
								<rect x={-36} y={-60} width={72} height={60} fill="#FFF6E3" stroke={N} strokeWidth={4} />
								<circle cx={0} cy={-80} r={18} fill={COR.turquesa} stroke={N} strokeWidth={3} />
							</g>
						</Pop>
					</>
				)}

				{/* eco do início: volta pra casa/banheira com o mapa visível ao fundo (cenas 35-36) */}
				{noEco && (
					<>
						<Banheira x={CX_CASA + 120} y={CHAO - 70} comBomba jatos />
						<Pessoa x={CX_CASA - 60} y={CHAO} s={0.8} tipo="pai" expr="feliz" {...PARENTE} sentada bracoD={[30, -140]} />
						<Pessoa x={CX_CASA + 260} y={CHAO} s={0.78} tipo="pai" expr="feliz" {...VOCE} />
					</>
				)}

				{/* interrogação da falsa conclusão (cenas 23-24) */}
				<Pop t={t} de={A(23)} ate={A(25) - 0.05} ox={CX_CASA + 400} oy={620}>
					<text x={CX_CASA + 400} y={760} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={520} fill={COR.amarelo} stroke={N} strokeWidth={16} paintOrder="stroke">
						?
					</text>
				</Pop>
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
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA EM" num="100+ PAÍSES" base="PELO MUNDO" numFonte={112} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(5) + 0.1} ate={A(6)} oy={450}>
				<Etq x={70} y={430} texto="1956" cor={COR.amarelo} rot={-3} fonte={56} />
			</Sobre>
			<Sobre t={t} de={A(12) + 0.1} ate={A(13)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a cura que já estava na oficina" cor={COR.amarelo} rot={-3} fonte={34} />
			</Sobre>
			<Sobre t={t} de={A(20) + 0.1} ate={A(21)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a banheira que virou tratamento" cor={COR.amarelo} rot={-3} fonte={34} />
			</Sobre>
			<Sobre t={t} de={A(32) + 0.1} ate={A(33)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a banheira que vira negócio" cor={COR.amarelo} rot={-3} fonte={38} />
			</Sobre>
			<Sobre t={t} de={A(33) + 0.2} ate={A(34) + 0.6} oy={650}>
				<Cartao x={130} y={480} w={820} topo="HOJE, A MARCA CHEGA A" num="100+ PAÍSES" base="PELO MUNDO" numFonte={120} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(35) + 0.1} ate={A(36)} oy={450}>
				<Etq x={70} y={430} texto="numa banheira caseira pra aliviar dor" cor="#fff" rot={-3} fonte={36} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.1} oy={780}>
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
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 130, color: COR.coral, lineHeight: 1.05}}>A JACUZZI</div>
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
