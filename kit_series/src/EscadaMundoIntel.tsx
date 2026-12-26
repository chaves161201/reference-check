import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {COR, FONTE} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Mundo, Pop, Sobre, Rotulo, Nuvem, useCamera, N, type Pose} from "./escadaLib";

// Escada, Intel (26/12/2026): UM mundo só, da esquerda para a direita: a fábrica de chips de memória (com o
// painel de vendas caindo), a sala de reunião ao lado, o corredor com a porta giratória, a linha de produção
// (trocando chips de memória por chips novos) e por fim o globo com computadores acendendo. No fechamento a
// câmera volta pra fábrica do início (eco). Empresa e fundadores nunca nomeados (roteiro é todo em "você").

const GY = 1200;
const pose = (fx: number, z: number, sobe = 0): Pose => [fx, GY - 410 / z - sobe, z];

const CX_FAB = 450;
const CX_SALA = 1150;
const CX_PORTA = 1800;
const CX_LINHA = 2450;
const CX_GLOBO = 3150;

const POSES: Pose[] = [
	pose(450, 0.5), pose(450, 0.52), pose(450, 0.54), pose(450, 0.56), // 1-4 gancho: a fábrica ao longe
	pose(450, 0.78), pose(480, 0.85), pose(760, 0.62), pose(760, 0.68), pose(350, 0.78), pose(400, 0.92), // 5-10 fábrica, concorrência, gráfico, vale da morte
	pose(1150, 0.78), pose(1150, 0.82), pose(1130, 0.88), pose(1170, 0.9), pose(1170, 0.92), pose(1150, 1.02), // 11-16 sala de reunião
	pose(1250, 0.95), pose(1300, 0.95), pose(1550, 0.82), pose(1900, 0.88), pose(1830, 0.86), pose(1800, 0.98), // 17-22 sócio responde (ainda na sala), corredor e porta
	pose(1800, 0.66), pose(1800, 0.58), pose(1800, 0.53), // 23-25 falsa conclusão
	pose(2400, 0.62), pose(2450, 0.7), pose(2470, 0.76), pose(2450, 0.8), pose(2480, 0.82), pose(2450, 0.96), // 26-31 linha de produção
	pose(2750, 0.58), pose(2950, 0.52), pose(3100, 0.46), pose(3150, 0.4), pose(3100, 0.42), pose(3150, 0.36), pose(3150, 0.32), // 32-38 globo e etiqueta
	pose(1800, 0.23), pose(1800, 0.23), pose(450, 0.5), pose(450, 0.56), // 39-42 número, eco, revelação
];

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#2F3E55", detalhe: "#fff"};
const SOCIO = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"};

const PRAZO = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

// ---------- peças locais ----------

// fábrica: galpão industrial aberto na frente, dois telhados-dente-de-serra e uma chaminé
const Fabrica: React.FC<{cx: number}> = ({cx}) => (
	<g>
		<rect x={cx - 420} y={GY - 420} width={840} height={420} fill="#D9D2C2" stroke={N} strokeWidth={7} />
		{[0, 1, 2, 3].map((i) => (
			<path key={i} d={`M ${cx - 420 + i * 220} ${GY - 420} L ${cx - 420 + i * 220 + 110} ${GY - 500} L ${cx - 420 + i * 220 + 220} ${GY - 420} Z`} fill="#9AA3C7" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		))}
		<rect x={cx + 300} y={GY - 640} width={60} height={220} fill="#B7BDD0" stroke={N} strokeWidth={6} />
		<rect x={cx - 180} y={GY - 260} width={360} height={260} fill="#2F3E55" stroke={N} strokeWidth={5} />
	</g>
);

// chip de memória: retângulo cinza com pernos (sempre o mesmo desenho, categoria genérica)
const Chip: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#9AA3C7"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-40} y={-26} width={80} height={52} rx={6} fill={cor} stroke={N} strokeWidth={5} />
		{[-28, -8, 12, 32].map((px) => (
			<g key={px}>
				<line x1={px} y1={26} x2={px} y2={40} stroke={N} strokeWidth={4} />
				<line x1={px} y1={-26} x2={px} y2={-40} stroke={N} strokeWidth={4} />
			</g>
		))}
		<circle cx={-26} cy={-10} r={4} fill={N} />
	</g>
);

