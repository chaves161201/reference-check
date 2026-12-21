import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {Cena, Svg, Nuvem, Pontos} from "./cenasBarbieV2";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 37 (Levi Strauss / Levi's). Modelo novo do Instagram (12/12/2026): hook direto na aposta
// (o "Duvido você adivinhar" é só etiqueta de tela), categoria escondida (nunca "calça", "jeans", "roupa",
// "vestuário" ou "moda" em texto ou cena), sem as 3 opções no Instagram (CTA simples, CtaDireto). A Parte 1 do
// TikTok troca o CTA final pelas 3 opções via comCtaOpcoes (etapa 5).

const N = COR.navy;
const SW = 6;

export const JOVEM = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#2F3E55", detalhe: "#D9C7A0"};
export const GARIMPEIRO = {pele: "#C98F63", cabelo: "#5A3A24", roupa: "#8A5A3C", detalhe: "#D9C7A0"};
export const COSTUREIRO = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: "#3B6EA5", detalhe: "#fff"};

// Rolo de lona grossa (o material da história, nunca a peça final).
export const Rolo: React.FC<{x: number; y: number; w?: number; rot?: number}> = ({x, y, w = 150, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<rect x={-w / 2} y={-w * 0.32} width={w} height={w * 0.64} rx={w * 0.32} fill="#D9C7A0" stroke={N} strokeWidth={SW} />
		<ellipse cx={-w / 2} cy={0} rx={w * 0.1} ry={w * 0.32} fill="#C7B386" stroke={N} strokeWidth={5} />
		<line x1={-w * 0.26} y1={-w * 0.32} x2={-w * 0.26} y2={w * 0.32} stroke={N} strokeWidth={4} />
		<line x1={w * 0.12} y1={-w * 0.32} x2={w * 0.12} y2={w * 0.32} stroke={N} strokeWidth={4} />
	</g>
);

// Tenda de lona (acampamento de garimpo).
const Tenda: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 220}) => (
	<g transform={`translate(${x} ${y})`}>
		<path d={`M ${-w / 2} 0 L 0 ${-w * 0.85} L ${w / 2} 0 Z`} fill="#D9C7A0" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		<path d={`M 0 ${-w * 0.85} L 0 0`} stroke={N} strokeWidth={4} />
	</g>
);

// Pepita de ouro.
export const Pepita: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<path transform={`translate(${x} ${y}) scale(${s})`} d="M -14 2 Q -18 -10 -6 -14 Q 6 -20 14 -8 Q 20 2 8 10 Q -4 18 -14 2 Z" fill={COR.amarelo} stroke={N} strokeWidth={4} strokeLinejoin="round" />
);

