import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Legenda, Marca, Palco} from "./cenas";
import {CardAnonima, Cartao, Etq, Fumaca, com, comCtaOpcoes} from "./cenasKit";
import {QUADROS_BARBIE} from "./cenasBarbie";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 78 (Hugh Hefner / Playboy), versão 2 (regra de qualidade 11/12/2026).
// Nenhuma cena mostra nudez ou insinuação sexual: o tema é tratado como história de negócio
// (mercado editorial, crise de nome, contratação de uma modelo para a capa), no mesmo
// padrão ilustrado e family-safe das demais histórias do perfil.

const N = COR.navy;
const SW = 6;
export const PELE_EDITOR = "#E0B088";
export const EDITOR_V = {pele: PELE_EDITOR, cabelo: "#2B1B17", roupa: "#3B4C66", detalhe: "#fff"};
export const AMIGO_V = {pele: "#F2C6A0", cabelo: "#6B4226", roupa: "#C9432E", detalhe: "#FFE135"};

export const SemChrome = React.createContext(false);

export const Cena: React.FC<{fundo?: string; children: React.ReactNode}> = ({fundo = "#FFE9C7", children}) => {
	const sem = React.useContext(SemChrome);
	return (
		<Palco fundo={fundo}>
			{children}
			{!sem && <Marca />}
			{!sem && <Legenda destaque="" />}
		</Palco>
	);
};

export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		{children}
	</svg>
);

// ---------- peças ----------

// Mock de capa de revista em branco (sem nome, sem nudez): moldura + faixa de título redigida.
export const CapaMock: React.FC<{x: number; y: number; s?: number; rot?: number; titulo?: "borrado" | "x" | "aprovado" | "vazio"; cor?: string}> = ({x, y, s = 1, rot = 0, titulo = "vazio", cor = "#F4A6B8"}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-130} y={-180} width={260} height={360} rx={10} fill="#fff" stroke={N} strokeWidth={SW} />
		<rect x={-130} y={-180} width={260} height={74} fill={cor} stroke={N} strokeWidth={SW} />
		{titulo === "borrado" && (
			<g stroke={N} strokeWidth={10} strokeLinecap="round">
				<line x1={-96} y1={-150} x2={96} y2={-150} />
				<line x1={-90} y1={-128} x2={60} y2={-128} />
			</g>
		)}
		{titulo === "x" && (
			<g stroke={COR.coral} strokeWidth={14} strokeLinecap="round">
				<line x1={-90} y1={-168} x2={90} y2={-116} />
				<line x1={90} y1={-168} x2={-90} y2={-116} />
			</g>
		)}
		{titulo === "aprovado" && <rect x={-96} y={-156} width={192} height={44} rx={8} fill="#2DAF8A" stroke={N} strokeWidth={5} />}
		{titulo === "vazio" && <rect x={-96} y={-156} width={192} height={44} rx={8} fill="#fff" stroke={N} strokeWidth={5} strokeDasharray="10 8" />}
		{/* retângulo de foto, sem rosto: a modelo nunca é mostrada */}
		<rect x={-96} y={-70} width={192} height={230} rx={8} fill="#E4D9C8" stroke={N} strokeWidth={5} />
		<circle cx={0} cy={-20} r={46} fill="#D8C9B3" stroke={N} strokeWidth={4} />
		<path d="M -52 160 Q 0 100 52 160 L 60 204 L -60 204 Z" fill="#D8C9B3" stroke={N} strokeWidth={4} strokeLinejoin="round" />
	</g>
);

export const Maquina: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-110} y={-20} width={220} height={70} rx={10} fill="#4A4A4A" stroke={N} strokeWidth={SW} />
		<rect x={-130} y={-56} width={260} height={46} rx={14} fill="#6B6B6B" stroke={N} strokeWidth={SW} />
		{Array.from({length: 9}).map((_, i) => (
			<circle key={i} cx={-104 + i * 26} cy={-34} r={9} fill="#2B2B2B" stroke={N} strokeWidth={2} />
		))}
		<rect x={-70} y={-96} width={140} height={44} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
	</g>
);

