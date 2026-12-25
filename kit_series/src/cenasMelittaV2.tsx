import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto, Fumaca} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 76 (Melitta Bentz / Melitta). Modelo novo do Instagram (12/12/2026): hook direto na
// aposta, categoria escondida (nunca "café", "filtro" nem "coador" como substantivo), sem as 3 opções.
// Pessoas desenhadas em src/pessoasV2.tsx (mãe, pai). Nada de nome de marca em nenhum frame.

const N = COR.navy;
const SW = 6;

export const ESPOSA = {pele: "#F2C6A0", cabelo: "#6B4226", roupa: "#2F8F83", detalhe: "#FFE135"};
export const MARIDO = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#5A3A24", detalhe: "#fff"};

// Fundo de cozinha antiga: fogão a lenha, bancada de madeira, parede com azulejo simples.
const FundoCozinha: React.FC<{parede?: string}> = ({parede = "#E4E7F7"}) => (
	<Svg>
		<rect width={W} height={H} fill={parede} />
		<rect x={0} y={1100} width={W} height={H - 1100} fill="#B8A98C" />
		<rect x={0} y={1094} width={W} height={10} fill={N} />
		{/* bancada */}
		<rect x={0} y={980} width={W} height={120} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		{/* fogão a lenha */}
		<rect x={680} y={760} width={320} height={220} rx={10} fill="#4A4A55" stroke={N} strokeWidth={SW + 2} />
		<rect x={700} y={790} width={110} height={70} rx={8} fill="#2E2E38" stroke={N} strokeWidth={5} />
		<rect x={860} y={790} width={110} height={70} rx={8} fill="#2E2E38" stroke={N} strokeWidth={5} />
		<rect x={700} y={900} width={270} height={16} fill="#6E6E7A" />
	</Svg>
);

// Jarra de vidro com pano amarrado na boca (o coador reaproveitado), sem nomear o conteúdo.
const JarraPano: React.FC<{x: number; y: number; s?: number; pano?: string; manchado?: boolean}> = ({x, y, s = 1, pano = "#F4E9D8", manchado}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -46 0 L -40 -120 L 40 -120 L 46 0 Z" fill="#CFE9EA" opacity={0.85} stroke={N} strokeWidth={5} strokeLinejoin="round" />
		<ellipse cx={0} cy={-120} rx={48} ry={14} fill={pano} stroke={N} strokeWidth={5} />
		{manchado && (
			<>
				<circle cx={-14} cy={-122} r={7} fill="#8A5A3C" opacity={0.6} />
				<circle cx={10} cy={-118} r={5} fill="#8A5A3C" opacity={0.6} />
				<circle cx={2} cy={-128} r={4} fill="#8A5A3C" opacity={0.5} />
			</>
		)}
		<path d="M -50 -124 Q 0 -150 50 -124" fill="none" stroke={N} strokeWidth={5} />
		<rect x={-6} y={-150} width={12} height={16} rx={4} fill={N} opacity={0.7} />
	</g>
);

// 1. Um marido chato mudou o mundo. (hook: etiqueta só na tela)
const CenaHookMelitta: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<FundoCozinha />
		<Svg>
			<Pessoa x={540} y={1200} s={1.15} tipo="pai" expr="bravo" {...MARIDO} bracoE={[-90, -260]} bracoD={[90, -260]} />
		</Svg>
		{hook && <Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaHookMelittaHook: React.FC = () => <CenaHookMelitta hook />;

// casinha pequena com janela acesa (cozinha ligada), usada em volta do globo.
const CasinhaAcesa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-26} y={0} width={52} height={38} fill="#4A4A66" stroke="#fff" strokeWidth={3} />
		<path d="M -32 0 L 0 -28 L 32 0 Z" fill="#2E2E45" stroke="#fff" strokeWidth={3} strokeLinejoin="round" />
		<rect x={-12} y={10} width={24} height={20} fill={COR.amarelo} stroke="#fff" strokeWidth={2} />
		{/* fumacinha da chaminé */}
		<circle cx={18} cy={-30} r={6} fill="#fff" opacity={0.6} />
		<circle cx={22} cy={-42} r={8} fill="#fff" opacity={0.45} />
	</g>
);