// Retalho rasgado (nunca a peça inteira, só o tecido rasgado).
const Rasgado: React.FC<{x: number; y: number; w?: number; rot?: number}> = ({x, y, w = 90, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<path d={`M ${-w / 2} ${-w * 0.4} L ${w * 0.1} ${-w * 0.42} L ${w * 0.04} ${-w * 0.05} L ${w / 2} 0 L ${w * 0.1} ${w * 0.1} L ${w * 0.16} ${w * 0.42} L ${-w / 2} ${w * 0.38} Z`} fill="#8A5A3C" stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<path d={`M ${w * 0.04} ${-w * 0.05} L ${w * 0.1} ${w * 0.1}`} stroke="#5A3A24" strokeWidth={3} strokeDasharray="4 4" />
	</g>
);

// Fundo de trilha empoeirada (Corrida do Ouro, Califórnia).
const FundoTrilha: React.FC<{tendas?: boolean}> = ({tendas}) => (
	<Svg>
		<rect width={W} height={H} fill="#CFE8F7" />
		<path d="M -20 760 L 220 540 L 420 700 L 680 480 L 1100 700 L 1100 900 L -20 900 Z" fill="#B58C5A" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		{tendas && (
			<>
				<Tenda x={280} y={830} w={180} />
				<Tenda x={480} y={850} w={220} />
				<Tenda x={760} y={820} w={170} />
			</>
		)}
		<rect x={0} y={900} width={W} height={H - 900} fill="#E8D9C0" />
		<rect x={0} y={894} width={W} height={8} fill={N} />
	</Svg>
);

// 1. Ele carregava o que ninguém queria. (gancho na tela)
const CenaChegada: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#CFE8F7">
		<FundoTrilha tendas />
		<Svg>
			<Pessoa x={540} y={1190} s={1.15} tipo="pai" expr="triste" {...JOVEM} bracoD={[160, -520]} bracoE={[-70, -260]} frente={<Rolo x={190} y={-560} w={200} rot={-18} />} />
		</Svg>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaChegadaHook: React.FC = () => <CenaChegada hook />;

// 2. Virou a peça mais usada da história.
const CenaRecorde: React.FC = () => {
	const cores = ["#E8553D", "#3B8FD9", "#9C7CD1", "#2DAF8A", "#F2A33A", "#E36FA0", "#D9C7A0"];
	return (
		<Cena fundo={COR.navy}>
			<Svg>
				<rect width={W} height={H} fill={COR.navy} />
				{Array.from({length: 16}).map((_, i) => {
					const a = (i / 16) * Math.PI * 2;
					return <path key={i} d={`M 540 1300 L ${540 + Math.cos(a) * 1300} ${1300 + Math.sin(a) * 1300} L ${540 + Math.cos(a + 0.12) * 1300} ${1300 + Math.sin(a + 0.12) * 1300} Z`} fill="#1E1E3A" opacity={0.6} />;
				})}
			</Svg>
			<Svg>
				{Array.from({length: 7}).map((_, i) => (
					<Pessoa key={i} x={130 + i * 140} y={1300} s={0.62} tipo="pai" expr="feliz" pele="#E0B088" cabelo="#2B1B17" roupa={cores[i]} detalhe="#fff" bracoE={[-50, -260]} bracoD={[50, -260]} />
				))}
			</Svg>
			<Cartao x={150} y={480} w={780} topo="RESULTADO" num="Nº 1" base="A PEÇA MAIS USADA DO MUNDO" numFonte={160} baseFonte={40} />
			<Estrela x={90} y={480} s={80} />
			<Estrela x={930} y={560} s={70} />
		</Cena>
	);
};

// 3. Meados do século 19, Califórnia.
const CenaEpoca: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<FundoTrilha tendas />
		<Svg>
			{[0, 1, 2].map((i) => (
				<Pessoa key={i} x={300 + i * 260} y={880} s={0.5} tipo="pai" expr="neutro" pele="#C98F63" cabelo="#5A3A24" roupa="#8A5A3C" detalhe="#D9C7A0" bracoE={[-70, -140]} bracoD={[70, -140]} />
			))}
		</Svg>
		<Etq x={620} y={420} texto="Califórnia, 1850" cor={COR.amarelo} rot={-3} fonte={60} />
	</Cena>
);

// 4. Um imigrante bávaro de 24 anos apostou tudo num carregamento de lona, feita para barracas.
const CenaChegadaPorto: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#6E8F6E" />
			<rect x={0} y={1054} width={W} height={8} fill={N} />
			<rect x={0} y={960} width={W} height={100} fill="#8FA5C7" opacity={0.6} />
		</Svg>
		<Svg>
			<Rolo x={260} y={1250} w={140} rot={0} />
			<Rolo x={370} y={1250} w={140} rot={0} />
			<Rolo x={320} y={1140} w={140} rot={0} />
			{/* mala do imigrante */}
			<g transform="translate(830 1290)">
				<rect x={-60} y={-70} width={120} height={80} rx={10} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
				<rect x={-26} y={-92} width={52} height={26} rx={8} fill="#8A5A3C" stroke={N} strokeWidth={5} />
				<rect x={-60} y={-40} width={120} height={14} fill="#6E4527" />
			</g>
			<Pessoa x={720} y={1190} s={1.1} tipo="pai" expr="pensativo" {...JOVEM} bracoE={[-120, -260]} bracoD={[90, -200]} />
		</Svg>
		<Etq x={90} y={420} texto="24 anos" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 5. Chegou tarde: o mercado já estava cheio, e a lona era grossa demais para alguém comprar de novo.
