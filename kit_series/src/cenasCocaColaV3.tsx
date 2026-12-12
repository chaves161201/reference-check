import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, FundoBiblioteca} from "./cenas";
import {CardAnonima, Cartao, CtaDireto, Etq, com, comCtaOpcoes} from "./cenasKit";
import {Cena, Nuvem, PELE, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {
	ASSISTENTE,
	CLIENTE_REP,
	CenaAssistenteVai,
	CenaFabricaVidro,
	CenaNinguemSabia,
	CenaPlantasNome,
	PlantaCerta,
	CenaPresidenteQuer,
	DESIGNER,
	PRESIDENTE,
} from "./cenasCocaColaV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 65 (Coca-Cola, a garrafa). VERSÃO 3 (12/12/2026): hook novo e menos adivinhável.
// Regras: (1) a narração abre direto na aposta (nada de "Duvido você adivinhar" falado; ele vai como etiqueta na
// tela); (2) a categoria (garrafa) só aparece perto do fim, então nenhuma cena antes da virada mostra a garrafa:
// embalagens genéricas, silhueta coberta, "?".

const N = COR.navy;
const SW = 6;

// Embalagem genérica (caixinha com círculo), sem forma de garrafa.
const Embalagem: React.FC<{x: number; y: number; s?: number; cor?: string}> = ({x, y, s = 1, cor = "#BFE6F2"}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-40} y={-150} width={80} height={150} rx={14} fill={cor} stroke={N} strokeWidth={SW} />
		<circle cx={0} cy={-80} r={20} fill="#fff" stroke={N} strokeWidth={4} />
	</g>
);

// 1. Um assistente voltou da biblioteca (a versão da capa não leva a etiqueta do hook)
const CenaVoltaBibliotecaBase: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#6B4A3A">
		<FundoBiblioteca />
		<Svg>
			<Pessoa
				x={540}
				y={1190}
				s={1.05}
				tipo="pai"
				expr="feliz"
				{...ASSISTENTE}
				bracoD={[170, -470]}
				bracoE={[-70, -240]}
				frente={
					<g transform="translate(170 -470) rotate(8)">
						<rect x={-80} y={-60} width={160} height={120} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} />
						<path d="M -50 -20 Q -20 -50 10 -20 T 60 -20 M -50 20 Q -20 -10 10 20 T 60 20" fill="none" stroke={N} strokeWidth={5} strokeLinecap="round" />
					</g>
				}
			/>
		</Svg>
		{hook && <Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaVoltaBiblioteca: React.FC = () => <CenaVoltaBibliotecaBase />;
export const CenaVoltaBibliotecaCapa: React.FC = () => <CenaVoltaBibliotecaBase hook={false} />;

// 2. com o desenho errado.
const CenaDesenhoErrado: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={190} y={470} width={700} height={640} rx={14} fill="#fff" stroke={N} strokeWidth={SW + 2} transform="rotate(-3 540 790)" />
			<path d="M 280 640 Q 380 560 480 650 T 680 650 T 820 640 M 280 800 Q 380 720 480 810 T 680 810 T 820 800 M 280 960 Q 380 880 480 970 T 680 970 T 820 960" fill="none" stroke="#8A8AA6" strokeWidth={9} strokeLinecap="round" />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 260,
				top: 700,
				transform: "rotate(-14deg)",
				border: `14px solid ${COR.coral}`,
				borderRadius: 16,
				padding: "4px 36px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 150,
				letterSpacing: 8,
				color: COR.coral,
				background: "rgba(255,246,227,0.92)",
			}}
		>
			ERRADO
		</div>
	</Cena>
);

// 3. Ninguém percebeu, e o erro virou um dos maiores ícones do design.
const CenaMisterio: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<path d="M 540 460 L 250 1180 L 830 1180 Z" fill="#FFF6C8" opacity={0.16} />
			<rect x={340} y={1040} width={400} height={140} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<rect x={280} y={1180} width={520} height={30} fill="#D9B986" stroke={N} strokeWidth={5} />
			{/* silhueta coberta por um pano */}
			<path d="M 380 1040 C 380 860 450 740 540 740 C 630 740 700 860 700 1040 Z" fill="#E4E7F7" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
			<text x={540} y={960} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={190} fill={COR.coral}>
				?
			</text>
			{Array.from({length: 14}).map((_, i) => (
				<circle key={i} cx={(i * 211) % W} cy={420 + ((i * 137) % 500)} r={3} fill="#fff" opacity={0.55} />
			))}
		</Svg>
		<Estrela x={880} y={560} s={64} />
		<Estrela x={190} y={640} s={48} />
		<Etq x={110} y={430} texto="um ícone do design" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 4. Em 1917, nos Estados Unidos, uma empresa enfrentava 153 concorrentes de nome e embalagem parecidos.
