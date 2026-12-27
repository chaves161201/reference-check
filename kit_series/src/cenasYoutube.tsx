import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, CtaDireto, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 89 (Chad Hurley e Steven Chen / YouTube). Parte 1 (modelo novo, 12/12/2026):
// hook direto na aposta (etiqueta na tela, não falada), categoria mantida genérica (nunca "YouTube",
// "Google", "Chad Hurley", "Steven Chen"), nada identificável em tela, SEM as 3 opções no Instagram.
// Nunca revela os nomes nem a empresa na Parte 1 (reservados para a Parte 2).

const N = COR.navy;
const SW = 6;

export const RAPAZ1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"};
export const RAPAZ2 = {pele: "#F2C6A0", cabelo: "#8C5A2B", roupa: COR.coral, detalhe: "#fff"};
export const USUARIO = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: COR.turquesa, detalhe: "#fff"};

// Monitor antigo (2005), sem logo. Origem: canto superior esquerdo da tela do monitor.
export const Monitor: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-220} y={-260} width={440} height={320} rx={10} fill="#D8D8D0" stroke={N} strokeWidth={SW} />
		<rect x={-196} y={-236} width={392} height={272} fill="#CFE9F5" stroke={N} strokeWidth={5} />
		<rect x={-60} y={60} width={120} height={44} fill="#C4C4BC" stroke={N} strokeWidth={5} />
		<rect x={-140} y={104} width={280} height={18} rx={8} fill="#B8B8B0" stroke={N} strokeWidth={5} />
		{children}
	</g>
);

// Coração genérico (site de paquera), sem marca.
export const Coracao: React.FC<{x: number; y: number; s?: number; cor?: string; riscado?: boolean}> = ({x, y, s = 1, cor = COR.coral, riscado = false}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M0 36 C -46 4 -46 -34 -16 -40 C 0 -44 0 -24 0 -24 C 0 -24 0 -44 16 -40 C 46 -34 46 4 0 36 Z" fill={cor} stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		{riscado && <path d="M -40 -30 L 40 30" stroke={N} strokeWidth={10} strokeLinecap="round" />}
	</g>
);

// Botão de play genérico (vídeo), sem marca.
export const Play: React.FC<{x: number; y: number; s?: number; cor?: string; aceso?: boolean}> = ({x, y, s = 1, cor = "#fff", aceso = false}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle r={56} fill={aceso ? COR.amarelo : cor} stroke={N} strokeWidth={SW} />
		<path d="M -16 -26 L 30 0 L -16 26 Z" fill={N} />
	</g>
);

// ---------- cenas ----------

// 1. Dois rapazes lançaram um site de paquera. (hook)
const CenaHookBase: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1.05} tipo="pai" expr="feliz" {...RAPAZ1} bracoD={[110, -480]} />
			<Pessoa x={700} y={1310} s={1.0} tipo="pai" expr="feliz" {...RAPAZ2} bracoE={[-100, -480]} />
		</Svg>
		<Svg>
			<Monitor x={540} y={560} s={0.95}>
				<Coracao x={0} y={-90} s={0.9} />
			</Monitor>
		</Svg>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={34} />}
	</Cena>
);
export const CenaHook: React.FC = () => <CenaHookBase />;
export const CenaHookCapa: React.FC = () => <CenaHookBase hook={false} />;

// 2. Em fevereiro de 2005, bastava um perfil com idade, interesse, e um vídeo seu de apresentação.
const CenaPerfil: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
		</Svg>
		<Svg>
			<Monitor x={540} y={740} s={1.1}>
				<rect x={-160} y={-190} width={320} height={46} rx={8} fill="#fff" stroke={N} strokeWidth={4} />
				<text x={0} y={-157} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={26} fill={COR.navy}>
					IDADE
				</text>
				<rect x={-160} y={-130} width={320} height={46} rx={8} fill="#fff" stroke={N} strokeWidth={4} />
				<text x={0} y={-97} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={26} fill={COR.navy}>
					INTERESSE
				</text>
				<Play x={0} y={10} s={0.55} cor={COR.amarelo} />
			</Monitor>
		</Svg>
		<Etq x={70} y={430} texto="2005" cor={COR.amarelo} rot={-3} fonte={80} />
	</Cena>
);

