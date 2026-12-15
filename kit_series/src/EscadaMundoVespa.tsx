import React from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {COR, FONTE} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Mundo, Pop, Sobre, Rotulo, Nuvem, useCamera, N, type Pose} from "./escadaLib";

// Escada, Vespa (15/12/2026, teste da produção noturna): UM mundo só (fábrica, rua, mercado, praça) e uma câmera que anda.
// Cada frase = um movimento de câmera ou um objeto novo no MESMO cenário. Nome só na última frase.
// O chão é plano em y=1200. Fábrica em x 100..800. Rua para a direita.

// pose(focoX, zoom): o chão (y=1200 do mundo) cai em ~y 1170 da tela, atrás da legenda, para o cenário ocupar a tela
const pose = (fx: number, z: number, sobe = 0): Pose => [fx, 1200 - 410 / z - sobe, z];
const POSES: Pose[] = [
	pose(450, 0.62), pose(450, 0.64), pose(450, 0.66), pose(450, 0.68), // 1-4 gancho: a fábrica
	pose(620, 0.78), pose(560, 0.72), pose(1000, 0.8), pose(760, 0.78), // 5-8 fábrica, guerra, encomenda cancelada, sem contrato
	pose(1700, 0.85), pose(1960, 0.9), pose(1800, 0.7), // 9-11 país sem comida e sem dinheiro
	pose(450, 0.9), pose(450, 0.95), pose(330, 1.15), pose(560, 1.1), pose(450, 0.9), // 12-16 pedido aos engenheiros
	pose(1050, 0.85), pose(1100, 0.95), pose(1050, 1.1), pose(1100, 1.1), // 17-20 motos da época
	pose(450, 0.95), pose(450, 1.0), pose(380, 1.1), pose(300, 1.2), pose(450, 0.9), // 21-25 projeto
	pose(1000, 0.95), pose(1100, 1.0), pose(1100, 0.95), pose(1050, 0.85), // 26-29 olha, comenta, nome secreto
	pose(1000, 0.8), pose(1500, 0.62), pose(2400, 0.85), // 30-32 pronto, dúvida, o mundo
	pose(2650, 0.85), pose(2700, 0.85), pose(2700, 0.85), pose(2700, 0.85), // 33-36 revista, aprovação
	pose(2150, 0.55), pose(2150, 0.55), pose(620, 0.7), pose(950, 0.8), // 37-40 mundo, número, volta, revelação
];

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#FFFFFF", detalhe: "#C9432E"};
const OFICIAL = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#6B7B4A", detalhe: "#fff"};
const ENG1 = {pele: "#F2C6A0", cabelo: "#5A3A22", roupa: "#7A5C8A", detalhe: "#fff"};
const ENG2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#3B6EA5", detalhe: "#fff"};
const ENG3 = {pele: "#E0B088", cabelo: "#B5B5B5", roupa: "#C46A4A", detalhe: "#fff"};
const POVO = [
	{pele: "#E0B088", cabelo: "#2B1B17", roupa: "#C46A4A", detalhe: "#fff"},
	{pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#3B6EA5", detalhe: "#fff"},
	{pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"},
	{pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: "#6B9E5A", detalhe: "#fff"},
];
const CORES = ["#7FD1C7", "#F4A6B8", "#F4C95D", "#9BD0F0", "#C9A6F4", "#E8553D"];
const FS = FONTE;

const PRAZO = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

// o veículo do final (corpo avantajado, cintura fina), de lado, virado para a direita, base em (0,0)
const Veiculo: React.FC<{x: number; y: number; s?: number; cor?: string; espelhar?: boolean; roda?: number}> = ({x, y, s = 1, cor = "#7FD1C7", espelhar = false, roda = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${espelhar ? -s : s} ${s})`}>
		{/* rodas */}
		{[-78, 112].map((cx, i) => (
			<g key={i} transform={`translate(${cx} -38) rotate(${roda})`}>
				<circle r={38} fill={N} />
				<circle r={20} fill="#C9D4E8" stroke={N} strokeWidth={4} />
				<line x1={-20} y1={0} x2={20} y2={0} stroke={N} strokeWidth={4} />
				<line x1={0} y1={-20} x2={0} y2={20} stroke={N} strokeWidth={4} />
			</g>
		))}
		{/* garfo e guidão */}
		<path d="M 100 -150 L 112 -40" stroke={N} strokeWidth={13} strokeLinecap="round" />
		<path d="M 74 -176 L 120 -168" stroke={N} strokeWidth={11} strokeLinecap="round" />
		{/* corpo: traseira larga, cintura fina, escudo frontal */}
		<path d="M -122 -40 Q -136 -128 -62 -138 Q -8 -142 -2 -96 L 6 -74 L 52 -66 L 62 -104 L 74 -158 L 94 -164 L 98 -118 L 92 -66 Q 86 -50 60 -46 L -6 -44 Q -22 -38 -44 -38 Z" fill={cor} stroke={N} strokeWidth={7} strokeLinejoin="round" />
		{/* assento */}
		<path d="M -112 -140 Q -60 -164 -6 -142 L -8 -128 L -112 -126 Z" fill="#8A5A3C" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		{/* farol */}
		<circle cx={102} cy={-140} r={11} fill={COR.amarelo} stroke={N} strokeWidth={4} />
	</g>
);

// moto pesada da época: rodas enormes, motor grande, tanque
const Moto: React.FC<{x: number; y: number; s?: number; roda?: number}> = ({x, y, s = 1, roda = 0}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{[-110, 120].map((cx, i) => (
			<g key={i} transform={`translate(${cx} -62) rotate(${roda})`}>
				<circle r={62} fill={N} />
				<circle r={36} fill="#9AA3B5" stroke={N} strokeWidth={5} />
				{[0, 60, 120].map((a) => (
					<line key={a} x1={0} y1={-36} x2={0} y2={36} stroke={N} strokeWidth={3} transform={`rotate(${a})`} />
				))}
			</g>
		))}
		<path d="M -110 -62 L -20 -150 L 70 -150 L 120 -62" fill="none" stroke={N} strokeWidth={14} strokeLinejoin="round" />
		<rect x={-40} y={-120} width={90} height={70} rx={10} fill="#5B5F6B" stroke={N} strokeWidth={7} />
		<rect x={-30} y={-178} width={110} height={52} rx={22} fill="#A33A2A" stroke={N} strokeWidth={7} />
		<rect x={-100} y={-164} width={70} height={22} rx={10} fill="#3A2A20" stroke={N} strokeWidth={6} />
		<path d="M 70 -176 L 108 -228 L 150 -222" fill="none" stroke={N} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
		<circle cx={128} cy={-176} r={13} fill={COR.amarelo} stroke={N} strokeWidth={4} />
	</g>
);

// avião militar de lado (verde, com estrela)
const AviaoMil: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -230 -10 Q -230 -62 -150 -66 L 160 -66 Q 250 -60 270 0 Q 250 44 160 46 L -150 46 Q -230 46 -230 -10 Z" fill="#7C8F5A" stroke={N} strokeWidth={7} strokeLinejoin="round" />
		<path d="M -190 -62 L -240 -150 L -170 -150 L -110 -62 Z" fill="#6A7C4B" stroke={N} strokeWidth={7} strokeLinejoin="round" />
		<path d="M -40 -6 L 50 -6 L -50 100 L -100 100 Z" fill="#6A7C4B" stroke={N} strokeWidth={7} strokeLinejoin="round" />
		<ellipse cx={120} cy={-40} rx={46} ry={26} fill="#BFE6F2" stroke={N} strokeWidth={5} />
		<g transform="translate(-20 -26)">
			<circle r={22} fill="#fff" stroke={N} strokeWidth={4} />
			<Estrela x={0} y={0} s={20} />
		</g>
		<line x1={270} y1={-12} x2={290} y2={-12} stroke={N} strokeWidth={9} />
		<line x1={286} y1={-50} x2={286} y2={30} stroke={N} strokeWidth={10} strokeLinecap="round" />
	</g>
);

const Pomba: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={0} cy={0} rx={46} ry={26} fill="#fff" stroke={N} strokeWidth={6} />
		<circle cx={44} cy={-14} r={16} fill="#fff" stroke={N} strokeWidth={6} />
		<path d="M 58 -14 L 78 -10 L 58 -4 Z" fill={COR.amarelo} stroke={N} strokeWidth={4} />
		<path d="M -10 -10 Q -40 -80 -80 -64 Q -50 -34 -20 6 Z" fill="#fff" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -44 8 L -92 22 L -46 22 Z" fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M 20 24 Q 40 52 78 48" fill="none" stroke="#5E9B4C" strokeWidth={6} strokeLinecap="round" />
	</g>
);

const Carimbo: React.FC<{x: number; y: number; texto: string; rot?: number; fonte?: number}> = ({x, y, texto, rot = -8, fonte = 70}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<rect x={-fonte * texto.length * 0.34} y={-fonte * 0.8} width={fonte * texto.length * 0.68} height={fonte * 1.15} rx={10} fill="#fff" fillOpacity={0.9} stroke={COR.coral} strokeWidth={9} />
		<text x={0} y={0} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={fonte} fill={COR.coral}>
			{texto}
		</text>
	</g>
);

const Balao: React.FC<{x: number; y: number; w?: number; texto: string; fonte?: number}> = ({x, y, w = 200, texto, fonte = 90}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d={`M ${-w / 2} -70 Q ${-w / 2} -110 ${-w / 2 + 40} -110 L ${w / 2 - 40} -110 Q ${w / 2} -110 ${w / 2} -70 L ${w / 2} -20 Q ${w / 2} 10 ${w / 2 - 40} 10 L -30 10 L -60 50 L -60 10 L ${-w / 2 + 40} 10 Q ${-w / 2} 10 ${-w / 2} -20 Z`} fill="#fff" stroke={N} strokeWidth={7} strokeLinejoin="round" />
		<text x={0} y={-22} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={fonte} fill={N}>
			{texto}
		</text>
	</g>
);

export const MundoVespa: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const {t, viewBox} = useCamera(POSES, S);
	const A = (i: number) => S[i - 1];
	const GY = 1200;

	// fachada da fábrica: aberta (corte "casa de boneca") nas cenas de escritório e projeto
	const fa = (() => {
		const a = PRAZO(t, A(12), A(12) + 0.5);
		const b = PRAZO(t, A(17), A(17) + 0.5);
		const c = PRAZO(t, A(21), A(21) + 0.5);
		const d = PRAZO(t, A(26), A(26) + 0.5);
		return 1 - 0.9 * a + 0.9 * b - 0.9 * c + 0.9 * d;
	})();

	// veículos que correm no mundo na cena 37
	const corre = (i: number) => {
		const v = 280 + i * 40;
		const t0 = A(37);
		const x0 = 700 + ((i * 631) % 700);
		return {x: ((x0 + v * Math.max(0, t - t0 + 3)) % 3000) + 700, y: GY - 36 + (i % 3) * 22, s: 0.95 + (i % 3) * 0.12};
	};

	// fumaça das chaminés: só até a cena 8
	const fumaca = t < A(8);

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<Mundo viewBox={viewBox}>
				{[[-300, 80, 1.3], [700, -60, 1.1], [1500, 20, 1.3], [2400, -80, 1.2], [3300, 30, 1.4], [4200, -60, 1.1]].map(([x, y, s], i) => (
					<Nuvem key={i} x={x} y={y} s={s} />
				))}
				{/* chão */}
				<rect x={-3000} y={GY} width={9000} height={8000} fill="#C9B48A" stroke={N} strokeWidth={8} />
				<rect x={-3000} y={GY + 8} width={9000} height={30} fill="#A18F6B" opacity={0.8} />
				<rect x={-3000} y={GY + 90} width={9000} height={60} fill="#8C93A8" opacity={0.55} />

				{/* ===== FÁBRICA: interior (sempre desenhado; a fachada cobre) ===== */}
				<g>
					<rect x={100} y={620} width={700} height={580} fill="#F3E6D0" stroke={N} strokeWidth={9} />
					<rect x={100} y={1170} width={700} height={30} fill="#B9824F" stroke={N} strokeWidth={6} />
					{/* quadro-negro */}
					<rect x={140} y={660} width={300} height={200} fill="#2F4A3E" stroke={N} strokeWidth={9} />
					<rect x={140} y={860} width={300} height={14} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					{/* janela */}
					<rect x={600} y={680} width={150} height={170} fill="#BFE6F2" stroke={N} strokeWidth={7} />
					<line x1={675} y1={680} x2={675} y2={850} stroke={N} strokeWidth={5} />
					<line x1={600} y1={765} x2={750} y2={765} stroke={N} strokeWidth={5} />
					{/* mesa de trabalho */}
					<rect x={250} y={1050} width={440} height={22} fill="#8A5A3C" stroke={N} strokeWidth={6} />
					<rect x={270} y={1072} width={20} height={128} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					<rect x={650} y={1072} width={20} height={128} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					{/* planta do projeto sobre a mesa */}
					<rect x={330} y={1034} width={260} height={18} fill="#BFE6F2" stroke={N} strokeWidth={4} />
					{/* pessoas no escritório (cenas 12-16) */}
					{t >= A(12) - 0.1 && t < A(17) && (
						<>
							<Pop t={t} de={A(12) - 0.1} ox={620} oy={GY}>
								<Pessoa x={620} y={GY} s={0.56} tipo="pai" expr={t < A(14) ? "neutro" : "feliz"} espelhar {...VOCE} bracoD={t < A(14) ? [120, -330] : [100, -250]} bracoE={[-80, -220]} />
							</Pop>
							<Pop t={t} de={A(12) + 0.15} ox={260} oy={GY}>
								<Pessoa x={260} y={GY} s={0.56} tipo="pai" expr="neutro" {...ENG1} />
							</Pop>
							<Pop t={t} de={A(12) + 0.3} ox={360} oy={GY}>
								<Pessoa x={360} y={GY} s={0.56} tipo="mae" expr="pensativo" {...ENG2} />
							</Pop>
							<Pop t={t} de={A(12) + 0.45} ox={460} oy={GY}>
								<Pessoa x={460} y={GY} s={0.56} tipo="pai" expr="neutro" {...ENG3} oculos />
							</Pop>
						</>
					)}
					{/* o pedido no quadro-negro (cenas 13-15) */}
					<Pop t={t} de={A(13)} ox={290} oy={760}>
						<text x={290} y={714} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={44} fill="#fff">
							NOVO VEÍCULO
						</text>
					</Pop>
					{["BARATO", "ECONÔMICO", "FÁCIL"].map((tx, i) => (
						<Pop key={tx} t={t} de={A(14) + 0.2 + i * 0.5} ox={290} oy={760 + i * 36}>
							<text x={290} y={770 + i * 42} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={38} fill={COR.amarelo}>
								{tx}
							</text>
						</Pop>
					))}
					{/* qualquer pessoa (cena 15): povo na porta */}
					{[0, 1, 2].map((i) => (
						<Pop key={i} t={t} de={A(15) + 0.1 + i * 0.3} ate={A(17)} ox={470 + i * 110} oy={GY}>
							<Pessoa x={470 + i * 110} y={GY} s={0.32} tipo={i === 1 ? "menina" : i === 2 ? "pai" : "mae"} expr="feliz" {...POVO[i]} />
						</Pop>
					))}
					{/* projetistas (cenas 21-25) */}
					{t >= A(21) - 0.1 && t < A(26) && (
						<>
							<Pop t={t} de={A(21)} ox={330} oy={GY}>
								<Pessoa x={330} y={GY} s={0.56} tipo="pai" expr={t < A(23) ? "pensativo" : "feliz"} {...ENG1} chapeu="#6B7B4A" bracoD={[70, -230]} />
							</Pop>
							<Pop t={t} de={A(22)} ox={520} oy={GY}>
								<Pessoa x={520} y={GY} s={0.56} tipo="pai" expr={t < A(23) ? "pensativo" : "feliz"} espelhar {...ENG2} oculos bracoD={[70, -230]} />
							</Pop>
						</>
					)}
					{/* o projeto aparece na prancheta (cenas 23-25): o veículo, de lado, com setas */}
					<Pop t={t} de={A(23)} ox={290} oy={900}>
						<rect x={146} y={666} width={288} height={188} rx={6} fill="#fff" stroke={N} strokeWidth={6} />
						<g opacity={0.95}>
							<Veiculo x={290} y={826} s={0.95} cor={CORES[0]} />
						</g>
					</Pop>
					<Pop t={t} de={A(24) + 0.2} ox={300} oy={760}>
						<circle cx={288} cy={770} r={26} fill="none" stroke={COR.coral} strokeWidth={8} />
						<path d="M 200 700 L 262 752" stroke={COR.coral} strokeWidth={8} strokeLinecap="round" />
						<path d="M 384 700 L 312 752" stroke={COR.coral} strokeWidth={8} strokeLinecap="round" />
					</Pop>
				</g>

				{/* ===== FÁBRICA: fachada ===== */}
				<g opacity={fa}>
					<rect x={100} y={620} width={700} height={580} fill="#E7D3B0" stroke={N} strokeWidth={9} />
					<path d="M 100 620 L 100 540 L 220 600 L 220 540 L 340 600 L 340 540 L 460 600 L 460 540 L 580 600 L 580 540 L 700 600 L 700 540 L 800 600 L 800 620 Z" fill="#9B6B43" stroke={N} strokeWidth={8} strokeLinejoin="round" />
					<rect x={620} y={340} width={70} height={230} fill="#B5651D" stroke={N} strokeWidth={8} />
					<rect x={610} y={320} width={90} height={34} fill="#8A5A3C" stroke={N} strokeWidth={7} />
					<rect x={260} y={820} width={380} height={380} fill="#6B7B8F" stroke={N} strokeWidth={9} />
					{[0, 1, 2, 3, 4, 5].map((i) => (
						<line key={i} x1={260} y1={880 + i * 62} x2={640} y2={880 + i * 62} stroke={N} strokeWidth={5} />
					))}
					{[120, 700].map((x) => (
						<rect key={x} x={x} y={700} width={60} height={90} fill="#BFE6F2" stroke={N} strokeWidth={6} />
					))}
					<rect x={270} y={680} width={360} height={70} rx={8} fill={COR.amarelo} stroke={N} strokeWidth={7} />
					<text x={450} y={732} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={44} fill={N}>
						FÁBRICA DE AVIÕES
					</text>
				</g>
				{/* fumaça da chaminé */}
				{fumaca &&
					[0, 1, 2].map((i) => (
						<circle key={i} cx={655 + i * 18 + Math.sin(t * 2 + i) * 8} cy={300 - ((t * 60 + i * 50) % 150)} r={26 + i * 8} fill="#fff" stroke={N} strokeWidth={5} opacity={fa * 0.9} />
					))}

				{/* ===== ETAPA 1: avião, paz, contrato cancelado ===== */}
				<Pop t={t} de={A(5) + 0.2} ate={A(12)} ox={1060} oy={GY}>
					<AviaoMil x={1060} y={1090} s={0.74} />
				</Pop>
				<Pop t={t} de={A(5) + 0.9} ate={A(12)} ox={780} oy={GY}>
					<Pessoa x={850} y={GY} s={0.6} tipo="pai" expr={t < A(8) ? "feliz" : "triste"} espelhar={false} {...VOCE} bracoE={[-80, -240]} />
				</Pop>
				{/* pomba da paz (cena 6) */}
				<Pop t={t} de={A(6) + 0.1} ate={A(8)} ox={640} oy={430}>
					<Pomba x={640 + Math.sin(t * 3) * 14} y={430 + Math.cos(t * 2) * 10} s={1.5} />
				</Pop>
				{/* oficial cancela (cena 7) */}
				<Pop t={t} de={A(7)} ate={A(12)} ox={1280} oy={GY}>
					<Pessoa x={1330} y={GY} s={0.6} tipo="pai" expr="bravo" espelhar {...OFICIAL} chapeu="#6B7B4A" bracoD={[100, -250]} />
				</Pop>
				<Pop t={t} de={A(7) + 0.6} ate={A(12)} ox={1090} oy={820}>
					<Carimbo x={1090} y={820} texto="CANCELADO" rot={-9} fonte={86} />
				</Pop>
				{/* sem contrato (cena 8): fumaça some e sinal sobre a fachada */}

				{/* ===== país sem comida e sem dinheiro (cenas 9-11) ===== */}
				<g>
					<rect x={1480} y={900} width={460} height={20} fill="#8A5A3C" stroke={N} strokeWidth={6} />
					<rect x={1500} y={920} width={20} height={280} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					<rect x={1900} y={920} width={20} height={280} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					<path d="M 1470 900 L 1510 780 L 1910 780 L 1950 900 Z" fill={COR.coral} stroke={N} strokeWidth={7} strokeLinejoin="round" />
					{[0, 1, 2, 3].map((i) => (
						<path key={i} d={`M ${1510 + i * 100} 780 L ${1560 + i * 100} 780 L ${1550 + i * 100} 900 L ${1500 + i * 100} 900 Z`} fill="#fff" opacity={0.85} />
					))}
					{/* prateleiras vazias */}
					<rect x={1540} y={1020} width={380} height={12} fill="#8A5A3C" stroke={N} strokeWidth={4} />
					<rect x={1540} y={1110} width={380} height={12} fill="#8A5A3C" stroke={N} strokeWidth={4} />
					<rect x={1540} y={1032} width={380} height={4} fill="none" />
					<Pop t={t} de={A(9) + 0.3} ox={1730} oy={1000}>
						{/* uma única caixa vazia e uma teia */}
						<rect x={1760} y={1060} width={80} height={50} fill="#C9A66B" stroke={N} strokeWidth={5} />
						<path d="M 1545 1034 Q 1580 1050 1600 1034 M 1545 1034 L 1595 1062 M 1600 1034 L 1560 1070" fill="none" stroke={N} strokeWidth={3} />
					</Pop>
					<Pop t={t} de={A(9) + 0.4} ate={A(12)} ox={1730} oy={700}>
						<g transform="translate(1730 735)">
							<rect x={-150} y={-50} width={300} height={72} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={7} />
							<text x={0} y={4} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={50} fill={N}>
								ACABOU TUDO
							</text>
						</g>
					</Pop>
				</g>
				{/* fila de pessoas com cestas vazias */}
				{[0, 1, 2].map((i) => (
					<Pop key={i} t={t} de={A(9) + 0.2 + i * 0.3} ox={1580 + i * 130} oy={GY}>
						<Pessoa x={1580 + i * 130} y={GY} s={0.58} tipo={i === 1 ? "menina" : i === 2 ? "pai" : "mae"} expr="triste" {...POVO[i]} bracoD={[70, -190]} />
					</Pop>
				))}
				{/* carteira vazia (cena 10) */}
				<Pop t={t} de={A(10)} ate={A(12)} ox={2080} oy={GY}>
					<Pessoa x={2080} y={GY} s={0.62} tipo="pai" expr="triste" {...POVO[3]} espelhar bracoD={[60, -240]} bracoE={[-70, -190]} frente={<g transform="translate(70 -250)"><rect x={-32} y={-24} width={64} height={46} rx={8} fill="#8A5A3C" stroke={N} strokeWidth={6} /><path d="M -32 -20 L 0 4 L 32 -20" fill="none" stroke={N} strokeWidth={5} /></g>} />
				</Pop>
				<Pop t={t} de={A(10) + 0.5} ate={A(12)} ox={2120} oy={880}>
					<g transform="translate(2120 860)">
						<circle r={54} fill="#fff" stroke={N} strokeWidth={7} />
						<text x={0} y={22} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={70} fill={COR.coral}>
							0
						</text>
					</g>
				</Pop>

				{/* ===== ETAPA 3: as motos da época (cenas 17-20) ===== */}
				<Pop t={t} de={A(17)} ate={A(21)} ox={1100} oy={GY}>
					<g transform={`rotate(${t >= A(18) && t < A(19) ? Math.sin((t - A(18)) * 9) * 3 : 0} 1100 ${GY})`}>
						<Moto x={1100} y={GY} s={1.25} />
					</g>
				</Pop>
				<Pop t={t} de={A(18) + 0.2} ate={A(21)} ox={1100} oy={650}>
					<g transform="translate(1180 700)">
						<rect x={-130} y={-48} width={260} height={64} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={6} />
						<text x={0} y={-2} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={44} fill={N}>
							PESADA
						</text>
					</g>
				</Pop>
				<Pop t={t} de={A(19)} ate={A(21)} ox={940} oy={GY}>
					<Pessoa x={880} y={GY} s={0.56} tipo="pai" expr="triste" {...OFICIAL} roupa="#3B6EA5" chapeu="#D9A441" bracoD={[60, -150]} />
				</Pop>
				<Pop t={t} de={A(19) + 0.2} ate={A(21)} ox={990} oy={1180}>
					<ellipse cx={990} cy={1176} rx={70} ry={20} fill={N} />
					<ellipse cx={990} cy={1166} rx={70} ry={20} fill="#9AA3B5" stroke={N} strokeWidth={5} />
				</Pop>
				{[0, 1, 2].map((i) => (
					<Pop key={i} t={t} de={A(19) + 0.5 + i * 0.25} ate={A(21)} ox={880 + i * 24} oy={1040 - i * 20}>
						<path transform={`translate(${880 + i * 24} ${1040 - i * 20})`} d="M 0 -14 Q 10 4 0 12 Q -10 4 0 -14 Z" fill="#9BD0F0" stroke={N} strokeWidth={3} />
					</Pop>
				))}
				{/* corrente escapando (cena 20) */}
				<Pop t={t} de={A(20)} ate={A(21)} ox={1000} oy={1150}>
					<path d="M 1000 1150 Q 1030 1180 1070 1176 Q 1110 1172 1150 1190" fill="none" stroke={N} strokeWidth={9} strokeDasharray="14 8" strokeLinecap="round" />
					<g transform="translate(1100 940)">
						<rect x={-110} y={-44} width={220} height={60} rx={10} fill={COR.coral} stroke={N} strokeWidth={6} />
						<text x={0} y={-2} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={40} fill="#fff">
							ESCAPOU!
						</text>
					</g>
				</Pop>

				{/* ===== ETAPA 4: o veículo sai da fábrica; você olha e comenta (cenas 26-29) ===== */}
				{(() => {
					const rolando = PRAZO(t, A(26) - 0.2, A(26) + 1.2);
					const vx = 700 + rolando * 300;
					return t >= A(26) - 0.2 ? <Veiculo x={vx} y={GY} s={1.5} cor={CORES[0]} roda={rolando * 300} /> : null;
				})()}
				{t >= A(26) - 0.1 && t < A(40) && (
					<Pessoa x={1280} y={GY} s={0.62} tipo="pai" expr={t < A(27) ? "pensativo" : t < A(30) ? "surpreso" : "feliz"} espelhar {...VOCE} bracoD={t < A(27) ? [70, -310] : [120, -380]} bracoE={[-70, -230]} />
				)}
				<Pop t={t} de={A(27)} ate={A(28)} ox={1300} oy={760}>
					<Balao x={1300} y={790} w={240} texto="..." fonte={110} />
				</Pop>
				<Pop t={t} de={A(28) + 0.1} ate={A(32)} ox={1000} oy={760}>
					<g transform="translate(1000 800)">
						<rect x={-230} y={-70} width={460} height={110} rx={14} fill="#fff" stroke={N} strokeWidth={8} />
						<text x={0} y={22} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={100} fill={COR.coral} letterSpacing={18}>
							?????
						</text>
					</g>
				</Pop>

				{/* ===== falsa conclusão (30-32): o mundo a conhecer ===== */}
				<Pop t={t} de={A(31)} ate={A(33)} ox={2480} oy={560}>
					<text x={2480} y={760} textAnchor="middle" fontFamily={FS} fontWeight={700} fontSize={900} fill={COR.amarelo} stroke={N} strokeWidth={22} paintOrder="stroke">
						?
					</text>
				</Pop>
				{[0, 1, 2, 3].map((i) => (
					<Pop key={i} t={t} de={A(32) + 0.1 * i} ox={2330 + i * 110} oy={GY}>
						<Pessoa x={2330 + i * 110} y={GY} s={0.6} tipo={i % 2 ? "menina" : i === 0 ? "mae" : "pai"} expr="sonhando" {...POVO[i]} />
					</Pop>
				))}

				{/* ===== praça italiana (cenas 33-36): arcos romanos ao fundo ===== */}
				<Pop t={t} de={A(34)} ox={2800} oy={GY}>
					<g>
						<rect x={2400} y={760} width={880} height={440} fill="#E7D3B0" stroke={N} strokeWidth={8} />
						{[0, 1, 2, 3, 4].map((i) => (
							<path key={i} d={`M ${2440 + i * 170} 1200 L ${2440 + i * 170} 1030 Q ${2440 + i * 170 + 70} 940 ${2440 + i * 170 + 140} 1030 L ${2440 + i * 170 + 140} 1200 Z`} fill="#CFE8F7" stroke={N} strokeWidth={6} />
						))}
						{[0, 1, 2, 3, 4].map((i) => (
							<path key={i} d={`M ${2440 + i * 170} 880 L ${2440 + i * 170} 820 Q ${2440 + i * 170 + 70} 770 ${2440 + i * 170 + 140} 820 L ${2440 + i * 170 + 140} 880 Z`} fill="#CFE8F7" stroke={N} strokeWidth={5} />
						))}
					</g>
				</Pop>
				<Pop t={t} de={A(33)} ate={A(37)} ox={2800} oy={1100}>
					<Veiculo x={2760} y={GY} s={1.3} cor={CORES[0]} />
				</Pop>

				{/* ===== o mundo (37-38): veículos cruzando a praça e a rua ===== */}
				{t >= A(37) && t < A(39) &&
					[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
						const c = corre(i);
						return <Veiculo key={i} x={c.x} y={c.y + 6} s={c.s} cor={CORES[i % CORES.length]} roda={(t - A(37)) * 500} />;
					})}

				{/* ===== volta à fábrica (39-40) ===== */}
								{t >= A(40) && <Veiculo x={950} y={GY} s={1.6} cor={CORES[0]} />}
			</Mundo>

			{/* véu escuro para o número (38) e véu amarelo da revelação (40) */}
			<div style={{position: "absolute", inset: 0, background: N, opacity: interpolate(t, [A(38), A(38) + 0.5, A(39) - 0.1, A(39) + 0.4], [0, 0.6, 0.6, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />
			<div style={{position: "absolute", inset: 0, background: COR.amarelo, opacity: interpolate(t, [A(40), A(40) + 0.5], [0, 0.55], {extrapolateLeft: "clamp", extrapolateRight: "clamp"})}} />

			{/* rótulos e cartões (coordenadas de tela) */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UM VEÍCULO COM MAIS DE" num="19 MILHÕES" base="DE UNIDADES" numFonte={140} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(5) + 0.3} ate={A(7)} oy={450}>
				<Etq x={70} y={430} texto="Itália, depois da guerra" cor={COR.amarelo} rot={-3} fonte={50} />
			</Sobre>
			<Sobre t={t} de={A(8) + 0.3} ate={A(9)} oy={450}>
				<Etq x={90} y={430} texto="sem contrato" cor="#fff" rot={-3} fonte={56} />
			</Sobre>
			<Sobre t={t} de={A(11) + 0.1} ate={A(12)} oy={450}>
				<Rotulo texto="Esse é o fim das encomendas" />
			</Sobre>
			<Sobre t={t} de={A(16) + 0.1} ate={A(17)} oy={450}>
				<Rotulo texto="Esse é o pedido que muda tudo" />
			</Sobre>
			<Sobre t={t} de={A(17) + 0.3} ate={A(19)} oy={450}>
				<Etq x={110} y={430} texto="as motos da época" cor={COR.amarelo} rot={-3} fonte={50} />
			</Sobre>
			<Sobre t={t} de={A(25) + 0.1} ate={A(26)} oy={450}>
				<Rotulo texto="Esse é o design original" />
			</Sobre>
			<Sobre t={t} de={A(29) + 0.1} ate={A(30)} oy={450}>
				<Rotulo texto="Esse é o nome que ninguém planejou" />
			</Sobre>
			<Sobre t={t} de={A(33) + 0.2} ate={A(36)} oy={560}>
				<div style={{position: "absolute", left: 140, top: 420, width: 800, padding: "26px 24px", background: "#fff", border: `8px solid ${N}`, borderRadius: 10, textAlign: "center", transform: "rotate(2deg)", boxShadow: "0 12px 20px rgba(0,0,0,0.3)"}}>
					<div style={{fontFamily: FS, fontWeight: 700, fontSize: 42, color: COR.coral, letterSpacing: 6}}>REVISTA FAMOSA</div>
					<div style={{fontFamily: FS, fontWeight: 500, fontSize: 52, color: N, marginTop: 8, lineHeight: 1.2}}>
						{t >= A(34) ? "“UM PRODUTO INTEIRAMENTE ITALIANO" : "..."}
						{t >= A(35) ? " COMO NÃO SE VIA DESDE A BIGA ROMANA”" : ""}
					</div>
				</div>
			</Sobre>
			<Sobre t={t} de={A(36) + 0.1} ate={A(37)} oy={450}>
				<Rotulo texto="Essa é a aprovação do mundo" />
			</Sobre>
			<Sobre t={t} de={A(38) + 0.2} ate={A(39) - 0.05} oy={650}>
				<Cartao x={130} y={480} w={820} topo="EM 2021, PASSOU DE" num="19 MILHÕES" base="DE UNIDADES PRODUZIDAS" numFonte={140} baseFonte={38} />
			</Sobre>
			<Sobre t={t} de={A(39) + 0.3} ate={A(40)} oy={450}>
				<Etq x={70} y={430} texto="uma fábrica sem contrato" cor="#fff" rot={-3} fonte={50} />
			</Sobre>
			<Sobre t={t} de={A(40) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FS, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU A</div>
					<div style={{fontFamily: FS, fontWeight: 700, fontSize: 170, color: COR.coral, lineHeight: 1.05}}>VESPA</div>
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
