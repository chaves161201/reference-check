import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Nuvem, Chao, clamp, lerp, ease, type Pose} from "./escadaLib";

// Escada, Lacoste (21/12/2026): UM mundo só (a quadra de 1926 à esquerda, a arquibancada logo atrás/acima,
// o corredor do clube no meio e o ateliê de costura à direita) e uma câmera que anda. Cada frase = um
// movimento de câmera ou um objeto novo no MESMO cenário. Empresa secreta até a última frase: nenhum nome,
// nenhum jacaré/crocodilo desenhado, só a palavra "apelido" (sem dizer qual bicho) até a revelação final.

const N = COR.navy;
const SW = 6;
const FPS = 30;

const POSES: Pose[] = [
	[900, 1000, 0.4], [900, 1000, 0.41], [900, 1000, 0.42], [900, 1000, 0.43], // 1-4 gancho
	[600, 1150, 0.75], // 5 tenista profissional
	[600, 1140, 0.8], // 6 1926, regra clara
	[600, 1130, 0.85], // 7 calça comprida de linho
	[600, 1120, 0.9], // 8 camisa social com colarinho
	[600, 1110, 0.95], // 9 traje pesa e sufoca
	[600, 1130, 0.85], // 10 atrapalha o desempenho
	[600, 1110, 1.0], // 11 decide mudar
	[650, 1000, 0.58], // 12 rótulo: o traje que sufoca
	[600, 1150, 0.78], // 13 entra em quadra
	[620, 1130, 0.9], // 14 camiseta de manga curta
	[1100, 950, 0.55], // 15 lado esquerdo vaia
	[1400, 900, 0.55], // 16 lado direito aplaude
	[800, 1140, 0.72], // 17 jornalistas anotam
	[900, 1000, 0.48], // 18 rótulo: o escândalo que todo mundo comenta
	[600, 1140, 0.82], // 19 reclamação feita
	[1000, 920, 0.55], // 20 a dúvida, sobe pra arquibancada
	[1250, 860, 0.82], // 21 quem mais notou aquela cena
	[1250, 850, 0.92], // 22 dono de confecção pensando
	[1250, 800, 0.88], // 23 calcula: você tem fãs
	[1250, 800, 0.88], // 24 imprensa cobriu de graça
	[1750, 1150, 0.68], // 25 depois da partida, corredor
	[1850, 1120, 0.82], // 26 propõe parceria
	[1850, 1120, 0.86], // 27 aceita na hora
	[1850, 1000, 0.52], // 28 rótulo: a proposta que muda tudo
	[600, 1140, 0.86], // 29 nas quadras, do jeito que ataca
	[850, 1100, 0.7], // 30 a imprensa já tem um apelido
	[2600, 1150, 0.72], // 31 decide: apelido vira marca
	[2600, 1120, 0.92], // 32 vira bordado, etiqueta, identidade
	[2600, 1000, 0.52], // 33 rótulo: o apelido que vira símbolo
	[2600, 1140, 0.66], // 34 marca virou sinônimo
	[1700, 900, 0.28], // 35 hoje fatura quase 3 bi
	[900, 1000, 0.32], // 36 tudo nasceu de uma camiseta proibida
	[2600, 1100, 0.66], // 37 revelação
];

// ---------- pessoas (sempre as mesmas, do início ao fim) ----------
const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#FFFFFF", detalhe: "#FFFFFF"};
const DONO = {pele: "#E0B088", cabelo: "#1C1C1C", roupa: "#2F3E55", detalhe: "#9AA3C7"};
const TORC1 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#C9432E", detalhe: "#fff"};
const TORC2 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#3B6EA5", detalhe: "#fff"};
const TORC3 = {pele: "#E0B088", cabelo: "#4A2F1C", roupa: COR.turquesa, detalhe: "#fff"};
const JORN = {pele: "#C78A5E", cabelo: "#2B1B17", roupa: "#5B6B4F", detalhe: "#EFE6D6"};

