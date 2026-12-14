import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Nuvem, Svg, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 59 (Spencer Silver / Art Fry / 3M, Post-it). Instagram, modelo novo de 12/12/2026:
// hook direto na aposta (o "Duvido você adivinhar" é só etiqueta na tela), sem opções, CTA direto.
// Nunca aparece o nome da marca nem o quadradinho colorido do produto: as tiras são finas e pastel.

const N = COR.navy;
const SW = 6;

export const SILVER = {pele: "#F2C6A0", cabelo: "#9A9AA8", roupa: "#FFFFFF", detalhe: "#9AA3C7"};
export const FRY = {pele: "#E0B088", cabelo: "#4A2F1C", roupa: "#7A5C8A", detalhe: "#fff"};
const COL1 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#6E8F6E", detalhe: "#fff"};
const COL2 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#C46A4A", detalhe: "#fff"};
const COL3 = {pele: "#8A5A3C", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: "#fff"};

// Frasco de vidro com tampa e rótulo "?" (a "cola" que ninguém quis).
const Frasco: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<rect x={-50} y={-70} width={100} height={130} rx={16} fill="#CDEBF5" stroke={N} strokeWidth={6} />
		<rect x={-54} y={-92} width={108} height={30} rx={8} fill={COR.coral} stroke={N} strokeWidth={6} />
		<rect x={-34} y={-18} width={68} height={50} rx={6} fill="#fff" stroke={N} strokeWidth={4} />
		<text x={0} y={22} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={44} fill={N}>
			?
		</text>
	</g>
);

