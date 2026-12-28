import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {useCamera, N, Pop, Sobre, Rotulo, Nuvem, Chao, type Pose} from "./escadaLib";

// Escada, Natura (28/12/2026, produção noturna sessão 02:11): UM mundo só, da esquerda pra direita —
// a lojinha de 1969 -> a rua de casas (consultoria porta a porta) -> o mapa do Brasil -> volta à lojinha, agora maior.
// Nenhum nome, logo ou cor de marca reais até a última frase.

const PPF = [4, 7, 6, 6, 5, 5, 7, 6, 7, 7, 7, 7, 6, 8, 4, 4, 7, 5, 5, 8, 7, 5, 5, 5, 6, 7, 9, 8, 7, 6, 7, 5, 6, 8, 7];

// cenas (1 por frase). Foco = ponto do mundo que aparece em (540,760) da tela.
const POSES: Pose[] = [
	[520, 850, 0.55], [520, 850, 0.56], [520, 850, 0.57], [520, 850, 0.58], // 1-4 gancho: a lojinha
	[520, 950, 0.72], [520, 950, 0.74], [500, 920, 0.58], [520, 950, 0.68], [590, 860, 0.95], [590, 830, 1.1], [520, 900, 1.0], [540, 900, 1.05], [520, 900, 0.92], // 5-13 etapa 1
	[760, 950, 0.55], [1150, 950, 0.5], [1450, 950, 0.55], [1680, 950, 0.72], [1680, 900, 0.95], [1680, 880, 1.05], [1850, 950, 0.6], [1680, 900, 0.85], // 14-21 etapa 2
	[1150, 760, 0.4], [1150, 700, 0.4], [1750, 650, 0.42], [1750, 650, 0.42], // 22-25 falsa conclusão
	[2900, 300, 0.5], [2900, 300, 0.55], [2900, 280, 0.65], [2900, 280, 0.5], [2900, 280, 0.55], [2900, 280, 0.6], // 26-31 etapa 3
	[1150, 760, 0.4], [1150, 760, 0.4], [650, 900, 0.65], [520, 880, 0.75], // 32-35 fechamento
];

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#C46A4A", detalhe: "#fff"};
const CLI1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#7A5C8A", detalhe: "#fff"};
const CLI2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#3B6EA5", detalhe: "#fff"};
const CONSULT = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#7FD1C7", detalhe: "#fff"};
const DONA_CASA = {pele: "#E0B088", cabelo: "#4A2F1C", roupa: "#F4C95D", detalhe: "#fff"};

// potinho de creme e frasco de perfume, cor livre (sem logotipo)
const Pote: React.FC<{x: number; y: number; cor: string; s?: number}> = ({x, y, cor, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-24} y={-50} width={48} height={50} rx={10} fill={cor} stroke={N} strokeWidth={5} />
		<rect x={-17} y={-66} width={34} height={18} rx={5} fill="#fff" stroke={N} strokeWidth={5} />
	</g>
);
const FrascoPerfume: React.FC<{x: number; y: number; cor: string; s?: number}> = ({x, y, cor, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-26} y={-56} width={52} height={56} rx={9} fill={cor} stroke={N} strokeWidth={5} />
		<rect x={-10} y={-76} width={20} height={22} rx={5} fill={COR.amarelo} stroke={N} strokeWidth={4} />
	</g>
);

// Brasil (silhueta estilizada, mesma base usada no Boticário) em caixa 100x100
const BR = "M 36 6 L 44 9 L 50 12 L 58 8 L 66 14 L 72 20 L 80 22 L 90 28 L 94 35 L 90 44 L 84 52 L 80 62 L 74 72 L 68 78 L 62 86 L 56 92 L 52 100 L 44 92 L 40 84 L 38 76 L 30 72 L 28 64 L 20 58 L 14 52 L 6 46 L 4 38 L 10 32 L 18 28 L 22 20 L 30 16 L 34 10 Z";
const CIDADES: [number, number][] = [[60, 80], [62, 75], [72, 72], [66, 62], [58, 56], [84, 50], [92, 40], [82, 26], [62, 16], [36, 26], [50, 90]];
const MX = 2900;
const MY = -150;
const MK = 6.6;
const mp = (px: number, py: number): [number, number] => [MX + px * MK, MY + py * 6.4];