// 2. ia virar um produto usado em quase toda cozinha do planeta.
const CenaMundoCozinhas: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 40}).map((_, i) => (
				<circle key={i} cx={(i * 131 + 40) % W} cy={(i * 277 + 60) % 1700} r={3} fill="#fff" opacity={0.5} />
			))}
			<circle cx={540} cy={820} r={340} fill="#2A2F45" stroke="#fff" strokeWidth={6} opacity={0.95} />
			<path d="M 210 820 Q 540 705 870 820 Q 540 935 210 820 Z" fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />
			<path d="M 540 480 Q 650 820 540 1160" fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />
			<path d="M 540 480 Q 430 820 540 1160" fill="none" stroke="#fff" strokeWidth={4} opacity={0.5} />
			{/* casinhas com cozinha acesa espalhadas ao redor do globo (toda cozinha do planeta) */}
			{Array.from({length: 9}).map((_, i) => {
				const a = (i / 9) * Math.PI * 2;
				const x = 540 + Math.cos(a) * 420;
				const y = 820 + Math.sin(a) * 420;
				return <CasinhaAcesa key={i} x={x} y={y} s={0.9} />;
			})}
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#2A2F45" />
		</Svg>
		<Etq x={70} y={430} texto="toda cozinha" cor={COR.amarelo} rot={-3} fonte={58} />
	</Cena>
);

// 3. No início do século 20, numa cidade alemã, uma mulher repetia a mesma receita todos os dias.
const CenaCidadeAlema: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoCozinha />
		<Svg>
			<Pessoa
				x={360}
				y={1190}
				s={1.1}
				tipo="mae"
				expr="neutro"
				{...ESPOSA}
				bracoE={[-70, -260]}
				bracoD={[90, -420]}
				frente={<JarraPano x={90} y={-420} s={0.6} />}
			/>
			<JarraPano x={760} y={990} s={0.7} />
		</Svg>
		<Etq x={60} y={440} texto="Alemanha" cor={COR.amarelo} rot={-3} fonte={70} />
		<Etq x={560} y={370} texto="início do século 20" cor="#fff" rot={3} fonte={38} />
	</Cena>
);

// 4. Mesmos ingredientes, mesma quantidade, mas o resultado nunca saía igual.
const CenaResultadoVariavel: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			{/* dois jarros com nível e tom diferentes: mesmo ponto de partida, resultado desigual */}
			<g transform="translate(330 1000)">
				<path d="M -70 0 L -58 -220 L 58 -220 L 70 0 Z" fill="#8A5A3C" opacity={0.9} stroke={N} strokeWidth={6} strokeLinejoin="round" />
				<ellipse cx={0} cy={-220} rx={62} ry={16} fill="#F4E9D8" stroke={N} strokeWidth={5} />
			</g>
			<g transform="translate(750 1000)">
				<path d="M -70 0 L -60 -130 L 60 -130 L 70 0 Z" fill="#C9A878" opacity={0.9} stroke={N} strokeWidth={6} strokeLinejoin="round" />
				<ellipse cx={0} cy={-130} rx={62} ry={16} fill="#F4E9D8" stroke={N} strokeWidth={5} />
			</g>
			<text x={540} y={700} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={140} fill={COR.coral} stroke={N} strokeWidth={5}>
				?
			</text>
		</Svg>
		<Etq x={160} y={420} texto="mesma receita" cor={COR.amarelo} rot={-3} fonte={54} />
	</Cena>
);

// 5. Ainda assim, o marido reclamava todo santo dia. Hoje ficou forte. Amanhã, fraco.
const CenaReclamacao: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<FundoCozinha />
		<Svg>
			<Pessoa x={540} y={1200} s={1.15} tipo="pai" expr="bravo" {...MARIDO} bracoE={[-80, -260]} bracoD={[200, -420]} frente={<JarraPano x={200} y={-420} s={0.55} />} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 100,
				top: 420,
				transform: "rotate(-5deg)",
				border: `12px solid ${COR.coral}`,
				borderRadius: 18,
				padding: "16px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 72,
				letterSpacing: 2,
				color: COR.coral,
				background: "rgba(255,255,255,0.88)",
				textAlign: "center",
				lineHeight: 1.15,
			}}
		>
			HOJE FORTE.
			<br />
			AMANHÃ, FRACO.
		</div>
	</Cena>
);