const CenaConcorrentesV3: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
			{[0, 1].map((r) =>
				Array.from({length: 6}).map((__, c) => <Embalagem key={`${r}-${c}`} x={120 + c * 168 + r * 40} y={1090 - r * 120} s={r ? 0.7 : 0.9} cor={r === 0 && c === 3 ? "#F4A6B8" : "#BFE6F2"} />),
			)}
		</Svg>
		<Etq x={60} y={430} texto="1917, EUA" cor={COR.amarelo} rot={-3} fonte={70} />
		<Cartao x={610} y={560} w={380} topo="CONCORRENTES" num="153" base="NOMES PARECIDOS" numFonte={130} baseFonte={34} />
	</Cena>
);

// 5. Era difícil, para o consumidor, saber qual era a verdadeira.
const CenaConsumidorV3: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
			{Array.from({length: 2}).map((_, r) =>
				Array.from({length: 5}).map((__, c) => <Embalagem key={`${r}-${c}`} x={170 + c * 170} y={1090 - r * 8} s={0.7} />),
			)}
		</Svg>
		<Svg>
			<Pessoa x={850} y={1190} s={0.86} tipo="mae" expr="triste" pele={PELE} cabelo="#4A2F1C" roupa="#F4A6B8" detalhe="#fff" tipoCabelo="ondas" bracoD={[-70, -350]} bracoE={[70, -260]} cabecaRot={-6} />
			<Nuvem cx={800} cy={560} rx={150} ry={95} />
			<text x={800} y={590} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
				?
			</text>
		</Svg>
		<Etq x={60} y={430} texto="qual é a verdadeira?" cor={COR.amarelo} rot={-3} fonte={50} />
	</Cena>
);

// 7. uma embalagem reconhecível até no escuro.
const CenaEscuroV3: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={860} cy={480} r={70} fill="#E8E4D0" opacity={0.9} />
			<circle cx={780} cy={460} r={60} fill="#171A2E" />
			{Array.from({length: 18}).map((_, i) => (
				<circle key={i} cx={(i * 131) % W} cy={(i * 277) % 900} r={3} fill="#fff" opacity={0.5} />
			))}
			<circle cx={540} cy={860} r={250} fill="#FFF6C8" opacity={0.14} />
			<circle cx={540} cy={860} r={170} fill="none" stroke={COR.amarelo} strokeWidth={10} strokeDasharray="22 16" />
			<text x={540} y={930} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={240} fill={COR.amarelo}>
				?
			</text>
			{/* mão tateando no escuro */}
			<path d="M 120 1180 Q 260 1090 380 1010 Q 410 990 430 1010 Q 440 1030 410 1050 Q 330 1110 260 1200 Z" fill="#E0B088" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
		</Svg>
		<Etq x={70} y={430} texto="até no escuro" cor={COR.amarelo} rot={-3} fonte={64} />
	</Cena>
);


// Sem o desenho do cacau em nenhuma cena (pedido de 12/12/2026): a fruta só é dita, nunca mostrada.
const Rabisco: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 110}) => (
	<path d={`M ${x - w / 2} ${y} Q ${x - w / 4} ${y - 30} ${x} ${y} T ${x + w / 2} ${y}`} fill="none" stroke={N} strokeWidth={5} strokeLinecap="round" />
);

// 12. Ele não entendia de botânica
const CenaBibliotecaConfusoV3: React.FC = () => (
	<Cena fundo="#6B4A3A">
		<FundoBiblioteca />
		<Svg>
			<Pessoa
				x={500}
				y={1190}
				s={1.0}
				tipo="pai"
				expr="surpreso"
				{...ASSISTENTE}
				bracoD={[160, -500]}
				bracoE={[-70, -240]}
				frente={
					<g transform="translate(160 -500) rotate(10)">
						<rect x={-70} y={-50} width={140} height={100} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} />
						<Rabisco x={0} y={-15} w={90} />
						<Rabisco x={0} y={20} w={90} />
					</g>
				}
			/>
			<Pontos de={[560, 700]} para={[680, 600]} />
			<Nuvem cx={800} cy={520} rx={160} ry={100} />
			<text x={800} y={540} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={80} fill={COR.coral}>
				?
			</text>
		</Svg>
		<Etq x={60} y={440} texto="botânica? nada." cor="#fff" rot={-3} fonte={46} />
	</Cena>
);

