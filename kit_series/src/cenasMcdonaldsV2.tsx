import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Nuvem, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 51 (McDonald's / Ronald McDonald / Willard Scott), modelo novo do Instagram (12/12/2026):
// hook direto na aposta (gancho é só etiqueta na tela), categoria escondida (nunca "lanchonete", "hambúrguer",
// "fast food" nem o nome da empresa/personagem), nada identificável na tela, sem as 3 opções no Instagram.
// A Parte 1 do TikTok reaproveita estas MESMAS cenas e troca só o final (comCtaOpcoes/comCtaParte2 em cenasKit.tsx).

const N = COR.navy;
const SW = 6;

export const DONO = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#FFE135"};
export const GERENTE = {pele: "#F2C6A0", cabelo: "#5A4632", roupa: "#2F8F83", detalhe: "#fff"};
const MENINA_A = {pele: "#F2C6A0", cabelo: "#2B1B17", roupa: COR.amarelo, detalhe: COR.coral, tc: "rabo" as const};
const MENINA_B = {pele: "#C98F63", cabelo: "#4A2F1C", roupa: COR.turquesa, detalhe: "#fff", tc: "curto" as const};
const MENINA_C = {pele: "#F2C6A0", cabelo: "#D9A441", roupa: "#E36FA0", detalhe: "#fff", tc: "ondas" as const};

// Fachada genérica de loja (sem nome, sem logotipo): toldo listrado, porta e vitrine.
export const Fachada: React.FC<{x: number; w: number; cor?: string}> = ({x, w, cor = "#F2A33A"}) => (
	<g>
		<rect x={x} y={760} width={w} height={420} fill="#F4E4C7" stroke={N} strokeWidth={SW + 2} />
		{Array.from({length: 7}).map((_, i) => (
			<path key={i} d={`M ${x + (i * w) / 7} 760 L ${x + ((i + 1) * w) / 7} 760 L ${x + ((i + 1) * w) / 7 - 14} 700 L ${x + (i * w) / 7 + 14} 700 Z`} fill={i % 2 ? "#fff" : cor} stroke={N} strokeWidth={4} />
		))}
		<rect x={x + w * 0.12} y={840} width={w * 0.3} height={220} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
		<rect x={x + w * 0.58} y={900} width={w * 0.3} height={160} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
	</g>
);

// Antena de TV genérica no telhado de uma casa.
const AntenaTV: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g stroke={N} strokeWidth={6} fill="none">
		<line x1={x} y1={y} x2={x} y2={y - 70} />
		<line x1={x - 36} y1={y - 48} x2={x + 36} y2={y - 48} />
		<line x1={x - 24} y1={y - 62} x2={x + 24} y2={y - 62} />
	</g>
);

// Tela de TV genérica (sem logotipo de emissora).
export const TVCaixa: React.FC<{x: number; y: number; s?: number; estatica?: boolean}> = ({x, y, s = 1, estatica}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-170} y={-130} width={340} height={260} rx={16} fill="#5A5A6E" stroke={N} strokeWidth={SW + 2} />
		<rect x={-140} y={-100} width={280} height={200} fill={estatica ? "#CFCFCF" : "#BFE6F2"} stroke={N} strokeWidth={6} />
		{estatica &&
			Array.from({length: 60}).map((_, i) => (
				<rect key={i} x={-140 + (i % 10) * 28} y={-100 + Math.floor(i / 10) * 33} width={26} height={30} fill={i % 3 === 0 ? "#9A9AA8" : "#E8E8EE"} />
			))}
		{!estatica && <circle cx={0} cy={-10} r={60} fill="#FFE135" stroke={N} strokeWidth={6} />}
		<rect x={-40} y={130} width={80} height={30} fill="#3A3A4A" stroke={N} strokeWidth={5} />
	</g>
);