// 3. O perfil também perguntava se a pessoa buscava homem ou mulher.
const CenaGenero: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			{[-180, 180].map((dx, i) => (
				<g key={i} transform={`translate(${540 + dx} 820)`}>
					<rect x={-90} y={-90} width={180} height={180} rx={20} fill="#fff" stroke={N} strokeWidth={SW} />
					<circle cx={0} cy={-18} r={40} fill={i === 0 ? "#9AC7E8" : "#F4A6B8"} stroke={N} strokeWidth={5} />
					<rect x={-34} y={28} width={68} height={70} rx={14} fill={i === 0 ? "#9AC7E8" : "#F4A6B8"} stroke={N} strokeWidth={5} />
				</g>
			))}
		</Svg>
		<Etq x={70} y={430} texto="homem ou mulher" cor={COR.amarelo} rot={-2} fonte={50} />
	</Cena>
);

// 4. Ninguém queria namorar por ali. O site de encontros não emplacou.
const CenaNinguemQueria: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#9C8560" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.05} tipo="pai" expr="triste" {...RAPAZ1} bracoD={[90, -380]} bracoE={[-90, -380]} />
		</Svg>
		<Svg>
			<Monitor x={540} y={560} s={0.8}>
				<Coracao x={0} y={-40} s={0.85} />
			</Monitor>
		</Svg>
		<Cartao x={700} y={420} w={260} topo="MATCHES" num="0" base="ESSA SEMANA" numFonte={110} baseFonte={28} />
	</Cena>
);

// 5. As pessoas achavam estranho procurar amor daquele jeito.
const CenaEstranho: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.1} tipo="mae" expr="surpreso" {...USUARIO} bracoD={[100, -420]} bracoE={[-100, -420]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 700,
				top: 480,
				transform: "rotate(10deg)",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 140,
				color: COR.coral,
			}}
		>
			?
		</div>
		<Etq x={70} y={430} texto="estranho" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 6. Só que uma peça da ferramenta funcionava bem demais.
const CenaFuncionavaBem: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 12}).map((_, i) => (
				<circle key={i} cx={(i * 211) % W} cy={420 + ((i * 137) % 700)} r={3} fill="#fff" opacity={0.55} />
			))}
		</Svg>
		<Svg>
			<Monitor x={540} y={760} s={1.15}>
				<Play x={0} y={-30} s={0.95} cor={COR.amarelo} aceso />
			</Monitor>
		</Svg>
		<Estrela x={320} y={480} s={70} />
		<Estrela x={780} y={500} s={50} />
		<Etq x={70} y={430} texto="demais" cor={COR.amarelo} rot={-2} fonte={64} />
	</Cena>
);

// 7. As pessoas adoravam gravar e compartilhar vídeos curtos, sem nenhuma ligação com namoro.
const CenaGravarVideos: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#B58C5A" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1310} s={1.05} tipo="menina" expr="feliz" {...USUARIO} bracoD={[110, -520]} frente={<rect x={70} y={-540} width={26} height={60} rx={8} fill="#fff" stroke={N} strokeWidth={4} />} />
			<circle cx={700} cy={820} r={34} fill={COR.coral} stroke={N} strokeWidth={SW} />
			<circle cx={700} cy={820} r={14} fill="#fff" />
			<Play x={750} y={1040} s={0.55} cor="#fff" />
			<Play x={880} y={920} s={0.4} cor="#fff" />
		</Svg>
		<Etq x={70} y={430} texto="sem ligação com namoro" cor={COR.amarelo} rot={-2} fonte={38} />
	</Cena>
);

// 8. Os dois criadores tiveram coragem de fazer o que ninguém esperava: jogaram o namoro fora.
const CenaJogaramFora: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1.05} tipo="pai" expr="bravo" {...RAPAZ1} bracoD={[120, -520]} />
			<Pessoa x={700} y={1310} s={1.0} tipo="pai" expr="feliz" {...RAPAZ2} bracoE={[-110, -520]} />
		</Svg>
		<Svg>
			<Coracao x={540} y={560} s={1.1} cor="#C9C9D6" riscado />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 640,
				top: 520,
				transform: "rotate(-9deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "6px 34px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 90,
				letterSpacing: 4,
				color: COR.coral,
				background: "rgba(255,246,227,0.92)",
			}}
		>
			FORA
		</div>
	</Cena>
);

