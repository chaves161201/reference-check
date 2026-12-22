import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Rotulo, Nuvem, Casinha, Chao, clamp, lerp, ease, type Pose} from "./escadaLib";

// Escada, Magazine Luiza (22/12/2026, sessão 02:11): UM mundo só (a avenida cara do centro, a loja barata e pequena
// que persiste a história inteira, a loja concorrente do outro lado da rua e o mapa do Brasil onde o formato se
// multiplica) e uma câmera que anda. Empresa secreta até a última frase: nenhum nome, nenhuma placa "Magazine Luiza"
// nem "Luiza Helena Rodrigues" até a revelação (frase 40).

const N = COR.navy;
const SW = 6;
const FPS = 30;

const POSES: Pose[] = [
	[1450, 900, 0.5], [1450, 900, 0.5], [1450, 900, 0.52], [1450, 900, 0.54], // 1-4 gancho: a lojinha, ainda sem nome
	[300, 900, 0.85], // 5 vende de tudo: eletro, brinquedo, móvel
	[380, 890, 0.82], // 6 1992, quer crescer
	[650, 880, 0.75], // 7 pontos nobres da cidade
	[650, 865, 0.84], // 8 custam caro demais
	[1000, 950, 0.65], // 9 escolhe o ponto mais barato
	[1250, 950, 0.62], // 10 longe do centro, ninguém compete
	[1450, 900, 0.62], // 11 rótulo: o endereço que ninguém quer
	[1450, 880, 1.0], // 12 outro problema
	[1450, 870, 1.15], // 13 espaço pequeno demais
	[1450, 860, 1.2], // 14 tira os produtos da loja
	[1470, 860, 1.2], // 15 só um vendedor
	[1500, 858, 1.22], // 16 catálogo, vídeo e computador
	[1480, 880, 1.15], // 17 cliente escolhe o que quer
	[1450, 860, 1.05], // 18 rótulo: a loja vazia que vende
	[1420, 880, 1.25], // 19 cliente desconfia
	[1420, 880, 1.28], // 20 quer ver o produto de verdade
	[1450, 860, 1.05], // 21 você não esconde
	[1750, 900, 0.7], // 22 manda conferir na concorrência
	[2050, 920, 0.58], // 23 depois volta e compra mais barato
	[1800, 880, 0.5], // 24 rótulo: a aposta que parece loucura
	[1800, 760, 0.42], // 25 falsa conclusão: já vende mais barato
	[1800, 680, 0.4], // 26 até que surge a dúvida
	[2100, 650, 0.38], // 27 como virar uma rede nacional
	[2700, 500, 0.46], // 28 repete o modelo cidade a cidade
	[2900, 440, 0.52], // 29 loja pequena, aluguel barato
	[2950, 420, 0.55], // 30 catálogo em vez de vitrine
	[3050, 400, 0.48], // 31 o formato se multiplica pelo interior
	[3100, 360, 0.44], // 32 terceira maior rede do Brasil
	[3100, 360, 0.42], // 33 rótulo: a multiplicação que ninguém viu vir
	[3100, 500, 0.44], // 34 na época, já passava de
	[3100, 500, 0.44], // 35 2 bilhões de reais em faturamento
	[2200, 850, 0.5], // 36 em 2025, a empresa teve
	[1450, 880, 0.52], // 37 quase 40 bilhões de reais em receita líquida
	[1450, 870, 0.58], // 38 tudo nasceu num ponto que ninguém queria
	[1450, 800, 0.62], // 39 pronto, você acabou de criar
	[1450, 800, 0.66], // 40 revelação: Magazine Luiza
];

// ---------- pessoas (sempre as mesmas, do início ao fim) ----------
const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#2F3E55", detalhe: "#fff"};
const CLI1 = {pele: "#C78A5E", cabelo: "#2B1B17", roupa: COR.turquesa, detalhe: "#fff"};
const CLI2 = {pele: "#8A5A3C", cabelo: "#1C1C1C", roupa: "#C9A6F4", detalhe: "#fff"};
const CLI3 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: COR.coral, detalhe: "#fff"};