// 6. Cansada, ela foi atrás do motivo.
const CenaInvestiga: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<FundoCozinha parede="#CDE8D6" />
		<Svg>
			<Pessoa
				x={540}
				y={1200}
				s={1.15}
				tipo="mae"
				expr="pensativo"
				{...ESPOSA}
				bracoE={[-70, -260]}
				bracoD={[170, -360]}
				frente={<JarraPano x={0} y={0} s={0} />}
			/>
			{/* jarra sendo examinada */}
			<JarraPano x={750} y={1050} s={0.85} manchado />
			{/* lupa na mão direita */}
			<g transform="translate(700 860) rotate(18)">
				<circle cx={0} cy={0} r={46} fill="none" stroke={N} strokeWidth={10} />
				<circle cx={0} cy={0} r={46} fill="#CFE9EA" opacity={0.3} />
				<line x1={32} y1={32} x2={66} y2={66} stroke={N} strokeWidth={12} strokeLinecap="round" />
			</g>
		</Svg>
		<Etq x={70} y={440} texto="o motivo" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);

// 7. O problema era o pano reaproveitado para coar. Ele guardava resíduos do preparo anterior e mudava o sabor toda vez.
const CenaPanoSujo: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			{/* close-up do pano manchado, bem grande */}
			<JarraPano x={540} y={1150} s={2.1} manchado />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 110,
				top: 410,
				transform: "rotate(-6deg)",
				border: `14px solid ${COR.coral}`,
				borderRadius: 18,
				padding: "8px 32px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 100,
				letterSpacing: 3,
				color: COR.coral,
				background: "rgba(255,246,227,0.85)",
				whiteSpace: "nowrap",
			}}
		>
			O PROBLEMA
		</div>
	</Cena>
);

// 8. Pegou uma panela velha, fez furos no fundo e forrou com papel. (a virada: usada na capa)
export const CenaInvencao: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#B58C5A" />
			<rect x={0} y={1034} width={W} height={10} fill={N} />
			<rect x={260} y={960} width={620} height={50} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			{/* panela virada de cabeça para baixo, com furos já feitos no fundo */}
			<g transform="translate(540 940)">
				<path d="M -110 0 L -90 -90 L 90 -90 L 110 0 Z" fill="#8C8C9A" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				{[-55, -18, 18, 55].map((x, i) => (
					<circle key={i} cx={x} cy={-45} r={9} fill="#2E2E38" />
				))}
			</g>
			{/* folha de papel ao lado */}
			<rect x={730} y={880} width={150} height={115} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} />
			{/* martelo largado sobre a bancada, ao lado da panela */}
			<g transform="translate(300 985) rotate(-20)">
				<rect x={-6} y={-50} width={12} height={60} rx={5} fill="#8A5A3C" stroke={N} strokeWidth={3} />
				<rect x={-26} y={-66} width={52} height={24} rx={6} fill="#6A6A8E" stroke={N} strokeWidth={4} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={340} y={1190} s={1.05} tipo="mae" expr="pensativo" {...ESPOSA} bracoE={[-80, -260]} bracoD={[200, -250]} />
		</Svg>
		<Etq x={690} y={820} texto="papel" cor={COR.amarelo} rot={-3} fonte={52} />
	</Cena>
);

