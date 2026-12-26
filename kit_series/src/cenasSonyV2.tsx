import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto, BandeiraJP} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 136 (Sony / Akio Morita, Walkman). Modelo novo do Instagram (12/12/2026): hook
// direto na aposta, categoria escondida (nunca "walkman", "toca-fitas", "cassete" nem "Sony"), sem as
// 3 opções. Pessoas desenhadas em src/pessoasV2.tsx (tipo "pai", recoloridas para presidente/engenheiros).

const N = COR.navy;
const SW = 6;

export const PRESIDENTE = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#2F3E55", detalhe: "#FFE135"};
export const ENGENHEIRO1 = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: "#6A6A8E", detalhe: "#fff"};
export const ENGENHEIRO2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#9AA3C7", detalhe: "#fff"};

// Sala de reunião simples: mesa comprida, parede neutra, sem nada que identifique o setor.
const FundoSala: React.FC<{parede?: string}> = ({parede = "#E4E7F7"}) => (
	<Svg>
		<rect width={W} height={H} fill={parede} />
		<rect x={0} y={1080} width={W} height={H - 1080} fill="#B8A98C" />
		<rect x={0} y={1074} width={W} height={10} fill={N} />
		<rect x={60} y={1000} width={960} height={90} rx={14} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
	</Svg>
);

// Aparelho genérico: caixa pequena e retangular, sem logotipo, com um fio saindo para o fone.
export const AparelhoSom: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#8C8C9A"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-70} y={-110} width={140} height={220} rx={14} fill={cor} stroke={N} strokeWidth={SW} />
		<rect x={-52} y={-88} width={104} height={64} rx={6} fill="#2E2E38" stroke={N} strokeWidth={4} />
		<circle cx={-24} cy={14} r={11} fill="#fff" stroke={N} strokeWidth={3} />
		<circle cx={24} cy={14} r={11} fill="#fff" stroke={N} strokeWidth={3} />
		<rect x={-30} y={50} width={60} height={14} rx={6} fill="#fff" stroke={N} strokeWidth={3} />
		{/* fio para o fone */}
		<path d="M 0 110 Q 40 160 20 210" fill="none" stroke={N} strokeWidth={8} strokeLinecap="round" />
		<circle cx={20} cy={222} r={20} fill="none" stroke={N} strokeWidth={8} />
	</g>
);

// 1. Ele apostou o próprio cargo. (hook: etiqueta só na tela)
const CenaHookSony: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<FundoSala />
		<Svg>
			<Pessoa x={540} y={1180} s={1.18} tipo="pai" expr="bravo" {...PRESIDENTE} oculos bracoE={[-90, -420]} bracoD={[90, -260]} />
		</Svg>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaHookSonyHook: React.FC = () => <CenaHookSony hook />;

// 2. Prometeu renunciar se o produto falhasse. (carimbo dramático)
const CenaRenuncia: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1220} s={1.1} tipo="pai" expr="pensativo" {...PRESIDENTE} oculos bracoE={[-200, -400]} bracoD={[200, -400]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 130,
				top: 420,
				transform: "rotate(-10deg)",
				border: `14px solid ${COR.coral}`,
				borderRadius: 18,
				padding: "8px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 96,
				letterSpacing: 3,
				color: COR.coral,
				background: "rgba(255,246,227,0.85)",
				whiteSpace: "nowrap",
			}}
		>
			EU RENUNCIO
		</div>
	</Cena>
);

// 3. Final dos anos 1970, no Japão, a equipe toda era contra a ideia.
const CenaEquipeContra: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoSala />
		<Svg>
			<Pessoa x={260} y={1180} s={0.92} tipo="pai" expr="bravo" {...ENGENHEIRO1} bracoE={[-80, -230]} bracoD={[80, -230]} />
			<Pessoa x={540} y={1180} s={0.92} tipo="pai" expr="bravo" {...ENGENHEIRO2} oculos bracoE={[-80, -230]} bracoD={[80, -230]} />
			<Pessoa x={820} y={1180} s={0.92} tipo="pai" expr="bravo" {...ENGENHEIRO1} cabelo="#2B1B17" bracoE={[-80, -230]} bracoD={[80, -230]} />
		</Svg>
		<Svg>
			<BandeiraJP x={80} y={420} w={130} />
		</Svg>
		<Etq x={240} y={440} texto="Japão, final dos anos 1970" cor={COR.amarelo} rot={-2} fonte={40} />
	</Cena>
);

