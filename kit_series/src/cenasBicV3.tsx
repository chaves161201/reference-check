import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Nuvem, Svg, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 84 (László Biró / Marcel Bich / Bic). VERSÃO 3 (14/12/2026, Instagram, modelo novo de
// 12/12/2026): hook direto na aposta (o "Duvido você adivinhar" é só etiqueta na tela), categoria escondida
// (nunca a palavra "caneta", "tinteiro" ou "escrever" na narração/tela), sem as 3 opções. A cena de CTA é a
// "Comenta aí!" direta. A Parte 1 do TikTok reaproveita este mesmo roteiro (ver cenasKit.comCtaOpcoes).

const N = COR.navy;
const SW = 6;

export const BIRO = {pele: "#F2C6A0", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"};
export const IRMAO = {pele: "#E0B088", cabelo: "#4A2F1C", roupa: "#6E8F6E", detalhe: "#fff"};
export const AMIGO = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#8A5A3C", detalhe: "#fff"};
export const FRANCES = {pele: "#F2C6A0", cabelo: "#2B1B17", roupa: "#14142B", detalhe: COR.amarelo};

// Caixa embrulhada genérica (o "objeto" que ele inventou), sem forma de produto nenhum.
const Embrulho: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-70} y={-54} width={140} height={100} rx={8} fill="#D9B27A" stroke={N} strokeWidth={6} />
		<rect x={-70} y={-54} width={140} height={100} rx={8} fill="none" stroke={COR.amarelo} strokeWidth={10} strokeDasharray="2 18" />
		<rect x={-12} y={-54} width={24} height={100} fill={COR.coral} />
	</g>
);

// Barco simples cruzando o mar (sem bandeira de país nenhum), para a fuga para a Argentina.
const Barco: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -140 20 L 140 20 L 95 80 L -95 80 Z" fill="#D9B27A" stroke={N} strokeWidth={7} strokeLinejoin="round" />
		<rect x={-30} y={-70} width={60} height={95} fill="#E8E4D0" stroke={N} strokeWidth={6} />
		<rect x={-6} y={-130} width={12} height={130} fill={N} />
		<path d="M 6 -126 L 70 -96 L 6 -70 Z" fill="#fff" stroke={N} strokeWidth={5} strokeLinejoin="round" />
	</g>
);

// 1. Ele inventou um objeto. (hook)
const CenaObjetoHook: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<path d="M 540 260 L 260 820 L 820 820 Z" fill="#242A45" opacity={0.75} />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="feliz" {...BIRO} bracoD={[120, -620]} bracoE={[-120, -620]} />
			<Embrulho x={540} y={560} s={1.3} />
		</Svg>
		{hook && <Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaObjetoHookOn: React.FC = () => <CenaObjetoHook hook />;

// 2. Outro ficou com o crédito.
const CenaCredito: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<ellipse cx={760} cy={760} rx={340} ry={420} fill="#2E3558" opacity={0.9} />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
		</Svg>
		<Svg>
			{/* figura apagada, de costas, saindo de cena */}
			<Pessoa x={220} y={1190} s={0.9} tipo="pai" expr="triste" pele="#5A6080" cabelo="#2A2E45" roupa="#3A4060" detalhe="#3A4060" bracoD={[40, -260]} bracoE={[-40, -260]} espelhar />
			{/* figura em destaque, iluminada */}
			<Pessoa x={760} y={1190} s={1.15} tipo="pai" expr="feliz" {...FRANCES} bracoD={[140, -650]} bracoE={[-100, -400]} />
		</Svg>
		<Estrela x={930} y={520} s={1.1} />
	</Cena>
);

// 3. Em 1937, em Budapeste, um revisor de jornal vivia irritado.
const CenaRevisor1937: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			{/* janela com telhados europeus genéricos */}
			<rect x={640} y={340} width={320} height={300} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={8} />
			<path d="M 680 420 L 760 340 L 840 420 Z" fill="#8C5A3C" stroke={N} strokeWidth={5} strokeLinejoin="round" />
			<path d="M 820 440 L 880 380 L 940 440 Z" fill="#6E4527" stroke={N} strokeWidth={5} strokeLinejoin="round" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#B8A98C" />
			<rect x={120} y={760} width={420} height={280} fill="#8A5A3C" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={1.0} tipo="pai" expr="bravo" {...BIRO} oculos sentada bracoD={[90, -200]} bracoE={[-30, -180]} />
			{[0, 1, 2].map((i) => (
				<rect key={i} x={150 + i * 80} y={830 - i * 10} width={60} height={80} fill="#FFF6E3" stroke={N} strokeWidth={4} />
			))}
		</Svg>
		<Etq x={70} y={500} texto="1937" cor={COR.amarelo} rot={-4} fonte={60} />
	</Cena>
);