// ---------- peças locais ----------
const Quadra: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		{/* piso da quadra: verde-grama, bem contrastado com o chão de terra do resto do mundo */}
		<rect x={cx - 420} y={chao - 150} width={840} height={150} fill="#7FAE5B" stroke={N} strokeWidth={SW} />
		<rect x={cx - 420} y={chao - 150} width={840} height={16} fill="#6F9A4E" opacity={0.6} />
		{/* linhas brancas da quadra */}
		<rect x={cx - 380} y={chao - 130} width={760} height={110} fill="none" stroke="#fff" strokeWidth={6} />
		<line x1={cx - 380} y1={chao - 75} x2={cx + 380} y2={chao - 75} stroke="#fff" strokeWidth={5} />
		<line x1={cx} y1={chao - 130} x2={cx} y2={chao - 20} stroke="#fff" strokeWidth={5} />
		{/* rede, afastada do centro pra não ficar atrás do jogador */}
		<g transform={`translate(${cx + 190} 0)`}>
			<rect x={-6} y={chao - 240} width={12} height={240} fill="#8A5A3C" stroke={N} strokeWidth={4} />
			<rect x={-70} y={chao - 230} width={140} height={100} fill="#fff" opacity={0.2} stroke={N} strokeWidth={4} />
			<g stroke={N} strokeWidth={2} opacity={0.75}>
				{[0, 1, 2, 3, 4, 5].map((i) => (
					<line key={`v${i}`} x1={-70 + i * 28} y1={chao - 230} x2={-70 + i * 28} y2={chao - 130} />
				))}
				{[0, 1, 2, 3, 4].map((i) => (
					<line key={`h${i}`} x1={-70} y1={chao - 230 + i * 25} x2={70} y2={chao - 230 + i * 25} />
				))}
			</g>
			<rect x={-76} y={chao - 236} width={152} height={10} fill="#fff" stroke={N} strokeWidth={4} />
		</g>
	</g>
);

// raquete de tênis, encaixada na mão (via `frente`, com `bracoD` apontando pra posição certa)
const Raquete: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = -20}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<rect x={-7} y={0} width={14} height={66} rx={6} fill="#8A5A3C" stroke={N} strokeWidth={4} />
		<ellipse cx={0} cy={-56} rx={40} ry={54} fill="none" stroke={N} strokeWidth={7} />
		<g stroke={N} strokeWidth={2} opacity={0.7}>
			{[-24, -12, 0, 12, 24].map((d) => (
				<line key={d} x1={d} y1={-100} x2={d} y2={-12} />
			))}
			{[-86, -70, -54, -38, -22].map((d) => (
				<line key={d} x1={-38} y1={d} x2={38} y2={d} />
			))}
		</g>
	</g>
);

const Arquibancada: React.FC<{cx: number; chao: number; cor: string}> = ({cx, chao, cor}) => (
	<g>
		{[0, 1, 2].map((r) => (
			<rect key={r} x={cx - 230 + r * 20} y={chao - 90 - r * 100} width={460 - r * 40} height={100} fill={cor} stroke={N} strokeWidth={SW} />
		))}
	</g>
);

const Torcedor: React.FC<{x: number; y: number; cor: typeof TORC1; braco: "baixo" | "alto"; s?: number}> = ({x, y, cor, braco, s = 0.42}) => (
	<Pessoa x={x} y={y} s={s} tipo="mae" expr={braco === "alto" ? "feliz" : "bravo"} {...cor} bracoD={braco === "alto" ? [40, -420] : undefined} bracoE={braco === "alto" ? [-40, -420] : undefined} />
);

const Corredor: React.FC<{cx: number; chao: number}> = ({cx, chao}) => (
	<g>
		<rect x={cx - 170} y={chao - 300} width={340} height={300} fill="#EFE6D6" stroke={N} strokeWidth={SW + 1} />
		<rect x={cx - 192} y={chao - 334} width={384} height={40} rx={6} fill="#C9D4E8" stroke={N} strokeWidth={SW} />
		<rect x={cx - 50} y={chao - 180} width={100} height={180} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		{[-1, 1].map((d) => (
			<rect key={d} x={cx + d * 140 - 36} y={chao - 240} width={72} height={70} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		))}
	</g>
);