export const MundoNatura: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const {t, viewBox} = useCamera(POSES, S);
	const A = (i: number) => S[i - 1];

	// fachada da lojinha: cai na visita ao interior (11-13) e volta no fechamento (14 em diante)
	const fachada = (() => {
		const sai = interpolate(t, [A(11), A(11) + 0.4], [1, 0.08], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
		const volta = interpolate(t, [A(14), A(14) + 0.4], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
		return t < A(14) ? sai : Math.max(sai, volta);
	})();

	// casa visitada (zona de casas)
	const CX2 = 1680;
	const luzMapa = (j: number) => (t >= A(26) + 0.4 + j * 0.45 ? 1 : 0);

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={viewBox} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={12000} height={3800} fill="#CFE8F7" />
				{[[-200, 60, 1.2], [600, -60, 1], [1400, 20, 1.1], [2200, -80, 1.3], [3000, -320, 1], [3700, -40, 1.2]].map(([x, y, s], i) => (
					<Nuvem key={i} x={x} y={y} s={s} />
				))}
				<Chao xa={-500} xb={4200} y={1200} />

				{/* ===== ZONA 1: a lojinha e o mercado ===== */}
				{/* duas lojas grandes e caras da concorrência */}
				<g>
					<rect x={-10} y={880} width={220} height={320} fill="#FFF6E3" stroke={N} strokeWidth={7} />
					<rect x={-22} y={850} width={244} height={50} fill="#F4A6B8" stroke={N} strokeWidth={7} />
					<rect x={70} y={1040} width={56} height={160} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					<rect x={820} y={880} width={220} height={320} fill="#FFF6E3" stroke={N} strokeWidth={7} />
					<rect x={808} y={850} width={244} height={50} fill="#9BD0F0" stroke={N} strokeWidth={7} />
					<rect x={900} y={1040} width={56} height={160} fill="#8A5A3C" stroke={N} strokeWidth={5} />
				</g>
				{/* tags "CARO" sobre cada loja grande (frases 7-8), longe da sua lojinha */}
				{[110, 930].map((x, i) => (
					<Pop key={i} t={t} de={A(7) + 0.1 + i * 0.15} ate={A(9)} ox={x} oy={760}>
						<g transform={`translate(${x} 760) rotate(${i ? 4 : -4})`}>
							<rect x={-85} y={-38} width={170} height={66} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={6} />
							<text y={10} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={42} fill={N}>
								CARO
							</text>
						</g>
					</Pop>
				))}

				{/* a sua lojinha */}
				<g>
					<rect x={330} y={1140} width={380} height={60} fill="#8A5A3C" stroke={N} strokeWidth={6} />
					<g opacity={fachada}>
						<rect x={300} y={820} width={440} height={380} fill="#FFF6E3" stroke={N} strokeWidth={8} />
						<path d="M 285 820 L 520 740 L 755 820 Z" fill={COR.coral} stroke={N} strokeWidth={8} strokeLinejoin="round" />
						<text x={520} y={800} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill={N} letterSpacing={3}>
							BELEZA
						</text>
						<rect x={340} y={960} width={100} height={180} fill="#8A5A3C" stroke={N} strokeWidth={6} />
						<rect x={470} y={870} width={160} height={120} fill="#BFE6F2" stroke={N} strokeWidth={5} />
					</g>
					{/* interior: balcão e prateleira (sempre desenhados; a fachada cobre quando fachada=1) */}
					<rect x={330} y={900} width={380} height={240} fill="#F3E6D0" stroke={N} strokeWidth={6} opacity={1 - fachada * 0.92} />
					<rect x={420} y={920} width={240} height={14} fill="#8A5A3C" opacity={1 - fachada * 0.92} />
					{[0, 1, 2, 3].map((i) => (
						<Pop key={i} t={t} de={A(11) + 0.15 * i} ox={450 + i * 45} oy={920}>
							{i % 2 ? <Pote x={450 + i * 45} y={920} cor={["#7FD1C7", "#F4A6A6", "#F4C95D", "#C9A6F4"][i]} s={0.85} /> : <FrascoPerfume x={450 + i * 45} y={920} cor={["#7FD1C7", "#F4A6A6", "#F4C95D", "#C9A6F4"][i]} s={0.7} />}
						</Pop>
					))}
				</g>

				{/* placa pendurada: CONSULTORIA (frases 9-13), bem acima do telhado pra não cobrir "BELEZA" */}
				<Pop t={t} de={A(9) + 0.15} ate={A(14)} ox={520} oy={600}>
					<g transform="translate(520 580)">
						<line x1={0} y1={-20} x2={0} y2={16} stroke={N} strokeWidth={5} />
						<rect x={-130} y={16} width={260} height={66} rx={8} fill="#fff" stroke={N} strokeWidth={6} />
						<text y={60} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={38} fill={COR.coral}>
							CONSULTORIA
						</text>
					</g>
				</Pop>
				{/* "VENDA" riscado (frase 10), ao lado da loja, longe da janela */}
				<Pop t={t} de={A(10) + 0.1} ate={A(11)} ox={850} oy={700}>
					<g transform="translate(850 700) rotate(-5)">
						<rect x={-90} y={-36} width={180} height={62} rx={8} fill="#fff" stroke={N} strokeWidth={6} />
						<text y={6} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={34} fill={N}>
							VENDA
						</text>
						<line x1={-80} y1={-2} x2={80} y2={-2} stroke={COR.coral} strokeWidth={10} strokeLinecap="round" />
					</g>
				</Pop>

				{/* você, na porta e depois atrás do balcão */}
				{t >= A(5) && t < A(14) && (
					<Pessoa
						x={t < A(9) ? 420 : 610}
						y={t < A(11) ? 1200 : 1120}
						s={t < A(11) ? 0.85 : 0.6}
						tipo="mae"
						expr={t < A(7) ? "feliz" : t < A(9) ? "pensativo" : t < A(11) ? "feliz" : "feliz"}
						{...VOCE}
						bracoD={t >= A(9) && t < A(10) ? [60, -300] : undefined}
					/>
				)}
				{/* clientes na loja (frases 11-13) */}
				{t >= A(11) + 0.1 && t < A(14) && (
					<>
						<Pop t={t} de={A(11) + 0.1} ox={370} oy={1120}>
							<Pessoa x={370} y={1120} s={0.55} tipo="mae" expr={t >= A(12) ? "feliz" : "pensativo"} {...CLI1} bracoD={t >= A(12) ? [70, -260] : undefined} frente={t >= A(12) ? <g transform="translate(76 -270)"><Pote x={0} y={0} cor="#F4A6A6" s={0.9} /></g> : undefined} />
						</Pop>
						<Pop t={t} de={A(11) + 0.3} ox={300} oy={1120}>
							<Pessoa x={300} y={1120} s={0.52} tipo="menina" expr={t >= A(12) ? "feliz" : "neutro"} {...CLI2} />
						</Pop>
					</>
				)}

				{/* ===== ZONA 2: a rua de casas ===== */}
				{[1320, 1500, 1860, 2040].map((x, i) => (
					<g key={i} transform={`translate(${x} 1200) scale(0.72)`}>
						<rect x={-140} y={0} width={280} height={90} fill="#8A5A3C" stroke={N} strokeWidth={6} />
						<rect x={-130} y={-230} width={260} height={230} fill={["#FFF6E3", "#F3E6D0", "#FFF6E3", "#F3E6D0"][i]} stroke={N} strokeWidth={7} />
						<path d="M -150 -230 L 0 -320 L 150 -230 Z" fill={["#9BD0F0", "#F4A6B8", "#C9A6F4", "#7FD1C7"][i]} stroke={N} strokeWidth={7} strokeLinejoin="round" />
						<rect x={-30} y={-130} width={60} height={130} fill="#8A5A3C" stroke={N} strokeWidth={5} />
						<rect x={-108} y={-180} width={64} height={80} fill="#BFE6F2" stroke={N} strokeWidth={5} />
						<rect x={44} y={-180} width={64} height={80} fill="#BFE6F2" stroke={N} strokeWidth={5} />
					</g>
				))}
				{/* a casa visitada, maior, com a porta aberta */}
				<g transform={`translate(${CX2} 1200)`}>
					<rect x={-170} y={0} width={340} height={100} fill="#8A5A3C" stroke={N} strokeWidth={7} />
					<rect x={-160} y={-280} width={320} height={280} fill="#F3E6D0" stroke={N} strokeWidth={8} />
					<path d="M -180 -280 L 0 -390 L 180 -280 Z" fill={COR.turquesa} stroke={N} strokeWidth={8} strokeLinejoin="round" />
					<rect x={-40} y={-150} width={80} height={150} fill="#8A5A3C" stroke={N} strokeWidth={6} />
					<rect x={-130} y={-210} width={80} height={90} fill="#BFE6F2" stroke={N} strokeWidth={5} />
					<rect x={50} y={-210} width={80} height={90} fill="#BFE6F2" stroke={N} strokeWidth={5} />
				</g>

				{/* dona da casa na porta (frases 17 em diante) */}
				{t >= A(17) && t < A(22) && <Pessoa x={CX2 - 10} y={1200} s={0.62} tipo="mae" expr={t >= A(18) ? "feliz" : "surpreso"} {...DONA_CASA} />}

				{/* "você" leva a consultoria pra dentro das casas (frases 14-19) */}
				{t >= A(14) && t < A(20) && (() => {
					const x = t < A(17) ? interpolate(t, [A(14), A(17)], [700, CX2 + 90], {extrapolateLeft: "clamp", extrapolateRight: "clamp"}) : CX2 + 90;
					return <Pessoa x={x} y={1200} s={0.62} tipo="mae" expr="feliz" {...VOCE} frente={t >= A(19) ? <g transform="translate(-70 -260)"><Pote x={0} y={0} cor="#7FD1C7" s={0.6} /></g> : undefined} />;
				})()}
				{/* tag "VENDEDORA" riscada e "CONSULTORA" (frases 18-19) */}
				<Pop t={t} de={A(18) + 0.1} ate={A(19) + 0.5} ox={1680} oy={700}>
					<g transform="translate(1680 680) rotate(-4)">
						<rect x={-150} y={-40} width={300} height={66} rx={8} fill="#fff" stroke={N} strokeWidth={6} />
						<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill={N}>
							VENDEDORA
						</text>
						<line x1={-135} y1={-4} x2={135} y2={-4} stroke={COR.coral} strokeWidth={9} strokeLinecap="round" />
					</g>
				</Pop>
				<Pop t={t} de={A(19) + 0.2} ate={A(22)} ox={1680} oy={580}>
					<g transform="translate(1680 560) rotate(-3)">
						<rect x={-150} y={-40} width={300} height={66} rx={8} fill={COR.amarelo} stroke={N} strokeWidth={6} />
						<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={34} fill={N}>
							CONSULTORA
						</text>
					</g>
				</Pop>

				{/* uma segunda consultora visitando outra casa (frase 20: "casa por casa, bairro por bairro") */}
				{t >= A(20) && t < A(22) && (() => {
					const x = interpolate(t, [A(20), A(21)], [1400, 2000], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
					return <Pessoa x={x} y={1200} s={0.58} tipo="menina" expr="feliz" {...CONSULT} />;
				})()}

				{/* ===== FALSA CONCLUSÃO: checagens + interrogação ===== */}
				{[
					{x: 500, y: 650},
					{x: 1680, y: 580},
				].map((c, i) => (
					<Pop key={i} t={t} de={A(22) + 0.2 + 0.25 * i} ate={A(26) - 0.1} ox={c.x} oy={c.y}>
						<g transform={`translate(${c.x} ${c.y})`}>
							<circle r={95} fill="#7FD1C7" stroke={N} strokeWidth={9} />
							<path d="M -44 4 L -10 38 L 50 -34" fill="none" stroke={N} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
						</g>
					</Pop>
				))}
				<Pop t={t} de={A(24)} ate={A(26) - 0.05} ox={2200} oy={300}>
					<text x={2200} y={420} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={760} fill={COR.amarelo} stroke={N} strokeWidth={18} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* ===== ZONA 3: o mapa do Brasil ===== */}
				<Pop t={t} de={A(26)} ox={MX + 50 * MK} oy={MY + 320}>
					<g>
						<rect x={MX - 60} y={MY - 40} width={100 * MK + 120} height={640 + 80} rx={32} fill="#fff" opacity={0.55} stroke={N} strokeWidth={6} />
						<path d={BR} transform={`translate(${MX} ${MY}) scale(${MK} 6.4)`} fill="#7FD1C7" stroke={N} strokeWidth={0.9} strokeLinejoin="round" />
						{CIDADES.map(([px, py], j) => {
							const [cx, cy] = mp(px, py);
							const acesa = j === 0 ? 1 : luzMapa(j);
							return (
								<g key={j}>
									<circle cx={cx} cy={cy} r={acesa ? 16 : 10} fill={j === 0 ? COR.coral : acesa ? COR.amarelo : "#fff"} stroke={N} strokeWidth={5} />
									{t >= A(29) + 0.1 * j && acesa === 1 && (
										<g transform={`translate(${cx} ${cy - 24})`}>
											<rect x={-16} y={-10} width={32} height={20} fill="#FFF6E3" stroke={N} strokeWidth={3} />
											<path d="M -20 -10 L 0 -28 L 20 -10 Z" fill={COR.coral} stroke={N} strokeWidth={3} strokeLinejoin="round" />
										</g>
									)}
								</g>
							);
						})}
					</g>
				</Pop>

				{/* você treinando outra consultora, à beira do mapa (frases 26-27) */}
				{t >= A(26) && t < A(28) && (
					<>
						<Pessoa x={2550} y={1200} s={0.6} tipo="mae" expr="feliz" {...VOCE} bracoD={[70, -260]} />
						<Pessoa x={2680} y={1200} s={0.58} tipo="menina" expr="feliz" {...CONSULT} espelhar bracoE={[-70, -260]} />
					</>
				)}

				{/* ===== fechamento: a lojinha, agora com vizinhas (frases 32 em diante) ===== */}
				{[
					{x: 980, c: "#7FD1C7"},
					{x: 150, c: "#C9A6F4"},
				].map((l, i) => (
					<Pop key={i} t={t} de={A(34) + 0.1 + 0.25 * i} ox={l.x} oy={1200}>
						<g transform={`translate(${l.x} 1200) scale(0.68)`}>
							<rect x={-130} y={0} width={260} height={86} fill="#8A5A3C" stroke={N} strokeWidth={6} />
							<rect x={-120} y={-260} width={240} height={260} fill="#FFF6E3" stroke={N} strokeWidth={8} />
							<path d="M -140 -260 L 0 -350 L 140 -260 Z" fill={l.c} stroke={N} strokeWidth={8} strokeLinejoin="round" />
						</g>
					</Pop>
				))}
			</svg>

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={90} y={520} w={900} topo="UMA EMPRESA DE" num="MAIS DE 22 BI" base="DE REAIS POR ANO" numFonte={120} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(13) + 0.1} ate={A(14)} oy={450}>
				<Rotulo texto="Essa é a consultoria que vende" />
			</Sobre>
			<Sobre t={t} de={A(21) + 0.1} ate={A(22)} oy={450}>
				<Rotulo texto="Essa é a casa que virou loja" />
			</Sobre>
			<Sobre t={t} de={A(31) + 0.1} ate={A(32)} oy={450}>
				<Rotulo texto="Essa é a rede que virou país" />
			</Sobre>
			<Sobre t={t} de={A(32) + 0.1} ate={A(34) - 0.05} oy={650}>
				<Cartao x={110} y={500} w={860} topo="EM 2025, FATUROU" num="R$ 22 BI" base="LÍDER NA AMÉRICA LATINA" numFonte={130} baseFonte={34} />
			</Sobre>
			<Sobre t={t} de={A(35) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, lineHeight: 1.05}}>A NATURA</div>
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

export const PPF_NATURA = PPF;
