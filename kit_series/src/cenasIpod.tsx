import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Svg, Nuvem} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 32 (Apple / Steve Jobs / iPod). Instagram, modelo novo (12/12/2026):
// hook direto na aposta ("Duvido você adivinhar" é só etiqueta na tela), categoria escondida
// (nunca "computador", "iMac", "iPod", "MP3", "CD" nem "disquete"). Nomes de Apple, Steve Jobs,
// iMac e iPod (e a marca Samsung/Sony, 2 das 3 opções do TikTok) ficam reservados para a Parte 2.
// Slug de arquivo "ipod" (NÃO "apple" — já existe outra história com esse slug, entregue em
// 2026-12-09, sobre a demissão e volta de Jobs via NeXT/Pixar).

const N = COR.navy;
const SW = 6;

export const CHEFE = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#2F6F65", detalhe: "#fff"};
export const CLIENTE_A = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: "#C9432E", detalhe: COR.amarelo};
export const CLIENTE_B = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#3B6EA5", detalhe: "#fff"};

// Aparelho genérico (nunca um iMac nem um iPod): uma tela com base, sem logo nem forma reconhecível.
export const Aparelho: React.FC<{x: number; y: number; s?: number; ligado?: boolean}> = ({x, y, s = 1, ligado}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-90} y={-130} width={180} height={130} rx={10} fill="#fff" stroke={N} strokeWidth={SW} />
		{ligado && <rect x={-70} y={-112} width={140} height={94} rx={4} fill="#BFE6F2" />}
		<rect x={-20} y={0} width={40} height={30} fill="#D8D8E2" stroke={N} strokeWidth={4} />
		<rect x={-60} y={30} width={120} height={14} rx={6} fill="#D8D8E2" stroke={N} strokeWidth={4} />
	</g>
);

// Fone de ouvido genérico (arco + conchas), nunca o fone branco de fio reconhecível.
export const Fone: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#8C8C8C"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -60 0 Q -60 -70 0 -70 Q 60 -70 60 0" fill="none" stroke={N} strokeWidth={10} />
		<ellipse cx={-60} cy={20} rx={22} ry={30} fill={cor} stroke={N} strokeWidth={6} />
		<ellipse cx={60} cy={20} rx={22} ry={30} fill={cor} stroke={N} strokeWidth={6} />
	</g>
);

// 1. Reclamaram de um erro simples. (hook)
export const CenaHookIpod: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Aparelho x={340} y={1000} s={1.3} />
			<Pessoa x={760} y={1300} s={1.1} tipo="pai" expr="bravo" {...CLIENTE_A} bracoD={[-80, -420]} bracoE={[80, -300]} />
		</Svg>
		<div style={{position: "absolute", left: 560, top: 460, transform: "rotate(-6deg)", border: `10px solid ${COR.coral}`, borderRadius: 18, padding: "10px 28px", fontFamily: FONTE, fontWeight: 700, fontSize: 72, color: COR.coral, background: "#171A2E"}}>
			ERRO!
		</div>
		{hook && <Etq x={80} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaHookIpodHook: React.FC = () => <CenaHookIpod hook />;

// 2. O erro virou ouro.
const CenaErroVirouOuro: React.FC = () => (
	<Cena fundo="#FFE135">
		<Svg>
			<rect width={W} height={H} fill="#FFE135" />
		</Svg>
		<Svg>
			<Aparelho x={540} y={1050} s={1.5} ligado />
		</Svg>
		<Estrela x={200} y={520} s={1} />
		<Estrela x={860} y={480} s={1.1} />
		<Estrela x={540} y={420} s={0.8} />
	</Cena>
);

// 3. Fim dos anos 1990. Lançou um aparelho de sucesso.
const CenaLancamento90s: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<g transform="rotate(-3 220 540)">
				<rect x={90} y={420} width={300} height={270} rx={12} fill="#fff" stroke={N} strokeWidth={SW + 2} />
				<rect x={90} y={420} width={300} height={72} rx={12} fill={COR.coral} stroke={N} strokeWidth={SW + 2} />
				<text x={240} y={640} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={72} fill={N}>
					1990s
				</text>
			</g>
		</Svg>
		<Svg>
			<Aparelho x={760} y={1020} s={1.2} ligado />
		</Svg>
		<Estrela x={900} y={560} s={0.9} />
	</Cena>
);