const Atelie: React.FC<{cx: number; chao: number; revelado: boolean}> = ({cx, chao, revelado}) => (
	<g>
		<rect x={cx - 220} y={chao - 320} width={440} height={320} fill="#FFF6E3" stroke={N} strokeWidth={SW + 1} />
		<rect x={cx - 244} y={chao - 360} width={488} height={54} rx={6} fill={revelado ? COR.amarelo : "#C9D4E8"} stroke={N} strokeWidth={SW} />
		{revelado && (
			<>
				<text x={cx - 40} y={chao - 322} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={40} fill={N} letterSpacing={3}>
					LACOSTE
				</text>
				<g transform={`translate(${cx + 170} ${chao - 338}) scale(0.9)`} fill={COR.turquesa} stroke={N} strokeWidth={3}>
					<path d="M -26 6 Q -30 -10 -8 -14 Q 10 -18 22 -8 Q 30 -2 26 6 Q 30 10 20 12 L 14 8 Q 0 14 -14 10 Q -22 14 -26 6 Z" />
					<path d="M 22 -8 L 34 -14 L 30 -2 Z" fill={N} stroke="none" />
				</g>
			</>
		)}
		<rect x={cx - 70} y={chao - 160} width={140} height={160} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<rect x={cx - 190} y={chao - 240} width={110} height={100} fill="#BFE6F2" stroke={N} strokeWidth={4} />
		<rect x={cx + 80} y={chao - 240} width={110} height={100} fill="#BFE6F2" stroke={N} strokeWidth={4} />
	</g>
);

const MaquinaDeCostura: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-60} y={-40} width={120} height={40} rx={8} fill="#2F3E55" stroke={N} strokeWidth={5} />
		<circle cx={30} cy={-50} r={16} fill="#9AA3C7" stroke={N} strokeWidth={4} />
		<rect x={-50} y={-10} width={100} height={12} fill="#EFE6D6" stroke={N} strokeWidth={3} />
	</g>
);

const Tecido: React.FC<{x: number; y: number; cor: string}> = ({x, y, cor}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-44} y={-54} width={88} height={54} rx={6} fill={cor} stroke={N} strokeWidth={4} />
	</g>
);

// emblema genérico na etiqueta de roupa (sem forma de bicho, pra não entregar a marca antes da hora)
const EmblemaGenerico: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-30} y={-22} width={60} height={44} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
		<circle r={16} fill={COR.coral} stroke={N} strokeWidth={4} />
	</g>
);

const Balao: React.FC<{x: number; y: number; children: React.ReactNode}> = ({x, y, children}) => (
	<g transform={`translate(${x} ${y})`}>
		<ellipse rx={150} ry={86} fill="#fff" stroke={N} strokeWidth={6} />
		<circle cx={-96} cy={96} r={16} fill="#fff" stroke={N} strokeWidth={5} />
		<circle cx={-130} cy={128} r={9} fill="#fff" stroke={N} strokeWidth={4} />
		{children}
	</g>
);

const Carimbo: React.FC<{x: number; y: number; texto: string; cor?: string}> = ({x, y, texto, cor = COR.coral}) => (
	<g transform={`translate(${x} ${y}) rotate(-7)`}>
		<rect x={-118} y={-40} width={236} height={80} rx={10} fill="none" stroke={cor} strokeWidth={9} />
		<text y={14} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={44} fill={cor}>
			{texto}
		</text>
	</g>
);

