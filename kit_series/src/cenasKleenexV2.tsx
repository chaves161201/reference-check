import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 88 (Kimberly-Clark / Kleenex), modelo novo do Instagram (12/12/2026):
// hook direto na aposta (gancho é só etiqueta na tela), categoria escondida (nunca "lenço", "papel",
// "tecido" nem o nome da empresa/produto), nada identificável na tela, sem as 3 opções no Instagram.
// A Parte 1 do TikTok reaproveita estas MESMAS cenas e troca só o final (comCtaOpcoes em cenasKit.tsx).

const N = COR.navy;
const SW = 6;

export const DONO = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#4A6FA5", detalhe: "#FFE135"};
export const MARKETING = {pele: "#F2C6A0", cabelo: "#5A4632", roupa: "#2F8F83", detalhe: "#fff"};
export const CLIENTE_A = {pele: "#F2C6A0", cabelo: "#8A4B2B", roupa: COR.coral, detalhe: "#fff", tc: "ondas" as const};
export const CLIENTE_B = {pele: "#C98F63", cabelo: "#2B1B17", roupa: COR.turquesa, detalhe: COR.amarelo, tc: "coque" as const};

// Caixa genérica de produto (sem logotipo, sem nome): tampa, faixa e um selo.
export const Caixa: React.FC<{x: number; y: number; w?: number; h?: number; cor?: string; selo?: string; rot?: number}> = ({x, y, w = 220, h = 160, cor = "#F4E4C7", selo, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill={cor} stroke={N} strokeWidth={SW} />
		<rect x={-w / 2} y={-h} width={w} height={h * 0.22} fill={COR.coral} stroke={N} strokeWidth={SW} />
		{selo && (
			<g transform={`translate(0 ${-h * 0.5})`}>
				<circle r={w * 0.17} fill="#fff" stroke={N} strokeWidth={5} />
				<text y={8} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={w * 0.1} fill={N}>
					{selo}
				</text>
			</g>
		)}
	</g>
);

// Pilha de caixas genéricas (estoque de fábrica / prateleira de loja).
const Pilha: React.FC<{x: number; y: number; linhas?: number; porLinha?: number; cor?: string; w?: number; h?: number}> = ({x, y, linhas = 4, porLinha = 3, cor = "#F4E4C7", w = 150, h = 110}) => (
	<g>
		{Array.from({length: linhas}).map((_, l) =>
			Array.from({length: porLinha}).map((__, c) => <Caixa key={`${l}-${c}`} x={x + c * (w + 10) - ((porLinha - 1) * (w + 10)) / 2} y={y - l * (h - 6)} w={w} h={h} cor={cor} />),
		)}
	</g>
);

// Galpão/fábrica genérico ao fundo (sem nome): telhado em dente de serra, vigas.
export const GalpaoFundo: React.FC<{cor?: string}> = ({cor = "#8A8FA8"}) => (
	<g>
		<rect x={0} y={520} width={W} height={340} fill={cor} />
		{Array.from({length: 6}).map((_, i) => (
			<path key={i} d={`M ${i * 190} 560 L ${i * 190 + 95} 460 L ${i * 190 + 190} 560 Z`} fill="#6E7390" stroke={N} strokeWidth={4} />
		))}
		{Array.from({length: 9}).map((_, i) => (
			<rect key={i} x={30 + i * 118} y={620} width={56} height={90} fill="#3A3E55" stroke={N} strokeWidth={3} opacity={0.6} />
		))}
	</g>
);

// Chaminés ao fundo, clima de fábrica do início do século XX.
export const Chamines: React.FC = () => (
	<g>
		{[160, 330, 900].map((x, i) => (
			<g key={i}>
				<rect x={x} y={300} width={40} height={220} fill="#8A4B2B" stroke={N} strokeWidth={4} />
				<ellipse cx={x + 20} cy={280} rx={38} ry={22} fill="#C9C9D6" opacity={0.7} />
				<ellipse cx={x + 36} cy={240} rx={48} ry={26} fill="#D6D6E0" opacity={0.55} />
			</g>
		))}
	</g>
);

// ---------- cenas ----------

// 1. Esse produto quase foi um fracasso total de vendas.
export const CenaCarimboFracasso: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<Chamines />
			<GalpaoFundo cor="#9AA3C7" />
			<rect x={0} y={1240} width={W} height={H - 1240} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pilha x={720} y={1340} linhas={3} porLinha={2} w={160} h={120} />
			<Pessoa x={330} y={1340} s={1.05} tipo="pai" expr="triste" {...DONO} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 140,
				top: 960,
				transform: "rotate(-10deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "6px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 74,
				letterSpacing: 3,
				color: COR.coral,
				background: "rgba(228,231,247,0.85)",
			}}
		>
			FRACASSO
		</div>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaCarimboFracassoHook: React.FC = () => <CenaCarimboFracasso hook />;