// 4. O presidente sonhava com um aparelho pequeno, que tocava música sem gravar nada, com fones de ouvido.
const CenaSonho: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1300}
				s={1.1}
				tipo="pai"
				expr="sonhando"
				{...PRESIDENTE}
				oculos
				bracoE={[-80, -270]}
				bracoD={[70, -270]}
			/>
			{/* balão de pensamento com o aparelho dentro */}
			<ellipse cx={540} cy={560} rx={260} ry={190} fill="#fff" stroke={N} strokeWidth={SW} />
			<circle cx={430} cy={720} r={20} fill="#fff" stroke={N} strokeWidth={5} />
			<circle cx={470} cy={760} r={13} fill="#fff" stroke={N} strokeWidth={5} />
			<AparelhoSom x={540} y={590} s={0.95} />
		</Svg>
	</Cena>
);

// 5. Ninguém acreditava, e as pesquisas de mercado diziam a mesma coisa.
const CenaPesquisaNegativa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
		</Svg>
		<Svg>
			{/* pranchetas com relatórios, todas marcadas com X */}
			{[260, 540, 820].map((x, i) => (
				<g key={i} transform={`translate(${x} 900) rotate(${[-6, 3, -3][i]})`}>
					<rect x={-80} y={-130} width={160} height={210} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
					<rect x={-64} y={-150} width={128} height={30} rx={6} fill="#8C8C9A" stroke={N} strokeWidth={4} />
					{[0, 1, 2, 3].map((l) => (
						<line key={l} x1={-56} y1={-96 + l * 26} x2={56} y2={-96 + l * 26} stroke="#C8C8D8" strokeWidth={5} />
					))}
					<g stroke={COR.coral} strokeWidth={16} strokeLinecap="round">
						<line x1={-50} y1={-20} x2={50} y2={60} />
						<line x1={50} y1={-20} x2={-50} y2={60} />
					</g>
				</g>
			))}
		</Svg>
		<Etq x={70} y={440} texto="ninguém acreditava" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 6. O ressentimento cresceu, e o projeto quase morreu.
const CenaProjetoMorrendo: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoSala />
		<Svg>
			<Pessoa x={300} y={1180} s={0.95} tipo="pai" expr="bravo" {...ENGENHEIRO1} bracoE={[-80, -230]} bracoD={[80, -230]} />
			<Pessoa x={780} y={1180} s={0.95} tipo="pai" expr="bravo" {...ENGENHEIRO2} oculos bracoE={[-80, -230]} bracoD={[80, -230]} />
			{/* lixeira com esboços amassados */}
			<g transform="translate(540 1050)">
				<path d="M -70 -10 L -58 130 L 58 130 L 70 -10 Z" fill="#8C8C9A" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				<rect x={-78} y={-26} width={156} height={20} rx={6} fill="#6A6A8E" stroke={N} strokeWidth={4} />
				<circle cx={-18} cy={50} r={26} fill="#FFF6E3" stroke={N} strokeWidth={4} />
				<circle cx={20} cy={90} r={22} fill="#FFF6E3" stroke={N} strokeWidth={4} />
			</g>
		</Svg>
		<Etq x={60} y={430} texto="quase morreu" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 7. Anos depois, ele confessou: tive problemas com todos os engenheiros, porque eles não gostaram da ideia. (momento humano, citação)
const CenaConfissao: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
		</Svg>
		<Balao x={60} y={420} w={960}>
			Tive problemas com todos os engenheiros, porque eles não gostaram da ideia.
		</Balao>
		<Svg>
			<Pessoa x={540} y={1300} s={1.1} tipo="pai" expr="triste" {...PRESIDENTE} oculos bracoE={[-80, -260]} bracoD={[80, -260]} />
		</Svg>
	</Cena>
);

// 8. Ainda assim, foi em frente, e fez a aposta na frente de todos.
const CenaFazAposta: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoSala />
		<Svg>
			<Pessoa x={320} y={1180} s={1.15} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoE={[-60, -260]} bracoD={[260, -400]} />
			<Pessoa x={700} y={1180} s={0.82} tipo="pai" expr="surpreso" {...ENGENHEIRO1} bracoE={[-70, -220]} bracoD={[70, -220]} />
			<Pessoa x={900} y={1180} s={0.82} tipo="pai" expr="surpreso" {...ENGENHEIRO2} oculos bracoE={[-70, -220]} bracoD={[70, -220]} />
		</Svg>
		<Estrela x={120} y={480} s={1} />
		<Estrela x={930} y={450} s={1.1} />
	</Cena>
);