// 9. Deixou a água passar uma vez só, sem reaproveitar.
const CenaAguaPassa: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#8A5A3C" />
			<rect x={200} y={1230} width={680} height={50} fill="#6E4527" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			{/* panela furada com papel, pousada sobre a jarra, recebendo a água quente da chaleira */}
			<g transform="translate(540 1080)">
				<path d="M -120 0 L -98 -100 L 98 -100 L 120 0 Z" fill="#8C8C9A" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
				<path d="M -92 -92 L -72 -8 L 72 -8 L 92 -92 Z" fill="#FFF6E3" stroke={N} strokeWidth={5} />
			</g>
			{/* jarra recebendo embaixo, já com um pouco de líquido */}
			<g transform="translate(540 1230)">
				<path d="M -62 0 L -52 -140 L 52 -140 L 62 0 Z" fill="#CFE9EA" opacity={0.6} stroke={N} strokeWidth={5} strokeLinejoin="round" />
				<path d="M -50 0 L -42 -58 L 42 -58 L 50 0 Z" fill="#B88A5C" opacity={0.85} />
			</g>
			<Fumaca x={610} y={880} s={0.6} />
		</Svg>
		<Svg>
			{/* a mulher despeja a água quente de uma chaleira sobre a panela */}
			<Pessoa
				x={280}
				y={1300}
				s={1.05}
				tipo="mae"
				expr="pensativo"
				{...ESPOSA}
				bracoE={[-70, -260]}
				bracoD={[260, -230]}
				cabecaRot={6}
				frente={
					<g transform="translate(260 -230) rotate(-35)">
						<path d="M -50 10 Q -70 -40 -20 -56 L 40 -56 Q 70 -46 60 -10 Q 50 20 0 24 Q -30 24 -50 10 Z" fill="#6A6A8E" stroke={N} strokeWidth={5} strokeLinejoin="round" />
						<path d="M 40 -40 Q 80 -46 86 -20" fill="none" stroke={N} strokeWidth={6} strokeLinecap="round" />
					</g>
				}
			/>
		</Svg>
	</Cena>
);