// Tira fina de papel colorido (nunca o quadradinho amarelo do produto).
const Tira: React.FC<{x: number; y: number; rot?: number; cor?: string; w?: number; h?: number}> = ({x, y, rot = 0, cor = "#9BD0F0", w = 120, h = 26}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot})`}>
		<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill={cor} stroke={N} strokeWidth={4} />
	</g>
);

const Chao: React.FC<{y?: number; cor?: string}> = ({y = 1200, cor = "#9AA3C7"}) => <rect x={0} y={y} width={W} height={H - y} fill={cor} />;

// 1. Um fracasso ficou esquecido por 11 anos. (hook)
const CenaHook: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<path d="M 540 260 L 260 820 L 820 820 Z" fill="#242A45" opacity={0.75} />
			<Chao cor="#2A2F45" y={1180} />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="triste" {...SILVER} oculos bracoD={[130, -520]} bracoE={[-100, -300]} frente={undefined} />
			<Frasco x={700} y={650} s={1.3} rot={8} />
		</Svg>
		<div style={{position: "absolute", left: 40, top: 960, padding: "8px 24px", border: `8px solid ${COR.coral}`, color: COR.coral, fontFamily: FONTE, fontWeight: 700, fontSize: 60, transform: "rotate(-9deg)", background: "#171A2E"}}>
			FRACASSO
		</div>
		<Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />
	</Cena>
);

// 2. Em 1968, um químico passou meses atrás de um adesivo superpotente.
const CenaLab1968: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<Chao y={1040} cor="#B8A98C" />
			<rect x={80} y={960} width={920} height={80} fill="#8A5A3C" stroke={N} strokeWidth={SW + 2} />
			{/* bancada com tubos de ensaio e frascos */}
			{[0, 1, 2, 3].map((i) => (
				<g key={i} transform={`translate(${180 + i * 110} 960)`}>
					<rect x={-22} y={-150} width={44} height={150} rx={18} fill="#CDEBF5" stroke={N} strokeWidth={5} />
					<rect x={-22} y={-70} width={44} height={70} rx={18} fill={["#7FD1C7", "#F4A6A6", "#9BD0F0", "#B7E0B0"][i]} stroke={N} strokeWidth={5} />
				</g>
			))}
			<g transform="translate(760 960)">
				<path d="M -50 0 L -20 -110 L 20 -110 L 50 0 Z" fill="#CDEBF5" stroke={N} strokeWidth={6} strokeLinejoin="round" />
				<path d="M -40 0 L -28 -50 L 28 -50 L 40 0 Z" fill="#7FD1C7" />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={600} y={1190} s={1.0} tipo="pai" expr="pensativo" {...SILVER} oculos bracoD={[110, -420]} bracoE={[-30, -260]} />
		</Svg>
		<Etq x={70} y={470} texto="1968" cor={COR.amarelo} rot={-4} fonte={60} />
	</Cena>
);

// 3. O resultado foi o oposto: uma cola fraca, que se fixava de leve e saía com facilidade.
export const CenaColaFraca: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<Chao />
			{/* parede de azulejo com uma tira presa só pela pontinha, soltando */}
			<rect x={120} y={430} width={560} height={430} rx={10} fill="#fff" stroke={N} strokeWidth={6} />
			<g transform="translate(400 560) rotate(-14)">
				<rect x={-95} y={-34} width={190} height={68} rx={4} fill="#9BD0F0" stroke={N} strokeWidth={5} />
			</g>
			<Tira x={560} y={800} rot={24} cor="#F4A6A6" w={110} />
		</Svg>
		<Svg>
			<Pessoa x={820} y={1190} s={1.0} tipo="pai" expr="surpreso" {...SILVER} oculos bracoE={[-170, -520]} bracoD={[40, -260]} />
		</Svg>
		<Etq x={110} y={940} texto="gruda de leve" cor="#fff" rot={-3} fonte={52} />
	</Cena>
);

// 4. Frustrado, pensou em jogar tudo fora.
const CenaLixeira: React.FC = () => (
	<Cena fundo="#FDE3DD">
		<Svg>
			<rect width={W} height={H} fill="#FDE3DD" />
			<Chao cor="#B98E86" />
			{/* lixeira */}
			<path d="M 640 880 L 960 880 L 930 1190 L 670 1190 Z" fill="#8C97B8" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
			<rect x={625} y={850} width={350} height={36} rx={8} fill="#6E7A9C" stroke={N} strokeWidth={SW + 2} />
			{[0, 1, 2].map((i) => (
				<line key={i} x1={720 + i * 80} y1={920} x2={715 + i * 80} y2={1150} stroke={N} strokeWidth={5} />
			))}
		</Svg>
		<Svg>
			<Pessoa
				x={330}
				y={1190}
				s={1.05}
				tipo="pai"
				expr="bravo"
				{...SILVER}
				oculos
				bracoE={[-60, -520]}
				bracoD={[180, -470]}
				frente={<g transform="translate(180 -470)"><Frasco x={0} y={-60} s={0.7} rot={25} /></g>}
			/>
			<Pontos de={[560, 660]} para={[700, 800]} />
		</Svg>
	</Cena>
);

// 5. Afinal, para que serve uma cola que não cola?
const CenaPergunta: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<Chao cor="#D9B986" />
			{[[200, 560, 110], [880, 540, 90], [140, 860, 80], [920, 880, 100]].map(([x, y, f], i) => (
				<text key={i} x={x} y={y} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={f * 2} fill={COR.coral} stroke={N} strokeWidth={4}>
					?
				</text>
			))}
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.05} tipo="pai" expr="pensativo" {...SILVER} oculos bracoD={[110, -520]} bracoE={[-60, -300]} />
			<Frasco x={380} y={880} s={0.9} rot={-10} />
		</Svg>
	</Cena>
);

// 6. Em vez disso, espalhou a novidade entre os colegas da empresa, na esperança de que alguém achasse uma utilidade.
const CenaColegas: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<Chao y={1100} cor="#B8A98C" />
			<rect x={560} y={420} width={340} height={260} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={8} />
			<line x1={730} y1={420} x2={730} y2={680} stroke={N} strokeWidth={6} />
		</Svg>
		<Svg>
			<Pessoa x={250} y={1190} s={0.95} tipo="pai" expr="feliz" {...SILVER} oculos bracoD={[150, -420]} bracoE={[-30, -240]} frente={undefined} />
			<Pessoa x={560} y={1190} s={0.9} tipo="pai" expr="neutro" {...COL1} bracoE={[-80, -260]} bracoD={[40, -230]} />
			<Pessoa x={800} y={1190} s={0.9} tipo="mae" expr="pensativo" {...COL2} bracoE={[-60, -240]} bracoD={[60, -250]} />
			<Pessoa x={980} y={1190} s={0.8} tipo="pai" expr="neutro" {...COL3} bracoE={[-50, -230]} bracoD={[30, -200]} />
			<Frasco x={440} y={760} s={0.8} rot={8} />
		</Svg>
		<Etq x={70} y={470} texto="alguém acha uma utilidade?" cor="#fff" rot={-3} fonte={44} />
	</Cena>
);

// 7. Ninguém achou, e ele esqueceu o episódio.
const CenaEsquecido: React.FC = () => (
	<Cena fundo="#2A2F45">
		<Svg>
			<rect width={W} height={H} fill="#2A2F45" />
			<Chao cor="#1F2338" y={1180} />
			{/* prateleira alta com poeira e teia */}
			<rect x={220} y={760} width={640} height={26} fill="#8A5A3C" stroke={N} strokeWidth={6} />
			<path d="M 220 760 L 340 760 L 220 880 Z" fill="none" stroke="#CFD3E8" strokeWidth={3} />
			<path d="M 220 790 Q 270 790 260 760 M 220 830 Q 300 820 300 760" fill="none" stroke="#CFD3E8" strokeWidth={3} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<circle key={i} cx={420 + i * 70} cy={730 - (i % 3) * 18} r={6 + (i % 2) * 3} fill="#CFD3E8" opacity={0.5} />
			))}
		</Svg>
		<Svg>
			<Frasco x={540} y={690} s={0.9} />
			<Pessoa x={860} y={1190} s={0.9} tipo="pai" expr="neutro" {...SILVER} oculos espelhar bracoD={[40, -240]} bracoE={[-40, -230]} />
		</Svg>
		<Etq x={110} y={440} texto="esquecido" cor="#fff" rot={-3} fonte={60} />
	</Cena>
);

// 8. Em 1979, um colega cantava hinos numa capelinha.
const CenaCapela1979: React.FC = () => (
	<Cena fundo="#F3E6D0">
		<Svg>
			<rect width={W} height={H} fill="#F3E6D0" />
			{/* janela em arco de capela */}
			<g transform="translate(0 110)">
				<path d="M 340 620 L 340 420 Q 540 240 740 420 L 740 620 Z" fill="#BFE6F2" stroke={N} strokeWidth={8} />
				<line x1={540} y1={330} x2={540} y2={620} stroke={N} strokeWidth={6} />
			</g>
			<Chao y={1100} cor="#9B6B43" />
			{/* bancos de madeira */}
			<rect x={60} y={1010} width={420} height={90} fill="#8A5A3C" stroke={N} strokeWidth={6} />
			<rect x={600} y={1010} width={420} height={90} fill="#8A5A3C" stroke={N} strokeWidth={6} />
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1190}
				s={1.05}
				tipo="pai"
				expr="feliz"
				{...FRY}
				bracoE={[-70, -330]}
				bracoD={[70, -330]}
				frente={
					<g transform="translate(0 -360)">
						<rect x={-80} y={-34} width={160} height={110} rx={6} fill="#8C3B3B" stroke={N} strokeWidth={5} />
						<line x1={0} y1={-34} x2={0} y2={76} stroke={N} strokeWidth={4} />
					</g>
				}
			/>
		</Svg>
		<Etq x={70} y={470} texto="1979" cor={COR.amarelo} rot={-4} fonte={60} />
	</Cena>
);

// 9. Ao virar as páginas do hinário, as tiras que marcavam os cânticos caíam no chão.
const CenaTirasCaem: React.FC = () => (
	<Cena fundo="#F3E6D0">
		<Svg>
			<rect width={W} height={H} fill="#F3E6D0" />
			<Chao y={1100} cor="#9B6B43" />
		</Svg>
		<Svg>
			<Pessoa
				x={440}
				y={1190}
				s={1.05}
				tipo="pai"
				expr="surpreso"
				{...FRY}
				bracoE={[-60, -400]}
				bracoD={[80, -400]}
				frente={
					<g transform="translate(10 -350)">
						<rect x={-95} y={-30} width={190} height={120} rx={6} fill="#8C3B3B" stroke={N} strokeWidth={5} />
						<line x1={0} y1={-30} x2={0} y2={90} stroke={N} strokeWidth={4} />
					</g>
				}
			/>
			{/* tiras caindo e já no chão */}
			<Tira x={650} y={640} rot={30} cor="#9BD0F0" w={130} />
			<Tira x={760} y={830} rot={-20} cor="#F4A6A6" w={130} />
			<Tira x={640} y={1030} rot={70} cor="#B7E0B0" w={130} />
			<Tira x={820} y={1150} rot={8} cor="#9BD0F0" w={130} />
			<Tira x={300} y={1160} rot={-12} cor="#F4A6A6" w={130} />
		</Svg>
	</Cena>
);

// 10. Ele precisava de algo que grudasse de leve e saísse sem esforço.
const CenaPrecisava: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<Chao cor="#9AA3C7" />
			<g transform="translate(0 100)">
			<Pontos de={[430, 800]} para={[360, 600]} />
			<Nuvem cx={420} cy={520} rx={300} ry={170} />
			{/* página com a tira presa de leve (uma pontinha levantada) */}
			<rect x={300} y={430} width={240} height={190} rx={4} fill="#fff" stroke={N} strokeWidth={6} />
			<line x1={330} y1={480} x2={510} y2={480} stroke="#C9C9D6" strokeWidth={6} />
			<line x1={330} y1={520} x2={510} y2={520} stroke="#C9C9D6" strokeWidth={6} />
			<g transform="translate(480 450) rotate(-8)">
				<rect x={-70} y={-16} width={140} height={32} rx={3} fill="#9BD0F0" stroke={N} strokeWidth={5} />
			</g>
			<path d="M 520 440 q 40 -30 70 -10" fill="none" stroke={COR.coral} strokeWidth={6} strokeLinecap="round" />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={1.05} tipo="pai" expr="pensativo" {...FRY} bracoE={[-60, -520]} bracoD={[60, -260]} />
		</Svg>
	</Cena>
);

// 11. Foi então que se lembrou do adesivo fraco.
const CenaLembrou: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<Chao cor="#D9B986" />
			<g transform="translate(0 90)">
			<Pontos de={[620, 830]} para={[560, 650]} />
			<Nuvem cx={440} cy={540} rx={310} ry={170} fundo="#EFEFF8" />
			</g>
		</Svg>
		<Svg>
			{/* lembrança: o frasco antigo, na prateleira */}
			<g transform="translate(0 90)">
			<rect x={280} y={600} width={320} height={20} fill="#8A5A3C" stroke={N} strokeWidth={5} />
			<Frasco x={440} y={540} s={0.7} />
			</g>
			<Pessoa x={800} y={1190} s={1.05} tipo="pai" expr="surpreso" {...FRY} bracoE={[-30, -560]} bracoD={[60, -260]} />
		</Svg>
		<Estrela x={900} y={470} s={1.1} />
		<Estrela x={130} y={820} s={0.9} />
	</Cena>
);

// 12. Procurou o químico e pediu uma amostra.
const CenaAmostra: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<Chao y={1100} cor="#B8A98C" />
			<rect x={60} y={430} width={300} height={230} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={8} />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={1.0} tipo="pai" expr="feliz" {...SILVER} oculos bracoD={[190, -380]} bracoE={[-40, -240]} frente={undefined} />
			<Pessoa x={780} y={1190} s={1.0} tipo="pai" expr="feliz" {...FRY} espelhar bracoE={[-190, -380]} bracoD={[40, -240]} />
			<Frasco x={555} y={800} s={0.85} />
		</Svg>
		<Etq x={110} y={460} texto="uma amostra, por favor" cor="#fff" rot={-3} fonte={44} />
	</Cena>
);

// 13. Assim nasceu um produto que começou como marcador de livros e mudou os escritórios.
export const CenaNasceu: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={760} r={340} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
			{/* livro aberto com uma tira marcando a página */}
			<path d="M 240 600 L 540 640 L 840 600 L 840 940 L 540 980 L 240 940 Z" fill="#fff" stroke={N} strokeWidth={8} strokeLinejoin="round" />
			<line x1={540} y1={640} x2={540} y2={980} stroke={N} strokeWidth={6} />
			{[0, 1, 2].map((i) => (
				<g key={i}>
					<line x1={290} y1={700 + i * 60} x2={500} y2={720 + i * 60} stroke="#C9C9D6" strokeWidth={6} />
					<line x1={580} y1={720 + i * 60} x2={790} y2={700 + i * 60} stroke="#C9C9D6" strokeWidth={6} />
				</g>
			))}
			<Tira x={790} y={650} rot={-8} cor="#F4A6A6" w={190} h={34} />
		</Svg>
		<Etq x={300} y={420} texto="NASCEU" cor={COR.coral} rot={-4} fonte={90} />
		<Estrela x={130} y={900} s={1} />
		<Estrela x={900} y={420} s={0.9} />
		<Estrela x={880} y={1000} s={1.1} />
	</Cena>
);

// 14. Se qualquer um dos dois tivesse agido diferente, ele talvez nunca existisse.
const CenaOsDois: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<Chao cor="#2A2F45" y={1180} />
			<circle cx={540} cy={720} r={260} fill="#2E3558" opacity={0.85} />
			<path d="M 380 640 L 700 640" stroke="#fff" strokeWidth={6} strokeDasharray="6 16" opacity={0.7} />
		</Svg>
		<Svg>
			<Pessoa x={300} y={1190} s={1.0} tipo="pai" expr="pensativo" {...SILVER} oculos bracoD={[130, -420]} bracoE={[-30, -240]} />
			<Pessoa x={780} y={1190} s={1.0} tipo="pai" expr="pensativo" {...FRY} espelhar bracoE={[-130, -420]} bracoD={[30, -240]} />
			<text x={540} y={800} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={230} fill={COR.amarelo} stroke={N} strokeWidth={6}>
				?
			</text>
		</Svg>
		<Etq x={250} y={440} texto="dois colegas" cor="#fff" rot={-3} fonte={56} />
	</Cena>
);

const CenaCtaDiretoPostit: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_POSTIT_V3: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Um fracasso ficou esquecido por 11 anos.", Cena: com({antes: "Um fracasso ficou esquecido por ", destaque: "11 anos"}, CenaHook)},
	{n: 2, tempo: "2,3 s", titulo: "1968", texto: "Em 1968, um químico passou meses atrás de um adesivo superpotente.", Cena: com({antes: "Em ", destaque: "1968"}, CenaLab1968)},
	{n: 3, tempo: "5,2 s", titulo: "Cola fraca", texto: "O resultado foi o oposto: uma cola fraca, que se fixava de leve e saía com facilidade.", Cena: com({antes: "O resultado foi o oposto: uma ", destaque: "cola fraca"}, CenaColaFraca)},
	{n: 4, titulo: "Jogar fora", tempo: "11 s", texto: "Frustrado, pensou em jogar tudo fora.", Cena: com({antes: "Frustrado, pensou em ", destaque: "jogar tudo fora"}, CenaLixeira)},
	{n: 5, titulo: "Pergunta", tempo: "13 s", texto: "Afinal, para que serve uma cola que não cola?", Cena: com({antes: "Para que serve uma cola que ", destaque: "não cola"}, CenaPergunta)},
	{n: 6, titulo: "Colegas", tempo: "16 s", texto: "Em vez disso, espalhou a novidade entre os colegas da empresa, na esperança de que alguém achasse uma utilidade.", Cena: com({antes: "Espalhou a novidade entre os ", destaque: "colegas"}, CenaColegas)},
	{n: 7, titulo: "Esquecido", tempo: "22 s", texto: "Ninguém achou, e ele esqueceu o episódio.", Cena: com({antes: "Ninguém achou, e ele ", destaque: "esqueceu"}, CenaEsquecido)},
	{n: 8, titulo: "1979", tempo: "25 s", texto: "Em 1979, um colega cantava hinos numa capelinha.", Cena: com({antes: "Em ", destaque: "1979"}, CenaCapela1979)},
	{n: 9, titulo: "Tiras caem", tempo: "28 s", texto: "Ao virar as páginas do hinário, as tiras que marcavam os cânticos caíam no chão.", Cena: com({antes: "As tiras caíam no ", destaque: "chão"}, CenaTirasCaem)},
	{n: 10, titulo: "Precisava", tempo: "33 s", texto: "Ele precisava de algo que grudasse de leve e saísse sem esforço.", Cena: com({antes: "Algo que grudasse ", destaque: "de leve"}, CenaPrecisava)},
	{n: 11, titulo: "Lembrou", tempo: "37 s", texto: "Foi então que se lembrou do adesivo fraco.", Cena: com({antes: "Foi então que se ", destaque: "lembrou"}, CenaLembrou)},
	{n: 12, titulo: "Amostra", tempo: "40 s", texto: "Procurou o químico e pediu uma amostra.", Cena: com({antes: "Pediu uma ", destaque: "amostra"}, CenaAmostra)},
	{n: 13, titulo: "Nasceu", tempo: "43 s", texto: "Assim nasceu um produto que começou como marcador de livros e mudou os escritórios.", Cena: com({antes: "Assim ", destaque: "nasceu"}, CenaNasceu)},
	{n: 14, titulo: "Os dois", tempo: "49 s", texto: "Se qualquer um dos dois tivesse agido diferente, ele talvez nunca existisse.", Cena: com({antes: "Se qualquer um dos ", destaque: "dois"}, CenaOsDois)},
	{n: 15, titulo: "CTA", tempo: "53 s", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoPostit},
	{n: 16, titulo: "Card final", tempo: "56 s", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