// 4. Mas vieram reclamações: não dava para gravar nada.
const CenaReclamacoes: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1.1} tipo="mae" expr="bravo" {...CLIENTE_B} bracoD={[100, -480]} bracoE={[-70, -260]} />
			<Pessoa x={760} y={1310} s={1.05} tipo="pai" expr="bravo" {...CLIENTE_A} bracoE={[-100, -480]} bracoD={[70, -260]} />
		</Svg>
		{[[160, 700], [380, 560], [660, 580], [880, 700]].map(([x, y], i) => (
			<div key={i} style={{position: "absolute", left: x, top: y, transform: `rotate(${i % 2 ? 6 : -6}deg)`, background: "#fff", border: `5px solid ${N}`, borderRadius: 10, padding: "6px 16px", fontFamily: FONTE, fontWeight: 700, fontSize: 40, color: COR.coral}}>
				!
			</div>
		))}
	</Cena>
);

// 5. O chefe foi investigar pessoalmente.
const CenaChefeInvestiga: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.15} tipo="pai" expr="pensativo" {...CHEFE} bracoD={[90, -460]} bracoE={[-90, -300]} />
		</Svg>
		<svg width={160} height={160} viewBox="0 0 100 100" style={{position: "absolute", left: 660, top: 760}}>
			<circle cx={38} cy={38} r={30} fill="none" stroke={N} strokeWidth={10} />
			<line x1={60} y1={60} x2={88} y2={88} stroke={N} strokeWidth={12} strokeLinecap="round" />
		</svg>
	</Cena>
);

// 6. Descobriu algo inesperado: usavam o aparelho para ouvir música.
const CenaDescobriu: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1310} s={1} tipo="pai" expr="surpreso" {...CHEFE} bracoD={[80, -460]} bracoE={[-80, -280]} />
			<Pessoa x={740} y={1310} s={1} tipo="mae" expr="feliz" {...CLIENTE_B} bracoE={[-60, -260]} bracoD={[60, -260]} />
			<Fone x={740} y={790} s={0.9} />
		</Svg>
		<Svg>
			<Nuvem cx={740} cy={560} rx={190} ry={120} />
			<text x={740} y={595} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={70} fill={COR.coral}>
				♪
			</text>
		</Svg>
	</Cena>
);

// 7. Cada cliente tinha virado editor de música, sem perceber.
const CenaEditorDeMusica: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1310} s={0.95} tipo="pai" expr="feliz" {...CLIENTE_A} bracoD={[70, -260]} bracoE={[-70, -260]} />
			<Pessoa x={560} y={1320} s={0.95} tipo="mae" expr="feliz" {...CLIENTE_B} bracoD={[70, -260]} bracoE={[-70, -260]} />
			<Pessoa x={820} y={1310} s={0.95} tipo="pai" expr="feliz" {...CHEFE} bracoD={[70, -260]} bracoE={[-70, -260]} />
			{[300, 560, 820].map((x, i) => (
				<Fone key={i} x={x} y={790} s={0.6} />
			))}
		</Svg>
		<Estrela x={150} y={500} s={0.8} />
		<Estrela x={950} y={500} s={0.8} />
	</Cena>
);

// 8. Ele se perguntou o que viria depois disso.
const CenaSePerguntou: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1310} s={1.1} tipo="pai" expr="pensativo" {...CHEFE} bracoD={[100, -520]} bracoE={[-90, -300]} />
		</Svg>
		<Svg>
			<Nuvem cx={540} cy={540} rx={210} ry={140} />
			<text x={540} y={580} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={100} fill={COR.coral}>
				?
			</text>
		</Svg>
	</Cena>
);
export {CenaSePerguntou as CenaCapaIpod};

// 9. A resposta: iam querer se locomover ouvindo essas músicas.
const CenaSeLocomover: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#5DB8AD" />
		</Svg>
		<Svg>
			{[760, 820, 880].map((x, i) => (
				<line key={i} x1={x} y1={900 + i * 30} x2={x + 60} y2={900 + i * 30} stroke={N} strokeWidth={6} opacity={0.4} />
			))}
			<Pessoa x={520} y={1310} s={1.1} tipo="mae" expr="feliz" {...CLIENTE_B} cabecaRot={-4} bracoD={[110, -300]} bracoE={[-120, -260]} />
			<Fone x={520} y={800} s={0.7} />
		</Svg>
	</Cena>
);

