import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto, Aviao} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 47 (Miguel Krigsner / O Boticário). Instagram, modelo novo (12/12/2026):
// hook direto na aposta (o "Duvido você adivinhar" é só etiqueta na tela), categoria escondida
// (nunca "farmácia", "perfumaria", "cosméticos", "perfume", "creme", "xampu", "boticário", nome
// da cidade nem do aeroporto), sem as 3 opções. O nome do protagonista fica para a Parte 2.

const N = COR.navy;
const SW = 6;

export const KRIGSNER = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B8FD9", detalhe: "#fff"};
export const CLIENTE1 = {pele: "#F2C6A0", cabelo: "#6B4226", roupa: "#E8553D", detalhe: "#FFE135"};
export const CLIENTE2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#9C7CD1", detalhe: "#fff"};
export const COMISSARIA = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: "#14142B", detalhe: COR.coral};

// Rua em ladeira (prédios inclinados num morro), sem nome de cidade.
export const FundoLadeira: React.FC<{fundo?: string}> = ({fundo = "#D9F0FF"}) => (
	<Svg>
		<rect width={W} height={H} fill={fundo} />
		{/* morro inclinado */}
		<path d="M -20 1300 L 1100 700 L 1100 1920 L -20 1920 Z" fill="#C9C9D6" />
		<path d="M -20 1296 L 1100 696 L 1100 712 L -20 1312 Z" fill={N} />
		{/* prédios ao longo da subida, acompanhando a inclinação */}
		{[
			[40, 1160, 180, 260],
			[260, 1040, 160, 300],
			[470, 900, 190, 320],
			[700, 760, 170, 300],
		].map(([x, y, w, h], i) => (
			<g key={i}>
				<rect x={x as number} y={y as number} width={w as number} height={h as number} fill={i % 2 ? "#BFD4F0" : "#A9C2E8"} stroke={N} strokeWidth={5} />
				{Array.from({length: 2}).map((_, r) => (
					<rect key={r} x={(x as number) + 24} y={(y as number) + 30 + r * 90} width={(w as number) - 48} height={50} fill="#E8F4FF" />
				))}
			</g>
		))}
	</Svg>
);

// Caixa genérica (produto não identificável).
export const Caixa: React.FC<{x: number; y: number; w?: number; h?: number; cor?: string}> = ({x, y, w = 90, h = 110, cor = "#F4A6B8"}) => (
	<g>
		<rect x={x} y={y} width={w} height={h} rx={6} fill={cor} stroke={N} strokeWidth={5} />
		<rect x={x} y={y + h * 0.3} width={w} height={h * 0.18} fill="#fff" opacity={0.8} />
	</g>
);