// 2. Hoje, é um sucesso mundial.
const CenaSucessoMundial: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<circle cx={540} cy={820} r={420} fill="#9AD1A0" opacity={0.5} />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#7FBEE0" />
		</Svg>
		<Cartao x={140} y={440} w={800} topo="HOJE" num="SUCESSO" base="em todo o mundo" numFonte={112} baseFonte={40} />
		<Svg>
			<Pessoa x={300} y={1420} s={0.75} tipo="mae" expr="feliz" {...CLIENTE_A} tipoCabelo={CLIENTE_A.tc} bracoE={[-50, -230]} bracoD={[50, -230]} />
			<Pessoa x={560} y={1440} s={0.85} tipo="pai" expr="feliz" {...MARKETING} bracoE={[-70, -240]} bracoD={[70, -240]} />
			<Pessoa x={810} y={1420} s={0.75} tipo="mae" expr="feliz" {...CLIENTE_B} tipoCabelo={CLIENTE_B.tc} bracoE={[-50, -230]} bracoD={[50, -230]} />
			<Estrela x={200} y={1000} s={60} />
			<Estrela x={900} y={1040} s={50} />
			<Estrela x={540} y={940} s={44} />
		</Svg>
	</Cena>
);

// 3. Durante uma guerra mundial, um material sumiu das fábricas.
const CenaFabricaVazia: React.FC = () => (
	<Cena fundo="#D9D4C4">
		<Svg>
			<rect width={W} height={H} fill="#D9D4C4" />
			<Chamines />
			<GalpaoFundo cor="#A39B82" />
			<rect x={0} y={1300} width={W} height={H - 1300} fill="#8C7F60" />
		</Svg>
		<Svg>
			{/* prateleira vazia */}
			<rect x={240} y={1150} width={600} height={300} fill="none" stroke={N} strokeWidth={SW + 2} />
			<line x1={240} y1={1250} x2={840} y2={1250} stroke={N} strokeWidth={SW} />
			<Pessoa x={600} y={1480} s={1.0} tipo="pai" expr="pensativo" {...DONO} chapeu="#5A4632" bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
		<Etq x={620} y={480} texto="prateleira vazia" cor={COR.amarelo} rot={-3} fonte={42} />
	</Cena>
);

// 4. Uma empresa americana criou, às pressas, um substituto macio para aquele momento de falta.
const CenaEngenheiroSubstituto: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<GalpaoFundo cor="#D9B986" />
			<rect x={0} y={1320} width={W} height={H - 1320} fill="#C99A62" />
		</Svg>
		<Svg>
			<Pessoa
				x={460}
				y={1480}
				s={1.1}
				tipo="pai"
				expr="surpreso"
				pele={DONO.pele}
				cabelo="#2B1B17"
				roupa="#3B6EA5"
				detalhe="#fff"
				oculos
				frente={
					<g transform="translate(150,-680) rotate(-8)">
						<rect x={-26} y={-90} width={52} height={180} rx={26} fill="#fff" stroke={N} strokeWidth={6} />
						<path d="M -26 -60 Q 0 -72 26 -60" stroke={N} strokeWidth={4} fill="none" />
						<path d="M -26 -10 Q 0 -22 26 -10" stroke={N} strokeWidth={4} fill="none" />
						<path d="M -26 40 Q 0 28 26 40" stroke={N} strokeWidth={4} fill="none" />
					</g>
				}
				bracoE={[-80, -260]}
				bracoD={[150, -660]}
			/>
			<g transform="translate(760,620)">
				<circle r={60} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
				<rect x={-16} y={55} width={32} height={26} rx={6} fill="#D9B986" stroke={N} strokeWidth={5} />
			</g>
		</Svg>
		<Etq x={60} y={440} texto="substituto macio" cor={COR.amarelo} rot={-3} fonte={38} />
	</Cena>
);