// ---------- peças locais ----------
const LojaCara: React.FC<{cx: number; chao: number; cor: string}> = ({cx, chao, cor}) => (
	<g>
		<rect x={cx - 95} y={chao - 300} width={190} height={300} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
		<rect x={cx - 108} y={chao - 330} width={216} height={40} rx={6} fill={cor} stroke={N} strokeWidth={SW} />
		<rect x={cx - 28} y={chao - 150} width={56} height={150} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<rect x={cx - 75} y={chao - 240} width={50} height={70} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + 25} y={chao - 240} width={50} height={70} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

const Placa: React.FC<{texto: string; cor: string}> = ({texto, cor}) => (
	<g>
		<rect x={-110} y={-44} width={220} height={66} rx={10} fill={cor} stroke={N} strokeWidth={6} />
		<text y={10} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={38} fill={cor === COR.amarelo ? N : "#fff"}>
			{texto}
		</text>
	</g>
);

// caixas da loja atual: eletro (tevê), brinquedo (boneca) e móvel (armário)
const Produto: React.FC<{x: number; y: number; tipo: "tv" | "boneca" | "armario"}> = ({x, y, tipo}) => (
	<g transform={`translate(${x} ${y})`}>
		{tipo === "tv" && (
			<>
				<rect x={-46} y={-70} width={92} height={70} rx={6} fill="#9BD0F0" stroke={N} strokeWidth={5} />
				<rect x={-30} y={-58} width={60} height={42} fill="#fff" stroke={N} strokeWidth={3} />
			</>
		)}
		{tipo === "boneca" && (
			<>
				<circle cy={-78} r={20} fill="#F2C6A0" stroke={N} strokeWidth={4} />
				<path d="M -24 0 L -18 -56 L 18 -56 L 24 0 Z" fill={COR.coral} stroke={N} strokeWidth={5} strokeLinejoin="round" />
			</>
		)}
		{tipo === "armario" && (
			<>
				<rect x={-34} y={-96} width={68} height={96} fill="#B9824F" stroke={N} strokeWidth={5} />
				<line x1={0} y1={-96} x2={0} y2={0} stroke={N} strokeWidth={4} />
				<circle cx={-10} cy={-48} r={3} fill={N} />
				<circle cx={10} cy={-48} r={3} fill={N} />
			</>
		)}
	</g>
);

const Catalogo: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-38} y={-50} width={76} height={50} rx={4} fill="#fff" stroke={N} strokeWidth={5} />
		<rect x={-38} y={-50} width={10} height={50} fill="#8A5A3C" stroke={N} strokeWidth={3} />
		{[0, 1, 2].map((i) => (
			<line key={i} x1={-16} y1={-38 + i * 12} x2={26} y2={-38 + i * 12} stroke={N} strokeWidth={3} />
		))}
	</g>
);

const Tela: React.FC<{x: number; y: number; teclado?: boolean}> = ({x, y, teclado}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-34} y={-70} width={68} height={56} rx={6} fill="#EFE6D6" stroke={N} strokeWidth={5} />
		<rect x={-26} y={-62} width={52} height={40} fill="#7FD1C7" stroke={N} strokeWidth={3} />
		<rect x={-12} y={-14} width={24} height={14} fill="#B9824F" stroke={N} strokeWidth={3} />
		{teclado && <rect x={-30} y={0} width={60} height={14} rx={3} fill="#fff" stroke={N} strokeWidth={3} />}
	</g>
);

// Brasil (silhueta estilizada), molde de src/EscadaMundo.tsx (BR + CIDADES), adaptado pra este mundo.
const BR = "M 36 6 L 44 9 L 50 12 L 58 8 L 66 14 L 72 20 L 80 22 L 90 28 L 94 35 L 90 44 L 84 52 L 80 62 L 74 72 L 68 78 L 62 86 L 56 92 L 52 100 L 44 92 L 40 84 L 38 76 L 30 72 L 28 64 L 20 58 L 14 52 L 6 46 L 4 38 L 10 32 L 18 28 L 22 20 L 30 16 L 34 10 Z";
const CIDADES: [number, number][] = [[62, 78], [70, 70], [58, 54], [82, 48], [60, 18], [36, 24]];
const MX = 3000;
const MY = 420;
const MK = 5.4;
const mp = (px: number, py: number): [number, number] => [MX + px * MK, MY + py * 5.1];