export const Relogio: React.FC<{x: number; y: number; s?: number; horaPonteiro?: number}> = ({x, y, s = 1, horaPonteiro = -40}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle r={90} fill="#fff" stroke={N} strokeWidth={SW + 2} />
		<circle r={76} fill="none" stroke={N} strokeWidth={3} />
		{Array.from({length: 12}).map((_, i) => {
			const a = (i / 12) * Math.PI * 2;
			return <line key={i} x1={Math.cos(a) * 66} y1={Math.sin(a) * 66} x2={Math.cos(a) * 76} y2={Math.sin(a) * 76} stroke={N} strokeWidth={4} />;
		})}
		<line x1={0} y1={0} x2={Math.cos((horaPonteiro * Math.PI) / 180) * 48} y2={Math.sin((horaPonteiro * Math.PI) / 180) * 48} stroke={N} strokeWidth={8} strokeLinecap="round" />
		<line x1={0} y1={0} x2={Math.cos((170 * Math.PI) / 180) * 64} y2={Math.sin((170 * Math.PI) / 180) * 64} stroke={COR.coral} strokeWidth={6} strokeLinecap="round" />
		<circle r={9} fill={N} />
	</g>
);

export const Dolares: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		{[0, 1, 2].map((i) => (
			<rect key={i} x={-90 + i * 10} y={-50 - i * 10} width={180} height={88} rx={8} fill="#CDE8C2" stroke={N} strokeWidth={5} transform={`rotate(${(i - 1) * 4})`} />
		))}
		<circle cx={0} cy={-56} r={26} fill="none" stroke={N} strokeWidth={4} />
		<text x={0} y={-46} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={34} fill={N}>
			$
		</text>
	</g>
);

export const Camera: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-80} y={-40} width={160} height={100} rx={14} fill="#2B2B2B" stroke={N} strokeWidth={SW} />
		<rect x={-30} y={-66} width={60} height={30} rx={6} fill="#2B2B2B" stroke={N} strokeWidth={5} />
		<circle cx={0} cy={6} r={44} fill="#4A4A4A" stroke={N} strokeWidth={5} />
		<circle cx={0} cy={6} r={28} fill="#7FD1C7" stroke={N} strokeWidth={4} />
		<rect x={44} y={-28} width={20} height={14} fill="#FFE135" stroke={N} strokeWidth={3} />
	</g>
);

export const BancaRevistas: React.FC<{tipo: "caca" | "carro" | "esporte"}> = ({tipo}) => {
	const cor = tipo === "caca" ? "#9AA86B" : tipo === "carro" ? "#A9C2E8" : "#F2A33A";
	return (
		<g>
			<rect x={-70} y={-170} width={140} height={200} rx={6} fill={cor} stroke={N} strokeWidth={5} />
			{tipo === "caca" && <path d="M -30 -80 L 30 -80 L 10 -40 L -10 -40 Z" fill="#7A6B4E" stroke={N} strokeWidth={3} />}
			{tipo === "carro" && <circle cx={0} cy={-70} r={28} fill="#fff" stroke={N} strokeWidth={3} />}
			{tipo === "esporte" && <circle cx={0} cy={-70} r={24} fill="#fff" stroke={N} strokeWidth={3} />}
		</g>
	);
};

export const Fabrica: React.FC<{x: number; y: number; s?: number; falida?: boolean}> = ({x, y, s = 1, falida = false}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-160} y={-120} width={320} height={160} fill={falida ? "#8C8C9A" : "#9AA3C7"} stroke={N} strokeWidth={SW} />
		{[-120, 0, 100].map((cx, i) => (
			<rect key={i} x={cx} y={-180} width={46} height={70} fill={falida ? "#8C8C9A" : "#C9593F"} stroke={N} strokeWidth={5} />
		))}
		{!falida &&
			[-97, 23].map((cx, i) => (
				<g key={i}>
					<circle cx={cx} cy={-200} r={18} fill="#fff" stroke={N} strokeWidth={4} />
					<circle cx={cx + 20} cy={-226} r={22} fill="#fff" stroke={N} strokeWidth={4} />
				</g>
			))}
		{falida && (
			<g stroke="#5A5A66" strokeWidth={4} fill="none">
				<path d="M -150 -60 L -90 -60 M -150 -40 L -110 -40 M -60 -70 L 0 -70" />
			</g>
		)}
		{falida && (
			<rect x={-40} y={-80} width={120} height={40} rx={4} fill="#C9432E" stroke={N} strokeWidth={4} transform="rotate(-6)" />
		)}
	</g>
);

export const CarimboTexto: React.FC<{texto: string; cor: string; rot?: number; top?: number; left?: number; fonte?: number}> = ({texto, cor, rot = -10, top = 440, left = 160, fonte = 108}) => (
	<div style={{position: "absolute", left, top, transform: `rotate(${rot}deg)`, border: `14px solid ${cor}`, borderRadius: 18, padding: "6px 34px", fontFamily: FONTE, fontWeight: 700, fontSize: fonte, letterSpacing: 4, color: cor, background: "rgba(255,246,227,0.85)", whiteSpace: "nowrap"}}>
		{texto}
	</div>
);