// 5. Nos anos 1920, com a guerra encerrada, o material original voltou, e sobrou um estoque enorme do substituto.
const CenaEstoqueEnorme: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<GalpaoFundo cor="#9AA3C7" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pilha x={420} y={1680} linhas={6} porLinha={3} w={170} h={120} />
			<Pilha x={800} y={1680} linhas={6} porLinha={2} w={170} h={120} />
			<Pessoa x={260} y={1760} s={0.9} tipo="pai" expr="triste" {...DONO} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
		<Etq x={70} y={440} texto="1920" cor={COR.amarelo} rot={-3} fonte={76} />
		<Etq x={560} y={500} texto="estoque encalhado" cor="#fff" rot={3} fonte={36} />
	</Cena>
);

// 6. A saída foi vender o produto pronto como removedor de maquiagem.
const CenaRemovedorMaquiagem: React.FC = () => (
	<Cena fundo="#F4C9D9">
		<Svg>
			<rect width={W} height={H} fill="#F4C9D9" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#D98FA8" />
			{/* espelho de penteadeira */}
			<ellipse cx={720} cy={720} rx={210} ry={260} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<ellipse cx={720} cy={720} rx={170} ry={220} fill="#EAF6FB" />
		</Svg>
		<Svg>
			<Pessoa x={700} y={1340} s={1.05} tipo="mae" expr="pensativo" {...CLIENTE_A} tipoCabelo={CLIENTE_A.tc} frente={<rect x={-20} y={-640} width={120} height={30} rx={14} fill="#fff" stroke={N} strokeWidth={4} />} bracoE={[-30, -260]} bracoD={[100, -640]} />
			<g transform="translate(300,1440)">
				<rect x={-60} y={-40} width={120} height={60} rx={14} fill="#fff" stroke={N} strokeWidth={5} />
				<circle cx={-24} cy={-10} r={10} fill={COR.coral} />
				<circle cx={0} cy={-10} r={10} fill="#8A4B2B" />
				<circle cx={24} cy={-10} r={10} fill={COR.navy} />
			</g>
		</Svg>
		<Etq x={60} y={440} texto="removedor" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 7. Nos testes, as clientes aprovaram. Mas, nas lojas, quase ninguém comprava.
export const CenaTesteELoja: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={960} width={540} height={H - 960} fill="#9AD1A0" />
			<rect x={540} y={960} width={540} height={H - 960} fill="#B8A98C" />
			<line x1={540} y1={960} x2={540} y2={H} stroke={N} strokeWidth={8} />
			{/* prateleira de loja à direita */}
			<rect x={700} y={1120} width={320} height={260} fill="none" stroke={N} strokeWidth={SW} />
			<line x1={700} y1={1250} x2={1020} y2={1250} stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			<Pessoa x={250} y={1380} s={0.75} tipo="mae" expr="feliz" {...CLIENTE_A} tipoCabelo={CLIENTE_A.tc} bracoE={[-50, -230]} bracoD={[50, -230]} />
			<Pessoa x={420} y={1400} s={0.75} tipo="mae" expr="feliz" {...CLIENTE_B} tipoCabelo={CLIENTE_B.tc} bracoE={[-50, -230]} bracoD={[50, -230]} />
			<Pessoa x={850} y={1450} s={0.9} tipo="pai" expr="triste" {...DONO} bracoE={[-84, -250]} bracoD={[84, -250]} />
			<Caixa x={850} y={1300} w={110} h={90} />
		</Svg>
		<Etq x={60} y={700} texto="aprovaram" cor={COR.amarelo} rot={-3} fonte={46} />
		<Etq x={690} y={760} texto="não vendia" cor="#fff" rot={3} fonte={42} />
	</Cena>
);