// 9. Foi a aposta mais arriscada da curta história da empresa.
const CenaApostaArriscada: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1.1} tipo="pai" expr="pensativo" {...RAPAZ1} bracoD={[90, -420]} bracoE={[-90, -420]} />
			<Pessoa x={700} y={1310} s={1.05} tipo="pai" expr="pensativo" {...RAPAZ2} bracoD={[90, -420]} bracoE={[-90, -420]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 480,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 150,
				color: COR.coral,
			}}
		>
			!
		</div>
		<Etq x={70} y={430} texto="risco" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 10. Focaram só nos vídeos e deixaram qualquer pessoa postar sobre qualquer assunto.
const CenaQualquerAssunto: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
		</Svg>
		<Svg>
			{[[260, 680, COR.amarelo], [540, 760, COR.coral], [820, 680, COR.turquesa], [400, 940, "#9C7CD1"], [680, 940, "#F4A6B8"]].map(([cx, cy, cor], i) => (
				<g key={i}>
					<rect x={(cx as number) - 90} y={(cy as number) - 70} width={180} height={140} rx={16} fill="#fff" stroke={N} strokeWidth={5} />
					<circle cx={cx as number} cy={cy as number} r={34} fill={cor as string} stroke={N} strokeWidth={4} />
					<path d={`M ${(cx as number) - 10} ${(cy as number) - 14} L ${(cx as number) + 18} ${cy as number} L ${(cx as number) - 10} ${(cy as number) + 14} Z`} fill={N} />
				</g>
			))}
		</Svg>
		<Etq x={70} y={430} texto="qualquer assunto" cor={COR.amarelo} rot={-2} fonte={50} />
	</Cena>
);

// 11. Pouco mais de um ano depois, uma gigante de tecnologia pagou pelo site.
const CenaGiganteTech: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
		</Svg>
		<Svg>
			<rect x={660} y={700} width={280} height={480} fill="#8A93AE" stroke={N} strokeWidth={SW} />
			{Array.from({length: 4}).map((_, r) =>
				Array.from({length: 3}).map((__, k) => <rect key={`${r}${k}`} x={682 + k * 86} y={736 + r * 100} width={64} height={70} fill="#E8F4FF" />),
			)}
			<Pessoa x={320} y={1310} s={1.05} tipo="pai" expr="feliz" {...RAPAZ1} bracoD={[110, -480]} frente={<rect x={80} y={-500} width={120} height={80} fill="#fff" stroke={N} strokeWidth={4} />} />
		</Svg>
		<Etq x={70} y={430} texto="1 ano depois" cor={COR.amarelo} rot={-2} fonte={56} />
	</Cena>
);

// 12. O valor: 1 bilhão e 600 milhões de dólares.
const CenaValor: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Cartao x={150} y={700} w={780} topo="VALOR PAGO" num="US$ 1,6 BI" base="" numFonte={130} baseFonte={1} />
	</Cena>
);

// 13. Hoje, a plataforma é a maior empresa de mídia do mundo em faturamento.
const CenaMaiorMidia: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
		</Svg>
		<Estrela x={540} y={580} s={150} />
		<Cartao x={180} y={660} w={720} topo="HOJE" num="Nº 1" base="EM FATURAMENTO NO MUNDO" numFonte={130} baseFonte={32} />
	</Cena>
);

// 14. Maior até que os gigantes do cinema e da televisão.
const CenaBarrasComparacao: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Svg>
			<rect x={300} y={520} width={140} height={580} fill={COR.amarelo} stroke={N} strokeWidth={SW} />
			<rect x={480} y={820} width={140} height={280} fill="#8A93AE" stroke={N} strokeWidth={SW} />
			<rect x={660} y={880} width={140} height={220} fill="#8A93AE" stroke={N} strokeWidth={SW} />
		</Svg>
		<Etq x={290} y={440} texto="ela" cor={COR.amarelo} rot={-2} fonte={42} />
		<Etq x={450} y={1120} texto="cinema" cor="#fff" rot={0} fonte={34} />
		<Etq x={630} y={1120} texto="tv" cor="#fff" rot={0} fonte={34} />
	</Cena>
);

const CenaCtaDiretoYoutube: React.FC = () => <CtaDireto tipo="fabricante" camisaCor={RAPAZ1.roupa} />;

