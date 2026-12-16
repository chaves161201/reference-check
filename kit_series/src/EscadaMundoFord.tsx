import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Nuvem, Chao, useCamera, N, type Pose} from "./escadaLib";

// Escada Ford (16/12/2026): UM mundo só (estúdio de projeto, salão de lançamento, sala de reunião, fábrica nova)
// e uma câmera que anda, da esquerda pra direita. Nada com o nome da empresa, do carro ou logo até a frase 39.
// Estrutura: <svg> só com conteúdo SVG (mundo); rótulos/cartões (Sobre, divs HTML) ficam FORA do <svg>, como no EscadaMundo.tsx original.

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#E4E7F7", detalhe: "#9AA3C7"};
const COLEGA1 = {pele: "#E0B088", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"};
const COLEGA2 = {pele: "#C78A5E", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"};
const CLI1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#C46A4A", detalhe: "#fff"};
const CLI2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#7FD1C7", detalhe: "#fff"};
const CLI3 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#F4C95D", detalhe: "#fff"};

// cenas (1 por frase). Foco = ponto do mundo que aparece em (540,760) da tela.
const POSES: Pose[] = [
	[950, 850, 0.42], [950, 850, 0.42], [950, 820, 0.46], [950, 820, 0.46], // 1-4 gancho: panorama estúdio+salão
	[430, 950, 0.85], [430, 950, 0.9], // 5-6 você, o carro perfeito
	[620, 900, 0.85], [620, 860, 0.95], // 7-8 pesquisa, qualidade
	[500, 820, 0.85], [500, 800, 0.95], // 9-10 batiza o carro
	[500, 800, 1.0], // 11 rótulo etapa 1
	[1550, 900, 0.62], [1550, 900, 0.7], // 12-13 lançamento
	[1680, 950, 0.8], // 14 público vira as costas
	[1780, 880, 0.85], // 15 pesquisas mostravam
	[1560, 820, 0.78], // 16 preso ao passado
	[1620, 800, 0.9], // 17 nome vira sinônimo
	[1620, 800, 1.0], // 18 carimbo RUIM
	[1620, 780, 1.0], // 19 rótulo etapa 2
	[2050, 760, 0.5], [2050, 760, 0.5], // 20-21 falsa conclusão
	[2050, 700, 0.55], [2050, 640, 0.6], // 22-23 interrogação
	[2500, 900, 0.65], [2500, 900, 0.75], // 24-25 sala de reunião
	[2420, 850, 0.85], // 26 descobre o erro
	[2600, 850, 0.85], // 27 ouvir o público
	[2500, 820, 0.9], // 28 vira a página
	[2650, 800, 0.85], // 29 desenha carro novo
	[2550, 780, 0.95], // 30 rótulo etapa 3
	[3200, 900, 0.6], [3200, 880, 0.75], // 31-32 fábrica nova
	[3450, 950, 0.8], [3450, 950, 0.85], // 33-34 fila, 22 mil
	[3300, 820, 0.85], // 35 rótulo etapa 4
	[1900, 820, 0.34], [1900, 820, 0.34], // 36-37 panorama, número
	[1600, 850, 0.4], // 38 volta ao salão do início
	[1600, 850, 0.46], // 39 revelação
];

// carro de ilustração plana, sem logotipo (origem = ponto de contato com o chão)
const CarroMundo: React.FC<{x: number; y: number; s?: number; cor?: string; vidro?: string}> = ({x, y, s = 1, cor = COR.coral, vidro = "#CFE9F5"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -108 -112 L -72 -164 Q -66 -170 -56 -170 L 58 -170 Q 68 -170 74 -162 L 108 -112 Z" fill={cor} stroke={N} strokeWidth={7} strokeLinejoin="round" />
		<path d="M -88 -116 L -62 -154 L -4 -154 L -4 -116 Z" fill={vidro} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M 6 -116 L 6 -154 L 54 -154 L 86 -116 Z" fill={vidro} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<rect x={-182} y={-120} width={364} height={78} rx={30} fill={cor} stroke={N} strokeWidth={7} />
		<rect x={130} y={-104} width={42} height={22} rx={10} fill={COR.amarelo} stroke={N} strokeWidth={5} />
		<rect x={-172} y={-102} width={26} height={16} rx={8} fill="#fff" stroke={N} strokeWidth={4} />
		<circle cx={-102} cy={-38} r={38} fill={N} />
		<circle cx={-102} cy={-38} r={17} fill="#B8B8CC" />
		<circle cx={102} cy={-38} r={38} fill={N} />
		<circle cx={102} cy={-38} r={17} fill="#B8B8CC" />
	</g>
);

const Predio: React.FC<{cx: number; chao: number; w?: number; h?: number; cor?: string; rotulo?: string}> = ({cx, chao, w = 460, h = 420, cor = "#9BD0F0", rotulo}) => (
	<g>
		<rect x={cx - w / 2} y={chao - h} width={w} height={h} fill="#F3E6D0" stroke={N} strokeWidth={8} />
		<rect x={cx - w / 2 - 16} y={chao - h - 46} width={w + 32} height={60} fill={cor} stroke={N} strokeWidth={8} />
		<rect x={cx - 140} y={chao - 210} width={110} height={210} fill="#BFE6F2" stroke={N} strokeWidth={6} />
		<rect x={cx + 30} y={chao - 210} width={110} height={210} fill="#BFE6F2" stroke={N} strokeWidth={6} />
		{rotulo && (
			<>
				<rect x={cx - 170} y={chao - h - 20} width={340} height={56} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
				<text x={cx} y={chao - h + 18} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={34} fill={N} letterSpacing={2}>
					{rotulo}
				</text>
			</>
		)}
	</g>
);

const Prancheta: React.FC<{x: number; y: number; s?: number; esboco?: "velho" | "novo" | "vazio"}> = ({x, y, s = 1, esboco = "vazio"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-170} y={-230} width={340} height={230} rx={10} fill="#fff" stroke={N} strokeWidth={6} />
		<line x1={-170} y1={0} x2={170} y2={0} stroke="#8A5A3C" strokeWidth={14} />
		{esboco === "velho" && (
			<g stroke={N} strokeWidth={5} fill="none">
				<path d="M -120 -40 L -90 -110 Q -80 -130 -40 -130 L 60 -130 Q 90 -130 100 -100 L 120 -40 Z" />
				<circle cx={-70} cy={-20} r={26} />
				<circle cx={70} cy={-20} r={26} />
			</g>
		)}
		{esboco === "novo" && (
			<g stroke={COR.coral} strokeWidth={6} fill="none">
				<path d="M -130 -30 L -80 -130 Q -66 -150 -30 -150 L 70 -150 Q 100 -150 112 -120 L 130 -30 Z" />
				<circle cx={-72} cy={-14} r={28} />
				<circle cx={78} cy={-14} r={28} />
				<path d="M -40 -150 L -20 -170 L 40 -170 L 60 -150" stroke={N} strokeWidth={4} />
			</g>
		)}
	</g>
);

export const MundoFord: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const sem = React.useContext(SemChrome);
	const {t, viewBox} = useCamera(POSES, S);
	const A = (i: number) => S[i - 1];

	return (
		<AbsoluteFill style={{background: "#CFE8F7"}}>
			<svg width={W} height={H} viewBox={viewBox} style={{position: "absolute", inset: 0}}>
				<rect x={-3000} y={-2500} width={12000} height={3800} fill="#CFE8F7" />
				{/* céu */}
				{[[-300, 80, 1.3], [700, -120, 1], [1500, -60, 1.2], [2300, 40, 1.4], [3000, -340, 1.1], [3800, -40, 1.3]].map(([x, y, s], i) => (
					<Nuvem key={i} x={x} y={y} s={s} />
				))}
				<Chao y={1200} cor="#C9C9D6" />
				<rect x={-3000} y={1200} width={9000} height={16} fill="#fff" opacity={0.5} />

				{/* ===== Z1: estúdio de projeto (x ~200-800) ===== */}
				<Predio cx={500} chao={1200} w={560} h={440} cor="#BFE6F2" rotulo="ESTÚDIO DE PROJETO" />
				<Prancheta x={310} y={1020} s={1} esboco="vazio" />
				{/* pesquisa: gráfico com barras (cena 7) */}
				<Pop t={t} de={A(7)} ox={660} oy={970}>
					<g transform="translate(660 970)">
						<rect x={-80} y={-120} width={160} height={120} rx={10} fill="#fff" stroke={N} strokeWidth={5} />
						{[0, 1, 2].map((i) => (
							<rect key={i} x={-60 + i * 40} y={-30 - i * 24} width={26} height={24 + i * 24} fill={COR.turquesa} stroke={N} strokeWidth={3} />
						))}
					</g>
				</Pop>
				{/* qualidade: selo/medalha (cena 8) */}
				<Pop t={t} de={A(8)} ox={660} oy={840}>
					<g transform="translate(660 840)">
						<circle r={46} fill={COR.amarelo} stroke={N} strokeWidth={6} />
						<path d="M 0 -36 L 10 -10 L 36 -10 L 14 6 L 22 32 L 0 16 L -22 32 L -14 6 L -36 -10 L -10 -10 Z" fill="#fff" stroke={N} strokeWidth={2} />
					</g>
				</Pop>
				{/* placa com o nome do herdeiro (cenas 9-10): plaqueta virada, sem texto visível */}
				<Pop t={t} de={A(9)} ox={430} oy={870}>
					<g transform="translate(430 870)">
						<rect x={-90} y={-30} width={180} height={60} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
						<line x1={-60} y1={0} x2={60} y2={0} stroke={N} strokeWidth={4} strokeDasharray="10 8" />
					</g>
				</Pop>
				<Pop t={t} de={A(10) + 0.1} ox={430} oy={850}>
					<g transform="translate(430 850)">
						<path d="M -22 -8 L -22 -34 Q -22 -50 0 -50 Q 22 -50 22 -34 L 22 -8 Z" fill={COR.coral} stroke={N} strokeWidth={5} />
						<circle cx={0} cy={-56} r={13} fill="#fff" stroke={N} strokeWidth={4} />
					</g>
				</Pop>
				{/* você no estúdio (cenas 5-11) */}
				{t >= A(5) && t < A(12) && (
					<Pop t={t} de={A(5)} ox={430} oy={1200}>
						<Pessoa
							x={430}
							y={1200}
							s={0.9}
							tipo="pai"
							expr={t < A(7) ? "sonhando" : t < A(9) ? "pensativo" : "feliz"}
							{...VOCE}
							frente={t >= A(7) && t < A(9) ? <g transform="translate(90 -340)"><rect x={-30} y={-20} width={60} height={40} rx={6} fill="#fff" stroke={N} strokeWidth={4} /></g> : undefined}
							bracoD={t >= A(7) && t < A(9) ? [90, -340] : undefined}
						/>
					</Pop>
				)}

				{/* ===== Z2: salão de lançamento (x ~1300-2100) ===== */}
				<Predio cx={1600} chao={1200} w={760} h={520} cor="#F4A6B8" rotulo="SALÃO DE LANÇAMENTO" />
				{/* pedestal */}
				<rect x={1600 - 230} y={1150} width={460} height={60} fill="#B9824F" stroke={N} strokeWidth={6} />
				<rect x={1600 - 180} y={1120} width={360} height={30} fill="#D9B98A" stroke={N} strokeWidth={5} />
				{/* cordão de veludo (sempre visível) */}
				{[0, 1, 2].map((i) => (
					<g key={i}>
						<circle cx={1600 - 260 + i * 260} cy={1130} r={10} fill={N} />
						{i < 2 && <path d={`M ${1600 - 260 + i * 260} 1130 Q ${1600 - 130 + i * 260} 1190 ${1600 - 0 + i * 260} 1130`} fill="none" stroke={COR.coral} strokeWidth={8} />}
					</g>
				))}
				{/* o carro, sempre no pedestal a partir da cena 12 (fracassa, fica, vira pó) */}
				{t >= A(12) && (
					<Pop t={t} de={A(12)} ox={1600} oy={1120}>
						<CarroMundo x={1600} y={1120} s={0.92} cor={t < A(19) ? "#9AA3C7" : "#8A8FA0"} />
					</Pop>
				)}
				{/* flashes de imprensa (cenas 12-13) */}
				{t >= A(12) &&
					t < A(14) &&
					[[1420, 760], [1780, 740], [1500, 850]].map(([x, y], i) => (
						<g key={i} opacity={(Math.sin(t * 14 + i * 2) + 1) / 2 > 0.6 ? 1 : 0}>
							<path d={`M ${x} ${y} L ${x - 24} ${y + 50} L ${x + 24} ${y + 50} Z`} fill={COR.amarelo} stroke={N} strokeWidth={3} />
						</g>
					))}
				{/* clientes de costas, indo embora (cena 14) */}
				{t >= A(14) && t < A(20) && (
					<>
						<Pop t={t} de={A(14)} ox={1780} oy={1200}>
							<Pessoa x={1780 + Math.min(70, (t - A(14)) * 60)} y={1200} s={0.62} tipo="mae" expr="triste" {...CLI1} espelhar />
						</Pop>
						<Pop t={t} de={A(14) + 0.15} ox={1860} oy={1200}>
							<Pessoa x={1860 + Math.min(70, (t - A(14) - 0.15) * 60)} y={1200} s={0.62} tipo="pai" expr="triste" {...CLI2} espelhar />
						</Pop>
					</>
				)}
				{/* relógio parado no passado (cena 15-16) */}
				<Pop t={t} de={A(15)} ox={1850} oy={900}>
					<g transform="translate(1850 900)">
						<circle r={56} fill="#fff" stroke={N} strokeWidth={6} />
						<line x1={0} y1={0} x2={0} y2={-34} stroke={N} strokeWidth={5} strokeLinecap="round" />
						<line x1={0} y1={0} x2={30} y2={10} stroke={COR.coral} strokeWidth={5} strokeLinecap="round" />
					</g>
				</Pop>
				{/* carimbo RUIM (cena 17-18) */}
				<Pop t={t} de={A(17) + 0.1} ate={A(20)} ox={1620} oy={820} d={0.22}>
					<g transform="translate(1620 820) rotate(-8)">
						<rect x={-130} y={-46} width={260} height={92} rx={12} fill="none" stroke={COR.coral} strokeWidth={10} />
						<text y={16} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={56} fill={COR.coral}>
							RUIM
						</text>
					</g>
				</Pop>
				{/* poeira / balão murcho (fracasso, a partir da cena 19) */}
				{t >= A(19) && (
					<g opacity={0.8}>
						{[0, 1, 2].map((i) => (
							<circle key={i} cx={1600 - 150 + i * 150} cy={1180} r={14} fill="#D8D2C4" opacity={0.5 + 0.1 * i} />
						))}
						<path d="M -14 0 Q -22 -30 0 -40 Q 22 -30 14 0 Q 0 10 -14 0 Z" transform="translate(1740 1080) rotate(18)" fill="#C9A6F4" stroke={N} strokeWidth={4} opacity={0.7} />
					</g>
				)}

				{/* ===== falsa conclusão: interrogação entre os salões (cenas 20-23) ===== */}
				<Pop t={t} de={A(20) + 0.2} ate={A(24) - 0.1} ox={1600} oy={560}>
					<g transform="translate(1600 560)">
						<circle r={120} fill="#7FD1C7" stroke={N} strokeWidth={10} />
						<path d="M -56 6 L -14 48 L 62 -42" fill="none" stroke={N} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
					</g>
				</Pop>
				<Pop t={t} de={A(22)} ate={A(24) - 0.05} ox={2050} oy={320}>
					<text x={2050} y={470} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={820} fill={COR.amarelo} stroke={N} strokeWidth={20} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* ===== Z3: sala de reunião (x ~2300-2900) ===== */}
				<Predio cx={2600} chao={1200} w={620} h={440} cor="#C9A6F4" rotulo="SALA DE REUNIÃO" />
				{/* mesa */}
				<rect x={2600 - 220} y={1120} width={440} height={40} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={6} />
				{t >= A(24) && (
					<>
						<Pop t={t} de={A(24)} ox={2440} oy={1200}>
							<Pessoa x={2440} y={1200} s={0.58} tipo="pai" expr="pensativo" {...VOCE} sentada />
						</Pop>
						<Pop t={t} de={A(24) + 0.15} ox={2600} oy={1200}>
							<Pessoa x={2600} y={1200} s={0.58} tipo="mae" expr="pensativo" {...COLEGA1} sentada />
						</Pop>
						<Pop t={t} de={A(24) + 0.3} ox={2760} oy={1200}>
							<Pessoa x={2760} y={1200} s={0.58} tipo="pai" expr="surpreso" {...COLEGA2} sentada />
						</Pop>
					</>
				)}
				{/* gráfico riscado (cena 26) */}
				<Pop t={t} de={A(26)} ox={2420} oy={920}>
					<g transform="translate(2420 920)">
						<rect x={-70} y={-110} width={140} height={110} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
						{[0, 1, 2].map((i) => (
							<rect key={i} x={-50 + i * 34} y={-20 - i * 20} width={22} height={20 + i * 20} fill="#B8B8CC" stroke={N} strokeWidth={3} />
						))}
						<line x1={-70} y1={0} x2={70} y2={-110} stroke={COR.coral} strokeWidth={9} strokeLinecap="round" />
					</g>
				</Pop>
				{/* balão de escuta (cena 27) */}
				<Pop t={t} de={A(27)} ox={2760} oy={900}>
					<g transform="translate(2760 900)">
						<ellipse rx={90} ry={60} fill="#fff" stroke={N} strokeWidth={6} />
						<circle cx={-60} cy={78} r={14} fill="#fff" stroke={N} strokeWidth={5} />
						<path d="M -40 -10 Q 0 -40 40 -10" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />
						<circle cx={0} cy={10} r={5} fill={N} />
					</g>
				</Pop>
				{/* vira a página (cena 28): livro aberto */}
				<Pop t={t} de={A(28)} ox={2600} oy={880}>
					<g transform="translate(2600 880)">
						<path d="M -90 -40 Q 0 -70 90 -40 L 90 30 Q 0 0 -90 30 Z" fill="#fff" stroke={N} strokeWidth={6} strokeLinejoin="round" />
						<line x1={0} y1={-55} x2={0} y2={15} stroke={N} strokeWidth={4} />
					</g>
				</Pop>
				{/* prancheta com esboço novo (cena 29) */}
				<Pop t={t} de={A(29)} ox={2800} oy={1020}>
					<Prancheta x={2800} y={1020} s={0.95} esboco="novo" />
				</Pop>
				{/* lâmpada (rótulo etapa 3, cena 30) */}
				<Pop t={t} de={A(30) + 0.1} ate={A(31)} ox={2600} oy={600} d={0.25}>
					<g transform="translate(2600 600)">
						<circle r={44} fill={COR.amarelo} stroke={N} strokeWidth={6} />
						<rect x={-14} y={36} width={28} height={16} fill="#D9D2C4" stroke={N} strokeWidth={4} />
						{[0, 1, 2, 3].map((i) => (
							<line key={i} x1={Math.cos((i * Math.PI) / 2) * 60} y1={Math.sin((i * Math.PI) / 2) * 60} x2={Math.cos((i * Math.PI) / 2) * 80} y2={Math.sin((i * Math.PI) / 2) * 80} stroke={COR.amarelo} strokeWidth={6} strokeLinecap="round" />
						))}
					</g>
				</Pop>

				{/* ===== Z4: fábrica nova e fila (x ~3100-3800) ===== */}
				<Predio cx={3450} chao={1200} w={760} h={480} cor="#7FD1C7" rotulo="FÁBRICA NOVA" />
				{/* esteira + carro novo saindo (cenas 31-32) */}
				<rect x={3450 - 260} y={1170} width={520} height={30} fill="#8C93A8" stroke={N} strokeWidth={5} />
				{t >= A(31) && (
					<Pop t={t} de={A(31)} ox={3450} oy={1150}>
						<CarroMundo x={3450} y={1150} s={1.1} cor={COR.coral} vidro="#BFE6F2" />
					</Pop>
				)}
				{/* fila de clientes (cenas 33-34) */}
				{[0, 1, 2, 3].map((i) => (
					<Pop key={i} t={t} de={A(33) + 0.15 * i} ox={3700 + i * 70} oy={1200}>
						<Pessoa x={3700 + i * 70} y={1200} s={0.55} tipo={i % 2 ? "mae" : "pai"} expr="feliz" {...[CLI1, CLI2, CLI3, CLI1][i]} />
					</Pop>
				))}
				{/* confete (rótulo etapa 4, cena 35) */}
				{t >= A(35) &&
					[0, 1, 2, 3, 4, 5].map((i) => {
						const cx = 3300 + i * 36;
						const cy = 760 + ((t * 90 + i * 60) % 300);
						return <rect key={i} x={cx} y={cy} width={14} height={14} fill={[COR.amarelo, COR.coral, COR.turquesa, "#C9A6F4"][i % 4]} transform={`rotate(${t * 180 + i * 40} ${cx + 7} ${cy + 7})`} />;
					})}
			</svg>

			{/* ===== rótulos e cartões (coordenadas de TELA, fora do svg) ===== */}
			<Sobre t={t} de={A(2)} ate={A(5) - 0.1} oy={640}>
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA DE" num="QUASE 185 BI" base="DE DÓLARES" numFonte={126} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(10) + 0.1} ate={A(11)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o carro que não pode falhar" cor={COR.amarelo} rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.2} ate={A(19)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o fracasso que ninguém esquece" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(29) + 0.2} ate={A(30)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a sala que virou o plano" cor={COR.amarelo} rot={-3} fonte={46} />
			</Sobre>
			<Sobre t={t} de={A(33)} ate={A(34) + 0.15} oy={420}>
				<Etq x={90} y={398} texto="22 mil no 1º dia" cor={COR.amarelo} rot={-3} fonte={50} />
			</Sobre>
			<Sobre t={t} de={A(34) + 0.2} ate={A(35)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o carro que todo mundo queria" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.2} ate={A(38) - 0.05} oy={650}>
				<Cartao x={130} y={480} w={820} topo="EM 2024, A EMPRESA TEVE" num="US$ 185 BI" base="EM RECEITA" numFonte={150} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(38) + 0.2} ate={A(39)} oy={450}>
				<Etq x={70} y={430} texto="um carro que foi um fracasso" cor="#fff" rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(39) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, lineHeight: 1.05}}>A FORD</div>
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