const CenaTardeDemais: React.FC = () => (
	<Cena fundo="#E8D9C0">
		<Svg>
			<rect width={W} height={H} fill="#E8D9C0" />
			<rect x={0} y={1130} width={W} height={H - 1130} fill="#9AA3C7" />
			<rect x={0} y={1124} width={W} height={10} fill={N} />
			{[70, 400, 730].map((x, i) => (
				<g key={i}>
					<rect x={x} y={860} width={280} height={270} fill={["#FFE9C7", "#F7C6CF", "#BFE6F2"][i]} stroke={N} strokeWidth={SW + 2} />
					<path d={`M ${x - 20} 870 L ${x + 140} 760 L ${x + 300} 870 Z`} fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				</g>
			))}
		</Svg>
		<Svg>
			<Rolo x={430} y={1060} w={120} />
			<Rolo x={500} y={1060} w={120} />
			<Rolo x={465} y={960} w={120} />
			<Rolo x={190} y={1060} w={110} />
		</Svg>
		<div style={{position: "absolute", left: 280, top: 490, transform: "rotate(-8deg)", border: `12px solid ${COR.coral}`, borderRadius: 18, padding: "6px 24px", fontFamily: FONTE, fontWeight: 700, fontSize: 60, letterSpacing: 2, color: COR.coral, background: "rgba(232,217,192,0.85)", whiteSpace: "nowrap"}}>
			TARDE DEMAIS
		</div>
	</Cena>
);

// 6. Ficou parado no balcão, sem comprador.
const CenaBalcao: React.FC = () => (
	<Cena fundo="#E8D9C0">
		<Svg>
			<rect width={W} height={H} fill="#E8D9C0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8A5A3C" />
			<rect x={120} y={1100} width={840} height={110} fill="#6E4527" stroke={N} strokeWidth={SW} />
			<rect x={120} y={1100} width={840} height={16} fill="#8A5A3C" />
		</Svg>
		<Svg>
			<Rolo x={800} y={1050} w={150} rot={-4} />
			<Rolo x={880} y={1050} w={120} rot={-4} />
			<Pessoa x={330} y={1190} s={1.1} tipo="pai" expr="triste" {...JOVEM} bracoE={[-90, -200]} bracoD={[60, -200]} />
		</Svg>
	</Cena>
);

// 7. Um garimpeiro parou na frente dele:
const CenaGarimpeiroChega: React.FC = () => (
	<Cena fundo="#E8D9C0">
		<Svg>
			<rect width={W} height={H} fill="#E8D9C0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8A5A3C" />
			<rect x={120} y={1100} width={840} height={110} fill="#6E4527" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={1.1} tipo="pai" expr="surpreso" {...JOVEM} bracoE={[-90, -200]} bracoD={[60, -200]} />
			<Pessoa
				x={760}
				y={1190}
				s={1.15}
				tipo="pai"
				expr="bravo"
				{...GARIMPEIRO}
				chapeu="#C9432E"
				bracoE={[-80, -520]}
				bracoD={[100, -230]}
				frente={<g transform="translate(-80 -560) rotate(-30)"><line x1={0} y1={0} x2={150} y2={-40} stroke={N} strokeWidth={14} strokeLinecap="round" /><path d="M 150 -40 L 180 -70 L 200 -30 Z" fill="#8C8C8C" stroke={N} strokeWidth={5} /></g>}
			/>
		</Svg>
	</Cena>
);

// 8. Tem algo resistente? O meu rasgou. (fala)
const CenaPedido: React.FC = () => (
	<Cena fundo="#E8D9C0">
		<Svg>
			<rect width={W} height={H} fill="#E8D9C0" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8A5A3C" />
		</Svg>
		<Svg>
			<Pontos de={[700, 760]} para={[600, 580]} />
			<Nuvem cx={420} cy={480} rx={280} ry={150} />
			<Rasgado x={590} y={580} w={100} rot={14} />
		</Svg>
		<div style={{position: "absolute", left: 160, top: 410, width: 420, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 44, lineHeight: 1.2}}>
			"TEM ALGO
			<br />
			RESISTENTE?"
		</div>
		<Svg>
			<Pessoa x={760} y={1190} s={1.15} tipo="pai" expr="bravo" {...GARIMPEIRO} chapeu="#C9432E" bracoE={[-100, -260]} bracoD={[90, -200]} />
		</Svg>
	</Cena>
);