// 10. Decidiu criar algo que ainda não existia.
const CenaDecidiuCriar: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			<Pessoa
				x={360}
				y={1300}
				s={1.05}
				tipo="pai"
				expr="sonhando"
				{...CHEFE}
				bracoD={[80, -600]}
				bracoE={[-90, -280]}
				frente={
					<g transform="translate(80 -600) rotate(-20)">
						<rect x={-18} y={-36} width={36} height={72} rx={8} fill="#fff" stroke={N} strokeWidth={4} />
					</g>
				}
			/>
			<rect x={660} y={560} width={160} height={200} rx={12} fill="none" stroke={N} strokeWidth={5} strokeDasharray="10 8" />
		</Svg>
	</Cena>
);

// 11. O lema virou: vamos criar o walkman do século 21.
const CenaLemaWalkman: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1300} s={1.05} tipo="pai" expr="feliz" {...CHEFE} bracoD={[90, -480]} bracoE={[-70, -260]} />
		</Svg>
		<Balao x={500} y={420} w={500}>
			Vamos criar o walkman do século 21.
		</Balao>
	</Cena>
);

// 12. Veio em outubro de 2001, após o 11 de setembro.
const CenaOutubro2001: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<g transform="rotate(-3 540 600)">
			<rect x={300} y={460} width={480} height={300} rx={12} fill="#fff" stroke="#fff" strokeWidth={SW + 2} />
			<rect x={300} y={460} width={480} height={80} rx={12} fill={COR.coral} />
			<text x={540} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={80} fill={N}>
				OUT 2001
			</text>
		</g>
		<Etq x={370} y={1000} texto="pós 11 de setembro" cor={COR.amarelo} rot={2} fonte={38} />
	</Cena>
);

// 13. Vendeu mais de 170 milhões de unidades no mundo.
const Cena170Milhoes: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Cartao x={150} y={650} w={780} topo="VENDEU NO MUNDO" num="170 MI" base="UNIDADES" numFonte={120} baseFonte={34} />
	</Cena>
);

// 14. Tomou 70% do mercado mundial desses aparelhos.
const Cena70PorCento: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={300} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={620} w={780} topo="DO MERCADO MUNDIAL" num="70%" base="" numFonte={150} baseFonte={30} />
	</Cena>
);

// 15. Em 4 anos, virou 33% de toda a receita da marca.
const Cena33PorCento: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={150} y={640} w={780} topo="EM 4 ANOS, DA RECEITA" num="33%" base="" numFonte={150} baseFonte={30} />
	</Cena>
);

// 16. Tirou a marca do prejuízo de 25 milhões de dólares, para o lucro de 276 milhões de dólares.
const CenaAntesDepois: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<line x1={540} y1={420} x2={540} y2={1180} stroke={N} strokeWidth={5} strokeDasharray="10 10" />
		</Svg>
		<div style={{position: "absolute", left: 90, top: 520, width: 380, textAlign: "center", fontFamily: FONTE, fontWeight: 700}}>
			<div style={{fontSize: 36, color: N, letterSpacing: 2}}>ANTES</div>
			<div style={{fontSize: 70, color: COR.coral}}>-US$ 25 MI</div>
		</div>
		<div style={{position: "absolute", left: 610, top: 520, width: 380, textAlign: "center", fontFamily: FONTE, fontWeight: 700}}>
			<div style={{fontSize: 36, color: N, letterSpacing: 2}}>DEPOIS</div>
			<div style={{fontSize: 70, color: "#2F8F55"}}>+US$ 276 MI</div>
		</div>
		<svg width={220} height={120} viewBox="0 0 220 120" style={{position: "absolute", left: 430, top: 900, overflow: "visible"}}>
			<path d="M10 60 L190 60 M150 20 L200 60 L150 100" fill="none" stroke={N} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
		</svg>
		<Estrela x={820} y={760} s={0.9} />
	</Cena>
);

const CenaCtaDiretoIpod: React.FC = () => <CtaDireto tipo="cliente" camisaCor={CHEFE.roupa} peleCor={CHEFE.pele} cabeloCor={CHEFE.cabelo} />;