// Palhaço genérico (peruca, nariz redondo, roupa listrada) — não é nenhum personagem específico.
export const Palhaco: React.FC<{x: number; y: number; s?: number; espelhar?: boolean; expr?: "feliz" | "surpreso" | "neutro"}> = ({x, y, s = 1, espelhar, expr = "feliz"}) => (
	<g transform={`translate(${x} ${y}) scale(${espelhar ? -s : s} ${s})`}>
		<Pessoa x={0} y={0} s={1} tipo="pai" expr={expr} pele="#F6D8C0" cabelo="#E8553D" tipoCabelo="ondas" roupa="#FFE135" detalhe="#E8553D" chapeu={undefined} oculos={false} />
		<circle cx={0} cy={-466} r={22} fill="#E8553D" stroke={N} strokeWidth={5} />
	</g>
);

// ---------- cenas ----------

// 1. Ele quase não teve nome.
export const CenaPlacaSemNome: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 18}).map((_, i) => (
				<circle key={i} cx={(i * 127 + 30) % W} cy={420 + ((i * 251) % 420)} r={3} fill="#fff" opacity={0.5} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
			<Fachada x={150} w={780} cor="#5A5A6E" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 300,
				top: 870,
				width: 480,
				height: 90,
				background: "#2E2E4A",
				border: `8px solid ${N}`,
				borderRadius: 16,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 90,
				color: COR.amarelo,
			}}
		>
			?
		</div>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaPlacaSemNomeHook: React.FC = () => <CenaPlacaSemNome hook />;

// 2. Um personagem nasceu por acaso e passou a ser mais famoso que aquele que o inspirou.
const CenaDoisPalhacos: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<circle cx={540} cy={760} r={420} fill="#E8F0FF" opacity={0.7} />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<g opacity={0.45}>
				<Palhaco x={330} y={1150} s={0.82} expr="neutro" />
			</g>
			<Palhaco x={740} y={1190} s={1.05} expr="feliz" />
			<Estrela x={840} y={760} s={90} />
			<Estrela x={900} y={920} s={60} />
			<Estrela x={960} y={680} s={50} />
		</Svg>
		<Etq x={70} y={430} texto="original" cor="#fff" rot={-3} fonte={44} />
		<Etq x={560} y={560} texto="o novo" cor={COR.amarelo} rot={3} fonte={56} />
	</Cena>
);

// 3. Em 1963, em Washington, o dono de um estabelecimento media o sucesso pelas crianças.
export const CenaLoja1963: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#C99A62" />
			<rect x={0} y={1170} width={W} height={16} fill={N} />
			<Fachada x={140} w={800} />
			<AntenaTV x={930} y={760} />
		</Svg>
		<Svg>
			<Pessoa x={820} y={1190} s={1.05} tipo="pai" expr="feliz" {...DONO} bracoE={[-84, -260]} bracoD={[84, -300]} />
			<Pessoa x={260} y={1230} s={0.6} tipo="menina" expr="feliz" {...MENINA_A} bracoE={[-40, -230]} bracoD={[40, -230]} />
			<Pessoa x={360} y={1230} s={0.55} tipo="menina" expr="feliz" {...MENINA_B} bracoE={[-40, -230]} bracoD={[40, -230]} />
		</Svg>
		<Etq x={60} y={440} texto="1963" cor={COR.amarelo} rot={-3} fonte={76} />
	</Cena>
);

// 4. Elas lotavam o local nos dias de um palhaço de TV.
const CenaCriancasFila: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#C99A62" />
			<rect x={0} y={1190} width={W} height={16} fill={N} />
			<Fachada x={120} w={840} />
		</Svg>
		<Svg>
			{[
				{x: 260, m: MENINA_A},
				{x: 400, m: MENINA_B},
				{x: 540, m: MENINA_C},
				{x: 680, m: MENINA_A},
				{x: 820, m: MENINA_B},
			].map((p, i) => (
				<Pessoa key={i} x={p.x} y={1250} s={0.52} tipo="menina" expr="feliz" pele={p.m.pele} cabelo={p.m.cabelo} roupa={p.m.roupa} detalhe={p.m.detalhe} tipoCabelo={p.m.tc} bracoE={[-34, -230]} bracoD={[34, -230]} />
			))}
		</Svg>
		<Etq x={620} y={440} texto="fila na porta" cor={COR.amarelo} rot={-2} fonte={48} />
	</Cena>
);