// gráfico de vendas caindo: painel branco com linha em zigue-zague descendente
const Grafico: React.FC<{x: number; y: number; caiu: number}> = ({x, y, caiu}) => {
	const pts = [[0, -80], [40, -60], [80, -72], [120, -30], [160, -10], [200, 10 + 60 * caiu]];
	const d = pts.map(([px, py], i) => `${i === 0 ? "M" : "L"} ${px} ${py}`).join(" ");
	return (
		<g transform={`translate(${x} ${y})`}>
			<rect x={-30} y={-130} width={300} height={200} fill="#fff" stroke={N} strokeWidth={6} />
			<path d={d} fill="none" stroke={COR.coral} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
			<circle cx={pts[5][0]} cy={pts[5][1]} r={9} fill={COR.coral} stroke={N} strokeWidth={3} />
		</g>
	);
};

// caixote com etiqueta (crate) chegando do "Japão"
const Caixote: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-46} y={-46} width={92} height={92} fill="#C9A878" stroke={N} strokeWidth={5} />
		<line x1={-46} y1={0} x2={46} y2={0} stroke={N} strokeWidth={4} />
		<line x1={0} y1={-46} x2={0} y2={46} stroke={N} strokeWidth={4} />
	</g>
);

// mesa de reunião com dois lugares
const Mesa: React.FC<{cx: number}> = ({cx}) => (
	<g>
		<rect x={cx - 120} y={GY - 90} width={240} height={30} fill="#8A5A3C" stroke={N} strokeWidth={6} />
		<rect x={cx - 100} y={GY - 60} width={20} height={60} fill="#6B4A30" stroke={N} strokeWidth={4} />
		<rect x={cx + 80} y={GY - 60} width={20} height={60} fill="#6B4A30" stroke={N} strokeWidth={4} />
	</g>
);