// ---------- cenas ----------

// 2. Essa revista quase não saiu com esse nome.
export const CenaTituloApagado: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<CapaMock x={540} y={900} s={1.4} titulo="borrado" />
		</Svg>
		<CarimboTexto texto="SEM NOME?" cor={COR.coral} top={430} left={240} fonte={96} />
	</Cena>
);

// 3. Na véspera do lançamento, tudo mudou em menos de 24 horas.
export const CenaRelogio24h: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8C99A" />
			<Relogio x={540} y={620} s={1.35} horaPonteiro={-96} />
		</Svg>
		<Cartao x={150} y={850} w={780} topo="FALTAM" num="24 HORAS" base="PARA O LANÇAMENTO" numFonte={104} baseFonte={36} />
		<Estrela x={110} y={500} s={70} />
		<Estrela x={930} y={540} s={60} />
	</Cena>
);

// 4. Em 1953, nos Estados Unidos, um editor de 27 anos trabalhava numa revista infantil.
export const CenaEditorInfantil: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={960} width={W} height={H - 960} fill="#B58C5A" />
			<rect x={0} y={950} width={W} height={14} fill={N} />
			{/* mesa com revistas infantis (genéricas, bichos e balões, sem marca) */}
			<rect x={300} y={880} width={480} height={90} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			{[0, 1, 2].map((i) => (
				<g key={i} transform={`translate(${360 + i * 130} 800) rotate(${(i - 1) * 6})`}>
					<rect x={-50} y={-80} width={100} height={110} rx={6} fill={["#F4A6B8", "#7FD1C7", "#FFE135"][i]} stroke={N} strokeWidth={4} />
					<circle cx={0} cy={-30} r={22} fill="#fff" stroke={N} strokeWidth={3} />
				</g>
			))}
			<Maquina x={840} y={880} s={0.8} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" sentada expr="pensativo" {...EDITOR_V} oculos bracoE={[-100, -200]} bracoD={[100, -200]} />
		</Svg>
		<Etq x={640} y={440} texto="1953, EUA" cor={COR.amarelo} rot={-3} fonte={64} />
		<Etq x={120} y={560} texto="27 anos" cor="#fff" rot={4} fonte={54} />
	</Cena>
);

// 5. Ele enxergou um espaço vazio.
export const CenaEspacoVazio: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
			{/* estante de revistas com um vão vazio no meio */}
			<rect x={120} y={650} width={840} height={450} rx={10} fill="#B9824F" stroke={N} strokeWidth={SW + 2} />
			<g transform="translate(180 690)">
				<BancaRevistas tipo="caca" />
			</g>
			<g transform="translate(340 690)">
				<BancaRevistas tipo="carro" />
			</g>
			{/* vão vazio */}
			<rect x={460} y={680} width={140} height={200} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} strokeDasharray="14 10" />
			<text x={530} y={800} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
				?
			</text>
			<g transform="translate(680 690)">
				<BancaRevistas tipo="esporte" />
			</g>
			<g transform="translate(840 690)">
				<BancaRevistas tipo="carro" />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={700} y={1190} s={0.95} tipo="pai" expr="sonhando" {...EDITOR_V} oculos bracoE={[-50, -300]} bracoD={[80, -260]} />
		</Svg>
	</Cena>
);

// 6. Não existia ainda nenhuma revista de qualidade para o público masculino adulto.
export const CenaBancaMasculina: React.FC = () => (
	<Cena fundo="#D9F0E0">
		<Svg>
			<rect width={W} height={H} fill="#D9F0E0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<rect x={100} y={680} width={880} height={500} rx={10} fill="#B9824F" stroke={N} strokeWidth={SW + 2} />
			<g transform="translate(220 780)">
				<BancaRevistas tipo="caca" />
			</g>
			<g transform="translate(400 780)">
				<BancaRevistas tipo="carro" />
			</g>
			<g transform="translate(580 780)">
				<BancaRevistas tipo="esporte" />
			</g>
			<rect x={700} y={740} width={200} height={240} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} strokeDasharray="14 10" />
		</Svg>
		<CarimboTexto texto="PÚBLICO ADULTO?" cor={COR.navy} rot={6} top={1020} left={560} fonte={64} />
	</Cena>
);