// 13. e trouxe a ilustração de um cacau. (o que ele trouxe fica escondido atrás de um "?")
const CenaTrouxeMisterioV3: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={120} y={560} width={400} height={480} rx={14} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<rect x={560} y={560} width={400} height={480} rx={14} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<text x={320} y={890} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={300} fill={COR.coral}>
				?
			</text>
		</Svg>
		<Svg>
			<PlantaCerta x={760} y={850} s={1.5} />
			<line x1={660} y1={600} x2={860} y2={1000} stroke={COR.coral} strokeWidth={16} strokeLinecap="round" />
			<line x1={860} y1={600} x2={660} y2={1000} stroke={COR.coral} strokeWidth={16} strokeLinecap="round" />
		</Svg>
		<Etq x={160} y={1070} texto="o que ele trouxe" cor={COR.amarelo} rot={-2} fonte={42} />
		<Etq x={600} y={1070} texto="o que era certo" cor="#fff" rot={2} fonte={42} />
	</Cena>
);

// 14. O designer usou aquele desenho mesmo assim, bojudo e cheio de gomos.
const CenaDesignerUsaV3: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={980} width={W} height={H - 980} fill="#B58C5A" />
			<rect x={0} y={972} width={W} height={10} fill={N} />
			<path d="M 200 1180 L 300 640 L 760 640 L 700 1180 Z" fill="#fff" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
			{/* guias de projeto: linhas de medida e arcos, sem desenhar a forma */}
			{[760, 840, 920, 1000, 1080].map((yy, i) => (
				<line key={i} x1={300 + (1180 - yy) * 0.1 - 70} y1={yy} x2={720 - (1180 - yy) * 0.1} y2={yy} stroke="#B9C4D6" strokeWidth={4} />
			))}
			<path d="M 380 1060 Q 490 700 600 1060" fill="none" stroke={COR.coral} strokeWidth={6} strokeDasharray="12 10" />
			<path d="M 420 1060 Q 490 800 560 1060" fill="none" stroke={COR.coral} strokeWidth={6} strokeDasharray="12 10" />
		</Svg>
		<Svg>
			<Pessoa x={860} y={1190} s={0.92} tipo="mae" expr="feliz" {...DESIGNER} tipoCabelo="coque" bracoE={[-340, -450]} bracoD={[90, -340]} />
		</Svg>
		<Etq x={60} y={430} texto="bojudo, com gomos" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 15. O cliente e os donos aprovaram.
const CenaAprovadoV3: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#B8A98C" />
			<rect x={0} y={994} width={W} height={10} fill={N} />
			<rect x={150} y={940} width={780} height={60} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={440} y={780} width={200} height={160} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} />
			<path d="M 480 860 L 520 900 L 600 810" fill="none" stroke={COR.turquesa} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
		<Svg>
			<Pessoa x={230} y={1190} s={0.8} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoE={[-70, -250]} bracoD={[200, -480]} />
			<Pessoa x={870} y={1190} s={0.8} tipo="pai" expr="feliz" {...CLIENTE_REP} bracoD={[70, -250]} bracoE={[-200, -480]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 300,
				top: 560,
				transform: "rotate(-10deg)",
				border: `12px solid ${COR.turquesa}`,
				borderRadius: 16,
				padding: "4px 30px",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 110,
				letterSpacing: 6,
				color: COR.turquesa,
				background: "rgba(255,246,227,0.9)",
			}}
		>
			APROVADO
		</div>
	</Cena>
);