// 9. Ao redor, só tinha gente maltrapilha, com os bolsos cheios de ouro.
const CenaMaltrapilhos: React.FC = () => (
	<Cena fundo="#E8D9C0">
		<FundoTrilha />
		<Svg>
			<Pessoa x={230} y={1240} s={0.95} tipo="pai" expr="neutro" {...GARIMPEIRO} bracoE={[-70, -200]} bracoD={[80, -220]} frente={<Rasgado x={-30} y={-80} w={70} rot={-10} />} />
			<Pessoa x={540} y={1240} s={1} tipo="pai" expr="triste" pele="#C98F63" cabelo="#2B1B17" roupa="#6E4527" detalhe="#D9C7A0" bracoE={[-80, -200]} bracoD={[70, -220]} frente={<Rasgado x={40} y={-70} w={80} rot={14} />} />
			<Pessoa x={850} y={1240} s={0.95} tipo="pai" expr="neutro" {...GARIMPEIRO} cabelo="#8A5A3C" bracoE={[-70, -200]} bracoD={[80, -220]} frente={<Rasgado x={-30} y={-80} w={70} rot={-6} />} />
			<Pepita x={210} y={1340} s={1.1} />
			<Pepita x={560} y={1350} s={1.3} />
			<Pepita x={860} y={1340} s={1} />
		</Svg>
	</Cena>
);

// 10. Ele pegou o rolo e foi a um costureiro, que duvidou:
const CenaAteliê: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
			{[160, 420, 680, 900].map((x, i) => (
				<line key={i} x1={x} y1={420} x2={x} y2={900} stroke="#D9A441" strokeWidth={10} strokeLinecap="round" />
			))}
			{[160, 420, 680, 900].map((x, i) => (
				<circle key={i} cx={x} cy={400} r={26} fill={["#E8553D", "#3B8FD9", "#9C7CD1", "#2DAF8A"][i]} stroke={N} strokeWidth={4} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={1.05} tipo="pai" expr="neutro" {...JOVEM} bracoE={[-70, -300]} bracoD={[120, -500]} frente={<Rolo x={160} y={-540} w={160} rot={-10} />} />
			<Pessoa x={740} y={1190} s={1.05} tipo="pai" expr="pensativo" {...COSTUREIRO} oculos bracoE={[-90, -260]} bracoD={[80, -200]} />
		</Svg>
	</Cena>
);

// 11. Com essa lona? Ninguém vai querer isso. (fala do costureiro)
const CenaDuvida: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
		</Svg>
		<Svg>
			<Pontos de={[500, 760]} para={[600, 580]} />
			<Nuvem cx={640} cy={470} rx={300} ry={150} />
		</Svg>
		<div style={{position: "absolute", left: 300, top: 410, width: 540, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 44, lineHeight: 1.2}}>
			"NINGUÉM VAI
			<br />
			QUERER ISSO"
		</div>
		<Svg>
			<Pessoa x={330} y={1190} s={1.05} tipo="pai" expr="neutro" {...JOVEM} bracoE={[-70, -300]} bracoD={[120, -480]} frente={<Rolo x={160} y={-520} w={150} rot={-8} />} />
			<Pessoa x={740} y={1190} s={1.05} tipo="pai" expr="bravo" {...COSTUREIRO} oculos bracoE={[-90, -260]} bracoD={[80, -420]} />
		</Svg>
	</Cena>
);

// 12. Ele simplesmente não ligou.
const CenaNaoLigou: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
			<g stroke={COR.coral} strokeWidth={18} strokeLinecap="round" opacity={0.6}>
				<line x1={640} y1={430} x2={820} y2={560} />
				<line x1={820} y1={430} x2={640} y2={560} />
			</g>
			<Nuvem cx={730} cy={495} rx={190} ry={110} fundo="#F3D9BF" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1190} s={1.15} tipo="pai" expr="neutro" {...JOVEM} bracoE={[-60, -300]} bracoD={[60, -300]} frente={<Rolo x={0} y={-430} w={140} />} />
		</Svg>
	</Cena>
);