// 5. Sempre que o personagem anunciava uma novidade, elas corriam até lá, puxando os pais pela mão.
const CenaCriancasCorrendo: React.FC = () => (
	<Cena fundo="#BFE6F2">
		<Svg>
			<rect width={W} height={H} fill="#BFE6F2" />
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#9AD1A0" />
			<rect x={0} y={1212} width={W} height={10} fill={N} />
			<g stroke="#fff" strokeWidth={10} opacity={0.7}>
				<line x1={120} y1={900} x2={220} y2={900} />
				<line x1={160} y1={980} x2={260} y2={980} />
				<line x1={100} y1={1060} x2={200} y2={1060} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={760} y={1260} s={0.9} tipo="pai" expr="surpreso" pele={GERENTE.pele} cabelo="#6B4226" roupa="#9C7CD1" detalhe="#fff" bracoE={[-130, -230]} bracoD={[60, -260]} />
			<Pessoa x={520} y={1270} s={0.62} tipo="menina" expr="feliz" pele={MENINA_C.pele} cabelo={MENINA_C.cabelo} roupa={MENINA_C.roupa} detalhe={MENINA_C.detalhe} tipoCabelo={MENINA_C.tc} bracoD={[80, -200]} bracoE={[-30, -230]} />
			<Pessoa x={300} y={1270} s={0.56} tipo="menina" expr="feliz" pele={MENINA_A.pele} cabelo={MENINA_A.cabelo} roupa={MENINA_A.roupa} detalhe={MENINA_A.detalhe} tipoCabelo={MENINA_A.tc} bracoD={[40, -220]} bracoE={[-30, -230]} />
		</Svg>
		<Etq x={60} y={440} texto="correndo" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 6. Então, sem aviso, a emissora cancelou o programa.
export const CenaForaDoAr: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<rect x={0} y={1320} width={W} height={H - 1320} fill="#1C1F30" />
		</Svg>
		<Svg>
			<TVCaixa x={540} y={800} s={1.5} estatica />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 170,
				top: 980,
				transform: "rotate(-9deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "8px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 84,
				letterSpacing: 4,
				color: COR.coral,
				background: "rgba(23,26,46,0.85)",
			}}
		>
			FORA DO AR
		</div>
	</Cena>
);

// 7. A concorrência era forte, e o dono temia perder esse contato valioso com as famílias.
const CenaDonoPreocupado: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1250} width={W} height={H - 1250} fill="#9AA3C7" />
			<rect x={0} y={1242} width={W} height={10} fill={N} />
			<Fachada x={560} w={420} cor="#2DAF8A" />
		</Svg>
		<Svg>
			<Pontos de={[540, 780]} para={[430, 620]} />
			<Nuvem cx={300} cy={520} rx={230} ry={120} />
		</Svg>
		<div style={{position: "absolute", left: 130, top: 460, width: 340, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 48, lineHeight: 1.2}}>SEM CRIANÇAS?</div>
		<Svg>
			<Pessoa x={780} y={1290} s={1.1} tipo="pai" expr="triste" {...DONO} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
	</Cena>
);

// 8. O gerente teve uma ideia: recontratar o próprio ator do palhaço.
const CenaIdeiaGerente: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1290} s={1.0} tipo="pai" expr="pensativo" {...GERENTE} oculos bracoD={[160, -420]} bracoE={[-84, -250]} />
			<Pessoa x={790} y={1290} s={1.0} tipo="pai" expr="surpreso" {...DONO} bracoE={[-84, -250]} bracoD={[84, -300]} />
			<Nuvem cx={330} cy={540} rx={200} ry={140} />
			<Palhaco x={330} y={700} s={0.55} expr="feliz" />
			<Estrela x={470} y={420} s={60} />
			<Estrela x={190} y={440} s={44} />
		</Svg>
	</Cena>
);