export const MundoLacoste: React.FC<{inicios: number[]}> = ({inicios: S}) => {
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

	const CX_QUADRA = 600;
	const CX_ARQ = 1250;
	const CX_COR = 1850;
	const CX_ATE = 2600;
	const CHAO = 1200;

	// você: sempre o mesmo personagem (VOCE), uma única posição calculada por vez, pra nunca desenhar duas cópias.
	// Na quadra (cenas 5-19), expressão por sub-trecho; no corredor (25-28) e no ateliê (31-34), expr própria de cada bloco.
	const exprQuadra1 = t < A(6) ? "feliz" : t < A(9) ? "neutro" : t < A(10) ? "triste" : t < A(11) ? "bravo" : "pensativo";

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={`${vx} ${vy} ${vw} ${vh}`} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={10000} height={3800} fill="#CFE8F7" />
				<Nuvem x={-200} y={-160} s={1.3} />
				<Nuvem x={700} y={-280} s={1} />
				<Nuvem x={1600} y={-900} s={1.1} />
				<Nuvem x={2600} y={-1000} s={1} />
				<Chao />

				{/* quadra de tênis, 1926 */}
				<Quadra cx={CX_QUADRA} chao={CHAO} />

				{/* você, na quadra (cenas 5-19), sempre com a raquete na mão */}
				{t >= A(5) && t < A(20) && (
					<Pessoa
						x={t < A(13) ? CX_QUADRA : CX_QUADRA + 30}
						y={CHAO}
						s={0.9}
						tipo="pai"
						expr={t < A(13) ? exprQuadra1 : "feliz"}
						{...VOCE}
						bracoD={[90, -300]}
						frente={<Raquete x={96} y={-312} />}
					/>
				)}

				{/* arquibancada, atrás e acima da quadra */}
				<Arquibancada cx={CX_ARQ - 140} chao={CHAO} cor="#9BD0F0" />
				<Arquibancada cx={CX_ARQ + 140} chao={CHAO} cor="#7FD1C7" />

				{/* torcida: lado esquerdo vaia (cena 15), lado direito aplaude (cena 16) */}
				{t >= A(15) && t < A(19) && (
					<Pop t={t} de={A(15)} ox={CX_ARQ - 140} oy={CHAO - 180}>
						<g>
							<Torcedor x={CX_ARQ - 190} y={CHAO - 140} cor={TORC1} braco="baixo" />
							<Torcedor x={CX_ARQ - 100} y={CHAO - 220} cor={TORC2} braco="baixo" />
						</g>
					</Pop>
				)}
				{t >= A(16) && t < A(19) && (
					<Pop t={t} de={A(16)} ox={CX_ARQ + 140} oy={CHAO - 180}>
						<g>
							<Torcedor x={CX_ARQ + 90} y={CHAO - 140} cor={TORC3} braco="alto" />
							<Torcedor x={CX_ARQ + 190} y={CHAO - 220} cor={TORC2} braco="alto" />
						</g>
					</Pop>
				)}
				{/* o dono de confecção, de pé na primeira fileira da arquibancada (cenas 20 em diante) */}
				{t >= A(20) && t < A(25) && <Pessoa x={CX_ARQ} y={CHAO - 180} s={0.55} tipo="pai" expr={t < A(22) ? "pensativo" : "feliz"} {...DONO} />}

				{/* jornalistas perto da quadra (cena 17) */}
				{t >= A(17) && t < A(20) && (
					<Pop t={t} de={A(17)} ox={CX_QUADRA + 260} oy={CHAO}>
						<g>
							<Pessoa x={CX_QUADRA + 230} y={CHAO} s={0.55} tipo="pai" expr="pensativo" {...JORN} />
							<Pessoa x={CX_QUADRA + 320} y={CHAO} s={0.55} tipo="mae" expr="surpreso" {...JORN} espelhar />
						</g>
					</Pop>
				)}

				{/* balão: calcula fãs (cena 23) e imprensa de graça (cena 24) */}
				<Pop t={t} de={A(23) + 0.1} ate={A(25)} ox={CX_ARQ + 40} oy={CHAO - 420}>
					<Balao x={CX_ARQ + 40} y={CHAO - 420}>
						<Estrela x={-26} y={-20} s={30} />
						<Estrela x={10} y={-10} s={24} />
						<Estrela x={-6} y={14} s={20} />
					</Balao>
				</Pop>
				<Pop t={t} de={A(24) + 0.1} ate={A(25)} ox={CX_ARQ + 40} oy={CHAO - 420}>
					<Balao x={CX_ARQ + 40} y={CHAO - 420}>
						<rect x={-50} y={-30} width={100} height={60} rx={4} fill="#EFE6D6" stroke={N} strokeWidth={4} />
						{[0, 1, 2].map((i) => (
							<rect key={i} x={-40} y={-16 + i * 16} width={80} height={6} fill={N} opacity={0.5} />
						))}
					</Balao>
				</Pop>

				{/* corredor do clube (cenas 25-28) */}
				<Corredor cx={CX_COR} chao={CHAO} />
				{t >= A(25) && t < A(29) && <Pessoa x={CX_COR - 60} y={CHAO} s={0.78} tipo="pai" expr={t < A(27) ? "neutro" : "feliz"} {...DONO} />}
				{t >= A(25) && t < A(29) && (
					<Pessoa x={CX_COR + 60} y={CHAO} s={0.9} tipo="pai" expr={t < A(26) ? "pensativo" : t < A(27) ? "surpreso" : "feliz"} {...VOCE} />
				)}
				<Pop t={t} de={A(26) + 0.1} ate={A(28)} ox={CX_COR} oy={CHAO - 260}>
					<Balao x={CX_COR} y={CHAO - 260}>
						<path d="M -40 10 L -10 36 L 44 -24" fill="none" stroke={N} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
					</Balao>
				</Pop>

				{/* nas quadras, do jeito que ataca: ação rápida (cena 29) */}
				{t >= A(29) && t < A(31) && (
					<Pessoa x={CX_QUADRA} y={CHAO} s={0.9} tipo="pai" expr="bravo" {...VOCE} bracoD={[160, -380]} frente={<g transform="translate(176 -400) rotate(-30)"><rect x={-10} y={-70} width={20} height={70} rx={6} fill="#8A5A3C" stroke={N} strokeWidth={4} /><ellipse cx={0} cy={-90} rx={34} ry={44} fill="none" stroke={N} strokeWidth={6} /></g>} />
				)}
				{/* jornalistas cochichando o apelido, sem dizer qual bicho (cena 30) */}
				{t >= A(30) && t < A(31) && (
					<Pop t={t} de={A(30)} ox={CX_QUADRA + 280} oy={CHAO}>
						<g>
							<Pessoa x={CX_QUADRA + 250} y={CHAO} s={0.55} tipo="pai" expr="surpreso" {...JORN} />
							<Pessoa x={CX_QUADRA + 330} y={CHAO} s={0.55} tipo="mae" expr="surpreso" {...JORN} espelhar />
							<text x={CX_QUADRA + 290} y={CHAO - 560} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={80} fill={COR.amarelo} stroke={N} strokeWidth={5} paintOrder="stroke" transform={`rotate(-4 ${CX_QUADRA + 290} ${CHAO - 560})`}>
								?!
							</text>
						</g>
					</Pop>
				)}

				{/* ateliê de costura (cenas 31 em diante) */}
				<Atelie cx={CX_ATE} chao={CHAO} revelado={t >= A(37)} />
				{t >= A(31) && t < A(35) && <Pessoa x={CX_ATE - 180} y={CHAO} s={0.75} tipo="pai" expr={t < A(33) ? "pensativo" : "feliz"} {...VOCE} />}
				{t >= A(31) && (
					<>
						<MaquinaDeCostura x={CX_ATE + 60} y={CHAO - 40} />
						<Pop t={t} de={A(31) + 0.2} ate={A(35)} ox={CX_ATE - 10} oy={CHAO - 60}>
							<Tecido x={CX_ATE - 10} y={CHAO - 60} cor="#fff" />
						</Pop>
					</>
				)}
				{/* emblema genérico sendo bordado (cena 32), sem forma de bicho */}
				<Pop t={t} de={A(32) + 0.2} ate={A(37)} ox={CX_ATE + 60} oy={CHAO - 140}>
					<EmblemaGenerico x={CX_ATE + 60} y={CHAO - 140} s={0.8} />
				</Pop>

				{/* vitrine da loja, camisas ainda sem marca (cena 34) */}
				{t >= A(34) && t < A(37) && (
					<g>
						{[0, 1, 2].map((i) => (
							<Pop key={i} t={t} de={A(34) + 0.15 * i} ox={CX_ATE - 150 + i * 60} oy={CHAO - 220}>
								<rect x={CX_ATE - 182 + i * 60} y={CHAO - 260} width={56} height={80} rx={6} fill={["#9BD0F0", "#F4C95D", "#F4A6B8"][i]} stroke={N} strokeWidth={4} />
							</Pop>
						))}
					</g>
				)}

				{/* carimbo "VAIA" / "BRAVO!" para reforçar a cena 15-16, bem acima das cabeças da torcida */}
				<Pop t={t} de={A(15) + 0.3} ate={A(17)} ox={CX_ARQ - 145} oy={CHAO - 500}>
					<Carimbo x={CX_ARQ - 145} y={CHAO - 500} texto="VAIA" cor={COR.coral} />
				</Pop>
				<Pop t={t} de={A(16) + 0.3} ate={A(18)} ox={CX_ARQ + 140} oy={CHAO - 500}>
					<Carimbo x={CX_ARQ + 140} y={CHAO - 500} texto="BRAVO!" cor={COR.turquesa} />
				</Pop>

				{/* interrogação da falsa conclusão (cena 20-21) */}
				<Pop t={t} de={A(20)} ate={A(22) - 0.05} ox={1250} oy={560}>
					<text x={1250} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={560} fill={COR.amarelo} stroke={N} strokeWidth={16} paintOrder="stroke">
						?
					</text>
				</Pop>
			</svg>

			{/* véu escuro para o número final (cenas 35-36) e véu amarelo da revelação (37) */}
			<div style={{position: "absolute", inset: 0, background: N, opacity: interpolate(t, [A(35), A(35) + 0.5, A(36) + 0.6, A(37) - 0.1], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />
			<div style={{position: "absolute", inset: 0, background: COR.amarelo, opacity: interpolate(t, [A(37), A(37) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UMA MARCA DE" num="QUASE 3 BI" base="DE EUROS POR ANO" numFonte={140} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(6) + 0.1} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="1926" cor={COR.amarelo} rot={-3} fonte={56} />
			</Sobre>
			<Sobre t={t} de={A(12) + 0.1} ate={A(13)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o traje que sufoca" cor={COR.amarelo} rot={-3} fonte={46} />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.1} ate={A(19)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o escândalo que todo mundo comenta" cor={COR.amarelo} rot={-3} fonte={32} />
			</Sobre>
			<Sobre t={t} de={A(28) + 0.1} ate={A(29)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a proposta que muda tudo" cor={COR.amarelo} rot={-3} fonte={38} />
			</Sobre>
			<Sobre t={t} de={A(33) + 0.1} ate={A(34)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o apelido que vira símbolo" cor={COR.amarelo} rot={-3} fonte={38} />
			</Sobre>
			<Sobre t={t} de={A(35) + 0.2} ate={A(36) - 0.05} oy={650}>
				<Cartao x={130} y={480} w={820} topo="HOJE, A MARCA FATURA" num="€ 3 BI" base="POR ANO" numFonte={160} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.2} ate={A(37)} oy={450}>
				<Etq x={70} y={430} texto="numa camiseta proibida numa quadra" cor="#fff" rot={-3} fonte={38} />
			</Sobre>
			<Sobre t={t} de={A(37) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 140, color: COR.coral, lineHeight: 1.05}}>A LACOSTE</div>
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