// 4. O que ele usava no trabalho vazava sem parar e pedia recarga toda hora.
const CenaVazava: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={300} y={900} width={480} height={200} fill="#FFF6E3" stroke={N} strokeWidth={5} />
			{[0, 1].map((i) => (
				<ellipse key={i} cx={420 + i * 220} cy={990} rx={30} ry={18} fill="#3B6EA5" opacity={0.75} />
			))}
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1190}
				s={1.05}
				tipo="pai"
				expr="bravo"
				{...BIRO}
				oculos
				bracoE={[-130, -480]}
				bracoD={[60, -320]}
				frente={
					<g transform="translate(-130 -480)">
						{/* objeto genérico pingando na mão, nunca com forma de produto específico */}
						<ellipse cx={0} cy={0} rx={50} ry={86} fill="#2E3558" stroke={N} strokeWidth={6} />
						{[0, 1, 2].map((i) => (
							<ellipse key={i} cx={-10 + i * 20} cy={110 + i * 60} rx={11} ry={16} fill="#3B6EA5" />
						))}
					</g>
				}
			/>
		</Svg>
	</Cena>
);

// 5. Uma tarde, parou diante de uma rotativa, vendo-a girar e espalhar tinta pelo papel.
const CenaRotativa: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#6E6E84" />
			{/* rotativa: cilindro grande com engrenagens e rolo de papel */}
			<circle cx={620} cy={820} r={190} fill="#8C97B8" stroke={N} strokeWidth={SW + 2} />
			<circle cx={620} cy={820} r={100} fill="#6E7A9C" stroke={N} strokeWidth={6} />
			<circle cx={300} cy={940} r={70} fill="#B8B8CC" stroke={N} strokeWidth={6} />
			<rect x={300} y={940} width={420} height={18} fill="#fff" opacity={0.85} />
			<rect x={300} y={1000} width={420} height={18} fill="#fff" opacity={0.7} />
			{Array.from({length: 10}).map((_, i) => (
				<circle key={i} cx={620 + Math.cos((i / 10) * 2 * Math.PI) * 150} cy={820 + Math.sin((i / 10) * 2 * Math.PI) * 150} r={10} fill="#3B6EA5" />
			))}
		</Svg>
		<Svg>
			<Pessoa x={880} y={1190} s={0.95} tipo="pai" expr="surpreso" {...BIRO} oculos bracoD={[-60, -300]} bracoE={[60, -260]} />
		</Svg>
	</Cena>
);

// 6. Ali veio a virada: e se uma pequena esfera de aço, na ponta de um tubo, fizesse o mesmo?
export const CenaViradaEsfera: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pontos de={[620, 820]} para={[560, 640]} />
			<Nuvem cx={420} cy={540} rx={300} ry={160} />
		</Svg>
		{/* esboço técnico dentro do balão: esfera na ponta de um tubo */}
		<Svg>
			<rect x={260} y={520} width={220} height={34} rx={16} fill="none" stroke={N} strokeWidth={8} />
			<circle cx={480} cy={537} r={26} fill="#C9C9D6" stroke={N} strokeWidth={6} />
			<path d="M 500 537 Q 540 500 560 537 Q 540 574 500 537" fill="none" stroke={N} strokeWidth={5} strokeDasharray="4 8" />
		</Svg>
		<Svg>
			<Pessoa x={820} y={1190} s={1.05} tipo="pai" expr="surpreso" {...BIRO} oculos bracoE={[-110, -420]} bracoD={[70, -260]} />
		</Svg>
	</Cena>
);