export const MundoMagazineLuiza: React.FC<{inicios: number[]}> = ({inicios: S}) => {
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

	const CX = 1450; // nossa loja (ponto barato)
	const RX = 2050; // loja concorrente

	// você: o dono da lojinha, um personagem só, do início ao fim
	const voce = (() => {
		if (t < A(5)) return null;
		if (t < A(9)) return {x: 420, y: 1200, expr: t < A(6) ? "feliz" : t < A(7) ? "pensativo" : "triste"};
		if (t < A(12)) {
			const x = lerp(600, CX - 40, ease(clamp((t - A(9)) / (A(11) - A(9) + 0.2))));
			return {x, y: 1200, expr: "neutro"};
		}
		if (t < A(21)) return {x: CX - 40, y: 1200, expr: t < A(17) ? "pensativo" : "feliz"};
		return {x: CX - 40, y: 1200, expr: t < A(24) ? "neutro" : "feliz"};
	})();

	// cliente: escolhe no catálogo, depois desconfia, vai conferir a concorrência e volta pra comprar (cenas 17-24)
	const cliente = (() => {
		if (t < A(17)) return null;
		if (t < A(19)) return {x: CX + 60, y: 1200, expr: "neutro" as const};
		if (t < A(22)) return {x: CX + 60, y: 1200, expr: "pensativo" as const};
		if (t < A(23)) return {x: lerp(CX + 60, RX, ease(clamp((t - A(22)) / (A(23) - A(22) + 0.2)))), y: 1200, expr: "neutro" as const};
		if (t < A(24)) return {x: lerp(RX, CX + 60, ease(clamp((t - A(23)) / (A(24) - A(23) + 0.2)))), y: 1200, expr: "feliz" as const};
		return {x: CX + 60, y: 1200, expr: "feliz" as const};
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

				{/* loja atual (variedade: eletro, brinquedo, móvel) na cena 5 */}
				<g>
					<rect x={100} y={880} width={320} height={320} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
					<rect x={84} y={850} width={352} height={40} fill="#9BD0F0" stroke={N} strokeWidth={SW} />
					<rect x={120} y={960} width={280} height={200} fill="#BFE6F2" opacity={0.5} stroke={N} strokeWidth={4} />
					<Produto x={190} y={1130} tipo="tv" />
					<Produto x={260} y={1130} tipo="boneca" />
					<Produto x={330} y={1140} tipo="armario" />
				</g>

				{/* avenida cara do centro (etapa 1, cenas 7-8) */}
				<LojaCara cx={620} chao={1200} cor="#9BD0F0" />
				<LojaCara cx={840} chao={1200} cor="#F4A6B8" />
				<Pop t={t} de={A(7) + 0.2} ate={A(9)} ox={730} oy={840}>
					<g transform="translate(730 840)">
						<Placa texto="CARO" cor={COR.coral} />
					</g>
				</Pop>

				{/* placas da cena 9-10: ALUGA-SE e BARATO, perto da nossa loja */}
				<Pop t={t} de={A(9) + 0.2} ate={A(12)} ox={CX - 260} oy={840}>
					<g transform={`translate(${CX - 260} 840)`}>
						<Placa texto="ALUGA-SE" cor="#fff" />
					</g>
				</Pop>
				<Pop t={t} de={A(10) + 0.2} ate={A(12)} ox={CX - 10} oy={760}>
					<g transform={`translate(${CX - 10} 760) rotate(-5)`}>
						<Placa texto="BARATO" cor={COR.amarelo} />
					</g>
				</Pop>

				{/* a nossa loja: persiste da cena 11 até a revelação */}
				<g>
					<rect x={CX - 170} y={1200 - 290} width={340} height={290} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
					<path d={`M ${CX - 190} ${1200 - 320} L ${CX - 170} ${1200 - 360} L ${CX + 170} ${1200 - 360} L ${CX + 190} ${1200 - 320} Z`} fill={t >= A(40) ? COR.amarelo : "#C9D4E8"} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
					{t >= A(40) && (
						<text x={CX} y={1200 - 328} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill={N} letterSpacing={1}>
							MAGAZINE LUIZA
						</text>
					)}
					<rect x={CX - 42} y={1200 - 150} width={84} height={150} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
					<circle cx={CX + 32} cy={1200 - 78} r={6} fill={COR.amarelo} stroke={N} strokeWidth={2} />
					<rect x={CX - 150} y={1200 - 220} width={78} height={80} fill="#BFE6F2" stroke={N} strokeWidth={4} />
					<rect x={CX + 72} y={1200 - 220} width={78} height={80} fill="#BFE6F2" stroke={N} strokeWidth={4} />
				</g>

				{/* balcão vazio por dentro (cenas 12 em diante): sem produto exposto, só catálogo/vídeo/computador */}
				{t >= A(12) && (
					<g>
						<rect x={CX - 130} y={1030} width={260} height={120} fill="#B9824F" stroke={N} strokeWidth={6} />
						<rect x={CX - 140} y={1016} width={280} height={16} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					</g>
				)}
				{/* prateleira que fica vazia (cena 14) */}
				{t >= A(13) && t < A(14) + 0.5 && (
					<rect x={CX - 90} y={940} width={180} height={12} fill="#8A5A3C" stroke={N} strokeWidth={3} opacity={interpolate(t, [A(14), A(14) + 0.5], [1, 0.25], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})} />
				)}
				{/* catálogo, vídeo e computador no balcão (cena 16) */}
				<Pop t={t} de={A(16)} ox={CX - 60} oy={1016}>
					<Catalogo x={CX - 60} y={1016} />
				</Pop>
				<Pop t={t} de={A(16) + 0.2} ox={CX + 10} oy={1016}>
					<Tela x={CX + 10} y={1016} />
				</Pop>
				<Pop t={t} de={A(16) + 0.4} ox={CX + 90} oy={1016}>
					<Tela x={CX + 90} y={1016} teclado />
				</Pop>

				{/* loja concorrente, do outro lado da rua (etapa 3) */}
				<LojaCara cx={RX} chao={1200} cor="#F4C95D" />

				{/* você: um personagem só, do início ao fim */}
				{voce && <Pessoa x={voce.x} y={voce.y} s={0.78} tipo="pai" expr={voce.expr as "neutro" | "pensativo" | "triste" | "feliz"} {...VOCE} frente={voce.frente} />}

				{/* cliente que desconfia e vai conferir a concorrência (cenas 19-24) */}
				{cliente && <Pessoa x={cliente.x} y={cliente.y} s={0.72} tipo="mae" expr={cliente.expr} {...CLI1} espelhar={cliente.x > CX + 60} />}

				{/* interrogação gigante da falsa conclusão (cenas 25-27) */}
				<Pop t={t} de={A(25)} ate={A(28) - 0.05} ox={1900} oy={480}>
					<text x={1900} y={620} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={560} fill={COR.amarelo} stroke={N} strokeWidth={16} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* mapa do Brasil: o formato se multiplicando (cenas 28-33) */}
				<Pop t={t} de={A(28)} ox={MX + 50 * MK} oy={MY + 260}>
					<g>
						<rect x={MX - 50} y={MY - 40} width={100 * MK + 100} height={520 + 80} rx={30} fill="#fff" opacity={0.55} stroke={N} strokeWidth={6} />
						<path d={BR} transform={`translate(${MX} ${MY}) scale(${MK} 5.1)`} fill="#7FD1C7" stroke={N} strokeWidth={1} strokeLinejoin="round" />
						{CIDADES.map(([px, py], j) => {
							const [cx, cy] = mp(px, py);
							const acesa = j === 0 ? true : t >= A(29) + 0.3 * j;
							return (
								<g key={j}>
									<circle cx={cx} cy={cy} r={acesa ? 15 : 9} fill={j === 0 ? COR.coral : acesa ? COR.amarelo : "#fff"} stroke={N} strokeWidth={4} />
									{acesa && j > 0 && <Casinha x={cx} y={cy - 6} s={0.9} />}
								</g>
							);
						})}
					</g>
				</Pop>

				{/* mais lojas perto da matriz, no fechamento (cena 37): a fila que chega */}
				{t >= A(37) &&
					[
						{x: CX + 220, c: "#7FD1C7"},
						{x: CX - 250, c: "#C9A6F4"},
					].map((l, i) => (
						<Pop key={i} t={t} de={A(37) + 0.1 + 0.2 * i} ox={l.x} oy={1200}>
							<g transform={`translate(${l.x} 1200) scale(0.6)`}>
								<rect x={-120} y={-220} width={240} height={220} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
								<rect x={-136} y={-250} width={272} height={34} fill={l.c} stroke={N} strokeWidth={SW} />
								<rect x={-28} y={-130} width={56} height={130} fill="#8A5A3C" stroke={N} strokeWidth={4} />
							</g>
						</Pop>
					))}
				{/* fila de clientes felizes, no fechamento (cena 37-38) */}
				{t >= A(37) &&
					[CX + 110, CX + 160, CX + 205].map((x, i) => (
						<Pop key={i} t={t} de={A(37) + 0.15 * i} ox={x} oy={1200}>
							<Pessoa x={x} y={1200} s={0.56} tipo={i % 2 ? "mae" : "pai"} expr="feliz" {...[CLI1, CLI2, CLI3][i]} />
						</Pop>
					))}
			</svg>

			{/* véu escuro para os números do fechamento (cenas 34-37) e véu amarelo da revelação (40) */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: N,
					opacity: interpolate(t, [A(34), A(34) + 0.5, A(38) - 0.1, A(38) + 0.4], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}),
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
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA DE" num="QUASE 40 BI" base="DE REAIS POR ANO" numFonte={140} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(5) + 0.2} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="interior de SP, 1992" cor={COR.amarelo} rot={-3} fonte={46} />
			</Sobre>
			<Sobre t={t} de={A(11) + 0.1} ate={A(12)} oy={450}>
				<Rotulo texto="Esse é o endereço que ninguém quer" />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.1} ate={A(19)} oy={450}>
				<Rotulo texto="Essa é a loja vazia que vende" />
			</Sobre>
			<Sobre t={t} de={A(24) + 0.1} ate={A(25)} oy={450}>
				<Rotulo texto="Essa é a aposta que parece loucura" />
			</Sobre>
			<Sobre t={t} de={A(33) + 0.1} ate={A(34)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a multiplicação que ninguém viu vir" cor={COR.amarelo} rot={-3} fonte={38} />
			</Sobre>
			<Sobre t={t} de={A(34) + 0.2} ate={A(36) - 0.05} oy={650}>
				<Cartao x={130} y={500} w={820} topo="NA ÉPOCA, JÁ PASSAVA DE" num="2 BI" base="DE REAIS EM FATURAMENTO" numFonte={150} baseFonte={36} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.2} ate={A(38) - 0.05} oy={650}>
				<Cartao x={110} y={480} w={860} topo="EM 2025, A EMPRESA TEVE" num="QUASE 40 BI" base="DE REAIS EM RECEITA LÍQUIDA" numFonte={140} baseFonte={34} />
			</Sobre>
			<Sobre t={t} de={A(38) + 0.2} ate={A(40)} oy={450}>
				<Etq x={70} y={430} texto="um ponto que ninguém queria" cor="#fff" rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(40) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 82, color: COR.coral, lineHeight: 1.1}}>O MAGAZINE LUIZA</div>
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