// 8. Intrigados, foram atrás das poucas que haviam comprado, para entender o motivo.
const CenaEntrevista: React.FC = () => (
	<Cena fundo="#BFE6F2">
		<Svg>
			<rect width={W} height={H} fill="#BFE6F2" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
			<rect x={200} y={880} width={680} height={340} rx={16} fill="#fff" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1360} s={0.95} tipo="pai" expr="pensativo" {...MARKETING} oculos frente={<rect x={-30} y={-640} width={140} height={110} rx={10} fill="#fff" stroke={N} strokeWidth={5} />} bracoD={[150, -660]} bracoE={[-80, -250]} />
			<Pessoa x={700} y={1380} s={0.95} tipo="mae" expr="neutro" {...CLIENTE_B} tipoCabelo={CLIENTE_B.tc} bracoE={[-70, -240]} bracoD={[70, -240]} />
			<Pontos de={[560, 1050]} para={[560, 940]} />
		</Svg>
		<Etq x={70} y={520} texto="por que não compram?" cor={COR.amarelo} rot={-3} fonte={32} />
	</Cena>
);

// 9. A resposta surpreendeu todo mundo: elas nem chegavam perto do rosto com aquilo.
const CenaRespostaSurpresa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1320} width={W} height={H - 1320} fill="#D9B986" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 110,
				top: 460,
				width: 860,
				background: "#fff",
				border: `7px solid ${N}`,
				borderRadius: 40,
				padding: "26px 36px",
				fontFamily: FONTE,
				fontWeight: 700,
				color: N,
				fontSize: 50,
				lineHeight: 1.2,
				textAlign: "center",
			}}
		>
			“A gente nem chega perto do rosto com isso.”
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
			<Pessoa x={330} y={1330} s={1.0} tipo="pai" expr="surpreso" {...MARKETING} oculos bracoE={[-130, -330]} bracoD={[130, -330]} />
			<Pessoa x={790} y={1330} s={1.0} tipo="mae" expr="neutro" {...CLIENTE_A} tipoCabelo={CLIENTE_A.tc} bracoE={[-84, -250]} bracoD={[84, -250]} />
		</Svg>
	</Cena>
);

// 10. Usavam o produto para limpar o nariz, não para a maquiagem.
export const CenaUsoReal: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<rect x={0} y={1360} width={W} height={H - 1360} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1440}
				s={1.15}
				tipo="mae"
				expr="triste"
				{...CLIENTE_B}
				tipoCabelo={CLIENTE_B.tc}
				bracoE={[-30, -260]}
				bracoD={[90, -700]}
				frente={<rect x={70} y={-760} width={120} height={70} rx={16} fill="#fff" stroke={N} strokeWidth={5} />}
			/>
			<circle cx={480} cy={700} r={10} fill="#E8553D" opacity={0.7} />
			<circle cx={500} cy={660} r={7} fill="#E8553D" opacity={0.6} />
		</Svg>
		<div style={{position: "absolute", left: 720, top: 500, transform: "rotate(10deg)"}}>
			<svg width={160} height={160} viewBox="0 0 100 100">
				<circle cx={50} cy={50} r={44} fill="#fff" stroke={N} strokeWidth={6} />
				<circle cx={38} cy={44} r={8} fill={COR.coral} />
				<circle cx={62} cy={44} r={8} fill="#8A4B2B" />
				<line x1={20} y1={85} x2={80} y2={15} stroke={COR.coral} strokeWidth={8} />
			</svg>
		</div>
		<Etq x={60} y={440} texto="não era maquiagem" cor={COR.amarelo} rot={-3} fonte={34} />
	</Cena>
);

// 11. A empresa jogou fora a ideia original e trocou tudo: nome, caixa e campanha.
const CenaTrocaTudo: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1360} width={W} height={H - 1360} fill="#D9B986" />
		</Svg>
		<Svg>
			<g opacity={0.5}>
				<Caixa x={280} y={1420} w={180} h={130} selo="X" />
			</g>
			<Caixa x={700} y={1440} w={220} h={160} cor="#fff" selo="NOVO" />
			<Pessoa x={540} y={1760} s={1.0} tipo="pai" expr="feliz" {...MARKETING} bracoD={[170, -520]} bracoE={[-84, -250]} />
		</Svg>
		<Etq x={60} y={440} texto="nome novo" cor={COR.amarelo} rot={-3} fonte={56} />
		<Etq x={560} y={500} texto="campanha nova" cor="#fff" rot={3} fonte={38} />
	</Cena>
);

