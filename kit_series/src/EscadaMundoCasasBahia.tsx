import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Rotulo, Nuvem, Casinha, Chao, clamp, lerp, ease, type Pose} from "./escadaLib";

// Escada, Casas Bahia (20/12/2026): UM mundo só (a rua onde o mascate vende, a lojinha de São Caetano do Sul que
// persiste a história inteira e o mapa do Brasil onde as filiais se multiplicam) e uma câmera que anda.
// Empresa secreta até a última frase: nenhum nome, nenhum "Samuel Klein", nenhuma placa "Casas Bahia" até a revelação.

const N = COR.navy;
const SW = 6;
const FPS = 30;

const POSES: Pose[] = [
	[1700, 900, 0.5], [1700, 900, 0.5], [1700, 900, 0.52], [1700, 900, 0.54], // 1-4 gancho: a lojinha, ainda sem nome
	[500, 900, 0.78], // 5 chega sem nada
	[500, 890, 0.82], // 6 fugiu da guerra
	[580, 900, 0.86], // 7 vira mascate
	[700, 890, 0.84], // 8 bons clientes já têm lojista
	[800, 900, 0.86], // 9 sobram os que ninguém atende
	[900, 895, 0.8], // 10 milhares de nordestinos chegam
	[920, 885, 0.85], // 11 comércio vira as costas
	[820, 860, 0.6], // 12 rótulo: o cliente que ninguém quer
	[950, 900, 0.86], // 13 repara no que ninguém repara
	[985, 880, 0.92], // 14 anota quem paga e quem atrasa
	[1010, 868, 0.96], // 15 setenta por cento paga certinho
	[1030, 862, 0.96], // 16 os outros atrasam, mas pagam
	[980, 840, 0.62], // 17 rótulo: a informação que ninguém tinha
	[1550, 900, 0.72], // 18 compra uma lojinha pequena
	[1600, 880, 0.8], // 19 oitocentos clientes cadastrados
	[1650, 865, 0.88], // 20 só pede o endereço
	[1700, 855, 0.95], // 21 usa o dedo
	[1800, 900, 0.82], // 22 vendedores tiram pedido na rua
	[1700, 858, 0.6], // 23 rótulo: a loja que aceita todo mundo
	[1700, 800, 0.44], // 24 pronto, loja cheia
	[1850, 700, 0.38], // 25 até que surge a dúvida
	[1900, 650, 0.36], // 26 como virar uma rede inteira
	[1900, 610, 0.36], // 27 sem gastar com propaganda (?)
	[1720, 905, 0.86], // 28 clientes invadem a loja
	[1660, 900, 0.88], // 29 fila na porta
	[1610, 880, 0.9], // 30 conta pros vizinhos
	[1610, 845, 0.88], // 31 sem gastar com anúncio
	[1650, 860, 0.6], // 32 rótulo: a fila que vira propaganda
	[2300, 700, 0.5], // 33 forçado a abrir outra
	[2420, 640, 0.48], // 34 mais outra, em outro bairro
	[2480, 590, 0.46], // 35 cada filial nasce onde só havia pobreza
	[2400, 615, 0.42], // 36 rótulo: a filial que não para
	[1700, 780, 0.4], // 37 em 2025, o grupo chegou a
	[1700, 780, 0.4], // 38 quase 30 bilhões de reais em vendas
	[1700, 800, 0.46], // 39 tudo nasceu de um cliente que ninguém queria
	[1700, 818, 0.56], // 40 revelação: Casas Bahia
];

// ---------- pessoas (sempre as mesmas, do início ao fim) ----------
const VOCE = {pele: "#C78A5E", cabelo: "#2B1B17", roupa: "#4F6B5B", detalhe: "#EFE6D6"};
const MIGR1 = {pele: "#8A5A3C", cabelo: "#1C1C1C", roupa: "#C9432E", detalhe: "#fff"};
const MIGR2 = {pele: "#8A5A3C", cabelo: "#2B1B17", roupa: "#4A3F6B", detalhe: "#fff"};
const LOJISTA = {pele: "#F2C6A0", cabelo: "#5A4A38", roupa: "#2F3E55", detalhe: "#fff"};
const CLI1 = {pele: "#8A5A3C", cabelo: "#1C1C1C", roupa: COR.turquesa, detalhe: "#fff"};
const CLI2 = {pele: "#C78A5E", cabelo: "#3A2A20", roupa: "#C9A6F4", detalhe: "#fff"};
const CLI3 = {pele: "#8A5A3C", cabelo: "#2B1B17", roupa: COR.coral, detalhe: "#fff"};