// 13. Em 1873, aquilo conquistou os garimpeiros, depois as cidades, depois o mundo inteiro.
const CenaExpansao: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B58C5A" />
			{/* acampamento */}
			<Tenda x={190} y={1200} w={140} />
			{/* cidade */}
			{[[400, 1080, 70, 220], [480, 1020, 80, 280], [570, 1060, 60, 240]].map(([x, y, w, h], i) => (
				<rect key={i} x={x as number} y={y as number} width={w as number} height={h as number} fill="#9AA3C7" stroke={N} strokeWidth={5} />
			))}
			{/* globo */}
			<circle cx={860} cy={1080} r={130} fill="#7FD1C7" stroke={N} strokeWidth={SW} />
			<ellipse cx={860} cy={1080} rx={130} ry={48} fill="none" stroke={N} strokeWidth={3} />
			<ellipse cx={860} cy={1080} rx={60} ry={130} fill="none" stroke={N} strokeWidth={3} />
			<path d="M 230 1130 Q 330 1000 400 1130" fill="none" stroke={N} strokeWidth={8} strokeDasharray="14 10" />
			<path d="M 610 1130 Q 720 1000 800 1130" fill="none" stroke={N} strokeWidth={8} strokeDasharray="14 10" />
		</Svg>
		<Estrela x={930} y={960} s={70} />
		<Etq x={70} y={440} texto="1873" cor={COR.amarelo} rot={-3} fonte={76} />
	</Cena>
);

// 14. Mais de 150 anos depois, ainda é usado todos os dias.
const CenaHoje: React.FC = () => {
	const cores = ["#E8553D", "#3B8FD9", "#9C7CD1", "#2DAF8A", "#F2A33A"];
	return (
		<Cena fundo="#CFE8F7">
			<Svg>
				<rect width={W} height={H} fill="#CFE8F7" />
				{[[60, 480, 160, 420], [260, 420, 190, 480], [490, 460, 170, 440], [700, 400, 200, 500], [940, 450, 140, 450]].map(([x, y, w, h], i) => (
					<rect key={i} x={x as number} y={y as number} width={w as number} height={h as number} fill="#A9C2E8" />
				))}
				<rect x={0} y={1140} width={W} height={H - 1140} fill="#9AA3C7" />
				<rect x={0} y={1134} width={W} height={10} fill={N} />
				<circle cx={880} cy={430} r={70} fill={COR.amarelo} />
			</Svg>
			<Svg>
				{[0, 1, 2, 3].map((i) => (
					<Pessoa key={i} x={220 + i * 220} y={1240} s={0.85} tipo="pai" expr="feliz" pele={["#E0B088", "#C98F63", "#F2C6A0", "#8A5A3C"][i]} cabelo="#2B1B17" roupa={cores[i]} detalhe="#fff" bracoE={[-50, -260]} bracoD={[50, -260]} />
				))}
			</Svg>
			<Etq x={60} y={420} texto="+150 anos" cor={COR.amarelo} rot={-3} fonte={60} />
		</Cena>
	);
};

// 15. Hoje, a marca fatura mais de seis bilhões de dólares por ano.
const CenaFaturamento: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={120 + i * 170} y={1360 - i * 90} width={110} height={70 + i * 90} fill={COR.turquesa} stroke={N} strokeWidth={5} />
			))}
		</Svg>
		<Cartao x={150} y={470} w={780} topo="HOJE" num="US$ 6 BI" base="POR ANO" numFonte={140} baseFonte={42} />
		<Estrela x={110} y={500} s={70} />
		<Estrela x={930} y={560} s={70} />
	</Cena>
);

const CenaCtaVazia: React.FC = () => null;
const CenaCtaDiretoLevi: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export {CenaDuvida};