// 16. Todos acharam a forma perfeita.
const CenaPerfeito: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1060} width={W} height={H - 1060} fill="#E8D2A8" />
			<rect x={0} y={1054} width={W} height={10} fill={N} />
			<circle cx={540} cy={650} r={150} fill={COR.amarelo} opacity={0.5} />
		</Svg>
		<Svg>
			<Pessoa x={190} y={1190} s={0.72} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoE={[-90, -420]} bracoD={[90, -420]} />
			<Pessoa x={540} y={1190} s={0.72} tipo="mae" expr="feliz" {...DESIGNER} tipoCabelo="coque" bracoE={[-90, -420]} bracoD={[90, -420]} />
			<Pessoa x={890} y={1190} s={0.72} tipo="pai" expr="feliz" {...CLIENTE_REP} bracoE={[-90, -420]} bracoD={[90, -420]} />
		</Svg>
		<Estrela x={540} y={650} s={190} />
		<Estrela x={160} y={560} s={64} />
		<Estrela x={920} y={540} s={64} />
		<Etq x={330} y={430} texto="PERFEITA" cor={COR.amarelo} rot={-3} fonte={70} />
	</Cena>
);

// 17. Ninguém notou o engano. (o papel esquecido no canto, sem o desenho)
const CenaNinguemNotouV3: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1000} width={W} height={H - 1000} fill="#B8A98C" />
			<rect x={0} y={994} width={W} height={10} fill={N} />
			<g transform="rotate(-6 150 820)" opacity={0.85}>
				<rect x={70} y={720} width={160} height={200} fill="#FFF6E3" stroke={N} strokeWidth={5} />
				<text x={150} y={850} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={120} fill={COR.coral}>
					?
				</text>
			</g>
			<circle cx={840} cy={820} r={90} fill={COR.amarelo} opacity={0.5} />
		</Svg>
		<Svg>
			<Pessoa x={560} y={1190} s={0.85} tipo="pai" expr="feliz" {...PRESIDENTE} oculos bracoD={[160, -420]} bracoE={[-160, -420]} espelhar={false} />
			<Pessoa x={820} y={1190} s={0.78} tipo="mae" expr="feliz" {...DESIGNER} tipoCabelo="coque" bracoD={[120, -400]} bracoE={[-80, -260]} />
		</Svg>
		<Etq x={70} y={760} texto="esquecido" cor="#fff" rot={-6} fonte={46} />
	</Cena>
);

// 18. Esse desenho se tornou um dos maiores ícones do design de todos os tempos. (nem a palavra nem a garrafa aparecem)
export const CenaIconeV3: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<path d="M 540 440 L 240 1180 L 840 1180 Z" fill="#fff" opacity={0.35} />
			<rect x={340} y={1040} width={400} height={140} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<rect x={280} y={1180} width={520} height={30} fill="#D9B986" stroke={N} strokeWidth={5} />
			{[260, 820].map((x, i) => (
				<g key={i}>
					<circle cx={x} cy={1120} r={14} fill="#D9B986" stroke={N} strokeWidth={4} />
					<path d={i === 0 ? "M 260 1120 Q 540 1200 820 1120" : ""} fill="none" stroke={COR.coral} strokeWidth={6} />
				</g>
			))}
		</Svg>
		<Estrela x={540} y={860} s={230} />
		<Cartao x={60} y={430} w={400} topo="ÍCONE" num="DO DESIGN" base="DE TODOS OS TEMPOS" numFonte={64} baseFonte={30} />
		<Estrela x={900} y={480} s={70} />
		<Estrela x={920} y={720} s={50} />
	</Cena>
);