// 9. Por que não? Palhaço é tudo igual, disse ele. A gente dá outro nome.
export const CenaDialogoBalao: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B58C5A" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 100,
				top: 460,
				width: 880,
				background: "#fff",
				border: `7px solid ${N}`,
				borderRadius: 40,
				padding: "30px 40px",
				fontFamily: FONTE,
				fontWeight: 700,
				color: N,
				fontSize: 46,
				lineHeight: 1.25,
				textAlign: "center",
			}}
		>
			“Palhaço é tudo igual. A gente dá outro nome.”
			<div
				style={{
					position: "absolute",
					bottom: -40,
					left: 140,
					width: 0,
					height: 0,
					borderLeft: "26px solid transparent",
					borderRight: "26px solid transparent",
					borderTop: `40px solid ${N}`,
				}}
			/>
		</div>
		<Svg>
			<Pessoa x={330} y={1290} s={1.0} tipo="pai" expr="feliz" {...GERENTE} oculos bracoD={[160, -420]} bracoE={[-84, -250]} />
			<Pessoa x={790} y={1290} s={1.0} tipo="pai" expr="pensativo" {...DONO} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
	</Cena>
);

// 10. Contrataram o ator, de 25 anos, deram um nome novo ao personagem e levaram os shows para dentro da loja.
export const CenaAtorContratado: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<Fachada x={100} w={880} cor="#F2A33A" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#C99A62" />
			<rect x={0} y={1170} width={W} height={16} fill={N} />
		</Svg>
		<Svg>
			<Palhaco x={540} y={1300} s={1.2} expr="feliz" />
			{[
				{x: 280, m: MENINA_A},
				{x: 800, m: MENINA_C},
			].map((p, i) => (
				<Pessoa key={i} x={p.x} y={1330} s={0.55} tipo="menina" expr="feliz" pele={p.m.pele} cabelo={p.m.cabelo} roupa={p.m.roupa} detalhe={p.m.detalhe} tipoCabelo={p.m.tc} bracoE={[-30, -220]} bracoD={[30, -220]} />
			))}
			<Estrela x={200} y={760} s={70} />
			<Estrela x={880} y={700} s={60} />
			<Estrela x={540} y={620} s={50} />
		</Svg>
		<Etq x={60} y={440} texto="25 anos" cor={COR.amarelo} rot={-3} fonte={68} />
	</Cena>
);

// 11. A ideia funcionou tão bem que a matriz global adotou o personagem em todos os países.
export const CenaMapaMundial: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{/* continentes genéricos (blobs), sem contorno de país real */}
			<path d="M 120 620 Q 260 540 400 610 Q 470 660 400 760 Q 300 820 180 760 Q 90 700 120 620 Z" fill="#9AD1A0" stroke={N} strokeWidth={5} />
			<path d="M 560 560 Q 740 500 900 580 Q 980 640 900 740 Q 760 820 600 740 Q 520 660 560 560 Z" fill="#9AD1A0" stroke={N} strokeWidth={5} />
			<path d="M 260 900 Q 420 860 520 960 Q 560 1040 460 1120 Q 340 1160 260 1080 Q 210 980 260 900 Z" fill="#9AD1A0" stroke={N} strokeWidth={5} />
			<rect x={0} y={1300} width={W} height={H - 1300} fill="#7FBEE0" />
		</Svg>
		<Svg>
			{[
				{x: 260, y: 660},
				{x: 730, y: 620},
				{x: 400, y: 1000},
			].map((p, i) => (
				<g key={i}>
					<Palhaco x={p.x} y={p.y + 130} s={0.42} expr="feliz" />
					<Estrela x={p.x + 70} y={p.y - 60} s={44} />
				</g>
			))}
		</Svg>
		<Etq x={60} y={400} texto="todos os países" cor={COR.amarelo} rot={-3} fonte={54} />
	</Cena>
);

