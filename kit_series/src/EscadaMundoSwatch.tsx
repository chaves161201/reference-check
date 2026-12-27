import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {useCamera, clamp, N, Pop, Sobre, Rotulo, Nuvem, Chao, type Pose} from "./escadaLib";

// Escada, Swatch (27/12/2026, produção noturna sessão 02:11): UM mundo só, da esquerda pra direita —
// fábrica suíça original -> fábrica rival fundida -> passarela de moda -> globo com lojas pelo mundo -> volta à fábrica.
// Nenhum nome, logo ou cor de marca reais até a última frase.

const PPF = [4, 7, 6, 6, 6, 8, 7, 6, 7, 7, 6, 7, 6, 7, 7, 6, 7, 6, 6, 6, 6, 6, 6, 7, 5, 7, 6, 6, 7, 7, 7, 6, 6, 6, 6, 6, 7];

// cenas (1 por frase). Foco = ponto do mundo que aparece em (540,760) da tela.
const POSES: Pose[] = [
	[500, 700, 0.42], [500, 700, 0.43], [500, 700, 0.44], [500, 700, 0.45], // 1-4 gancho: fábrica minúscula
	[300, 950, 0.9], [550, 850, 0.8], [800, 900, 0.75], [800, 900, 0.82], [500, 650, 0.6], [350, 950, 0.65], [500, 700, 0.5], // 5-11 crise
	[950, 900, 0.55], [1250, 800, 0.6], [1320, 750, 0.85], [1320, 750, 0.9], [1320, 950, 0.7], [1100, 800, 0.5], // 12-17 fusão
	[1700, 850, 0.55], [2000, 800, 0.6], [2200, 800, 0.65], [2400, 800, 0.8], [2500, 800, 0.85], [2300, 800, 0.5], // 18-23 moda
	[2500, 700, 0.42], [2800, 500, 0.35], [3100, 400, 0.4], // 24-26 falsa conclusão
	[3500, 500, 0.55], [3600, 450, 0.6], [3400, 950, 0.7], [3300, 1000, 0.75], [3500, 600, 0.45], // 27-31 mundo
	[3500, 500, 0.5], [3200, 550, 0.45], [2200, 650, 0.4], [1200, 700, 0.42], [500, 700, 0.45], [500, 700, 0.5], // 32-37 fechamento
];

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#5A6B8A", detalhe: "#fff"};
const CLI1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#C46A4A", detalhe: "#fff"};
const CLI2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"};
const CLI3 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#3B6EA5", detalhe: "#fff"};

// relógio simples (mostrador redondo + pulseira), cor livre.
const Relogio: React.FC<{x: number; y: number; s?: number; cor?: string; mostrador?: string}> = ({x, y, s = 1, cor = "#fff", mostrador = "#fff"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-14} y={-54} width={28} height={30} rx={6} fill={cor} stroke={N} strokeWidth={4} />
		<rect x={-14} y={24} width={28} height={30} rx={6} fill={cor} stroke={N} strokeWidth={4} />
		<circle r={34} fill={mostrador} stroke={N} strokeWidth={5} />
		<line x1={0} y1={0} x2={0} y2={-18} stroke={N} strokeWidth={4} strokeLinecap="round" />
		<line x1={0} y1={0} x2={12} y2={6} stroke={N} strokeWidth={4} strokeLinecap="round" />
	</g>
);

// painel com gráfico de linha caindo (crise)
const Grafico: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-120} y={-100} width={240} height={160} rx={10} fill="#fff" stroke={N} strokeWidth={5} />
		<path d="M -95 -60 L -30 -50 L 30 10 L 95 55" fill="none" stroke={COR.coral} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
		<circle cx={95} cy={55} r={9} fill={COR.coral} />
	</g>
);