const CenaCtaV3: React.FC = () => null;
const CenaCtaDiretoV3: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_COCACOLA_V3: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Um assistente voltou da biblioteca", Cena: com({antes: "Um ", destaque: "assistente"}, CenaVoltaBiblioteca)},
	{n: 2, tempo: "2,1 s", titulo: "Desenho errado", texto: "com o desenho errado.", Cena: com({antes: "Com o desenho ", destaque: "errado"}, CenaDesenhoErrado)},
	{n: 3, tempo: "3,3 s", titulo: "Ninguém percebeu", texto: "Ninguém percebeu, e o erro virou um dos maiores ícones do design.", Cena: com({antes: "O erro virou um ", destaque: "ícone do design"}, CenaMisterio)},
	{n: 4, tempo: "7,1 s", titulo: "153 concorrentes", texto: "Em 1917, nos Estados Unidos, uma empresa enfrentava 153 concorrentes de nome e embalagem parecidos.", Cena: com({antes: "Enfrentava ", destaque: "153 concorrentes"}, CenaConcorrentesV3)},
	{n: 5, tempo: "13,8 s", titulo: "Qual é a verdadeira", texto: "Era difícil, para o consumidor, saber qual era a verdadeira.", Cena: com({antes: "Qual era a ", destaque: "verdadeira"}, CenaConsumidorV3)},
	{n: 6, tempo: "16,9 s", titulo: "O presidente exige", texto: "O presidente exigiu algo impossível de confundir:", Cena: com({antes: "Exigiu algo ", destaque: "impossível de confundir"}, CenaPresidenteQuer)},
	{n: 7, tempo: "19,6 s", titulo: "No escuro", texto: "uma embalagem reconhecível até no escuro.", Cena: com({antes: "Reconhecível até no ", destaque: "escuro"}, CenaEscuroV3)},
	{n: 8, tempo: "22 s", titulo: "Fábrica de Indiana", texto: "Encomendou o projeto a uma fábrica de Indiana.", Cena: com({antes: "Uma fábrica de ", destaque: "Indiana"}, CenaFabricaVidro)},
	{n: 9, tempo: "24,5 s", titulo: "As plantas do nome", texto: "A fábrica decidiu se inspirar nas plantas que davam nome ao produto.", Cena: com({antes: "Nas ", destaque: "plantas que davam nome ao produto"}, CenaPlantasNome)},
	{n: 10, tempo: "28 s", titulo: "Ninguém sabia", texto: "Só que ninguém sabia como essas plantas eram.", Cena: com({antes: "Ninguém ", destaque: "sabia"}, CenaNinguemSabia)},
	{n: 11, tempo: "30,3 s", titulo: "Mandam o assistente", texto: "Mandaram um assistente pesquisar na biblioteca da cidade.", Cena: com({antes: "Pesquisar na ", destaque: "biblioteca"}, CenaAssistenteVai)},
	{n: 12, tempo: "33 s", titulo: "Não entendia", texto: "Ele não entendia de botânica", Cena: com({antes: "Não entendia de ", destaque: "botânica"}, CenaBibliotecaConfusoV3)},
	{n: 13, tempo: "34,9 s", titulo: "Trouxe um cacau", texto: "e trouxe a ilustração de um cacau.", Cena: com({antes: "Trouxe um ", destaque: "cacau"}, CenaTrouxeMisterioV3)},
	{n: 14, tempo: "36,7 s", titulo: "Designer usa mesmo assim", texto: "O designer usou aquele desenho mesmo assim, bojudo e cheio de gomos.", Cena: com({antes: "Bojudo e cheio de ", destaque: "gomos"}, CenaDesignerUsaV3)},
	{n: 15, tempo: "40,3 s", titulo: "Aprovado", texto: "O cliente e os donos aprovaram.", Cena: com({antes: "Aprovaram ", destaque: "sem perceber"}, CenaAprovadoV3)},
	{n: 16, tempo: "42,6 s", titulo: "Forma perfeita", texto: "Todos acharam a forma perfeita.", Cena: com({antes: "A forma era ", destaque: "perfeita"}, CenaPerfeito)},
	{n: 17, tempo: "44 s", titulo: "Ninguém notou", texto: "Ninguém notou o engano.", Cena: com({antes: "Ninguém notou o ", destaque: "engano"}, CenaNinguemNotouV3)},
	{n: 18, tempo: "45,3 s", titulo: "A garrafa", texto: "Esse desenho se tornou um dos maiores ícones do design de todos os tempos.", Cena: com({antes: "Um dos maiores ", destaque: "ícones do design"}, CenaIconeV3)},
	{n: 19, tempo: "49,3 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaV3},
	{n: 20, tempo: "52,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (regra de 12/12/2026): mesmo setor e mesmo porte, e a certa NÃO é a mais óbvia do trio.
// Correta em B (a mais recente foi C, Starbucks A, Coca-Cola C anterior). Registro em REVISAO.md.
export const OPCOES_COCACOLA_V3: [string, string, string] = ["Pepsi", "Coca-Cola", "Dr Pepper"];
export const QUADROS_COCACOLA_V3: Quadro[] = comCtaOpcoes(BASE_COCACOLA_V3, OPCOES_COCACOLA_V3, "direct");

// Instagram (pedido de 12/12/2026): SEM as 3 opções, volta ao modelo anterior (CTA "Comenta que eu te conto a resposta no direct.").
export const QUADROS_COCACOLA_V3_IG: Quadro[] = BASE_COCACOLA_V3.map((q) => (q.titulo === "CTA" ? {...q, Cena: CenaCtaDiretoV3} : q));