// 1. O ponto que ele alugou era péssimo. (hook)
export const CenaHookOB: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<path d="M -20 1300 L 1100 700 L 1100 1920 L -20 1920 Z" fill="#2A2F45" />
			<rect x={120} y={1120} width={240} height={340} fill="#242A45" stroke="#3A4060" strokeWidth={5} />
		</Svg>
		<Svg>
			<Pessoa x={560} y={1220} s={1.1} tipo="pai" expr="triste" {...KRIGSNER} bracoD={[120, -300]} bracoE={[-100, -280]} />
		</Svg>
		<div style={{position: "absolute", left: 60, top: 900, transform: "rotate(-9deg)", border: `10px solid ${COR.coral}`, borderRadius: 18, padding: "8px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: 86, color: COR.coral, background: "#171A2E", whiteSpace: "nowrap"}}>
			PÉSSIMO!
		</div>
		{hook && <Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaHookOBHook: React.FC = () => <CenaHookOB hook />;

// 2. Ficava numa ladeira tão íngreme que quase ninguém queria aquele aluguel.
const CenaLadeiraIngreme: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<FundoLadeira />
		<Etq x={70} y={430} texto="ninguém queria" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

// 3. Fim dos anos 1970, ele era recém-formado e queria abrir o próprio negócio.
const CenaRecemFormado: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1140} width={W} height={H - 1140} fill="#D9B986" />
			{/* calendário "1970" */}
			<g transform="rotate(-3 220 540)">
				<rect x={90} y={420} width={260} height={270} rx={12} fill="#fff" stroke={N} strokeWidth={SW + 2} />
				<rect x={90} y={420} width={260} height={72} rx={12} fill={COR.coral} stroke={N} strokeWidth={SW + 2} />
				<circle cx={140} cy={420} r={11} fill="#fff" stroke={N} strokeWidth={4} />
				<circle cx={300} cy={420} r={11} fill="#fff" stroke={N} strokeWidth={4} />
				<text x={220} y={640} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={N}>
					1970s
				</text>
			</g>
		</Svg>
		<Svg>
			<Pessoa
				x={760}
				y={1190}
				s={1.1}
				tipo="pai"
				expr="feliz"
				{...KRIGSNER}
				bracoE={[-70, -420]}
				bracoD={[80, -260]}
				frente={
					<g transform="translate(-70 -420) rotate(-20)">
						<rect x={-18} y={-70} width={36} height={140} rx={16} fill="#fff" stroke={N} strokeWidth={5} />
						<rect x={-14} y={-66} width={28} height={10} fill={COR.turquesa} />
					</g>
				}
			/>
		</Svg>
		<Etq x={560} y={1020} texto="próprio negócio" cor={COR.amarelo} rot={3} fonte={46} />
	</Cena>
);

// 4. Mas não tinha dinheiro para os pontos bons; só sobrava aquela ladeira.
const CenaContrasteOB: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
			{/* loja bonita, cara */}
			<rect x={80} y={760} width={360} height={440} fill="#F7C6CF" stroke={N} strokeWidth={SW + 2} />
			<rect x={120} y={840} width={280} height={240} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={5} />
			{/* ladeira barata ao lado */}
			<path d="M 540 1200 L 1100 860 L 1100 1200 Z" fill="#C9C9D6" />
			<rect x={760} y={940} width={180} height={260} fill="#A9C2E8" stroke={N} strokeWidth={5} />
		</Svg>
		<div style={{position: "absolute", left: 100, top: 660, transform: "rotate(-6deg)", background: "#fff", border: `8px solid ${N}`, borderRadius: 24, padding: "10px 28px", fontFamily: FONTE, fontWeight: 700, fontSize: 90, color: COR.coral}}>
			CARO!
		</div>
		<div style={{position: "absolute", left: 760, top: 780, transform: "rotate(4deg)", background: COR.amarelo, border: `8px solid ${N}`, borderRadius: 24, padding: "10px 28px", fontFamily: FONTE, fontWeight: 700, fontSize: 56, color: N}}>
			BARATO
		</div>
	</Cena>
);

// 5. Para subir, cansativo. Para descer, incômodo.
const CenaSobeDesce: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<FundoLadeira />
		<Svg>
			<Pessoa x={420} y={1400} s={0.95} tipo="mae" expr="triste" {...CLIENTE1} bracoE={[-80, -260]} bracoD={[60, -240]} />
		</Svg>
		{/* gotas de suor */}
		<g>
			<circle cx={470} cy={1230} r={10} fill="#BFE6F2" stroke={N} strokeWidth={3} />
			<circle cx={500} cy={1260} r={8} fill="#BFE6F2" stroke={N} strokeWidth={3} />
		</g>
		<Etq x={560} y={760} texto="subir: cansativo" cor="#fff" rot={-3} fonte={42} />
		<Etq x={100} y={660} texto="descer: incômodo" cor={COR.amarelo} rot={3} fonte={42} />
	</Cena>
);

// 6. Então ele percebeu algo.
const CenaPercebeuOB: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1250} s={1.5} tipo="pai" expr="surpreso" {...KRIGSNER} bracoD={[110, -520]} bracoE={[-100, -400]} />
		</Svg>
		<text x={760} y={480} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={140} fill={COR.amarelo} stroke={N} strokeWidth={6}>
			!
		</text>
		<Estrela x={820} y={420} s={1} />
	</Cena>
);