// quadro com números vermelhos (crise)
const Quadro: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x} ${y})`}>
		<rect x={-150} y={-100} width={300} height={200} fill="#fff" stroke={N} strokeWidth={6} />
		{[0, 1, 2].map((i) => (
			<text key={i} x={-110 + i * 110} y={10} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={70} fill={COR.coral}>
				↓
			</text>
		))}
	</g>
);

// porta de vidro giratória (quatro folhas) num corredor
const PortaGiratoria: React.FC<{cx: number; rot: number}> = ({cx, rot}) => (
	<g>
		<rect x={cx - 150} y={GY - 420} width={300} height={420} fill="#EFE6D6" stroke={N} strokeWidth={7} />
		<circle cx={cx} cy={GY - 190} r={130} fill="#BFE6F2" opacity={0.5} stroke={N} strokeWidth={6} />
		<g transform={`translate(${cx} ${GY - 190}) rotate(${rot})`}>
			<line x1={-130} y1={0} x2={130} y2={0} stroke={N} strokeWidth={6} />
			<line x1={0} y1={-130} x2={0} y2={130} stroke={N} strokeWidth={6} />
		</g>
	</g>
);

// esteira de produção com caixas
const Esteira: React.FC<{cx: number}> = ({cx}) => (
	<g>
		<rect x={cx - 420} y={GY - 40} width={840} height={40} fill="#8C93A8" stroke={N} strokeWidth={6} />
		{[0, 1, 2, 3, 4, 5, 6].map((i) => (
			<circle key={i} cx={cx - 400 + i * 134} cy={GY} r={16} fill="#2F3E55" stroke={N} strokeWidth={3} />
		))}
	</g>
);

// etiqueta pequena (sticker genérico, sem texto de marca)
const Etiqueta: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-26} y={-18} width={52} height={36} rx={8} fill="#fff" stroke={N} strokeWidth={4} />
		<path d="M -14 0 L -4 10 L 16 -10" fill="none" stroke={COR.coral} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
	</g>
);

// monitor de computador simples
const Monitor: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-60} y={-80} width={120} height={80} rx={6} fill="#2F3E55" stroke={N} strokeWidth={5} />
		<rect x={-48} y={-68} width={96} height={56} fill="#BFE6F2" stroke={N} strokeWidth={3} />
		<rect x={-20} y={0} width={40} height={16} fill="#8C93A8" stroke={N} strokeWidth={4} />
	</g>
);

// globo com meridianos + pinos que acendem
const Globo: React.FC<{cx: number; cy: number; r: number; acender: number}> = ({cx, cy, r, acender}) => {
	const pinos = [
		[-0.6, -0.3], [-0.2, -0.55], [0.3, -0.4], [0.62, -0.1], [0.1, 0.1], [-0.45, 0.25], [0.5, 0.42], [-0.1, 0.55], [0.3, 0.6], [-0.65, 0.15],
	];
	return (
		<g>
			<circle cx={cx} cy={cy} r={r} fill="#BFE6F2" stroke={N} strokeWidth={8} />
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
						<circle cx={px} cy={py} r={9} fill={on ? COR.amarelo : "#fff"} stroke={N} strokeWidth={3} />
						{on && <Etiqueta x={px} y={py - 20} s={0.5} />}
					</g>
				);
			})}
		</g>
	);
};

export const MundoIntel: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const {t, viewBox} = useCamera(POSES, S);
	const A = (i: number) => S[i - 1];

	const caiuGrafico = PRAZO(t, A(9), A(10));
	const rotPorta = t >= A(19) && t < A(22) ? lerpDeg(t, A(19), A(22)) : 0;
	const acenderPinos = t < A(34) ? 0 : t < A(34) + 0.4 ? 3 : t < A(35) ? 6 : t < A(35) + 0.6 ? 9 : 10;

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<Mundo viewBox={viewBox}>
				<Nuvem x={-100} y={-250} s={1.2} />
				<Nuvem x={900} y={-400} s={1} />
				<Nuvem x={1800} y={-900} s={1.1} />
				<Nuvem x={2700} y={-700} s={1} />
				<Nuvem x={3400} y={-1050} s={1.15} />
				<rect x={-3000} y={GY} width={9000} height={9000} fill="#C9B48A" stroke={N} strokeWidth={8} />

				{/* ===== fábrica (cenas 1-10): chips de memória e o gráfico caindo ===== */}
				<Fabrica cx={CX_FAB} />
				{[0, 1, 2].map((i) => (
					<Pop key={i} t={t} de={A(5) + 0.15 * i} ox={CX_FAB - 120 + i * 120} oy={GY - 120}>
						<Chip x={CX_FAB - 120 + i * 120} y={GY - 120} s={1.3} />
					</Pop>
				))}
				{t < A(11) && <Pessoa x={CX_FAB + 60} y={GY} s={0.85} tipo="pai" expr={t < A(9) ? "neutro" : "triste"} {...VOCE} espelhar={false} />}
				{/* concorrentes do Japão chegando (cenas 7-8): ficam dentro da própria área da fábrica, sem cruzar a sala */}
				{t >= A(7) - 0.2 && t < A(10) && (
					<g>
						{[0, 1, 2].map((i) => {
							const x = lerpN(t, A(7), A(9), 830, 700 - i * 70);
							return <Caixote key={i} x={x} y={GY - 40} s={0.85} />;
						})}
						<Pop t={t} de={A(7) + 0.2} ate={A(10)} ox={760} oy={GY - 300}>
							<g transform={`translate(760 ${GY - 320}) rotate(-3)`}>
								<rect x={-90} y={-42} width={180} height={66} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
								<text y={10} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={42} fill={N}>
									Japão
								</text>
							</g>
						</Pop>
					</g>
				)}
				{/* gráfico de vendas caindo (cenas 9-10) */}
				<Pop t={t} de={A(9)} ox={350} oy={GY - 540}>
					<Grafico x={350} y={GY - 540} caiu={caiuGrafico} />
				</Pop>

				{/* ===== sala de reunião (cenas 11-16) ===== */}
				<rect x={CX_SALA - 260} y={GY - 360} width={520} height={360} fill="#F3E6D0" stroke={N} strokeWidth={7} />
				<Mesa cx={CX_SALA} />
				<Quadro x={CX_SALA} y={GY - 260} />
				{t >= A(11) && t < A(19) && (
					<>
						<Pessoa x={CX_SALA - 70} y={GY - 30} s={0.62} tipo="pai" expr={t < A(13) ? "pensativo" : t < A(17) ? "sonhando" : "pensativo"} {...VOCE} sentada bracoD={t >= A(13) && t < A(16) ? [60, -250] : undefined} />
						<Pessoa x={CX_SALA + 70} y={GY - 30} s={0.62} tipo="pai" expr={t < A(13) ? "pensativo" : t < A(17) ? "surpreso" : "neutro"} {...SOCIO} sentada espelhar />
					</>
				)}
				{/* balão de pensamento com "?" na pergunta (cena 13-14) */}
				<Pop t={t} de={A(13) + 0.1} ate={A(16)} ox={CX_SALA - 40} oy={GY - 300}>
					<g transform={`translate(${CX_SALA - 40} ${GY - 320})`}>
						<ellipse rx={150} ry={86} fill="#fff" stroke={N} strokeWidth={6} />
						<text y={10} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={N}>
							?
						</text>
					</g>
				</Pop>
				{/* sócio responde (cenas 17-18), ainda na sala */}
				{t >= A(17) && t < A(19) && (
					<Pop t={t} de={A(17)} ate={A(19)} ox={CX_SALA + 180} oy={GY - 260}>
						<g transform={`translate(${CX_SALA + 180} ${GY - 280})`}>
							<ellipse rx={150} ry={80} fill="#fff" stroke={N} strokeWidth={6} />
							<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={38} fill={N}>
								"...nos tiraria."
							</text>
						</g>
					</Pop>
				)}

				{/* ===== corredor e porta giratória (cenas 19-25): só a partir de "você abre a porta e sai" ===== */}
				<PortaGiratoria cx={CX_PORTA} rot={rotPorta} />
				{t >= A(19) && t < A(26) && (
					<Pessoa x={corredorX(t, A(19), A(26))} y={GY} s={0.82} tipo="pai" expr={t < A(21) ? "pensativo" : "sonhando"} {...VOCE} espelhar={t >= A(21)} />
				)}

				{/* ===== interrogação gigante da falsa conclusão (23-25) ===== */}
				<Pop t={t} de={A(23) - 0.1} ate={A(26) - 0.1} ox={CX_PORTA} oy={GY - 700}>
					<text x={CX_PORTA} y={GY - 560} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={700} fill={COR.amarelo} stroke={N} strokeWidth={18} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* ===== linha de produção (cenas 26-31): chips de memória saem, chip novo entra ===== */}
				<rect x={CX_LINHA - 420} y={GY - 420} width={840} height={420} fill="#D9D2C2" stroke={N} strokeWidth={7} />
				<Esteira cx={CX_LINHA} />
				{[0, 1, 2].map((i) => (
					<Pop key={i} t={t} de={A(26)} ate={A(28) + 0.2} ox={CX_LINHA - 350 + i * 134} oy={GY - 40}>
						<g>
							<Chip x={CX_LINHA - 350 + i * 134} y={GY - 40} s={1.1} />
							<line x1={CX_LINHA - 370 + i * 134} y1={GY - 70} x2={CX_LINHA - 330 + i * 134} y2={GY - 10} stroke={COR.coral} strokeWidth={8} strokeLinecap="round" />
						</g>
					</Pop>
				))}
				{[0, 1, 2, 3].map((i) => (
					<Pop key={i} t={t} de={A(29) + 0.15 * i} ox={CX_LINHA - 250 + i * 134} oy={GY - 40}>
						<g>
							<Chip x={CX_LINHA - 250 + i * 134} y={GY - 40} s={0.85} cor={COR.turquesa} />
							<path d={`M ${CX_LINHA - 268 + i * 134} ${GY - 42} L ${CX_LINHA - 256 + i * 134} ${GY - 30} L ${CX_LINHA - 234 + i * 134} ${GY - 58}`} fill="none" stroke={N} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
						</g>
					</Pop>
				))}
				{t >= A(26) && t < A(33) && <Pessoa x={CX_LINHA + 260} y={GY} s={0.75} tipo="pai" expr="feliz" {...VOCE} bracoD={[-60, -260]} />}

				{/* ===== globo com a etiqueta se espalhando (cenas 32-38) ===== */}
				<Pop t={t} de={A(32)} ox={CX_LINHA + 350} oy={GY - 200}>
					<Monitor x={CX_LINHA + 350} y={GY - 200} s={1.3} />
					<Etiqueta x={CX_LINHA + 380} y={GY - 250} s={1.1} />
				</Pop>
				{t >= A(33) && <Globo cx={CX_GLOBO} cy={GY - 420} r={340} acender={acenderPinos} />}
				{/* painel pequeno: Japão continua com chips de memória (cena 36) */}
				<Pop t={t} de={A(36)} ox={2820} oy={GY - 120}>
					<g transform={`translate(2820 ${GY - 150})`}>
						<rect x={-130} y={-70} width={260} height={140} fill="#fff" stroke={N} strokeWidth={6} />
						<Chip x={-50} y={0} s={0.7} />
						<Chip x={50} y={0} s={0.7} />
						<text x={0} y={60} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={32} fill={N}>
							Japão
						</text>
					</g>
				</Pop>

				{/* ===== eco do início (cenas 41-42): de volta à fábrica, agora com a etiqueta no ar ===== */}
				{t >= A(41) && (
					<>
						<Pessoa x={CX_FAB + 60} y={GY} s={0.85} tipo="pai" expr="feliz" {...VOCE} />
						<Etiqueta x={CX_FAB + 220} y={GY - 460} s={1.6} />
					</>
				)}
			</Mundo>

			{/* véu escuro para o número final (39-40) e véu amarelo da revelação (42) */}
			<div style={{position: "absolute", inset: 0, background: N, opacity: interpolate(t, [A(39), A(39) + 0.5, A(41) - 0.1, A(41) + 0.4], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />
			<div style={{position: "absolute", inset: 0, background: COR.amarelo, opacity: interpolate(t, [A(42), A(42) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA DE" num="MAIS DE 50 BI" base="DE DÓLARES" numFonte={110} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(5) + 0.3} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="Estados Unidos, anos 1980" cor={COR.amarelo} rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(9) + 0.1} ate={A(10)} oy={450}>
				<Rotulo texto="Esse é o vale da morte" />
			</Sobre>
			<Sobre t={t} de={A(15) + 0.1} ate={A(16)} oy={450}>
				<Rotulo texto="Essa é a pergunta do estranho" />
			</Sobre>
			<Sobre t={t} de={A(21) + 0.1} ate={A(22)} oy={450}>
				<Rotulo texto="Essa é a porta giratória" />
			</Sobre>
			<Sobre t={t} de={A(24) + 0.2} ate={A(26)} oy={450}>
				<Etq x={90} y={430} texto="vale a pena?" cor="#fff" rot={-3} fonte={54} />
			</Sobre>
			<Sobre t={t} de={A(30) + 0.1} ate={A(31)} oy={450}>
				<Rotulo texto="Esse é o adeus ao negócio antigo" />
			</Sobre>
			<Sobre t={t} de={A(37) + 0.1} ate={A(38)} oy={450}>
				<Rotulo texto="Essa é a etiqueta em todo canto" />
			</Sobre>
			<Sobre t={t} de={A(38) + 0.2} ate={A(40) - 0.05} oy={650}>
				<Cartao x={130} y={480} w={820} topo="EM 2025, SUA EMPRESA FATUROU" num="52+ BI" base="DE DÓLARES" numFonte={120} baseFonte={34} />
			</Sobre>
			<Sobre t={t} de={A(40) + 0.3} ate={A(41)} oy={450}>
				<Etq x={70} y={430} texto="uma pergunta sobre um estranho" cor="#fff" rot={-3} fonte={40} />
			</Sobre>
			<Sobre t={t} de={A(41) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU A</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, lineHeight: 1.05}}>INTEL</div>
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

// ---------- utilitários de movimento ----------
function lerpN(t: number, a: number, b: number, from: number, to: number) {
	const k = Math.min(1, Math.max(0, (t - a) / Math.max(0.2, b - a)));
	return from + (to - from) * k;
}
function corredorX(t: number, a: number, b: number) {
	// você sai da sala, atravessa o corredor, sai pela porta (direita) e volta (esquerda) pela mesma porta
	const k = Math.min(1, Math.max(0, (t - a) / Math.max(0.2, b - a)));
	if (k < 0.5) return lerpN(t, a, a + (b - a) * 0.5, CX_SALA + 250, CX_PORTA + 260);
	return lerpN(t, a + (b - a) * 0.5, b, CX_PORTA + 260, CX_PORTA - 140);
}
function lerpDeg(t: number, a: number, b: number) {
	const k = Math.min(1, Math.max(0, (t - a) / Math.max(0.2, b - a)));
	return k * 180;
}
