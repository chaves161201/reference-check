import React from "react";
import {COR, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Nuvem, Pontos, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 129 (Walt Disney / Mickey Mouse), modelo novo do Instagram (12/12/2026): hook direto na
// aposta (etiqueta só na tela), categoria escondida (nunca "animação", "desenho animado", "estúdio", "animador",
// "cinema", "Hollywood"), nada identificável na tela (nome do criador, da distribuidora, das cidades e do
// personagem ficam reservados para a Parte 2), sem as 3 opções no Instagram. A Parte 1 do TikTok reaproveita
// estas MESMAS cenas e troca só o final (comCtaOpcoes em cenasKit.tsx).

const N = COR.navy;
const SW = 6;

export const CRIADOR = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff", tc: "homem" as const};
export const EXECUTIVO_D = {pele: "#F2C6A0", cabelo: "#5A3A22", roupa: "#2F3E55", detalhe: COR.amarelo};
export const EXANIMADOR = {pele: "#C98F63", cabelo: "#2B1B17", roupa: COR.turquesa, detalhe: "#fff", tc: "curto" as const};

// Mesa de desenho simples, com prancheta e lápis. Sem nenhuma marca.
export const MesaDesenho: React.FC<{x: number; y: number; s?: number; papel?: React.ReactNode}> = ({x, y, s = 1, papel}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-170} y={20} width={340} height={20} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		<rect x={-150} y={40} width={26} height={90} fill="#6E4527" stroke={N} strokeWidth={5} />
		<rect x={124} y={40} width={26} height={90} fill="#6E4527" stroke={N} strokeWidth={5} />
		<g transform="rotate(-8)">
			<rect x={-150} y={-70} width={300} height={90} rx={8} fill="#D9C7A5" stroke={N} strokeWidth={SW} />
			{papel}
		</g>
	</g>
);

// Silhueta redonda e simpática de um bicho genérico (orelhas arredondadas), nunca com nome nem roupa icônica.
export const SilhuetaBicho: React.FC<{x: number; y: number; s?: number; cor?: string; feliz?: boolean}> = ({x, y, s = 1, cor = N, feliz = false}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<circle cx={-34} cy={-66} r={22} fill={cor} />
		<circle cx={34} cy={-66} r={22} fill={cor} />
		<circle cx={0} cy={0} r={56} fill={cor} />
		{feliz ? (
			<>
				<circle cx={-16} cy={-6} r={6} fill="#fff" />
				<circle cx={16} cy={-6} r={6} fill="#fff" />
				<path d="M -14 16 Q 0 28 14 16" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
			</>
		) : (
			<>
				<circle cx={-16} cy={-6} r={5} fill="#fff" />
				<circle cx={16} cy={-6} r={5} fill="#fff" />
			</>
		)}
	</g>
);

// Rabisco de um coelho simples numa folha (sem nome, só o traço).
export const RabiscoCoelho: React.FC<{x?: number; y?: number; s?: number}> = ({x = 0, y = 0, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={-14} cy={-50} rx={10} ry={34} fill="#fff" stroke={N} strokeWidth={4} />
		<ellipse cx={14} cy={-50} rx={10} ry={34} fill="#fff" stroke={N} strokeWidth={4} />
		<circle cx={0} cy={0} r={38} fill="#fff" stroke={N} strokeWidth={4} />
		<circle cx={-12} cy={-4} r={4} fill={N} />
		<circle cx={12} cy={-4} r={4} fill={N} />
	</g>
);

// ---------- cenas ----------

// 1. O personagem mais famoso do mundo nasceu do ódio, não de inspiração.
export const CenaOdioV2: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E8553D">
		<Svg>
			<rect width={W} height={H} fill="#E8553D" />
			{Array.from({length: 10}).map((_, i) => (
				<path key={i} d={`M ${i * 110} 0 L ${i * 110 + 60} 0 L ${i * 110 - 40} ${H} L ${i * 110 - 100} ${H} Z`} fill="#D9452F" opacity={0.5} />
			))}
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#C9432E" />
		</Svg>
		<Svg>
			<MesaDesenho x={790} y={1520} s={1.0} papel={<g transform="translate(0,-14)"><path d="M -90 -10 L 90 -10 M -70 10 L 70 10" stroke={COR.coral} strokeWidth={8} /></g>} />
			<Pessoa x={330} y={1560} s={1.1} tipo="pai" expr="bravo" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-70, -260]} bracoD={[220, -340]} />
		</Svg>
		{hook && <Etq x={70} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={38} />}
	</Cena>
);
const CenaOdioHook: React.FC = () => <CenaOdioV2 hook />;