// 9. Prometeu vender 30 mil unidades no primeiro ano, ou sairia do cargo.
const CenaCartaoAposta: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={150} y={620} w={780} topo="OU SAI" num="30 MIL" base="UNIDADES NO 1º ANO" numFonte={150} baseFonte={40} />
	</Cena>
);

// 10. A equipe percebeu que não era só teimosia, mas a visão de um líder certo. (virada: usada na capa)
export const CenaVisaoLider: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoSala />
		<Svg>
			<Pessoa x={250} y={1180} s={0.88} tipo="pai" expr="surpreso" {...ENGENHEIRO1} bracoE={[-70, -230]} bracoD={[70, -230]} />
			<Pessoa x={540} y={1180} s={1.1} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoE={[-80, -260]} bracoD={[80, -260]} />
			<Pessoa x={830} y={1180} s={0.88} tipo="pai" expr="surpreso" {...ENGENHEIRO2} oculos bracoE={[-70, -230]} bracoD={[70, -230]} />
			{/* estrela acima do presidente: a visão que o time passou a reconhecer */}
			<path d="M 540 480 L 562 536 L 622 536 L 574 572 L 592 630 L 540 594 L 488 630 L 506 572 L 458 536 L 518 536 Z" fill={COR.amarelo} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		</Svg>
	</Cena>
);

