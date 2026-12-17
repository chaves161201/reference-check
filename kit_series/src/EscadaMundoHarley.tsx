import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Estrela, Marca} from "./cenas";
import {Cartao, Etq} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {SemChrome} from "./cenasBarbieV2";
import {Pop, Sobre, Nuvem, Chao, useCamera, N, type Pose} from "./escadaLib";

// Escada Harley-Davidson (17/12/2026): UM mundo só (fábrica em crise, encontro de motoqueiros na estrada,
// oficina que industrializa as customizações, clube com sede e fila de membros) e uma câmera que anda da
// esquerda pra direita. Nada com o nome da empresa, logo ou escudo até a frase 39. Copiado e adaptado de
// EscadaMundoFord.tsx (não alterei EscadaMundo.tsx nem escadaLib.tsx).

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#9AA3C7", detalhe: "#14142B"};
const COLEGA1 = {pele: "#E0B088", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"};
const COLEGA2 = {pele: "#C78A5E", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"};
const CLI1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B2A24", detalhe: "#fff"};
const CLI2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#3B2A24", detalhe: "#fff"};
const CLI3 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#3B2A24", detalhe: "#fff"};

// cenas (1 por frase). Foco = ponto do mundo que aparece em (540,760) da tela.
const POSES: Pose[] = [
	[950, 850, 0.42], [950, 850, 0.42], [950, 820, 0.46], [950, 820, 0.46], // 1-4 gancho: panorama fábrica+estrada
	[430, 950, 0.85], [430, 950, 0.9], // 5-6 sua fábrica perde espaço
	[820, 920, 0.72], [820, 880, 0.8], // 7-8 motos rivais, menos defeito
	[440, 870, 0.85], [440, 840, 0.95], // 9-10 vaza óleo, barulho
	[420, 870, 0.95], // 11 clientes fiéis reclamam
	[450, 840, 1.0], // 12 rótulo etapa 1
	[900, 900, 0.6], // 13 sai da sala fechada
	[1700, 920, 0.5], // 14 encontros dos motoqueiros
	[1680, 950, 0.78], // 15 ouve quem anda na estrada
	[1780, 880, 0.85], // 16 não só relatório
	[1650, 820, 0.68], // 17 descobre o cliente
	[1770, 950, 0.78], // 18 moto customizada
	[1770, 900, 0.85], // 19 rótulo etapa 2
	[2050, 760, 0.5], // 20 falsa conclusão
	[2050, 700, 0.55], // 21 surge a dúvida
	[2050, 640, 0.6], // 22 interrogação
	[2500, 900, 0.65], // 23 chama os engenheiros
	[2500, 900, 0.75], // 24 copiar o que o cliente fazia
	[2420, 850, 0.85], // 25 chassi talhado
	[2600, 850, 0.85], // 26 chamas no tanque
	[2500, 820, 0.9], // 27 peças cromadas
	[2550, 780, 0.95], // 28 rótulo etapa 3
	[3200, 900, 0.6], // 29 cria um clube
	[3200, 880, 0.72], // 30 só pra quem tem moto sua
	[3350, 900, 0.78], // 31 cobra anuidade
	[3450, 950, 0.82], // 32 roupa e acessório
	[3450, 950, 0.78], // 33 600 mil membros
	[3350, 900, 0.85], // 34 21 milhões em anuidade
	[3300, 820, 0.85], // 35 rótulo etapa 4
	[1900, 820, 0.34], // 36 hoje a empresa fatura
	[1900, 820, 0.34], // 37 quase 4,5 bi de dólares
	[1600, 850, 0.4], // 38 volta aos encontros
	[1600, 850, 0.46], // 39 revelação
];

// moto de ilustração plana, estilo ícone (poucas formas grandes, lê bem mesmo pequena), sem marca nem logotipo
// (origem = ponto de contato das rodas com o chão)
const Moto: React.FC<{x: number; y: number; s?: number; cor?: string; cromado?: boolean; chama?: boolean; espelhar?: boolean}> = ({x, y, s = 1, cor = "#8C93A8", cromado = false, chama = false, espelhar = false}) => (
	<g transform={`translate(${x} ${y}) scale(${(espelhar ? -1 : 1) * s} ${s})`}>
		{/* rodas, grandes, estilo ícone */}
		<circle cx={-96} cy={-60} r={60} fill={N} />
		<circle cx={-96} cy={-60} r={27} fill={cromado ? "#EDEFF5" : "#B8B8CC"} />
		<circle cx={96} cy={-60} r={60} fill={N} />
		<circle cx={96} cy={-60} r={27} fill={cromado ? "#EDEFF5" : "#B8B8CC"} />
		{/* corpo: tanque + quadro como UMA só forma sólida, pra ler bem pequena */}
		<path d="M -96 -60 L -60 -150 Q -30 -200 20 -190 Q 66 -182 70 -150 L 96 -60 L 56 -60 L 56 -96 L -40 -96 L -40 -60 Z" fill={cor} stroke={N} strokeWidth={9} strokeLinejoin="round" />
		{/* banco */}
		<path d="M -62 -156 L 34 -176 Q 58 -178 60 -156 L 56 -140 L -50 -140 Z" fill="#2B2320" stroke={N} strokeWidth={7} strokeLinejoin="round" />
		{chama && <path d="M -10 -130 Q -28 -154 -4 -178 Q 6 -158 20 -160 Q 10 -142 22 -124 Q 2 -134 -10 -130 Z" fill={COR.amarelo} stroke={N} strokeWidth={4} strokeLinejoin="round" />}
		{/* garfo e guidão */}
		<path d="M 64 -148 L 112 -210" stroke={N} strokeWidth={13} strokeLinecap="round" />
		<path d="M 90 -186 L 134 -176" stroke={cromado ? "#EDEFF5" : N} strokeWidth={11} strokeLinecap="round" />
		<circle cx={140} cy={-173} r={19} fill="#FFF6E3" stroke={N} strokeWidth={5} />
		{cromado && <path d="M -96 -32 L -134 -6" stroke="#EDEFF5" strokeWidth={11} strokeLinecap="round" />}
	</g>
);

// prédio genérico (fábrica, oficina, sede do clube), com placa opcional no topo
const Predio: React.FC<{cx: number; chao: number; w?: number; h?: number; cor?: string; rotulo?: string}> = ({cx, chao, w = 460, h = 420, cor = "#9BD0F0", rotulo}) => (
	<g>
		<rect x={cx - w / 2} y={chao - h} width={w} height={h} fill="#E7D9C2" stroke={N} strokeWidth={8} />
		<rect x={cx - w / 2 - 16} y={chao - h - 46} width={w + 32} height={60} fill={cor} stroke={N} strokeWidth={8} />
		<rect x={cx - 140} y={chao - 210} width={110} height={210} fill="#BFE6F2" stroke={N} strokeWidth={6} />
		<rect x={cx + 30} y={chao - 210} width={110} height={210} fill="#BFE6F2" stroke={N} strokeWidth={6} />
		{rotulo && (
			<>
				<rect x={cx - 170} y={chao - h - 130} width={340} height={56} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
				<text x={cx} y={chao - h - 92} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={34} fill={N} letterSpacing={2}>
					{rotulo}
				</text>
			</>
		)}
	</g>
);

// emblema genérico do clube (círculo com asas), sem texto nem marca
const Emblema: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -120 0 Q -70 -34 -34 -10 L -20 0 L -34 10 Q -70 34 -120 0 Z" fill="#D8D2C4" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d="M 120 0 Q 70 -34 34 -10 L 20 0 L 34 10 Q 70 34 120 0 Z" fill="#D8D2C4" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<circle r={56} fill={COR.coral} stroke={N} strokeWidth={7} />
		<circle r={34} fill="none" stroke="#fff" strokeWidth={5} />
		<circle r={10} fill="#fff" />
	</g>
);

export const MundoHarley: React.FC<{inicios: number[]}> = ({inicios: S}) => {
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
				{/* estrada contínua, da fábrica ao fim do mundo */}
				<rect x={-3000} y={1200} width={9000} height={16} fill="#fff" opacity={0.5} />

				{/* ===== Z1: fábrica em crise (x ~200-800) ===== */}
				<Predio cx={500} chao={1200} w={560} h={440} cor="#9AA3C7" rotulo="FÁBRICA" />
				{/* motos rivais, mais novas e cromadas (cena 7) */}
				<Pop t={t} de={A(7)} ox={700} oy={1150}>
					<Moto x={700} y={1150} s={1.0} cor={COR.turquesa} cromado />
				</Pop>
				<Pop t={t} de={A(7) + 0.2} ox={950} oy={1150}>
					<Moto x={950} y={1150} s={0.92} cor="#9BD0F0" cromado espelhar />
				</Pop>
				{/* sua moto, mais velha, vazando óleo e com linhas de barulho (cenas 9-10) */}
				<Pop t={t} de={A(9) - 0.1} ox={440} oy={1150}>
					<Moto x={440} y={1150} s={1.0} cor="#8C93A8" />
				</Pop>
				{t >= A(9) && (
					<g>
						<path d="M 404 1160 Q 412 1180 402 1196 Q 392 1180 404 1160 Z" fill="#9BD0F0" stroke={N} strokeWidth={3} opacity={0.5 + 0.5 * Math.sin(t * 4)} />
					</g>
				)}
				{t >= A(10) && t < A(12) && (
					<g stroke={N} strokeWidth={5} strokeLinecap="round" opacity={0.7}>
						<path d="M 500 970 Q 530 950 520 920" fill="none" />
						<path d="M 520 990 Q 556 980 552 945" fill="none" />
					</g>
				)}
				{/* você no estúdio da fábrica (cenas 5-12) */}
				{t >= A(5) && t < A(13) && (
					<Pop t={t} de={A(5)} ox={380} oy={1200}>
						<Pessoa x={380} y={1200} s={0.88} tipo="pai" expr={t < A(7) ? "triste" : t < A(9) ? "pensativo" : t < A(11) ? "bravo" : "triste"} {...VOCE} />
					</Pop>
				)}
				{/* cliente fiel reclamando (cena 11) */}
				{t >= A(11) && t < A(13) && (
					<Pop t={t} de={A(11)} ox={300} oy={1200}>
						<Pessoa x={300} y={1200} s={0.6} tipo="mae" expr="bravo" {...CLI1} bracoD={[80, -300]} />
					</Pop>
				)}

				{/* ===== Z2: encontro de motoqueiros na estrada (x ~1300-2050) ===== */}
				{/* barraca do encontro */}
				<path d="M 1420 1200 L 1560 1000 L 1700 1200 Z" fill="#F4A6B8" stroke={N} strokeWidth={7} strokeLinejoin="round" />
				<path d="M 1480 1200 L 1560 1060 L 1640 1200 Z" fill="#fff" opacity={0.5} />
				{/* bandeirolas */}
				<path d="M 1300 1050 L 2050 1010" fill="none" stroke={N} strokeWidth={4} />
				{[0, 1, 2, 3, 4, 5, 6].map((i) => (
					<path key={i} d={`M ${1320 + i * 110} ${1056 - i * 5} L ${1340 + i * 110} ${1086 - i * 5} L ${1300 + i * 110} ${1086 - i * 5} Z`} fill={[COR.amarelo, COR.coral, COR.turquesa][i % 3]} stroke={N} strokeWidth={2} />
				))}
				{/* fileira de motos customizadas estacionadas */}
				{[
					{x: 1540, cor: COR.coral, chama: true},
					{x: 1770, cor: COR.amarelo, chama: false},
					{x: 1980, cor: COR.turquesa, chama: true},
					{x: 2160, cor: "#C9A6F4", chama: false},
				].map((m, i) => (
					<Pop key={i} t={t} de={A(14) + 0.15 * i} ox={m.x} oy={1150}>
						<Moto x={m.x} y={1150} s={0.85} cor={m.cor} cromado chama={m.chama} />
					</Pop>
				))}
				{/* você chegando com a prancheta, ouvindo o motoqueiro (cenas 13-18) */}
				{t >= A(13) && t < A(20) && (
					<Pop t={t} de={A(13)} ox={1420} oy={1200}>
						<Pessoa
							x={1420}
							y={1200}
							s={0.82}
							tipo="pai"
							expr={t < A(15) ? "neutro" : t < A(17) ? "pensativo" : "surpreso"}
							{...VOCE}
							bracoD={t >= A(15) && t < A(17) ? [70, -320] : undefined}
							frente={t >= A(15) && t < A(17) ? <g transform="translate(70 -320)"><rect x={-30} y={-24} width={60} height={44} rx={5} fill="#fff" stroke={N} strokeWidth={4} /></g> : undefined}
						/>
					</Pop>
				)}
				{/* motoqueiro contando a história, gesticulando (cenas 15-18) */}
				{t >= A(15) && t < A(20) && (
					<Pop t={t} de={A(15)} ox={1680} oy={1200}>
						<Pessoa x={1680} y={1200} s={0.78} tipo="pai" expr="feliz" {...CLI2} bracoD={t >= A(17) ? [90, -300] : undefined} />
					</Pop>
				)}
				{/* balão de fala com a moto customizada dentro (cena 16-18) */}
				<Pop t={t} de={A(16) + 0.1} ate={A(19)} ox={1790} oy={760}>
					<g transform="translate(1790 760)">
						<ellipse rx={150} ry={100} fill="#fff" stroke={N} strokeWidth={6} />
						<circle cx={-110} cy={120} r={16} fill="#fff" stroke={N} strokeWidth={5} />
						<circle cx={-150} cy={150} r={9} fill="#fff" stroke={N} strokeWidth={4} />
						<Moto x={0} y={30} s={0.34} cor={COR.amarelo} cromado chama />
					</g>
				</Pop>

				{/* ===== falsa conclusão: interrogação entre o encontro e a oficina (cenas 20-22) ===== */}
				<Pop t={t} de={A(20) + 0.2} ate={A(23) - 0.1} ox={2050} oy={560}>
					<g transform="translate(2050 560)">
						<circle r={120} fill="#7FD1C7" stroke={N} strokeWidth={10} />
						<path d="M -56 6 L -14 48 L 62 -42" fill="none" stroke={N} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
					</g>
				</Pop>
				<Pop t={t} de={A(22)} ate={A(23) - 0.05} ox={2050} oy={320}>
					<text x={2050} y={470} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={820} fill={COR.amarelo} stroke={N} strokeWidth={20} paintOrder="stroke">
						?
					</text>
				</Pop>

				{/* ===== Z3: oficina que industrializa a customização (x ~2300-2900) ===== */}
				<Predio cx={2600} chao={1200} w={620} h={440} cor="#C9A6F4" rotulo="OFICINA" />
				{/* bancada */}
				<rect x={2600 - 220} y={1120} width={440} height={40} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={6} />
				{/* moto na bancada, ganhando as peças (cenas 23-28) */}
				{t >= A(23) && (
					<Pop t={t} de={A(23)} ox={2600} oy={1120}>
						<Moto x={2600} y={1120} s={1.15} cor="#8C93A8" cromado={t >= A(27)} chama={t >= A(26)} />
					</Pop>
				)}
				{t >= A(23) && (
					<>
						<Pop t={t} de={A(23)} ox={2440} oy={1200}>
							<Pessoa x={2440} y={1200} s={0.58} tipo="pai" expr="pensativo" {...VOCE} sentada />
						</Pop>
						<Pop t={t} de={A(23) + 0.15} ox={2600} oy={1200}>
							<Pessoa x={2600} y={1200} s={0.58} tipo="mae" expr="feliz" {...COLEGA1} sentada />
						</Pop>
						<Pop t={t} de={A(23) + 0.3} ox={2760} oy={1200}>
							<Pessoa x={2760} y={1200} s={0.58} tipo="pai" expr="surpreso" {...COLEGA2} sentada />
						</Pop>
					</>
				)}
				{/* chassi talhado (cena 25): peça de metal com padrão entalhado */}
				<Pop t={t} de={A(25)} ox={2420} oy={920}>
					<g transform="translate(2420 920)">
						<rect x={-70} y={-44} width={140} height={88} rx={10} fill="#D8D2C4" stroke={N} strokeWidth={5} />
						{[0, 1, 2].map((i) => (
							<path key={i} d={`M ${-44 + i * 44} -30 Q ${-30 + i * 44} 0 ${-44 + i * 44} 30`} fill="none" stroke={N} strokeWidth={4} />
						))}
					</g>
				</Pop>
				{/* pistola de pintura + chama no tanque (cena 26) */}
				<Pop t={t} de={A(26)} ox={2760} oy={920}>
					<g transform="translate(2760 920)">
						<path d="M -40 20 L -40 -20 L 20 -20 L 40 -4 L -40 4 Z" fill="#9BD0F0" stroke={N} strokeWidth={5} strokeLinejoin="round" />
						<rect x={-50} y={20} width={20} height={34} rx={6} fill="#8A5A3C" stroke={N} strokeWidth={4} />
						<path d="M 50 -10 Q 66 -30 50 -50 Q 60 -26 44 -10 Z" fill={COR.amarelo} stroke={N} strokeWidth={3} />
					</g>
				</Pop>
				{/* peças cromadas penduradas (cena 27) */}
				{[0, 1, 2].map((i) => (
					<Pop key={i} t={t} de={A(27) + 0.12 * i} ox={2500 + i * 60} oy={860}>
						<circle cx={2500 + i * 60} cy={860} r={22} fill="none" stroke="#EDEFF5" strokeWidth={8} />
					</Pop>
				))}
				{/* lâmpada (rótulo etapa 3, cena 28) */}
				<Pop t={t} de={A(28) + 0.1} ate={A(29)} ox={2600} oy={600} d={0.25}>
					<g transform="translate(2600 600)">
						<circle r={44} fill={COR.amarelo} stroke={N} strokeWidth={6} />
						<rect x={-14} y={36} width={28} height={16} fill="#D9D2C4" stroke={N} strokeWidth={4} />
						{[0, 1, 2, 3].map((i) => (
							<line key={i} x1={Math.cos((i * Math.PI) / 2) * 60} y1={Math.sin((i * Math.PI) / 2) * 60} x2={Math.cos((i * Math.PI) / 2) * 80} y2={Math.sin((i * Math.PI) / 2) * 80} stroke={COR.amarelo} strokeWidth={6} strokeLinecap="round" />
						))}
					</g>
				</Pop>

				{/* ===== Z4: sede do clube e fila de membros (x ~3100-3800) ===== */}
				<Predio cx={3450} chao={1200} w={700} h={460} cor={COR.amarelo} rotulo="CLUBE" />
				<Emblema x={3450} y={520} s={0.62} />
				{/* araras de roupa e acessórios colecionáveis (cena 32) */}
				<Pop t={t} de={A(32)} ox={3220} oy={1130}>
					<g transform="translate(3220 1130)">
						<line x1={-70} y1={-10} x2={70} y2={-10} stroke={N} strokeWidth={5} />
						{[0, 1, 2].map((i) => (
							<path key={i} d={`M ${-50 + i * 50} -10 L ${-50 + i * 50} 24 L ${-74 + i * 50} 70 L ${-26 + i * 50} 70 Z`} fill={["#3B2A24", COR.coral, N][i]} stroke={N} strokeWidth={4} strokeLinejoin="round" />
						))}
					</g>
				</Pop>
				{/* fila de novos membros com carteirinha (cenas 33-34) */}
				{[0, 1, 2, 3].map((i) => (
					<Pop key={i} t={t} de={A(33) + 0.14 * i} ox={3680 + i * 66} oy={1200}>
						<Pessoa x={3680 + i * 66} y={1200} s={0.54} tipo={i % 2 ? "mae" : "pai"} expr="feliz" {...[CLI1, CLI2, CLI3, CLI1][i]} />
					</Pop>
				))}
				{/* moeda somando anuidades (cena 34) */}
				{[0, 1, 2].map((i) => (
					<Pop key={i} t={t} de={A(34) + 0.15 * i} ox={3300 + i * 50} oy={900 - i * 40}>
						<g transform={`translate(${3300 + i * 50} ${900 - i * 40})`}>
							<circle r={24} fill={COR.amarelo} stroke={N} strokeWidth={5} />
							<text y={9} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill={N}>
								$
							</text>
						</g>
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
				<Cartao x={110} y={520} w={860} topo="UMA EMPRESA DE" num="QUASE 4,5 BI" base="DE DÓLARES" numFonte={110} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(3)} ate={A(5) - 0.1} oy={420}>
				<Etq x={110} y={395} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
			</Sobre>
			<Sobre t={t} de={A(11) + 0.1} ate={A(13)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o fundo do poço" cor={COR.amarelo} rot={-3} fonte={48} />
			</Sobre>
			<Sobre t={t} de={A(18) + 0.2} ate={A(20)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o encontro que virou o jogo" cor={COR.amarelo} rot={-3} fonte={42} />
			</Sobre>
			<Sobre t={t} de={A(27) + 0.3} ate={A(29)} oy={450}>
				<Etq x={70} y={430} texto="Essa é a customização de fábrica" cor={COR.amarelo} rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(34) + 0.2} ate={A(36)} oy={450}>
				<Etq x={70} y={430} texto="Esse é o clube que virou receita" cor={COR.amarelo} rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(36) + 0.2} ate={A(38) - 0.05} oy={650}>
				<Cartao x={130} y={480} w={820} topo="HOJE, A EMPRESA FATURA" num="US$ 4,5 BI" base="POR ANO" numFonte={128} baseFonte={40} />
			</Sobre>
			<Sobre t={t} de={A(38) + 0.2} ate={A(39)} oy={450}>
				<Etq x={70} y={430} texto="uma fábrica que quase fechou" cor="#fff" rot={-3} fonte={44} />
			</Sobre>
			<Sobre t={t} de={A(39) + 0.1} oy={780}>
				<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
					<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
					<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 108, color: COR.coral, lineHeight: 1.05}}>A HARLEY-DAVIDSON</div>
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