// 7. Com a ajuda do irmão e de um amigo, construiu o protótipo às escondidas, e funcionou.
const CenaProtótipo: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={540} cy={760} r={260} fill="#2E3558" opacity={0.85} />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#2A2F45" />
			<rect x={360} y={960} width={360} height={120} fill="#5A3A24" stroke={COR.amarelo} strokeWidth={5} />
			{/* pano cobrindo o protótipo */}
			<path d="M 460 960 Q 540 900 620 960 Z" fill="#9AA3C7" stroke="#fff" strokeWidth={4} />
		</Svg>
		<Svg>
			<Pessoa x={340} y={1190} s={0.9} tipo="pai" expr="feliz" {...BIRO} oculos bracoD={[90, -260]} bracoE={[-30, -230]} />
			<Pessoa x={540} y={1190} s={0.9} tipo="pai" expr="surpreso" {...IRMAO} bracoE={[-80, -260]} bracoD={[40, -230]} />
			<Pessoa x={740} y={1190} s={0.9} tipo="pai" expr="feliz" {...AMIGO} bracoE={[-70, -260]} bracoD={[80, -260]} />
		</Svg>
		<Estrela x={820} y={560} s={1.1} />
	</Cena>
);

// 8. Mas a guerra avançava sobre a Europa, e ele era perseguido.
const CenaGuerra: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			{/* sombra avançando, sem imagem gráfica de violência */}
			<path d="M 1080 0 L 1080 900 L 500 900 Q 700 450 1080 0 Z" fill="#140000" opacity={0.75} />
			{Array.from({length: 4}).map((_, i) => (
				<path key={i} d={`M ${760 + i * 70} 0 L ${900 + i * 70} 600`} stroke="#E8553D" strokeWidth={10} opacity={0.5} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#1C2038" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={1.0} tipo="pai" expr="triste" {...BIRO} oculos bracoE={[-60, -250]} bracoD={[90, -230]} frente={<rect x={70} y={-180} width={70} height={60} fill="#6E4527" stroke="#fff" strokeWidth={4} />} />
		</Svg>
	</Cena>
);

// 9. Fugiu para a Argentina, sozinho, e lá registrou a patente.
const CenaArgentina: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1150} width={W} height={H - 1150} fill="#3B7FA6" />
			<rect x={0} y={1144} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Barco x={360} y={1150} s={1.3} />
		</Svg>
		<Cartao x={620} y={780} w={360} topo="REGISTRO" num="PATENTE" base="EM OUTRO PAÍS" numFonte={78} baseFonte={34} />
	</Cena>
);

// 10. Anos depois, vendeu os direitos por 2 milhões de dólares a um francês.
const CenaVendeuFrances: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1190} s={0.95} tipo="pai" expr="neutro" {...BIRO} oculos bracoD={[160, -380]} bracoE={[-60, -260]} />
			<Pessoa x={720} y={1190} s={1.0} tipo="pai" expr="feliz" {...FRANCES} chapeu="#2B2B44" bracoE={[-160, -380]} bracoD={[60, -260]} />
			<rect x={470} y={700} width={140} height={90} fill="#fff" stroke={N} strokeWidth={5} />
		</Svg>
		<Cartao x={150} y={390} w={780} topo="VENDEU POR" num="US$ 2 MI" base="A UM FRANCÊS" numFonte={118} baseFonte={38} />
	</Cena>
);

// 11. O comprador lançou o produto com o próprio sobrenome, só tirando uma letra.
const CenaSobrenome: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1190} s={1.05} tipo="pai" expr="feliz" {...FRANCES} chapeu="#2B2B44" bracoD={[180, -650]} bracoE={[-40, -400]} />
		</Svg>
		{/* placa com o nome tarjado (nunca a marca de verdade em tela) */}
		<div style={{position: "absolute", left: 540, top: 600, width: 420, height: 130, background: "#fff", border: `8px solid ${N}`, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 14}}>
			{[0, 1, 2].map((i) => (
				<div key={i} style={{width: 70, height: 60, background: N, borderRadius: 6}} />
			))}
			<div style={{width: 70, height: 60, background: COR.coral, borderRadius: 6, opacity: 0.5, transform: "rotate(18deg) translateY(30px)"}} />
		</div>
		<div style={{position: "absolute", left: 860, top: 780, width: 60, height: 54, background: COR.coral, borderRadius: 6, transform: "rotate(22deg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE, fontWeight: 700, color: "#fff", fontSize: 38}}>
			H
		</div>
	</Cena>
);

// 12. Hoje, a marca já vendeu mais de 100 bilhões de unidades e é a mais usada do mundo.
const CenaHojeBilhoes: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={760} r={340} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
			<path d="M 200 760 L 880 760 M 540 420 L 540 1100" stroke="#fff" strokeWidth={4} opacity={0.5} />
		</Svg>
		<Cartao x={150} y={470} w={780} topo="MAIS DE" num="100 BI" base="UNIDADES VENDIDAS NO MUNDO" numFonte={150} baseFonte={36} />
		<Estrela x={130} y={900} s={1} />
		<Estrela x={900} y={420} s={0.9} />
		<Estrela x={880} y={980} s={1.1} />
	</Cena>
);