// 7. As clientes, depois de subirem até lá, preferiam esperar ali a enfrentar a ladeira de novo.
const CenaClientesEsperam: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1100} width={W} height={H - 1100} fill="#B58C5A" />
			<rect x={0} y={1094} width={W} height={10} fill={N} />
			{/* banco de espera */}
			<rect x={120} y={1020} width={700} height={70} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1190} s={0.95} tipo="mae" sentada expr="neutro" {...CLIENTE1} bracoE={[-80, -230]} bracoD={[60, -220]} />
			<Pessoa x={560} y={1190} s={0.95} tipo="mae" sentada expr="pensativo" {...CLIENTE2} bracoE={[-70, -220]} bracoD={[70, -230]} />
		</Svg>
		<Etq x={620} y={440} texto="prefere esperar" cor="#fff" rot={-3} fonte={48} />
	</Cena>
);

// 8. Com elas paradas, sem fazer nada, ele passou a expor produtos próprios nas vitrines.
const CenaVitrines: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
			<rect x={100} y={560} width={880} height={560} rx={16} fill="#BFE6F2" stroke={N} strokeWidth={SW + 2} />
			<rect x={0} y={1240} width={W} height={H - 1240} fill="#D9B986" />
		</Svg>
		<Svg>
			<Caixa x={200} y={900} w={110} h={150} cor="#F4A6B8" />
			<Caixa x={350} y={940} w={100} h={110} cor="#7FD1C7" />
			<Caixa x={500} y={880} w={120} h={170} cor="#FFE135" />
			<Caixa x={680} y={930} w={100} h={120} cor="#9C7CD1" />
			<Caixa x={820} y={900} w={110} h={150} cor="#F4A6B8" />
			<Pessoa x={540} y={1300} s={1.05} tipo="pai" expr="feliz" {...KRIGSNER} bracoD={[120, -480]} bracoE={[-90, -300]} />
		</Svg>
	</Cena>
);

// 9. Elas experimentavam os produtos enquanto esperavam.
const CenaExperimentam: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1150} width={W} height={H - 1150} fill="#D9B986" />
			<rect x={300} y={1000} width={480} height={160} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Caixa x={340} y={900} w={80} h={100} cor="#7FD1C7" />
			<Caixa x={460} y={880} w={90} h={120} cor="#F4A6B8" />
			<Caixa x={590} y={900} w={80} h={100} cor="#FFE135" />
			<Pessoa x={300} y={1190} s={0.9} tipo="mae" expr="feliz" {...CLIENTE1} bracoE={[-60, -260]} bracoD={[70, -400]} />
			<Pessoa x={760} y={1190} s={0.9} tipo="mae" expr="feliz" {...CLIENTE2} bracoD={[-60, -260]} bracoE={[70, -400]} espelhar />
		</Svg>
	</Cena>
);

// 10. Quando o negócio cresceu, ele apostou num lugar que ninguém tinha pensado: um aeroporto.
const CenaAeroportoOB: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{[[280, 620], [720, 500], [480, 860]].map(([cx, cy], i) => (
				<g key={i}>
					<ellipse cx={cx} cy={cy} rx={120} ry={46} fill="#fff" opacity={0.9} />
					<ellipse cx={cx - 70} cy={cy + 10} rx={80} ry={36} fill="#fff" opacity={0.9} />
					<ellipse cx={cx + 70} cy={cy + 6} rx={80} ry={36} fill="#fff" opacity={0.9} />
				</g>
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9D9E4" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
			{/* vidraça grande de terminal */}
			<rect x={60} y={900} width={960} height={280} fill="#E8F4FF" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<line key={i} x1={60 + i * 160} y1={900} x2={60 + i * 160} y2={1180} stroke={N} strokeWidth={4} />
			))}
		</Svg>
		<Aviao x={420} y={940} />
		<Etq x={640} y={760} texto="?" cor={COR.amarelo} rot={-3} fonte={96} />
	</Cena>
);