// 12. Uma pesquisa mostrou que ele ficou mais reconhecido no mundo do que o palhaço original que o inspirou.
export const CenaComparacaoFama: React.FC<{rotuloOriginal?: string; rotuloNovo?: string}> = ({rotuloOriginal = "original", rotuloNovo}) => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#D9B986" />
		</Svg>
		<Cartao x={140} y={420} w={800} topo="PESQUISA" num="+CONHECIDO" base="no mundo do que o original" numFonte={88} baseFonte={40} />
		<Svg>
			<g opacity={0.4}>
				<Palhaco x={230} y={1250} s={0.56} expr="neutro" />
			</g>
			<Palhaco x={690} y={1300} s={1.1} expr="feliz" />
			<Estrela x={840} y={960} s={70} />
			<Estrela x={900} y={1100} s={50} />
			<Estrela x={560} y={920} s={44} />
		</Svg>
		<Etq x={120} y={1050} texto={rotuloOriginal} cor="#fff" rot={-3} fonte={40} />
		{rotuloNovo && <Etq x={520} y={1030} texto={rotuloNovo} cor={COR.amarelo} rot={3} fonte={34} />}
	</Cena>
);

const CenaCtaDiretoMc: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_MCDONALDS_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Ele quase não teve nome.", Cena: com({antes: "Ele quase não teve ", destaque: "nome"}, CenaPlacaSemNomeHook)},
	{n: 2, tempo: "2 s", titulo: "Mais famoso", texto: "Um personagem nasceu por acaso e passou a ser mais famoso que aquele que o inspirou.", Cena: com({antes: "Passou a ser ", destaque: "mais famoso"}, CenaDoisPalhacos)},
	{n: 3, tempo: "7,5 s", titulo: "1963", texto: "Em 1963, em Washington, o dono de um estabelecimento media o sucesso pelas crianças.", Cena: com({antes: "Em 1963, em ", destaque: "Washington"}, CenaLoja1963)},
	{n: 4, tempo: "12,5 s", titulo: "Fila na porta", texto: "Elas lotavam o local nos dias de um palhaço de TV.", Cena: com({antes: "Nos dias de um ", destaque: "palhaço de TV"}, CenaCriancasFila)},
	{n: 5, tempo: "16 s", titulo: "Correndo", texto: "Sempre que o personagem anunciava uma novidade, elas corriam até lá, puxando os pais pela mão.", Cena: com({antes: "Elas ", destaque: "corriam até lá"}, CenaCriancasCorrendo)},
	{n: 6, tempo: "21,5 s", titulo: "Fora do ar", texto: "Então, sem aviso, a emissora cancelou o programa.", Cena: com({antes: "A emissora ", destaque: "cancelou o programa"}, CenaForaDoAr)},
	{n: 7, tempo: "24,5 s", titulo: "Dono preocupado", texto: "A concorrência era forte, e o dono temia perder esse contato valioso com as famílias.", Cena: com({antes: "O dono ", destaque: "temia perder"}, CenaDonoPreocupado)},
	{n: 8, tempo: "29,5 s", titulo: "A ideia", texto: "O gerente teve uma ideia: recontratar o próprio ator do palhaço.", Cena: com({antes: "A ideia: ", destaque: "recontratar o ator"}, CenaIdeiaGerente)},
	{n: 9, tempo: "33 s", titulo: "O diálogo", texto: "Por que não? Palhaço é tudo igual, disse ele. A gente dá outro nome.", Cena: com({antes: "A gente dá ", destaque: "outro nome"}, CenaDialogoBalao)},
	{n: 10, tempo: "37 s", titulo: "25 anos", texto: "Contrataram o ator, de 25 anos, deram um nome novo ao personagem e levaram os shows para dentro da loja.", Cena: com({antes: "O ator tinha ", destaque: "25 anos"}, CenaAtorContratado)},
	{n: 11, tempo: "43 s", titulo: "Todos os países", texto: "A ideia funcionou tão bem que a matriz global adotou o personagem em todos os países.", Cena: com({antes: "Adotou o personagem em ", destaque: "todos os países"}, CenaMapaMundial)},
	{n: 12, tempo: "48 s", titulo: "Mais reconhecido", texto: "Uma pesquisa mostrou que ele ficou mais reconhecido no mundo do que o palhaço original que o inspirou.", Cena: com({antes: "Ficou ", destaque: "mais reconhecido no mundo"}, CenaComparacaoFama)},
	{n: 13, tempo: "53,5 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoMc},
	{n: 14, tempo: "56,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