// ---- Versão Instagram 14/12/2026 (ajuste do usuário): a narração fala "caneta" (ficou esquisito esconder a
// categoria, e há muitas marcas, inclusive europeias) e termina com o VALOR DE MERCADO, não com as unidades
// vendidas (100 bilhões de unidades dava para confundir com outras marcas). A caneta é genérica (corpo escuro,
// clipe amarelo), nunca com o desenho de uma marca. O TikTok segue com o BASE_BIC_V3.
const Caneta: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-130} y={-16} width={210} height={32} rx={8} fill="#2E3558" stroke={N} strokeWidth={6} />
		<rect x={-130} y={-16} width={70} height={32} rx={8} fill={COR.coral} stroke={N} strokeWidth={6} />
		<rect x={-110} y={-26} width={90} height={10} rx={4} fill={COR.amarelo} stroke={N} strokeWidth={4} />
		<path d="M 80 -16 L 126 -4 L 126 4 L 80 16 Z" fill="#C9CCE0" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<circle cx={128} cy={0} r={5} fill={N} />
	</g>
);

// 1. Ele inventou uma caneta. (hook)
const CenaCanetaHook: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<path d="M 540 260 L 260 820 L 820 820 Z" fill="#242A45" opacity={0.75} />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="feliz" {...BIRO} bracoD={[120, -620]} bracoE={[-120, -620]} />
			<Caneta x={540} y={560} s={1.7} rot={-28} />
		</Svg>
		<Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />
	</Cena>
);

// 4. A caneta que ele usava no trabalho vazava sem parar e pedia recarga toda hora.
const CenaCanetaVazava: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={300} y={900} width={480} height={200} fill="#FFF6E3" stroke={N} strokeWidth={5} />
			{[0, 1].map((i) => (
				<ellipse key={i} cx={420 + i * 220} cy={990} rx={30} ry={18} fill="#3B6EA5" opacity={0.75} />
			))}
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1190}
				s={1.05}
				tipo="pai"
				expr="bravo"
				{...BIRO}
				oculos
				bracoE={[-130, -480]}
				bracoD={[60, -320]}
				frente={
					<g transform="translate(-130 -480)">
						<Caneta x={0} y={-10} s={1.1} rot={90} />
						{[0, 1, 2].map((i) => (
							<ellipse key={i} cx={-8 + i * 16} cy={170 + i * 60} rx={11} ry={16} fill="#3B6EA5" />
						))}
					</g>
				}
			/>
		</Svg>
	</Cena>
);

// 12. Hoje, a empresa vale cerca de dois bilhões e meio de euros em bolsa.
const CenaHojeValor: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={760} r={340} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
			<path d="M 200 760 L 880 760 M 540 420 L 540 1100" stroke="#fff" strokeWidth={4} opacity={0.5} />
		</Svg>
		<Cartao x={150} y={470} w={780} topo="HOJE VALE CERCA DE" num="€ 2,5 BI" base="VALOR DE MERCADO EM BOLSA" numFonte={150} baseFonte={36} />
		<Estrela x={130} y={900} s={1} />
		<Estrela x={900} y={420} s={0.9} />
		<Estrela x={880} y={980} s={1.1} />
	</Cena>
);