export const BASE_LEVI: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Ele carregava o que ninguém queria.", Cena: com({antes: "Ele carregava o que ", destaque: "ninguém queria"}, CenaChegadaHook)},
	{n: 2, tempo: "2,2 s", titulo: "Recorde", texto: "Virou a peça mais usada da história.", Cena: com({antes: "Virou a peça ", destaque: "mais usada da história"}, CenaRecorde)},
	{n: 3, tempo: "4,6 s", titulo: "Época", texto: "Meados do século 19, Califórnia.", Cena: com({antes: "Meados do século 19, ", destaque: "Califórnia"}, CenaEpoca)},
	{n: 4, tempo: "6,5 s", titulo: "Chegada", texto: "Um imigrante bávaro de 24 anos apostou tudo num carregamento de lona, feita para barracas.", Cena: com({antes: "Imigrante de ", destaque: "24 anos"}, CenaChegadaPorto)},
	{n: 5, tempo: "11,5 s", titulo: "Tarde demais", texto: "Chegou tarde: o mercado já estava cheio, e a lona era grossa demais para alguém comprar de novo.", Cena: com({antes: "O mercado já estava ", destaque: "cheio demais"}, CenaTardeDemais)},
	{n: 6, tempo: "18 s", titulo: "Balcão", texto: "Ficou parado no balcão, sem comprador.", Cena: com({antes: "Ficou parado, ", destaque: "sem comprador"}, CenaBalcao)},
	{n: 7, tempo: "20,5 s", titulo: "Garimpeiro chega", texto: "Um garimpeiro parou na frente dele:", Cena: com({antes: "Um ", destaque: "garimpeiro"}, CenaGarimpeiroChega)},
	{n: 8, tempo: "22,5 s", titulo: "O pedido", texto: "Tem algo resistente? O meu rasgou.", Cena: com({antes: "", destaque: "rasgou"}, CenaPedido)},
	{n: 9, tempo: "24,5 s", titulo: "Bolsos de ouro", texto: "Ao redor, só tinha gente maltrapilha, com os bolsos cheios de ouro.", Cena: com({antes: "Bolsos cheios ", destaque: "de ouro"}, CenaMaltrapilhos)},
	{n: 10, tempo: "29 s", titulo: "Ateliê", texto: "Ele pegou o rolo e foi a um costureiro, que duvidou:", Cena: com({antes: "Foi a um ", destaque: "costureiro, que duvidou"}, CenaAteliê)},
	{n: 11, tempo: "33 s", titulo: "A dúvida", texto: "Com essa lona? Ninguém vai querer isso.", Cena: com({antes: "", destaque: "ninguém vai querer isso"}, CenaDuvida)},
	{n: 12, tempo: "36,5 s", titulo: "Não ligou", texto: "Ele simplesmente não ligou.", Cena: com({antes: "Ele simplesmente ", destaque: "não ligou"}, CenaNaoLigou)},
	{n: 13, tempo: "38 s", titulo: "Expansão", texto: "Em 1873, aquilo conquistou os garimpeiros, depois as cidades, depois o mundo inteiro.", Cena: com({antes: "Em 1873, conquistou o ", destaque: "mundo inteiro"}, CenaExpansao)},
	{n: 14, tempo: "43 s", titulo: "150 anos", texto: "Mais de 150 anos depois, ainda é usado todos os dias.", Cena: com({antes: "Mais de ", destaque: "150 anos depois"}, CenaHoje)},
	{n: 15, tempo: "47 s", titulo: "Faturamento", texto: "Hoje, a marca fatura mais de seis bilhões de dólares por ano.", Cena: com({antes: "Fatura mais de ", destaque: "seis bilhões de dólares"}, CenaFaturamento)},
	{n: 16, tempo: "50 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaVazia},
	{n: 17, tempo: "52,4 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

export const QUADROS_LEVI_IG: Quadro[] = BASE_LEVI.map((q) => (q.titulo === "CTA" ? {...q, Cena: CenaCtaDiretoLevi} : q));

export const OPCOES_LEVI: [string, string, string] = ["Levi's", "Lee", "Wrangler"];