// 3 opções (só na Parte 1 do TikTok): a certa (Apple) + 2 gigantes de eletrônicos reais e conhecidas
// no Brasil, de fama parecida. Posição alternada (ver producao.json: Microsoft usou C; esta usa B).
export const OPCOES_IPOD: [string, string, string] = ["Samsung", "Apple", "Sony"];

export const BASE_IPOD: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Reclamaram de um erro simples.", Cena: com({antes: "Reclamaram de um ", destaque: "erro simples"}, CenaHookIpodHook)},
	{n: 2, tempo: "2,4 s", titulo: "Erro virou ouro", texto: "O erro virou ouro.", Cena: com({antes: "O erro virou ", destaque: "ouro"}, CenaErroVirouOuro)},
	{n: 3, tempo: "3,8 s", titulo: "Anos 1990", texto: "Fim dos anos 1990. Lançou um aparelho de sucesso.", Cena: com({antes: "Lançou um aparelho de ", destaque: "sucesso"}, CenaLancamento90s)},
	{n: 4, tempo: "7,6 s", titulo: "Reclamações", texto: "Mas vieram reclamações: não dava para gravar nada.", Cena: com({antes: "Não dava para gravar ", destaque: "nada"}, CenaReclamacoes)},
	{n: 5, tempo: "10,8 s", titulo: "Chefe investiga", texto: "O chefe foi investigar pessoalmente.", Cena: com({antes: "O chefe foi investigar ", destaque: "pessoalmente"}, CenaChefeInvestiga)},
	{n: 6, tempo: "13 s", titulo: "Descobriu", texto: "Descobriu algo inesperado: usavam o aparelho para ouvir música.", Cena: com({antes: "Usavam o aparelho para ouvir ", destaque: "música"}, CenaDescobriu)},
	{n: 7, tempo: "16,6 s", titulo: "Editor de música", texto: "Cada cliente tinha virado editor de música, sem perceber.", Cena: com({antes: "Cada cliente tinha virado ", destaque: "editor de música"}, CenaEditorDeMusica)},
	{n: 8, tempo: "19,9 s", titulo: "Se perguntou", texto: "Ele se perguntou o que viria depois disso.", Cena: com({antes: "O que ", destaque: "viria depois disso"}, CenaSePerguntou)},
	{n: 9, tempo: "22,1 s", titulo: "Se locomover", texto: "A resposta: iam querer se locomover ouvindo essas músicas.", Cena: com({antes: "Iam querer se ", destaque: "locomover ouvindo"}, CenaSeLocomover)},
	{n: 10, tempo: "25,5 s", titulo: "Decidiu criar", texto: "Decidiu criar algo que ainda não existia.", Cena: com({antes: "Algo que ainda ", destaque: "não existia"}, CenaDecidiuCriar)},
	{n: 11, tempo: "28,2 s", titulo: "Walkman", texto: "O lema virou: vamos criar o walkman do século 21.", Cena: com({antes: "Vamos criar o ", destaque: "walkman do século 21"}, CenaLemaWalkman)},
	{n: 12, tempo: "32,4 s", titulo: "Outubro 2001", texto: "Veio em outubro de 2001, após o 11 de setembro.", Cena: com({antes: "Veio em ", destaque: "outubro de 2001"}, CenaOutubro2001)},
	{n: 13, tempo: "36 s", titulo: "170 milhões", texto: "Vendeu mais de 170 milhões de unidades no mundo.", Cena: com({antes: "Vendeu mais de ", destaque: "170 milhões"}, Cena170Milhoes)},
	{n: 14, tempo: "39,1 s", titulo: "70%", texto: "Tomou 70% do mercado mundial desses aparelhos.", Cena: com({antes: "Tomou ", destaque: "70% do mercado mundial"}, Cena70PorCento)},
	{n: 15, tempo: "42,5 s", titulo: "33%", texto: "Em 4 anos, virou 33% de toda a receita da marca.", Cena: com({antes: "Em 4 anos, virou ", destaque: "33%"}, Cena33PorCento)},
	{n: 16, tempo: "46,7 s", titulo: "Antes e depois", texto: "Tirou a marca do prejuízo de 25 milhões de dólares, para o lucro de 276 milhões de dólares.", Cena: com({antes: "Para o lucro de ", destaque: "276 milhões de dólares"}, CenaAntesDepois)},
	{n: 17, titulo: "CTA", tempo: "52,1 s", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoIpod},
	{n: 18, titulo: "Card final", tempo: "55 s", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