// ---------- peças locais ----------
const Sacola: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d="M -36 0 L -30 -60 L 30 -60 L 36 0 Z" fill="#B9824F" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M -16 -60 Q -16 -84 0 -84 Q 16 -84 16 -60" fill="none" stroke={N} strokeWidth={6} />
	</g>
);

const Trouxa: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d="M -40 0 Q -46 -42 0 -46 Q 46 -42 40 0 Z" fill="#C9D4E8" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M -40 -4 L 0 18 L 40 -4" fill="none" stroke={N} strokeWidth={4} />
	</g>
);

const LojaCara: React.FC<{cx: number; chao: number; cor: string}> = ({cx, chao, cor}) => (
	<g>
		<rect x={cx - 95} y={chao - 300} width={190} height={300} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
		<rect x={cx - 108} y={chao - 330} width={216} height={40} rx={6} fill={cor} stroke={N} strokeWidth={SW} />
		<rect x={cx - 28} y={chao - 150} width={56} height={150} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<rect x={cx - 75} y={chao - 240} width={50} height={70} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + 25} y={chao - 240} width={50} height={70} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

const Carimbo: React.FC<{x: number; y: number; texto: string}> = ({x, y, texto}) => (
	<g transform={`translate(${x} ${y}) rotate(-8)`}>
		<rect x={-100} y={-38} width={200} height={76} rx={10} fill="none" stroke={COR.coral} strokeWidth={9} />
		<text y={14} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={44} fill={COR.coral}>
			{texto}
		</text>
	</g>
);

const Caderneta: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-34} y={-48} width={68} height={48} rx={4} fill="#fff" stroke={N} strokeWidth={5} />
		<rect x={-34} y={-48} width={10} height={48} fill="#8A5A3C" stroke={N} strokeWidth={3} />
		{[0, 1, 2].map((i) => (
			<line key={i} x1={-14} y1={-36 + i * 12} x2={22} y2={-36 + i * 12} stroke={N} strokeWidth={3} />
		))}
	</g>
);

const Dedao: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<circle r={34} fill="#C9432E" opacity={0.85} stroke={N} strokeWidth={5} />
		<path d="M -14 10 Q -14 -20 0 -24 Q 14 -20 14 10 Z" fill="#C9432E" opacity={0.6} />
	</g>
);

const Fachada: React.FC<{cx: number; chao: number; revelado: boolean}> = ({cx, chao, revelado}) => (
	<g>
		<rect x={cx - 170} y={chao - 290} width={340} height={290} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
		<path d={`M ${cx - 190} ${chao - 320} L ${cx - 170} ${chao - 360} L ${cx + 170} ${chao - 360} L ${cx + 190} ${chao - 320} Z`} fill={revelado ? COR.amarelo : "#C9D4E8"} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		{revelado && (
			<text x={cx} y={chao - 328} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill={N} letterSpacing={2}>
				CASAS BAHIA
			</text>
		)}
		<rect x={cx - 42} y={chao - 150} width={84} height={150} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<circle cx={cx + 32} cy={chao - 78} r={6} fill={COR.amarelo} stroke={N} strokeWidth={2} />
		<rect x={cx - 150} y={chao - 220} width={78} height={80} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + 72} y={chao - 220} width={78} height={80} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

const Balcao: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g>
		<rect x={x - 130} y={y - 120} width={260} height={120} fill="#B9824F" stroke={N} strokeWidth={6} />
		<rect x={x - 140} y={y - 134} width={280} height={16} fill="#8A5A3C" stroke={N} strokeWidth={5} />
	</g>
);