// 7. Juntou quinhentos dólares com amigos e comprou fotos de uma modelo desconhecida para a primeira capa.
export const CenaCompraFotos: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8C99A" />
			<Dolares x={260} y={950} s={1.3} />
			<Camera x={780} y={950} s={1.1} />
			<CapaMock x={540} y={960} s={0.85} titulo="vazio" cor="#9C7CD1" />
		</Svg>
		<Cartao x={150} y={470} w={780} topo="JUNTOU" num="QUINHENTOS DÓLARES" base="COM AMIGOS" numFonte={78} baseFonte={42} />
	</Cena>
);

// 8. Na véspera de lançar, descobriu que o nome escolhido já pertencia a outra revista.
export const CenaNomeOcupado: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<CapaMock x={370} y={760} s={0.95} rot={-6} titulo="x" cor="#F4A6B8" />
			<CapaMock x={720} y={780} s={0.82} rot={7} titulo="x" cor="#7FD1C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" expr="surpreso" {...EDITOR_V} oculos bracoE={[-90, -120]} bracoD={[90, -120]} />
		</Svg>
		<CarimboTexto texto="JÁ EXISTE!" cor={COR.coral} rot={-5} top={420} left={280} fonte={100} />
	</Cena>
);

// 9. Rabiscou nomes, nenhum convencia.
export const CenaRabiscos: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
			<rect x={220} y={610} width={640} height={400} rx={10} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			{[0, 1, 2, 3].map((i) => (
				<g key={i} transform={`translate(260 ${670 + i * 80})`}>
					<line x1={0} y1={0} x2={520} y2={0} stroke="#C8C8D8" strokeWidth={6} />
					<line x1={20} y1={-14} x2={340} y2={16} stroke={COR.coral} strokeWidth={9} strokeLinecap="round" />
				</g>
			))}
			{/* bolas de papel amassado no chão */}
			{[150, 850, 260, 760].map((x, i) => (
				<circle key={i} cx={x} cy={1100 + (i % 2) * 40} r={30 + (i % 2) * 8} fill="#fff" stroke={N} strokeWidth={4} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.0} tipo="pai" sentada expr="bravo" {...EDITOR_V} oculos bracoE={[-110, -160]} bracoD={[100, -220]} />
		</Svg>
	</Cena>
);

// 10. Um amigo sugeriu um nome novo.
export const CenaAmigoSugere: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8DBFA0" />
			<Estrela x={700} y={560} s={70} />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1190} s={1.0} tipo="pai" expr="pensativo" {...EDITOR_V} oculos bracoE={[-90, -150]} bracoD={[90, -150]} />
			<Pessoa x={720} y={1190} s={1.05} tipo="pai" expr="feliz" {...AMIGO_V} bracoE={[-50, -400]} bracoD={[90, -150]} />
		</Svg>
		<g style={{position: "absolute"}}>
			<svg width={160} height={160} viewBox="0 0 100 100" style={{position: "absolute", left: 660, top: 560}}>
				<circle cx={50} cy={40} r={30} fill={COR.amarelo} stroke={N} strokeWidth={6} />
				<rect x={38} y={68} width={24} height={16} rx={4} fill="#CFCFD8" stroke={N} strokeWidth={5} />
			</svg>
		</g>
	</Cena>
);

// 11. Ele hesitou, achava que era nome de fábrica de carro.
export const CenaPensaFabrica: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<circle cx={540} cy={530} r={300} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<Fabrica x={540} y={580} s={1.05} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.05} tipo="pai" expr="pensativo" {...EDITOR_V} oculos bracoE={[-100, -250]} bracoD={[100, -250]} cabecaRot={-5} />
		</Svg>
	</Cena>
);