// globo: meridianos + pinos (sem silhueta de continentes, mundo inteiro)
const CIDADES_G: [number, number][] = [
	[0, -1], [0.7, -0.55], [-0.75, -0.3], [0.3, 0.75], [-0.5, 0.65], [0.85, 0.35], [-0.9, 0.1],
];
const Globo: React.FC<{t: number; de: number; cx: number; cy: number; r: number}> = ({t, de, cx, cy, r}) => (
	<g transform={`translate(${cx} ${cy})`}>
		<circle r={r} fill="#BFE6F2" stroke={N} strokeWidth={7} />
		{[-0.66, -0.33, 0, 0.33, 0.66].map((k, i) => (
			<ellipse key={i} cx={0} cy={0} rx={r * Math.sqrt(1 - k * k)} ry={r} fill="none" stroke={N} strokeWidth={3} opacity={0.5} />
		))}
		{[-0.5, 0, 0.5].map((k, i) => (
			<ellipse key={i} cx={0} cy={k * r} rx={r} ry={r * 0.3} fill="none" stroke={N} strokeWidth={3} opacity={0.5} />
		))}
		{CIDADES_G.map(([px, py], j) => {
			const acesa = t >= de + 0.14 * j;
			const especial = j === 1; // pino do colab com artista (frase 28)
			return (
				<circle
					key={j}
					cx={px * r}
					cy={py * r}
					r={acesa ? (especial ? 17 : 13) : 8}
					fill={acesa ? (especial ? COR.amarelo : COR.coral) : "#fff"}
					stroke={N}
					strokeWidth={4}
				/>
			);
		})}
	</g>
);