// Brasil (silhueta estilizada), copiado do molde de src/EscadaMundo.tsx (BR + CIDADES), adaptado pra este mundo.
const BR = "M 36 6 L 44 9 L 50 12 L 58 8 L 66 14 L 72 20 L 80 22 L 90 28 L 94 35 L 90 44 L 84 52 L 80 62 L 74 72 L 68 78 L 62 86 L 56 92 L 52 100 L 44 92 L 40 84 L 38 76 L 30 72 L 28 64 L 20 58 L 14 52 L 6 46 L 4 38 L 10 32 L 18 28 L 22 20 L 30 16 L 34 10 Z";
const CIDADES: [number, number][] = [[62, 78], [70, 70], [58, 54], [82, 48], [60, 18], [36, 24]];
const MX = 2260;
const MY = 420;
const MK = 5.4;
const mp = (px: number, py: number): [number, number] => [MX + px * MK, MY + py * 5.1];

export const MundoCasasBahia: React.FC<{inicios: number[]}> = ({inicios: S}) => {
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

	// você: o mascate, depois dono da loja. Um personagem só, do início ao fim.
	const voce = (() => {
		if (t < A(5)) return null;
		if (t < A(13)) {
			const x = lerp(430, 940, ease(clamp((t - A(5)) / (A(12) - A(5) + 0.2))));
			return {x, y: 1200, expr: t < A(6) ? "neutro" : t < A(8) ? "pensativo" : t < A(11) ? "triste" : "triste", frente: t < A(7) ? <Trouxa x={56} y={-10} /> : undefined};
		}
		if (t < A(18)) return {x: 960, y: 1200, expr: t < A(15) ? "pensativo" : "surpreso", frente: <Caderneta x={70} y={-310} />};
		if (t < A(24)) return {x: 1560, y: 1200, expr: t < A(21) ? "neutro" : "feliz", frente: undefined};
		if (t < A(28)) return {x: 1560, y: 1200, expr: "pensativo", frente: undefined};
		if (t < A(33)) return {x: 1600, y: 1200, expr: "feliz", frente: undefined};
		return {x: 1620, y: 1200, expr: "feliz", frente: undefined};
	})();

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={10000} height={3800} fill="#CFE8F7" />
				<Nuvem x={-200} y={-160} s={1.3} />
				<Nuvem x={700} y={-220} s={1} />
				<Nuvem x={1600} y={-700} s={1.1} />
				<Nuvem x={2600} y={-1000} s={1} />
				<Chao />

				{/* rua com lojistas estabelecidos que recusam o novo público (etapa 1, cenas 7-11) */}
				<LojaCara cx={620} chao={1200} cor="#9BD0F0" />
				<LojaCara cx={900} chao={1200} cor="#F4A6B8" />

				{/* mascate oferecendo mercadoria, sacola na mão (cena 7) */}
				<Pop t={t} de={A(7)} ate={A(13)} ox={580} oy={1150}>
					<Sacola x={610} y={1150} />
				</Pop>

				{/* nordestinos chegando com trouxas (cena 10) */}
				{t >= A(10) && t < A(13) && (
					<g>
						<Pop t={t} de={A(10)} ox={860} oy={1200}>
							<Pessoa x={860} y={1200} s={0.7} tipo="pai" expr="triste" {...MIGR1} frente={<Trouxa x={50} y={-10} />} />
						</Pop>
						<Pop t={t} de={A(10) + 0.2} ox={940} oy={1200}>
							<Pessoa x={940} y={1200} s={0.68} tipo="mae" expr="triste" {...MIGR2} espelhar frente={<Trouxa x={-50} y={-10} />} />
						</Pop>
					</g>
				)}

				{/* lojistas recusando, carimbo NÃO (cena 11) */}
				{t >= A(11) && t < A(13) && (
					<>
						<Pop t={t} de={A(11)} ox={620} oy={1200}>
							<Pessoa x={620} y={1200} s={0.74} tipo="pai" expr="bravo" {...LOJISTA} espelhar />
						</Pop>
						<Pop t={t} de={A(11) + 0.15} ate={A(13)} ox={620} oy={1080}>
							<Carimbo x={620} y={1040} texto="NÃO" />
						</Pop>
					</>
				)}

				{/* a lojinha de São Caetano do Sul: persiste da cena 18 até a revelação */}
				<Fachada cx={1700} chao={1200} revelado={t >= A(40)} />
				{t >= A(18) && t < A(24) && <Balcao x={1700} y={1170} />}

				{/* cadastro / endereço (cenas 19-20) */}
				<Pop t={t} de={A(19)} ate={A(24)} ox={1640} oy={1100}>
					<g transform="translate(1640 1100)">
						<rect x={-30} y={-40} width={60} height={46} rx={4} fill="#fff" stroke={N} strokeWidth={4} />
						<line x1={-18} y1={-24} x2={18} y2={-24} stroke={N} strokeWidth={3} />
						<line x1={-18} y1={-12} x2={18} y2={-12} stroke={N} strokeWidth={3} />
					</g>
				</Pop>
				{/* impressão digital (cena 21) */}
				<Pop t={t} de={A(21)} ate={A(24)} ox={1760} oy={1096}>
					<Dedao x={1760} y={1096} />
				</Pop>

				{/* vendedores tirando pedido na rua (cena 22) */}
				{t >= A(22) && t < A(24) && (
					<Pop t={t} de={A(22)} ox={1860} oy={1200}>
						<Pessoa x={1860} y={1200} s={0.68} tipo="pai" expr="feliz" {...VOCE} frente={<Caderneta x={46} y={-300} />} />
					</Pop>
				)}

				{/* interrogação gigante da falsa conclusão (cenas 25-27) */}
				<Pop t={t} de={A(25)} ate={A(28) - 0.05} ox={1900} oy={480}>
					<text x={1900} y={620} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={560} fill={COR.amarelo} stroke={N} strokeWidth={16} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* propaganda de verdade, riscada (cena 31) */}
				<Pop t={t} de={A(31)} ate={A(32) + 0.2} ox={1500} oy={760}>
					<g transform="translate(1500 760)">
						<rect x={-80} y={-40} width={160} height={80} rx={10} fill="#F4C95D" stroke={N} strokeWidth={6} />
						<circle cx={-30} cy={0} r={18} fill="#fff" stroke={N} strokeWidth={4} />
						<path d="M -10 -14 L 40 -30 L 40 30 L -10 14 Z" fill="#fff" stroke={N} strokeWidth={4} strokeLinejoin="round" />
						<line x1={-70} y1={-60} x2={70} y2={60} stroke={COR.coral} strokeWidth={12} strokeLinecap="round" />
						<line x1={70} y1={-60} x2={-70} y2={60} stroke={COR.coral} strokeWidth={12} strokeLinecap="round" />
					</g>
				</Pop>

				{/* vizinhos conversando, boca a boca (cena 30) */}
				{t >= A(30) && t < A(32) + 0.3 && (
					<Pop t={t} de={A(30)} ox={1530} oy={1200}>
						<g>
							<Pessoa x={1500} y={1200} s={0.6} tipo="mae" expr="feliz" {...CLI2} />
							<Pessoa x={1570} y={1200} s={0.6} tipo="pai" expr="surpreso" {...CLI3} espelhar />
						</g>
					</Pop>
				)}

				{/* fila na porta (cenas 28-32) */}
				{[1780, 1840, 1900].map((x, i) => (
					<Pop key={i} t={t} de={A(28) + 0.18 * i} ate={A(33)} ox={x} oy={1200}>
						<Pessoa x={x} y={1200} s={0.58} tipo={i % 2 ? "mae" : "pai"} expr="feliz" {...[CLI1, CLI2, CLI3][i]} />
					</Pop>
				))}

				{/* mapa do Brasil: filiais se multiplicando (cenas 33-36) */}
				<Pop t={t} de={A(33)} ox={MX + 50 * MK} oy={MY + 260}>
					<g>
						<rect x={MX - 50} y={MY - 40} width={100 * MK + 100} height={520 + 80} rx={30} fill="#fff" opacity={0.55} stroke={N} strokeWidth={6} />
						<path d={BR} transform={`translate(${MX} ${MY}) scale(${MK} 5.1)`} fill="#7FD1C7" stroke={N} strokeWidth={1} strokeLinejoin="round" />
						{CIDADES.map(([px, py], j) => {
							const [cx, cy] = mp(px, py);
							const acesa = j === 0 ? true : t >= A(34) + 0.25 * j;
							return (
								<g key={j}>
									<circle cx={cx} cy={cy} r={acesa ? 15 : 9} fill={j === 0 ? COR.coral : acesa ? COR.amarelo : "#fff"} stroke={N} strokeWidth={4} />
									{acesa && j > 0 && <Casinha x={cx} y={cy - 6} s={0.9} />}
								</g>
							);
						})}
					</g>
				</Pop>

				{/* lojas que se multiplicam ao redor da matriz, no fechamento (cena 39) */}
				{t >= A(39) &&
					[
						{x: 1850, c: "#7FD1C7"},
						{x: 1550, c: "#C9A6F4"},
					].map((l, i) => (
						<Pop key={i} t={t} de={A(39) + 0.1 + 0.2 * i} ox={l.x} oy={1200}>
							<g transform={`translate(${l.x} 1200) scale(0.7)`}>
								<rect x={-120} y={-220} width={240} height={220} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
								<rect x={-136} y={-250} width={272} height={34} fill={l.c} stroke={N} strokeWidth={SW} />
								<rect x={-28} y={-130} width={56} height={130} fill="#8A5A3C" stroke={N} strokeWidth={4} />
							</g>
						</Pop>
					))}

				{/* você: um personagem só, do início ao fim */}
				{voce && <Pessoa x={voce.x} y={voce.y} s={0.78} tipo="pai" expr={voce.expr as "neutro" | "pensativo" | "triste" | "surpreso" | "feliz"} {...VOCE} frente={voce.frente} />}

				{/* setenta por cento / check marks da observação (cenas 15-16), bem acima da cabeça pra nunca ficar atrás de ninguém */}
				{t >= A(15) && t < A(17) && (
					<g>
						{[0, 1, 2, 3].map((i) => (
							<Pop key={i} t={t} de={A(15) + 0.12 * i} ox={870 + i * 70} oy={620}>
								<g transform={`translate(${870 + i * 70} ${620})`}>
									<circle r={28} fill={i < 3 ? COR.turquesa : "#EFE6D6"} stroke={N} strokeWidth={5} />
									{i < 3 && <path d="M -12 2 L -2 12 L 14 -12" fill="none" stroke={N} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />}
								</g>
							</Pop>
						))}
					</g>
				)}
			</svg>

			{/* véu escuro para o número final (cenas 37-38) e véu amarelo da revelação (40) */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: N,
					opacity: interpolate(t, [A(37), A(37) + 0.5, A(39) - 0.1, A(39) + 0.4], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: COR.amarelo,
					opacity: interpolate(t, [A(40), A(40) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
				}}
			/>

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA DE" num="QUASE 30 BI" base="DE REAIS EM VENDAS" numFonte={140} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(5) + 0.2} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="São Paulo, anos 1950" cor={COR.amarelo} rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(12) + 0.1} ate={A(13)} oy={450}>
				<Rotulo texto="Esse é o cliente que ninguém quer" />
			</Sobre>
			<Sobre t={t} de={A(17) + 0.1} ate={A(18)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a informação que ninguém tinha" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(23) + 0.1} ate={A(24)} oy={450}>
				<Rotulo texto="Essa é a loja que aceita todo mundo" />
			</Sobre>
			<Sobre t={t} de={A(32) + 0.1} ate={A(33)} oy={450}>
				<Rotulo texto="Essa é a fila que vira propaganda" />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.1} ate={A(37)} oy={450}>
				<Rotulo texto="Essa é a filial que não para" />
			</Sobre>
			<Sobre t={t} de={A(37) + 0.2} ate={A(39) - 0.05} oy={650}>
				<Cartao x={110} y={480} w={860} topo="EM 2025, O GRUPO CHEGOU A" num="R$ 30 BI" base="EM VENDAS" numFonte={150} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(39) + 0.2} ate={A(40)} oy={450}>
				<Etq x={70} y={430} texto="um cliente que ninguém queria" cor="#fff" rot={-3} fonte={46} />
			</Sobre>
			<Sobre t={t} de={A(40) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 104, color: COR.coral, lineHeight: 1.05}}>AS CASAS BAHIA</div>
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