export const BASE_YOUTUBE: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Dois rapazes lançaram um site de paquera.", Cena: com({antes: "Dois rapazes lançaram um site de ", destaque: "paquera"}, CenaHook)},
	{n: 2, tempo: "3 s", titulo: "2005", texto: "Em fevereiro de 2005, bastava um perfil com idade, interesse, e um vídeo seu de apresentação.", Cena: com({antes: "Em fevereiro de ", destaque: "2005"}, CenaPerfil)},
	{n: 3, tempo: "9 s", titulo: "Gênero", texto: "O perfil também perguntava se a pessoa buscava homem ou mulher.", Cena: com({antes: "Se a pessoa buscava ", destaque: "homem ou mulher"}, CenaGenero)},
	{n: 4, tempo: "12,8 s", titulo: "Ninguém queria", texto: "Ninguém queria namorar por ali. O site de encontros não emplacou.", Cena: com({antes: "O site de encontros não ", destaque: "emplacou"}, CenaNinguemQueria)},
	{n: 5, tempo: "17 s", titulo: "Estranho", texto: "As pessoas achavam estranho procurar amor daquele jeito.", Cena: com({antes: "As pessoas achavam ", destaque: "estranho"}, CenaEstranho)},
	{n: 6, tempo: "19,8 s", titulo: "Demais", texto: "Só que uma peça da ferramenta funcionava bem demais.", Cena: com({antes: "Funcionava bem ", destaque: "demais"}, CenaFuncionavaBem)},
	{n: 7, tempo: "22,9 s", titulo: "Gravar vídeos", texto: "As pessoas adoravam gravar e compartilhar vídeos curtos, sem nenhuma ligação com namoro.", Cena: com({antes: "Sem nenhuma ", destaque: "ligação com namoro"}, CenaGravarVideos)},
	{n: 8, tempo: "27,9 s", titulo: "Jogaram fora", texto: "Os dois criadores tiveram coragem de fazer o que ninguém esperava: jogaram o namoro fora.", Cena: com({antes: "Jogaram o namoro ", destaque: "fora"}, CenaJogaramFora)},
	{n: 9, tempo: "33,3 s", titulo: "Risco", texto: "Foi a aposta mais arriscada da curta história da empresa.", Cena: com({antes: "A aposta mais ", destaque: "arriscada"}, CenaApostaArriscada)},
	{n: 10, tempo: "36,7 s", titulo: "Qualquer assunto", texto: "Focaram só nos vídeos e deixaram qualquer pessoa postar sobre qualquer assunto.", Cena: com({antes: "Postar sobre ", destaque: "qualquer assunto"}, CenaQualquerAssunto)},
	{n: 11, tempo: "40,8 s", titulo: "1 ano depois", texto: "Pouco mais de um ano depois, uma gigante de tecnologia pagou pelo site.", Cena: com({antes: "Uma gigante de tecnologia ", destaque: "pagou pelo site"}, CenaGiganteTech)},
	{n: 12, tempo: "44,9 s", titulo: "Valor", texto: "O valor: 1 bilhão e 600 milhões de dólares.", Cena: com({antes: "O valor: ", destaque: "1 bilhão e 600 milhões de dólares"}, CenaValor)},
	{n: 13, tempo: "47,8 s", titulo: "Maior mídia", texto: "Hoje, a plataforma é a maior empresa de mídia do mundo em faturamento.", Cena: com({antes: "A maior empresa de ", destaque: "mídia do mundo"}, CenaMaiorMidia)},
	{n: 14, tempo: "51,3 s", titulo: "Comparação", texto: "Maior até que os gigantes do cinema e da televisão.", Cena: com({antes: "Os gigantes do cinema e da ", destaque: "televisão"}, CenaBarrasComparacao)},
	{n: 15, tempo: "54 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoYoutube},
	{n: 16, tempo: "56,8 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para o TikTok nesta história: regra de 12/12/2026 tirou as opções do Instagram).
// Mesmo setor (plataformas de vídeo conhecidas), certa misturada com 2 parecidas.
// Posição da certa alternada da entrada anterior (Apple/Dell, "C"): aqui "A".
export const OPCOES_YOUTUBE: [string, string, string] = ["YouTube", "Vimeo", "Dailymotion"];