export const MundoSwatch: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const {t, viewBox} = useCamera(POSES, S);
	const A = (i: number) => S[i - 1];

	// fábrica rival (zona B) e passarela (zona C) entram em cena e ficam
	const fabricaB = clamp((t - A(12)) / 0.5);
	const corQuatroPinos = t >= A(32); // destaque "1 de cada 4" no globo

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
		<svg width={W} height={H} viewBox={viewBox} style={{position: "absolute", inset: 0}}>
			<rect x={-3000} y={-2500} width={12000} height={3800} fill="#CFE8F7" />
			{/* céu e nuvens */}
			{[[0, 60, 1], [700, -40, 1.1], [1500, 20, 1], [2300, -60, 1.2], [3100, 40, 1], [3900, -20, 1.1]].map(([x, y, s], i) => (
				<Nuvem key={i} x={x} y={y} s={s} />
			))}
			<Chao xa={-500} xb={4300} y={1200} />

			{/* ===== ZONA A: fábrica original (crise) ===== */}
			<g>
				<rect x={220} y={760} width={420} height={440} fill="#F3E6D0" stroke={N} strokeWidth={8} />
				<rect x={200} y={730} width={460} height={50} fill={COR.coral} stroke={N} strokeWidth={8} />
				<rect x={400} y={940} width={60} height={260} fill="#8A5A3C" stroke={N} strokeWidth={5} />
				<rect x={260} y={820} width={100} height={90} fill="#BFE6F2" stroke={N} strokeWidth={5} />
				{/* prateleira de relógios de precisão (frase 6) */}
				<Pop t={t} de={A(6)} ox={560} oy={880}>
					<g>
						<rect x={500} y={840} width={140} height={90} fill="#fff" opacity={0.6} stroke={N} strokeWidth={4} />
						{[0, 1, 2].map((i) => (
							<Relogio key={i} x={525 + i * 45} y={880} s={0.6} cor="#D8D8E0" mostrador="#fff" />
						))}
					</g>
				</Pop>
				{/* gráfico de vendas caindo (frase 9) */}
				<Pop t={t} de={A(9)} ox={480} oy={820}>
					<Grafico x={480} y={800} s={0.75} />
				</Pop>
			</g>

			{/* vitrine do "você" original — some na crise, reaparece cheia no fechamento (frase 36) */}
			<Pop t={t} de={A(36)} ox={420} oy={850}>
				<g>
					<rect x={370} y={810} width={100} height={80} fill="#BFE6F2" opacity={0.7} stroke={N} strokeWidth={4} />
					{[0, 1, 2, 3].map((i) => (
						<Relogio key={i} x={390 + (i % 2) * 40} y={830 + Math.floor(i / 2) * 36} s={0.4} cor={[COR.coral, COR.amarelo, COR.turquesa, "#C9A6F4"][i]} mostrador="#fff" />
					))}
				</g>
			</Pop>

			{/* banca dos digitais japoneses (frases 7-8), mais baratos e precisos */}
			<Pop t={t} de={A(7)} ate={A(12)} ox={820} oy={1050}>
				<g transform="translate(820 1050)">
					<rect x={-110} y={-120} width={220} height={120} fill="#E6DDC9" stroke={N} strokeWidth={6} />
					{[0, 1, 2, 3].map((i) => (
						<rect key={i} x={-85 + i * 50} y={-90} width={36} height={56} rx={6} fill="#2F3E55" stroke={N} strokeWidth={4} />
					))}
					<Pop t={t} de={A(8)} ox={0} oy={-140}>
						<g transform="translate(0 -150)">
							<rect x={-70} y={-30} width={140} height={54} rx={8} fill={COR.amarelo} stroke={N} strokeWidth={5} />
							<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill={N}>
								BARATO
							</text>
						</g>
					</Pop>
				</g>
			</Pop>

			{/* lojinhas vizinhas fechando (frase 10) */}
			{[600, 940, 1030].map((x, i) => (
				<Pop key={i} t={t} de={A(10) + 0.15 * i} ate={A(12)} ox={x} oy={1150}>
					<g transform={`translate(${x} 1150)`}>
						<rect x={-50} y={-110} width={100} height={110} fill="#D9D2C2" stroke={N} strokeWidth={5} />
						<line x1={-50} y1={-110} x2={50} y2={0} stroke={COR.coral} strokeWidth={9} />
						<line x1={50} y1={-110} x2={-50} y2={0} stroke={COR.coral} strokeWidth={9} />
					</g>
				</Pop>
			))}

			{/* pessoas indo embora (frase 10) */}
			{t >= A(10) && t < A(12) && (
				<>
					<Pessoa x={700} y={1200} s={0.5} tipo="pai" expr="triste" {...CLI1} espelhar />
					<Pessoa x={760} y={1200} s={0.46} tipo="mae" expr="triste" {...CLI2} espelhar />
				</>
			)}

			{/* você: etapa 1 (zona A) */}
			{t >= A(5) && t < A(12) && (
				<Pessoa x={320} y={1200} s={0.85} tipo="pai" expr={t < A(7) ? "feliz" : t < A(9) ? "neutro" : t < A(11) ? "triste" : "pensativo"} {...VOCE} bracoD={t < A(6) ? [70, -430] : undefined} />
			)}

			{/* ===== ZONA B: fábrica rival fundida ===== */}
			{/* parede entre A e B, abre na fusão */}
			<g opacity={1 - fabricaB}>
				<rect x={900} y={960} width={20} height={240} fill="#8C93A8" stroke={N} strokeWidth={4} />
			</g>
			<Pop t={t} de={A(12)} ox={1300} oy={980}>
				<g>
					<rect x={1100} y={800} width={420} height={400} fill="#E7D3B0" stroke={N} strokeWidth={8} />
					<rect x={1080} y={770} width={460} height={50} fill={COR.turquesa} stroke={N} strokeWidth={8} />
					<rect x={1280} y={940} width={60} height={260} fill="#8A5A3C" stroke={N} strokeWidth={5} />
				</g>
			</Pop>

			{/* mesa de projeto com relógio desmontado (frases 13-16); ícones ficam bem acima das cabeças das pessoas */}
			<Pop t={t} de={A(13)} ate={A(18)} ox={1320} oy={980}>
				<g transform="translate(1320 980)">
					<rect x={-160} y={-20} width={320} height={40} fill="#B9824F" stroke={N} strokeWidth={6} />
					{/* peças (91 -> 51): bolinhas diminuindo (frase 14) */}
					<Pop t={t} de={A(14)} ate={A(15)} ox={0} oy={-220}>
						<g>
							{Array.from({length: 10}).map((_, i) => (
								<circle key={i} cx={-70 + (i % 5) * 36} cy={-220 - Math.floor(i / 5) * 32} r={11} fill="#C9C9D6" stroke={N} strokeWidth={3} />
							))}
						</g>
					</Pop>
					{/* aço -> plástico (frase 15) */}
					<Pop t={t} de={A(15)} ox={0} oy={-220}>
						<g transform="translate(0 -220)">
							<rect x={-60} y={-36} width={120} height={72} rx={10} fill={COR.turquesa} stroke={N} strokeWidth={5} />
							<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={26} fill={N}>
								PLÁSTICO
							</text>
						</g>
					</Pop>
					{/* preço mais baixo (frase 16) */}
					<Pop t={t} de={A(16)} ox={0} oy={-320}>
						<g transform="translate(0 -320) rotate(-6)">
							<rect x={-80} y={-34} width={160} height={54} rx={8} fill={COR.amarelo} stroke={N} strokeWidth={5} />
							<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill={N}>
								+ BARATO
							</text>
						</g>
					</Pop>
				</g>
			</Pop>

			{/* você: etapa 2 (zona B), mesa de projeto */}
			{t >= A(12) && t < A(18) && <Pessoa x={1570} y={1200} s={0.8} tipo="pai" expr={t < A(14) ? "pensativo" : "feliz"} {...VOCE} bracoD={[90, -260]} />}
			{/* sócio (rival) ao lado */}
			{t >= A(12) && t < A(18) && <Pessoa x={1060} y={1200} s={0.75} tipo="mae" expr="feliz" {...CLI1} espelhar bracoE={[-90, -260]} />}

			{/* ===== ZONA C: passarela de moda ===== */}
			<rect x={1850} y={1150} width={1100} height={60} fill="#9AA3C7" stroke={N} strokeWidth={6} />
			{/* varal com relógios coloridos entrando como "coleção" (frases 21-22); bem acima da cabeça de quem desfila */}
			<line x1={1950} y1={540} x2={2800} y2={540} stroke={N} strokeWidth={6} />
			{[
				{x: 2000, cor: COR.coral, de: 21},
				{x: 2150, cor: COR.amarelo, de: 21},
				{x: 2300, cor: COR.turquesa, de: 21.2},
				{x: 2450, cor: "#C9A6F4", de: 22},
				{x: 2600, cor: "#F4A6B8", de: 22.2},
				{x: 2750, cor: "#9BD0F0", de: 22.4},
			].map((o, i) => (
				<Pop key={i} t={t} de={A(21) + 0.15 * i} ox={o.x} oy={580}>
					<g transform={`translate(${o.x} 540)`}>
						<line x1={0} y1={0} x2={0} y2={40} stroke={N} strokeWidth={4} />
						<Relogio x={0} y={90} s={0.85} cor={o.cor} mostrador="#fff" />
					</g>
				</Pop>
			))}

			{/* você: etapa 3 (zona C), apresentando a coleção */}
			{t >= A(18) && t < A(27) && (
				<Pessoa x={2250} y={1150} s={0.85} tipo="pai" expr={t < A(20) ? "pensativo" : "sonhando"} {...VOCE} bracoD={t >= A(20) ? [110, -400] : undefined} bracoE={t >= A(20) ? [-110, -400] : undefined} />
			)}

			{/* ===== FALSA CONCLUSÃO: checks + interrogação ===== */}
			{[
				{x: 500, y: 650},
				{x: 1320, y: 700},
				{x: 2300, y: 650},
			].map((c, i) => (
				<Pop key={i} t={t} de={A(24) + 0.2 + 0.2 * i} ate={A(26)} ox={c.x} oy={c.y}>
					<g transform={`translate(${c.x} ${c.y})`}>
						<circle r={70} fill={COR.turquesa} stroke={N} strokeWidth={8} />
						<path d="M -32 2 L -8 28 L 36 -26" fill="none" stroke={N} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
					</g>
				</Pop>
			))}
			<Pop t={t} de={A(26)} ate={A(27) + 0.1} ox={3100} oy={300}>
				<text x={3100} y={420} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={700} fill={COR.amarelo} stroke={N} strokeWidth={18} paintOrder="stroke">
					?
				</text>
			</Pop>

			{/* ===== ZONA D: globo com lojas pelo mundo ===== */}
			<Pop t={t} de={A(27)} ox={3600} oy={450}>
				<Globo t={t} de={A(27)} cx={3600} cy={450} r={290} />
			</Pop>
			{/* destaque "1 de cada 4" no fechamento: anel ao redor do globo */}
			{corQuatroPinos && (
				<circle cx={3600} cy={450} r={330} fill="none" stroke={COR.amarelo} strokeWidth={10} strokeDasharray="30 20" opacity={interpolate(t, [A(32), A(32) + 0.4], [0, 0.9], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})} />
			)}

			{/* vitrine da loja (frases 29-30) */}
			<g>
				<rect x={3280} y={960} width={260} height={240} fill="#FFF6E3" stroke={N} strokeWidth={8} />
				<rect x={3310} y={990} width={200} height={140} fill="#BFE6F2" stroke={N} strokeWidth={5} />
				{[0, 1, 2, 3, 4, 5].map((i) => (
					<Relogio key={i} x={3345 + (i % 3) * 65} y={1030 + Math.floor(i / 3) * 70} s={0.42} cor={[COR.coral, COR.amarelo, COR.turquesa][i % 3]} mostrador="#fff" />
				))}
			</g>
			{/* fila de clientes (frase 30) */}
			{[3620, 3680, 3740, 3800].map((x, i) => (
				<Pop key={i} t={t} de={A(30) + 0.15 * i} ate={A(32)} ox={x} oy={1200}>
					<Pessoa x={x} y={1200} s={0.55} tipo={i % 2 ? "mae" : "pai"} expr="feliz" {...[CLI1, CLI2, CLI3, CLI1][i]} />
				</Pop>
			))}

			{/* você: etapa 4 (zona D), ao lado da vitrine */}
			{t >= A(27) && t < A(32) && <Pessoa x={3230} y={1200} s={0.75} tipo="pai" expr="feliz" {...VOCE} bracoD={[90, -260]} />}

		</svg>

			{/* rótulos (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={90} y={520} w={900} topo="UMA EMPRESA DE" num="QUASE 7 BI" base="DE FRANCOS SUÍÇOS" numFonte={130} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(11) + 0.1} ate={A(12)} oy={450}>
				<Rotulo texto="Esse é o fundo do poço" />
			</Sobre>
			<Sobre t={t} de={A(17) + 0.1} ate={A(18)} oy={450}>
				<Rotulo texto="Essa é a fusão que ninguém apostava" />
			</Sobre>
			<Sobre t={t} de={A(23) + 0.1} ate={A(24)} oy={450}>
				<Rotulo texto="Essa é a virada de moda" />
			</Sobre>
			<Sobre t={t} de={A(31) + 0.1} ate={A(32)} oy={450}>
				<Rotulo texto="Essa é a corrida pelo próximo modelo" />
			</Sobre>
			<Sobre t={t} de={A(34) + 0.1} ate={A(36) - 0.05} oy={650}>
				<Cartao x={110} y={480} w={860} topo="HOJE, A EMPRESA VENDE" num="QUASE 7 BI" base="DE FRANCOS SUÍÇOS/ANO" numFonte={130} baseFonte={36} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.2} ate={A(37)} oy={450}>
				<Rotulo texto="o fundo do poço" />
			</Sobre>
			<Sobre t={t} de={A(37) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, lineHeight: 1.05}}>A SWATCH</div>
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

export const PPF_SWATCH = PPF;