const CenaCtaDiretoBic: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_BIC_V3: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Ele inventou um objeto.", Cena: com({antes: "Ele inventou um ", destaque: "objeto"}, CenaObjetoHookOn)},
	{n: 2, tempo: "1,9 s", titulo: "Crédito", texto: "Outro ficou com o crédito.", Cena: com({antes: "Outro ficou com o ", destaque: "crédito"}, CenaCredito)},
	{n: 3, tempo: "3,4 s", titulo: "1937", texto: "Em 1937, em Budapeste, um revisor de jornal vivia irritado.", Cena: com({antes: "Em ", destaque: "1937"}, CenaRevisor1937)},
	{n: 4, tempo: "7,2 s", titulo: "Vazava", texto: "O que ele usava no trabalho vazava sem parar e pedia recarga toda hora.", Cena: com({antes: "O que ele usava no trabalho ", destaque: "vazava sem parar"}, CenaVazava)},
	{n: 5, tempo: "12 s", titulo: "A rotativa", texto: "Uma tarde, parou diante de uma rotativa, vendo-a girar e espalhar tinta pelo papel.", Cena: com({antes: "Parou diante de uma ", destaque: "rotativa"}, CenaRotativa)},
	{n: 6, tempo: "17,5 s", titulo: "A virada", texto: "Ali veio a virada: e se uma pequena esfera de aço, na ponta de um tubo, fizesse o mesmo?", Cena: com({antes: "Ali veio a ", destaque: "virada"}, CenaViradaEsfera)},
	{n: 7, tempo: "24,7 s", titulo: "Protótipo", texto: "Com a ajuda do irmão e de um amigo, construiu o protótipo às escondidas, e funcionou.", Cena: com({antes: "Construiu o ", destaque: "protótipo"}, CenaProtótipo)},
	{n: 8, tempo: "30,8 s", titulo: "Perseguido", texto: "Mas a guerra avançava sobre a Europa, e ele era perseguido.", Cena: com({antes: "Ele era ", destaque: "perseguido"}, CenaGuerra)},
	{n: 9, tempo: "35,3 s", titulo: "Argentina", texto: "Fugiu para a Argentina, sozinho, e lá registrou a patente.", Cena: com({antes: "Fugiu para a ", destaque: "Argentina"}, CenaArgentina)},
	{n: 10, tempo: "39,2 s", titulo: "2 milhões", texto: "Anos depois, vendeu os direitos por 2 milhões de dólares a um francês.", Cena: com({antes: "Vendeu os direitos por ", destaque: "2 milhões de dólares"}, CenaVendeuFrances)},
	{n: 11, tempo: "43,9 s", titulo: "Sobrenome", texto: "O comprador lançou o produto com o próprio sobrenome, só tirando uma letra.", Cena: com({antes: "Com o próprio ", destaque: "sobrenome"}, CenaSobrenome)},
	{n: 12, tempo: "48,6 s", titulo: "100 bilhões", texto: "Hoje, a marca já vendeu mais de 100 bilhões de unidades e é a mais usada do mundo.", Cena: com({antes: "Já vendeu mais de ", destaque: "100 bilhões"}, CenaHojeBilhoes)},
	{n: 13, tempo: "53,2 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoBic},
	{n: 14, tempo: "55,8 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

export const OPCOES_BIC_V3: [string, string, string] = ["Pilot", "Bic", "Faber-Castell"];

// Base do Instagram (14/12/2026): cenas 1, 4, 11 e 12 trocadas (fala "caneta" e termina no valor de mercado).
export const BASE_BIC_IG: Quadro[] = BASE_BIC_V3.map((q) => {
	if (q.n === 1) return {...q, texto: "Ele inventou uma caneta.", Cena: com({antes: "Ele inventou uma ", destaque: "caneta"}, CenaCanetaHook)};
	if (q.n === 4) return {...q, texto: "A caneta que ele usava no trabalho vazava sem parar e pedia recarga toda hora.", Cena: com({antes: "A caneta que ele usava no trabalho ", destaque: "vazava sem parar"}, CenaCanetaVazava)};
	if (q.n === 11) return {...q, texto: "O comprador lançou a caneta com o próprio sobrenome, só tirando uma letra."};
	if (q.n === 12) return {...q, titulo: "Valor de mercado", texto: "Hoje, a empresa vale cerca de dois bilhões e meio de euros em bolsa.", Cena: com({antes: "Hoje, a empresa vale cerca de ", destaque: "2,5 bilhões de euros"}, CenaHojeValor)};
	return q;
});