// 12. Virou um dos produtos mais vendidos do mundo na categoria.
const CenaMaisVendido: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#7FBEE0" />
		</Svg>
		<Cartao x={140} y={420} w={800} topo="RESULTADO" num="+VENDIDO" base="do mundo na categoria" numFonte={96} baseFonte={38} />
		<Svg>
			<Pessoa x={250} y={1480} s={0.72} tipo="mae" expr="feliz" {...CLIENTE_A} tipoCabelo={CLIENTE_A.tc} bracoE={[-40, -220]} bracoD={[40, -220]} />
			<Pessoa x={430} y={1500} s={0.72} tipo="pai" expr="feliz" {...DONO} bracoE={[-40, -220]} bracoD={[40, -220]} />
			<Pessoa x={650} y={1480} s={0.72} tipo="mae" expr="feliz" {...CLIENTE_B} tipoCabelo={CLIENTE_B.tc} bracoE={[-40, -220]} bracoD={[40, -220]} />
			<Pessoa x={830} y={1500} s={0.72} tipo="pai" expr="feliz" {...MARKETING} bracoE={[-40, -220]} bracoD={[40, -220]} />
			<Estrela x={170} y={1080} s={54} />
			<Estrela x={900} y={1100} s={50} />
		</Svg>
	</Cena>
);

const CenaCtaDiretoKx: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_KLEENEX_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Esse produto quase foi um fracasso total de vendas.", Cena: com({antes: "Esse produto quase foi um ", destaque: "fracasso total"}, CenaCarimboFracassoHook)},
	{n: 2, tempo: "3 s", titulo: "Sucesso mundial", texto: "Hoje, é um sucesso mundial.", Cena: com({antes: "Hoje, é um ", destaque: "sucesso mundial"}, CenaSucessoMundial)},
	{n: 3, tempo: "5 s", titulo: "Fábrica vazia", texto: "Durante uma guerra mundial, um material sumiu das fábricas.", Cena: com({antes: "Durante uma ", destaque: "guerra mundial"}, CenaFabricaVazia)},
	{n: 4, tempo: "8 s", titulo: "Substituto", texto: "Uma empresa americana criou, às pressas, um substituto macio para aquele momento de falta.", Cena: com({antes: "Criou, às pressas, um ", destaque: "substituto macio"}, CenaEngenheiroSubstituto)},
	{n: 5, tempo: "13 s", titulo: "1920", texto: "Nos anos 1920, com a guerra encerrada, o material original voltou, e sobrou um estoque enorme do substituto.", Cena: com({antes: "Sobrou um ", destaque: "estoque enorme"}, CenaEstoqueEnorme)},
	{n: 6, tempo: "19,5 s", titulo: "Removedor", texto: "A saída foi vender o produto pronto como removedor de maquiagem.", Cena: com({antes: "Vender como removedor de ", destaque: "maquiagem"}, CenaRemovedorMaquiagem)},
	{n: 7, tempo: "24 s", titulo: "Teste e loja", texto: "Nos testes, as clientes aprovaram. Mas, nas lojas, quase ninguém comprava.", Cena: com({antes: "Nas lojas, ", destaque: "quase ninguém comprava"}, CenaTesteELoja)},
	{n: 8, tempo: "28,5 s", titulo: "Entrevista", texto: "Intrigados, foram atrás das poucas que haviam comprado, para entender o motivo.", Cena: com({antes: "Para ", destaque: "entender o motivo"}, CenaEntrevista)},
	{n: 9, tempo: "33 s", titulo: "Resposta", texto: "A resposta surpreendeu todo mundo: elas nem chegavam perto do rosto com aquilo.", Cena: com({antes: "A resposta ", destaque: "surpreendeu todo mundo"}, CenaRespostaSurpresa)},
	{n: 10, tempo: "38 s", titulo: "Uso real", texto: "Usavam o produto para limpar o nariz, não para a maquiagem.", Cena: com({antes: "Usavam para limpar o ", destaque: "nariz"}, CenaUsoReal)},
	{n: 11, tempo: "42,5 s", titulo: "Troca tudo", texto: "A empresa jogou fora a ideia original e trocou tudo: nome, caixa e campanha.", Cena: com({antes: "Trocou ", destaque: "tudo: nome, caixa e campanha"}, CenaTrocaTudo)},
	{n: 12, tempo: "48 s", titulo: "Mais vendido", texto: "Virou um dos produtos mais vendidos do mundo na categoria.", Cena: com({antes: "Virou um dos ", destaque: "mais vendidos do mundo"}, CenaMaisVendido)},
	{n: 13, tempo: "52,5 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoKx},
	{n: 14, tempo: "55,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