// 11. As 30 mil unidades venderam em 2 meses.
const CenaVendasRapidas: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 14}).map((_, i) => {
				const a = (i / 14) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1000} ${760 + Math.sin(a) * 1000} L ${540 + Math.cos(a + 0.13) * 1000} ${760 + Math.sin(a + 0.13) * 1000} Z`} fill="#FFD9A0" opacity={0.5} />;
			})}
		</Svg>
		<Cartao x={150} y={560} w={780} topo="VENDIDAS" num="30 MIL" base="EM 2 MESES" numFonte={150} baseFonte={40} />
		<Estrela x={110} y={500} s={1} />
		<Estrela x={930} y={470} s={1.1} />
	</Cena>
);

// 12. Décadas depois, mais de 300 milhões de unidades já tinham saído das fábricas.
const CenaFabricaUnidades: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={10} fill={N} />
			<rect x={0} y={1186} width={W} height={H - 1186} fill="#7C8DB5" />
			<rect x={50} y={930} width={980} height={250} fill="#9AA3C7" stroke={N} strokeWidth={SW + 2} />
			{[0, 1, 2, 3].map((i) => (
				<path key={i} d={`M ${50 + i * 245} 930 L ${50 + i * 245} 870 L ${295 + i * 245} 930 Z`} fill="#7C8DB5" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			))}
			{[110, 260, 820, 940].map((x, i) => (
				<g key={i}>
					<rect x={x} y={850} width={56} height={90} fill="#C95A47" stroke={N} strokeWidth={SW} />
					<circle cx={x + 28} cy={806 - (i % 2) * 14} r={30} fill="#fff" stroke={N} strokeWidth={5} />
					<circle cx={x + 60} cy={764 - (i % 2) * 14} r={38} fill="#fff" stroke={N} strokeWidth={5} />
				</g>
			))}
			<rect x={0} y={1150} width={W} height={26} fill="#4A4A66" stroke={N} strokeWidth={4} />
			{Array.from({length: 9}).map((_, i) => (
				<AparelhoSom key={i} x={70 + i * 120} y={1100} s={0.22} cor={["#8C8C9A", "#9AA3C7", "#C9A878"][i % 3]} />
			))}
		</Svg>
		<Cartao x={150} y={470} w={780} topo="DÉCADAS DEPOIS" num="+300 MI" base="UNIDADES VENDIDAS" numFonte={130} baseFonte={40} />
	</Cena>
);

// 13. Antes de um substituto digital tomar o mercado.
const CenaSubstitutoDigital: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
		</Svg>
		<Svg>
			{/* aparelho antigo apagando, substituto novo (retângulo branco, tela simples) surgindo ao lado */}
			<g opacity={0.35}>
				<AparelhoSom x={340} y={960} s={0.9} cor="#8C8C9A" />
			</g>
			<g transform="translate(760 960)">
				<rect x={-70} y={-110} width={140} height={220} rx={20} fill="#fff" stroke={N} strokeWidth={SW} />
				<rect x={-52} y={-88} width={104} height={64} rx={6} fill="#CFE9EA" stroke={N} strokeWidth={4} />
				<circle cx={0} cy={60} r={22} fill="#EFEFEF" stroke={N} strokeWidth={4} />
			</g>
			<path d="M 460 960 L 620 960" stroke={N} strokeWidth={14} strokeLinecap="round" />
			<path d="M 580 930 L 620 960 L 580 990" fill="none" stroke={N} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
		<Etq x={560} y={430} texto="substituto digital" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

const CenaCtaSony: React.FC = () => <CtaDireto tipo="cliente" camisaCor={PRESIDENTE.roupa} peleCor={PRESIDENTE.pele} cabeloCor={PRESIDENTE.cabelo} />;

export const BASE_SONY_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Ele apostou o próprio cargo.", Cena: com({antes: "Ele apostou o próprio ", destaque: "cargo"}, CenaHookSonyHook)},
	{n: 2, tempo: "1,8 s", titulo: "Renuncia", texto: "Prometeu renunciar se o produto falhasse.", Cena: com({antes: "Prometeu ", destaque: "renunciar"}, CenaRenuncia)},
	{n: 3, tempo: "3,8 s", titulo: "Equipe contra", texto: "Final dos anos 1970, no Japão, a equipe toda era contra a ideia.", Cena: com({antes: "Final dos anos 1970, no ", destaque: "Japão"}, CenaEquipeContra)},
	{n: 4, tempo: "8,3 s", titulo: "O sonho", texto: "O presidente sonhava com um aparelho pequeno, que tocava música sem gravar nada, com fones de ouvido.", Cena: com({antes: "Que tocava música ", destaque: "sem gravar nada"}, CenaSonho)},
	{n: 5, tempo: "14,7 s", titulo: "Pesquisa negativa", texto: "Ninguém acreditava, e as pesquisas de mercado diziam a mesma coisa.", Cena: com({antes: "", destaque: "Ninguém acreditava"}, CenaPesquisaNegativa)},
	{n: 6, tempo: "19 s", titulo: "Projeto morrendo", texto: "O ressentimento cresceu, e o projeto quase morreu.", Cena: com({antes: "O projeto ", destaque: "quase morreu"}, CenaProjetoMorrendo)},
	{n: 7, tempo: "21,8 s", titulo: "Confissão", texto: "Anos depois, ele confessou: tive problemas com todos os engenheiros, porque eles não gostaram da ideia.", Cena: com({antes: "Tive problemas com todos os engenheiros, porque eles ", destaque: "não gostaram"}, CenaConfissao)},
	{n: 8, tempo: "27,8 s", titulo: "Faz a aposta", texto: "Ainda assim, foi em frente, e fez a aposta na frente de todos.", Cena: com({antes: "Fez a ", destaque: "aposta"}, CenaFazAposta)},
	{n: 9, tempo: "31,6 s", titulo: "Cartão aposta", texto: "Prometeu vender 30 mil unidades no primeiro ano, ou sairia do cargo.", Cena: com({antes: "Prometeu vender ", destaque: "30 mil"}, CenaCartaoAposta)},
	{n: 10, tempo: "35,6 s", titulo: "Visão de líder", texto: "A equipe percebeu que não era só teimosia, mas a visão de um líder certo.", Cena: com({antes: "Não era só teimosia, mas a ", destaque: "visão de um líder certo"}, CenaVisaoLider)},
	{n: 11, tempo: "41 s", titulo: "Vendas rápidas", texto: "As 30 mil unidades venderam em 2 meses.", Cena: com({antes: "Venderam em ", destaque: "2 meses"}, CenaVendasRapidas)},
	{n: 12, tempo: "44 s", titulo: "Fábrica", texto: "Décadas depois, mais de 300 milhões de unidades já tinham saído das fábricas.", Cena: com({antes: "Mais de ", destaque: "300 milhões"}, CenaFabricaUnidades)},
	{n: 13, tempo: "48,3 s", titulo: "Substituto digital", texto: "Antes de um substituto digital tomar o mercado.", Cena: com({antes: "Um ", destaque: "substituto digital"}, CenaSubstitutoDigital)},
	{n: 14, tempo: "50,8 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaSony},
	{n: 15, tempo: "53,3 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para o TikTok Parte 1): a certa + 2 marcas de eletrônicos conhecidas no Brasil.
export const OPCOES_SONY: [string, string, string] = ["Sony", "Panasonic", "Philips"];