// 12. O amigo respondeu que a fábrica tinha falido fazia anos.
export const CenaFabricaFalida: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<Fabrica x={540} y={680} s={1.3} falida />
			{/* folhas de calendário voando, anos passando */}
			{[0, 1, 2].map((i) => (
				<rect key={i} x={160 + i * 70} y={420 + (i % 2) * 40} width={54} height={70} rx={6} fill="#fff" stroke={N} strokeWidth={4} transform={`rotate(${(i - 1) * 16})`} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={0.95} tipo="pai" expr="feliz" {...AMIGO_V} bracoE={[-100, -200]} bracoD={[60, -300]} />
		</Svg>
		<Etq x={120} y={500} texto="anos depois" cor="#fff" rot={-4} fonte={52} />
	</Cena>
);

// 13. Ainda assim, o nome ficou. (virada, frase curta e forte)
export const CenaNomeFicou: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 14}).map((_, i) => {
				const a = (i / 14) * Math.PI * 2;
				return <path key={i} d={`M 540 820 L ${540 + Math.cos(a) * 1200} ${820 + Math.sin(a) * 1200} L ${540 + Math.cos(a + 0.13) * 1200} ${820 + Math.sin(a + 0.13) * 1200} Z`} fill="#FFD9A0" opacity={0.5} />;
			})}
			<CapaMock x={540} y={850} s={1.5} titulo="aprovado" cor="#2DAF8A" />
		</Svg>
		<CarimboTexto texto="APROVADO" cor="#2DAF8A" rot={-8} top={400} left={280} fonte={110} />
	</Cena>
);

// 14. A primeira edição saiu em dezembro daquele ano.
export const CenaImpressao: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#7C8DB5" />
			{/* rotativa simples */}
			<rect x={260} y={700} width={560} height={260} rx={14} fill="#5D6A94" stroke={N} strokeWidth={SW + 2} />
			<circle cx={340} cy={830} r={70} fill="#2B2B4A" stroke={N} strokeWidth={6} />
			<circle cx={720} cy={830} r={70} fill="#2B2B4A" stroke={N} strokeWidth={6} />
			{/* esteira com revistas saindo */}
			{[0, 1, 2, 3].map((i) => (
				<CapaMock key={i} x={300 + i * 170} y={1050} s={0.48} rot={(i % 2) * 6 - 3} titulo="aprovado" cor={["#F4A6B8", "#7FD1C7", "#FFE135", "#9C7CD1"][i]} />
			))}
		</Svg>
		<Etq x={340} y={480} texto="Dezembro de 1953" cor={COR.amarelo} rot={-3} fonte={58} />
	</Cena>
);

// 15. Dos 69.500 exemplares impressos, 54.175 foram vendidos em poucas semanas.
export const CenaNumeros: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
			{[150, 400, 660, 900].map((x, i) => (
				<CapaMock key={i} x={x} y={1050} s={0.42 + (i % 2) * 0.08} rot={(i - 1.5) * 6} titulo="aprovado" cor={["#F4A6B8", "#7FD1C7", "#9C7CD1", "#FFE135"][i]} />
			))}
		</Svg>
		<Cartao x={80} y={420} w={430} topo="IMPRESSOS" num="69.500" base="EXEMPLARES" numFonte={96} baseFonte={34} />
		<Cartao x={560} y={420} w={430} topo="VENDIDOS" num="54.175" base="EM POUCAS SEMANAS" numFonte={96} baseFonte={34} />
	</Cena>
);

// 16. A revista chegou a ser o maior porta-voz do universo masculino.
export const CenaPortaVoz: React.FC = () => (
	<Cena fundo="#D9F0E0">
		<Svg>
			<rect width={W} height={H} fill="#D9F0E0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<rect x={150} y={640} width={780} height={380} rx={10} fill="#B9824F" stroke={N} strokeWidth={SW + 2} />
			{[220, 460, 700].map((x, i) => (
				<CapaMock key={i} x={x} y={870} s={0.62} titulo="aprovado" cor={["#F4A6B8", "#7FD1C7", "#9C7CD1"][i]} />
			))}
			<Fumaca x={120} y={500} s={0.8} />
			<Fumaca x={820} y={480} s={1.0} />
		</Svg>
		<Svg>
			{[
				{x: 200, r: "#3B4C66"},
				{x: 400, r: "#C9432E"},
				{x: 650, r: "#2F8F83"},
				{x: 880, r: "#9C7CD1"},
			].map((p, i) => (
				<Pessoa key={i} x={p.x} y={1190} s={0.62} tipo="pai" expr="feliz" pele={EDITOR_V.pele} cabelo="#2B1B17" roupa={p.r} detalhe="#fff" bracoD={[70, -200]} bracoE={[-70, -200]} />
			))}
		</Svg>
		<Estrela x={110} y={560} s={70} />
		<Estrela x={930} y={520} s={60} />
	</Cena>
);

export const CenaCtaV2: React.FC = () => null;

const gancho = QUADROS_BARBIE[0].Cena;