// 2. Em 1928, um criador de 26 anos trabalhava sozinho numa garagem modesta.
export const CenaGaragem: React.FC = () => (
	<Cena fundo="#D9C7A5">
		<Svg>
			<rect width={W} height={H} fill="#D9C7A5" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B9824F" />
			<rect x={60} y={560} width={960} height={640} fill="#C99A62" stroke={N} strokeWidth={SW + 2} />
			<path d="M 20 580 L 540 320 L 1060 580 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={300} y={760} width={480} height={420} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			{Array.from({length: 4}).map((_, i) => (
				<rect key={i} x={300 + i * 120} y={760} width={6} height={420} fill="#6E4527" />
			))}
			<circle cx={200} cy={700} r={16} fill={COR.amarelo} />
		</Svg>
		<Svg>
			<MesaDesenho x={790} y={1540} s={1.0} papel={<RabiscoCoelho s={0.9} />} />
			<Pessoa x={330} y={1560} s={1.0} tipo="pai" expr="pensativo" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-70, -260]} bracoD={[200, -340]} />
		</Svg>
		<Etq x={60} y={440} texto="1928, sozinho" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 3. Tinha um personagem de sucesso, um coelho.
const CenaCoelhoSucesso: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#7FBEE0" />
		</Svg>
		<Cartao x={150} y={470} w={780} topo="SUCESSO" num="" base="" numFonte={1} baseFonte={1} />
		<Svg>
			<rect x={330} y={560} width={420} height={330} rx={16} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<RabiscoCoelho x={540} y={760} s={1.8} />
		</Svg>
		<Svg>
			{[180, 880].map((x, i) => (
				<Pessoa key={i} x={x} y={1190} s={0.62} tipo="pai" expr="feliz" pele={CRIADOR.pele} cabelo="#2B1B17" roupa={i ? COR.turquesa : "#9C7CD1"} detalhe="#fff" bracoD={[100, -300]} bracoE={[-84, -240]} />
			))}
		</Svg>
	</Cena>
);

// 4. Mas na hora de renovar o contrato, descobriu que tinha assinado cedendo todos os direitos.
const CenaContrato: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1420} width={W} height={H - 1420} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<rect x={300} y={760} width={480} height={360} rx={10} fill="#fff" stroke={N} strokeWidth={SW} />
			{Array.from({length: 6}).map((_, i) => (
				<line key={i} x1={340} y1={820 + i * 48} x2={700} y2={820 + i * 48} stroke="#CFCFE0" strokeWidth={4} />
			))}
			<g transform="rotate(-14 620 1000)">
				<rect x={560} y={968} width={120} height={60} rx={8} fill="#fff" stroke={COR.coral} strokeWidth={6} />
				<text x={620} y={1008} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={30} fill={COR.coral}>
					ASSINADO
				</text>
			</g>
			<Pessoa x={540} y={1560} s={1.1} tipo="pai" expr="surpreso" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-70, -260]} bracoD={[200, -340]} />
		</Svg>
		<Etq x={60} y={440} texto="todos os direitos" cor={COR.amarelo} rot={-3} fonte={46} />
	</Cena>
);

// 5. A distribuidora ficou com o coelho e contratou a maior parte da equipe dele.
const CenaDistribuidoraFica: React.FC = () => (
	<Cena fundo="#D9D4C4">
		<Svg>
			<rect width={W} height={H} fill="#D9D4C4" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#7C8DB5" />
			<g transform="translate(760,520)">
				<rect x={-90} y={0} width={180} height={820} fill="#4A4A5E" stroke={N} strokeWidth={SW} />
				{Array.from({length: 11}).map((_, i) => (
					<rect key={i} x={-66} y={40 + i * 70} width={132} height={40} fill="#8FA0D0" opacity={0.7} />
				))}
			</g>
			<RabiscoCoelho x={420} y={1180} s={1.3} />
		</Svg>
		<Svg>
			<Pessoa x={190} y={1190} s={0.6} tipo="pai" expr="neutro" {...EXANIMADOR} tipoCabelo={EXANIMADOR.tc} bracoD={[100, -300]} bracoE={[-84, -240]} />
			<Pessoa x={320} y={1190} s={0.6} tipo="pai" expr="neutro" pele="#F2C6A0" cabelo="#D9A441" roupa={COR.amarelo} detalhe={N} tipoCabelo="curto" bracoD={[100, -300]} bracoE={[-84, -240]} />
		</Svg>
		<Etq x={60} y={440} texto="ficou com tudo" cor={COR.amarelo} rot={-3} fonte={46} />
	</Cena>
);