// 10. Funcionou. O marido aprovou, e o mundo inteiro aprovou depois dele.
const CenaAprovado: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 14}).map((_, i) => {
				const a = (i / 14) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1000} ${760 + Math.sin(a) * 1000} L ${540 + Math.cos(a + 0.13) * 1000} ${760 + Math.sin(a + 0.13) * 1000} Z`} fill="#FFD9A0" opacity={0.5} />;
			})}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1200} s={1.15} tipo="pai" expr="feliz" {...MARIDO} bracoE={[-90, -420]} bracoD={[90, -420]} frente={<JarraPano x={0} y={-420} s={0.5} />} />
			{/* silhuetas pequenas ao fundo, "mundo inteiro" */}
			{[150, 260, 820, 930].map((x, i) => (
				<Pessoa key={i} x={x} y={1180} s={0.4} tipo={i % 2 ? "mae" : "pai"} expr="feliz" pele="#C78A5E" cabelo="#1C1C1C" roupa={["#6A6A8E", "#9AA3C7", "#6A6A8E", "#9AA3C7"][i]} detalhe="#fff" />
			))}
		</Svg>
		<Estrela x={110} y={500} s={1} />
		<Estrela x={930} y={460} s={1.1} />
	</Cena>
);

// 11. Era 1908.
const Cena1908: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={940} width={W} height={H - 940} fill="#C99A62" />
			<rect x={0} y={930} width={W} height={16} fill={N} />
		</Svg>
		<Svg>
			<g transform="rotate(-3 540 700)">
				<rect x={340} y={480} width={400} height={340} rx={14} fill="#fff" stroke={N} strokeWidth={SW + 2} />
				<rect x={340} y={480} width={400} height={82} rx={14} fill={COR.coral} stroke={N} strokeWidth={SW + 2} />
				<circle cx={420} cy={480} r={13} fill="#fff" stroke={N} strokeWidth={4} />
				<circle cx={660} cy={480} r={13} fill="#fff" stroke={N} strokeWidth={4} />
				<text x={540} y={760} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={168} fill={N}>
					1908
				</text>
			</g>
		</Svg>
	</Cena>
);

// 12. Na época, a empresa já estava entre as 40 maiores da Alemanha, presente em 17 países.
const CenaNaEpoca: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={560} w={780} topo="NA ÉPOCA" num="40 MAIORES" base="DA ALEMANHA, EM 17 PAÍSES" numFonte={110} baseFonte={38} />
		<Estrela x={110} y={500} s={1} />
		<Estrela x={930} y={470} s={1.1} />
	</Cena>
);

// 13. Hoje, são mais de 75.
const CenaHoje75: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Cartao x={150} y={700} w={780} topo="HOJE" num="+75" base="PAÍSES" numFonte={180} baseFonte={42} />
	</Cena>
);

const CenaCtaMelitta: React.FC = () => <CtaDireto tipo="cliente" camisaCor={MARIDO.roupa} peleCor={MARIDO.pele} cabeloCor={MARIDO.cabelo} />;

export const BASE_MELITTA_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Um marido chato mudou o mundo.", Cena: com({antes: "Um marido ", destaque: "chato mudou o mundo"}, CenaHookMelittaHook)},
	{n: 2, tempo: "2,3 s", titulo: "Toda cozinha", texto: "Ele não sabia, mas aquela implicância ia virar um produto usado em quase toda cozinha do planeta.", Cena: com({antes: "Um produto usado em quase ", destaque: "toda cozinha do planeta"}, CenaMundoCozinhas)},
	{n: 3, tempo: "7,3 s", titulo: "Cidade alemã", texto: "No início do século 20, numa cidade alemã, uma mulher repetia a mesma receita todos os dias.", Cena: com({antes: "Início do século 20, numa ", destaque: "cidade alemã"}, CenaCidadeAlema)},
	{n: 4, tempo: "12,4 s", titulo: "Resultado variável", texto: "Mesmos ingredientes, mesma quantidade, mas o resultado nunca saía igual.", Cena: com({antes: "O resultado nunca saía ", destaque: "igual"}, CenaResultadoVariavel)},
	{n: 5, tempo: "17 s", titulo: "Reclamação", texto: "Ainda assim, o marido reclamava todo santo dia. Hoje ficou forte. Amanhã, fraco.", Cena: com({antes: "O marido reclamava ", destaque: "todo santo dia"}, CenaReclamacao)},
	{n: 6, tempo: "22,7 s", titulo: "Investiga", texto: "Cansada, ela foi atrás do motivo.", Cena: com({antes: "Foi atrás do ", destaque: "motivo"}, CenaInvestiga)},
	{n: 7, tempo: "24,7 s", titulo: "O problema", texto: "O problema era o pano reaproveitado para coar. Ele guardava resíduos do preparo anterior e mudava o sabor toda vez.", Cena: com({antes: "O problema era o ", destaque: "pano reaproveitado"}, CenaPanoSujo)},
	{n: 8, tempo: "31,2 s", titulo: "A invenção", texto: "Pegou uma panela velha, fez furos no fundo e forrou com papel.", Cena: com({antes: "Fez furos no fundo e forrou com ", destaque: "papel"}, CenaInvencao)},
	{n: 9, tempo: "34,7 s", titulo: "A água passa", texto: "Deixou a água passar uma vez só, sem reaproveitar.", Cena: com({antes: "Deixou a água passar ", destaque: "uma vez só"}, CenaAguaPassa)},
	{n: 10, tempo: "37,6 s", titulo: "Aprovado", texto: "Funcionou. O marido aprovou, e o mundo inteiro aprovou depois dele.", Cena: com({antes: "O mundo inteiro ", destaque: "aprovou"}, CenaAprovado)},
	{n: 11, tempo: "41,6 s", titulo: "1908", texto: "Era 1908.", Cena: com({antes: "Era ", destaque: "1908"}, Cena1908)},
	{n: 12, tempo: "43,3 s", titulo: "Na época", texto: "Na época, a empresa já estava entre as 40 maiores da Alemanha, presente em 17 países.", Cena: com({antes: "Entre as ", destaque: "40 maiores da Alemanha"}, CenaNaEpoca)},
	{n: 13, tempo: "48,6 s", titulo: "Hoje", texto: "Hoje, são mais de 75.", Cena: com({antes: "Hoje, são mais de ", destaque: "75"}, CenaHoje75)},
	{n: 14, tempo: "50,6 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaMelitta},
	{n: 15, tempo: "53,1 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para o TikTok Parte 1): a certa + 2 marcas de café/filtro conhecidas no Brasil.
export const OPCOES_MELITTA: [string, string, string] = ["Mallory", "Walita", "Melitta"];