export const BASE_PLAYBOY_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: gancho},
	{n: 2, tempo: "2,6 s", titulo: "Sem nome", texto: "Essa revista quase não saiu com esse nome.", Cena: com({antes: "Essa revista quase não saiu com esse ", destaque: "nome"}, CenaTituloApagado)},
	{n: 3, tempo: "5,6 s", titulo: "24 horas", texto: "Na véspera do lançamento, tudo mudou em menos de 24 horas.", Cena: com({antes: "Tudo mudou em menos de ", destaque: "24 horas"}, CenaRelogio24h)},
	{n: 4, tempo: "9,6 s", titulo: "Editor, 1953", texto: "Em 1953, nos Estados Unidos, um editor de 27 anos trabalhava numa revista infantil.", Cena: com({antes: "Um editor de ", destaque: "27 anos"}, CenaEditorInfantil)},
	{n: 5, tempo: "14,8 s", titulo: "Espaço vazio", texto: "Ele enxergou um espaço vazio.", Cena: com({antes: "Ele enxergou um espaço ", destaque: "vazio"}, CenaEspacoVazio)},
	{n: 6, tempo: "16,8 s", titulo: "Banca masculina", texto: "Não existia ainda nenhuma revista de qualidade para o público masculino adulto.", Cena: com({antes: "Para o público ", destaque: "masculino adulto"}, CenaBancaMasculina)},
	{n: 7, tempo: "21,2 s", titulo: "Comprou fotos", texto: "Juntou quinhentos dólares com amigos e comprou fotos de uma modelo desconhecida para a primeira capa.", Cena: com({antes: "Juntou ", destaque: "quinhentos dólares"}, CenaCompraFotos)},
	{n: 8, tempo: "26,8 s", titulo: "Nome ocupado", texto: "Na véspera de lançar, descobriu que o nome escolhido já pertencia a outra revista.", Cena: com({antes: "O nome escolhido já pertencia a ", destaque: "outra revista"}, CenaNomeOcupado)},
	{n: 9, tempo: "31,8 s", titulo: "Rabiscos", texto: "Rabiscou nomes, nenhum convencia.", Cena: com({antes: "Rabiscou nomes, ", destaque: "nenhum convencia"}, CenaRabiscos)},
	{n: 10, tempo: "33,4 s", titulo: "Amigo sugere", texto: "Um amigo sugeriu um nome novo.", Cena: com({antes: "Um amigo sugeriu um nome ", destaque: "novo"}, CenaAmigoSugere)},
	{n: 11, tempo: "35,2 s", titulo: "Fábrica de carro", texto: "Ele hesitou, achava que era nome de fábrica de carro.", Cena: com({antes: "Achava que era nome de ", destaque: "fábrica de carro"}, CenaPensaFabrica)},
	{n: 12, tempo: "38,7 s", titulo: "Fábrica falida", texto: "O amigo respondeu que a fábrica tinha falido fazia anos.", Cena: com({antes: "A fábrica tinha ", destaque: "falido fazia anos"}, CenaFabricaFalida)},
	{n: 13, tempo: "42,4 s", titulo: "Nome ficou", texto: "Ainda assim, o nome ficou.", Cena: com({antes: "Ainda assim, o nome ", destaque: "ficou"}, CenaNomeFicou)},
	{n: 14, tempo: "44 s", titulo: "Dezembro de 1953", texto: "A primeira edição saiu em dezembro daquele ano.", Cena: com({antes: "A primeira edição saiu em ", destaque: "dezembro"}, CenaImpressao)},
	{n: 15, tempo: "46,8 s", titulo: "Números", texto: "Dos 69.500 exemplares impressos, 54.175 foram vendidos em poucas semanas.", Cena: com({antes: "", destaque: "69.500 impressos, 54.175 vendidos"}, CenaNumeros)},
	{n: 16, tempo: "50,6 s", titulo: "Porta-voz", texto: "A revista chegou a ser o maior porta-voz do universo masculino.", Cena: com({antes: "O maior ", destaque: "porta-voz do universo masculino"}, CenaPortaVoz)},
	{n: 17, tempo: "54,6 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaV2},
	{n: 18, tempo: "57,4 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (regra de 11/12/2026): a certa + 2 revistas masculinas conhecidas no Brasil, de fama parecida.
// Alternando a posição em relação à entrada anterior (Toyota/Lexus, correta em C): aqui a certa fica em A.
export const OPCOES_PLAYBOY: [string, string, string] = ["Playboy", "VIP", "Status"];
export const QUADROS_PLAYBOY_V2: Quadro[] = comCtaOpcoes(BASE_PLAYBOY_V2, OPCOES_PLAYBOY, "direct");