// 6. Sentiu-se profundamente traído pelos próprios colegas e jurou criar algo maior.
const CenaTraido: React.FC = () => (
	<Cena fundo="#1C1C3A">
		<Svg>
			<rect width={W} height={H} fill="#1C1C3A" />
			<rect x={0} y={1500} width={W} height={H - 1500} fill="#111126" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1560} s={1.2} tipo="pai" expr="triste" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-130, -250]} bracoD={[130, -250]} />
			<g stroke={COR.coral} strokeWidth={10} fill="none">
				<path d="M 380 1200 Q 540 1140 700 1200" strokeDasharray="4 16" strokeLinecap="round" />
			</g>
		</Svg>
	</Cena>
);

// 7. Na longa viagem de trem de volta para casa, pensou em um novo personagem.
export const CenaTremV2: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AD1A0" />
			<rect x={40} y={760} width={1000} height={420} rx={20} fill="#9AA3C7" stroke={N} strokeWidth={SW + 2} />
			<rect x={80} y={800} width={260} height={220} rx={10} fill="#E8F4FF" stroke={N} strokeWidth={SW} />
			<path d="M 0 1100 L 1080 1100" stroke="#6E6E84" strokeWidth={10} />
			{[180, 400, 620, 840].map((x, i) => (
				<circle key={i} cx={x} cy={1140} r={18} fill="#4A4A5E" />
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1050} s={0.86} tipo="pai" sentada expr="pensativo" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-90, -170]} bracoD={[90, -170]} />
			<Nuvem cx={540} cy={640} rx={150} ry={100} />
		</Svg>
	</Cena>
);

// 8. Lembrou de um quarto cheio de ratos onde tinha dormido.
export const CenaQuartoRatos: React.FC = () => (
	<Cena fundo="#9AA3C7">
		<Svg>
			<rect width={W} height={H} fill="#9AA3C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#8A8FAE" />
			<rect x={0} y={1172} width={W} height={8} fill={N} />
			{/* cama simples de ferro, encostada na parede */}
			<rect x={120} y={900} width={560} height={210} rx={10} fill="#D8D8E4" stroke={N} strokeWidth={SW} />
			<rect x={120} y={860} width={30} height={260} fill="#6E6E84" stroke={N} strokeWidth={5} />
			<rect x={650} y={860} width={30} height={260} fill="#6E6E84" stroke={N} strokeWidth={5} />
			<rect x={150} y={850} width={120} height={60} rx={14} fill="#fff" stroke={N} strokeWidth={5} />
			{/* buraco na parede de onde eles saem */}
			<ellipse cx={880} cy={1000} rx={60} ry={46} fill="#2E2E42" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			{/* vários ratos saindo do buraco, em cima da cama e no chão: o quarto está infestado */}
			<SilhuetaBicho x={800} y={980} s={0.5} cor={N} />
			<SilhuetaBicho x={300} y={930} s={0.55} cor={N} feliz />
			<SilhuetaBicho x={450} y={970} s={0.4} cor={N} />
			<SilhuetaBicho x={600} y={940} s={0.46} cor={N} />
			<SilhuetaBicho x={200} y={1140} s={0.62} cor={N} />
			<SilhuetaBicho x={980} y={1150} s={0.5} cor={N} />
			<SilhuetaBicho x={720} y={1160} s={0.4} cor={N} />
		</Svg>
		<Etq x={60} y={440} texto="um quarto cheio deles" cor={COR.amarelo} rot={-3} fonte={38} />
	</Cena>
);

// 9. Quase todo mundo, sem exceção, achava aquele bicho repugnante.
const CenaRepugnante: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#9AD1A0" />
		</Svg>
		<Svg>
			<SilhuetaBicho x={540} y={970} s={1.3} cor={N} />
			{[
				[200, 1180, "#9C7CD1"],
				[400, 1200, "#E36FA0"],
				[680, 1200, "#3B8FD9"],
				[880, 1180, "#2DAF8A"],
			].map(([x, y, c], i) => (
				<Pessoa key={i} x={x as number} y={y as number} s={0.5} tipo="pai" expr="bravo" pele="#F2C6A0" cabelo="#2B1B17" roupa={c as string} detalhe="#fff" bracoE={[-130, -230]} bracoD={[130, -230]} espelhar={i >= 2} />
			))}
		</Svg>
		<Etq x={60} y={440} texto="quase todo mundo" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 10. Ele decidiu desenhar um ratinho íntegro, divertido e confiável, o oposto da fama do bicho.