// 11. Ninguém vendia ali até então.
const CenaVazioOB: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
			{/* vão vazio no corredor do aeroporto */}
			<rect x={260} y={840} width={560} height={360} rx={10} fill="#fff" stroke={N} strokeWidth={SW + 2} strokeDasharray="18 14" />
		</Svg>
		<Svg>
			<Pessoa x={200} y={1190} s={0.7} tipo="pai" expr="neutro" pele="#C78A5E" cabelo="#2B1B17" roupa="#6A6A8E" detalhe="#fff" bracoE={[-40, -230]} bracoD={[40, -230]} />
			<Pessoa x={940} y={1190} s={0.65} tipo="mae" expr="neutro" pele="#F2C6A0" cabelo="#D9A441" roupa="#2F8F83" detalhe="#fff" bracoE={[-40, -230]} bracoD={[40, -230]} />
		</Svg>
		<Etq x={460} y={700} texto="vazio" cor="#fff" rot={-3} fonte={64} />
	</Cena>
);

// Pino de localização genérico (sem mapa, só o ícone).
export const Pino: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M0 -40 Q 30 -40 30 -10 Q 30 20 0 50 Q -30 20 -30 -10 Q -30 -40 0 -40 Z" fill={COR.amarelo} stroke={N} strokeWidth={5} />
		<circle cx={0} cy={-10} r={11} fill={N} />
	</g>
);

// 12. Comissárias levavam os produtos para o Brasil inteiro.
const CenaComissarias: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{/* rota tracejada ligando vários pontos do país, sem contorno de mapa */}
			<path d="M 260 500 Q 420 600 540 560 Q 680 520 780 640 Q 860 760 760 880" fill="none" stroke="#3A4060" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
		</Svg>
		<Svg>
			<Pino x={260} y={500} s={0.9} />
			<Pino x={540} y={560} s={0.9} />
			<Pino x={780} y={640} s={0.9} />
			<Pino x={760} y={880} s={0.9} />
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1300}
				s={1.1}
				tipo="mae"
				expr="feliz"
				{...COMISSARIA}
				chapeu="#C9432E"
				bracoE={[-80, -300]}
				bracoD={[90, -260]}
				frente={
					<g transform="translate(90 -260)">
						<rect x={-10} y={-60} width={80} height={100} rx={8} fill="#8A5A3C" stroke={N} strokeWidth={5} />
					</g>
				}
			/>
		</Svg>
		<Estrela x={200} y={520} s={0.8} />
		<Estrela x={880} y={480} s={0.9} />
	</Cena>
);

// 13. A marca virou referência nacional sem gastar um centavo em publicidade.
const CenaReferenciaNacional: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 14}).map((_, i) => {
				const a = (i / 14) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1000} ${760 + Math.sin(a) * 1000} L ${540 + Math.cos(a + 0.13) * 1000} ${760 + Math.sin(a + 0.13) * 1000} Z`} fill="#FFD9A0" opacity={0.5} />;
			})}
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 112, lineHeight: 1.1, color: COR.amarelo, WebkitTextStroke: `14px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Referência
			<br />
			nacional
		</div>
		<Etq x={300} y={1180} texto="0 em publicidade" cor="#fff" rot={-3} fonte={44} />
	</Cena>
);

// 14. Na época, eram 2.400 lojas em 24 países.
const CenaNaEpocaOB: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={150} y={620} w={780} topo="NA ÉPOCA" num="2.400" base="LOJAS EM 24 PAÍSES" numFonte={150} baseFonte={40} />
	</Cena>
);

// 15. Hoje, são mais de 4 mil lojas em mais de 40 países.
const CenaHojeOB: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={620} w={780} topo="HOJE" num="+4 MIL" base="LOJAS EM +40 PAÍSES" numFonte={140} baseFonte={38} />
		<Estrela x={110} y={560} s={1} />
		<Estrela x={920} y={520} s={1.1} />
	</Cena>
);

const CenaCtaDiretoOB: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export {CenaClientesEsperam as CenaCapaOB, CenaAeroportoOB as CenaCapaOBParte2};

// 3 opções (regra de 11/12/2026, só na Parte 1 do TikTok): a certa (O Boticário) + 2 marcas reais e
// conhecidas no Brasil, do mesmo setor e fama parecida. Posição alternada (ver producao.json: Starbucks
// usou C, Bic usou B; esta usa B de novo para não repetir C duas vezes seguidas).
export const OPCOES_OBOTICARIO: [string, string, string] = ["Natura", "O Boticário", "Avon"];