export const CenaDesenhaRatinho: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#D9B986" />
		</Svg>
		<Svg>
			<MesaDesenho x={790} y={1540} s={1.1} papel={<SilhuetaBicho x={0} y={-30} s={0.72} cor={COR.coral} feliz />} />
			<Pessoa x={330} y={1560} s={1.1} tipo="pai" expr="feliz" {...CRIADOR} tipoCabelo={CRIADOR.tc} bracoE={[-80, -260]} bracoD={[200, -340]} />
			<Estrela x={820} y={880} s={60} />
			<Estrela x={230} y={940} s={46} />
		</Svg>
	</Cena>
);

// 11. Hoje, a empresa por trás dele fatura mais de 94 bilhões de dólares por ano.
const CenaFaturamento: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1460} width={W} height={H - 1460} fill="#7FBEE0" />
		</Svg>
		<Cartao x={140} y={460} w={800} topo="HOJE, POR ANO" num="94 BI" base="DÓLARES" numFonte={150} baseFonte={46} />
		<Svg>
			<Estrela x={90} y={470} s={70} />
			<Estrela x={930} y={520} s={60} />
		</Svg>
	</Cena>
);

const CenaCtaDiretoDisney: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_DISNEY_V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "O personagem mais famoso do mundo nasceu do ódio, não de inspiração.", Cena: com({antes: "O personagem mais famoso do mundo nasceu do ", destaque: "ódio"}, CenaOdioHook)},
	{n: 2, tempo: "4,5 s", titulo: "Garagem, 1928", texto: "Em 1928, um criador de 26 anos trabalhava sozinho numa garagem modesta.", Cena: com({antes: "Em 1928, um criador de 26 anos trabalhava sozinho numa ", destaque: "garagem modesta"}, CenaGaragem)},
	{n: 3, tempo: "9 s", titulo: "Coelho de sucesso", texto: "Tinha um personagem de sucesso, um coelho.", Cena: com({antes: "Tinha um personagem de ", destaque: "sucesso"}, CenaCoelhoSucesso)},
	{n: 4, tempo: "11,5 s", titulo: "Distribuidora", texto: "O coelho tinha sido feito para uma distribuidora, e fez sucesso.", Cena: com({antes: "Tinha sido feito para uma ", destaque: "distribuidora"}, CenaCoelhoSucesso)},
	{n: 5, tempo: "15,5 s", titulo: "Cedeu os direitos", texto: "Mas na hora de renovar o contrato, descobriu que tinha assinado cedendo todos os direitos.", Cena: com({antes: "Descobriu que tinha assinado cedendo ", destaque: "todos os direitos"}, CenaContrato)},
	{n: 6, tempo: "21 s", titulo: "Distribuidora fica com tudo", texto: "A distribuidora ficou com o coelho e contratou a maior parte da equipe dele.", Cena: com({antes: "A distribuidora ficou com o coelho e ", destaque: "contratou a equipe"}, CenaDistribuidoraFica)},
	{n: 7, tempo: "26 s", titulo: "Traído", texto: "Sentiu-se profundamente traído pelos próprios colegas e jurou criar algo maior.", Cena: com({antes: "Sentiu-se profundamente ", destaque: "traído"}, CenaTraido)},
	{n: 8, tempo: "30 s", titulo: "Trem", texto: "Na longa viagem de trem de volta para casa, pensou em um novo personagem.", Cena: com({antes: "Na longa viagem de trem, pensou em um ", destaque: "novo personagem"}, CenaTremV2)},
	{n: 9, tempo: "35 s", titulo: "Quarto de ratos", texto: "Lembrou de um quarto cheio de ratos onde tinha dormido.", Cena: com({antes: "Lembrou de um quarto cheio de ", destaque: "ratos"}, CenaQuartoRatos)},
	{n: 10, tempo: "39 s", titulo: "Repugnante", texto: "Quase todo mundo, sem exceção, achava aquele bicho repugnante.", Cena: com({antes: "Quase todo mundo achava aquele bicho ", destaque: "repugnante"}, CenaRepugnante)},
	{n: 11, tempo: "42,5 s", titulo: "Desenha o ratinho", texto: "Ele decidiu desenhar um ratinho íntegro, divertido e confiável, o oposto da fama do bicho.", Cena: com({antes: "Decidiu desenhar um ratinho íntegro, divertido e ", destaque: "confiável"}, CenaDesenhaRatinho)},
	{n: 12, tempo: "48 s", titulo: "Faturamento", texto: "Hoje, a empresa por trás dele fatura mais de 94 bilhões de dólares por ano.", Cena: com({antes: "Fatura mais de ", destaque: "94 bilhões de dólares"}, CenaFaturamento)},
	{n: 13, tempo: "52 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoDisney},
	{n: 14, tempo: "55,5 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