export const BASE_OBOTICARIO: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "O ponto que ele alugou era péssimo.", Cena: com({antes: "O ponto que ele alugou era ", destaque: "péssimo"}, CenaHookOBHook)},
	{n: 2, tempo: "2,6 s", titulo: "Ladeira", texto: "Ficava numa ladeira tão íngreme que quase ninguém queria aquele aluguel.", Cena: com({antes: "Tão íngreme que quase ", destaque: "ninguém queria"}, CenaLadeiraIngreme)},
	{n: 3, tempo: "6,8 s", titulo: "Recém-formado", texto: "Fim dos anos 1970, ele era recém-formado e queria abrir o próprio negócio.", Cena: com({antes: "Queria abrir o ", destaque: "próprio negócio"}, CenaRecemFormado)},
	{n: 4, tempo: "11,2 s", titulo: "Contraste", texto: "Mas não tinha dinheiro para os pontos bons; só sobrava aquela ladeira.", Cena: com({antes: "Não tinha dinheiro para os ", destaque: "pontos bons"}, CenaContrasteOB)},
	{n: 5, tempo: "15,5 s", titulo: "Sobe e desce", texto: "Para subir, cansativo. Para descer, incômodo.", Cena: com({antes: "Para subir, cansativo. Para descer, ", destaque: "incômodo"}, CenaSobeDesce)},
	{n: 6, tempo: "18 s", titulo: "Percebeu", texto: "Então ele percebeu algo.", Cena: com({antes: "Então ele ", destaque: "percebeu algo"}, CenaPercebeuOB)},
	{n: 7, tempo: "19,5 s", titulo: "Esperam", texto: "As clientes, depois de subirem até lá, preferiam esperar ali a enfrentar a ladeira de novo.", Cena: com({antes: "Preferiam esperar ali a enfrentar a ladeira de ", destaque: "novo"}, CenaClientesEsperam)},
	{n: 8, tempo: "25,5 s", titulo: "Vitrines", texto: "Com elas paradas, sem fazer nada, ele passou a expor produtos próprios nas vitrines.", Cena: com({antes: "Passou a expor produtos próprios nas ", destaque: "vitrines"}, CenaVitrines)},
	{n: 9, tempo: "30,5 s", titulo: "Experimentam", texto: "Elas experimentavam os produtos enquanto esperavam.", Cena: com({antes: "Elas ", destaque: "experimentavam os produtos"}, CenaExperimentam)},
	{n: 10, tempo: "33 s", titulo: "Aeroporto", texto: "Quando o negócio cresceu, ele apostou num lugar que ninguém tinha pensado: um aeroporto.", Cena: com({antes: "Apostou num lugar que ninguém tinha pensado: um ", destaque: "aeroporto"}, CenaAeroportoOB)},
	{n: 11, tempo: "38 s", titulo: "Vazio", texto: "Ninguém vendia ali até então.", Cena: com({antes: "Ninguém vendia ali até ", destaque: "então"}, CenaVazioOB)},
	{n: 12, tempo: "40 s", titulo: "Comissárias", texto: "Comissárias levavam os produtos para o Brasil inteiro.", Cena: com({antes: "Levavam os produtos para o ", destaque: "Brasil inteiro"}, CenaComissarias)},
	{n: 13, tempo: "42,7 s", titulo: "Referência nacional", texto: "A marca virou referência nacional sem gastar um centavo em publicidade.", Cena: com({antes: "Virou ", destaque: "referência nacional"}, CenaReferenciaNacional)},
	{n: 14, tempo: "46,3 s", titulo: "Na época", texto: "Na época, eram 2.400 lojas em 24 países.", Cena: com({antes: "Na época, eram ", destaque: "2.400 lojas em 24 países"}, CenaNaEpocaOB)},
	{n: 15, tempo: "49 s", titulo: "Hoje", texto: "Hoje, são mais de 4 mil lojas em mais de 40 países.", Cena: com({antes: "Hoje, são ", destaque: "mais de 4 mil lojas em mais de 40 países"}, CenaHojeOB)},
	{n: 16, titulo: "CTA", tempo: "52,8 s", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoOB},
	{n: 17, titulo: "Card final", tempo: "55,5 s", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
