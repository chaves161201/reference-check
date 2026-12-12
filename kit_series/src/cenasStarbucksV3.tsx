import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Etq, com, CtaDireto, Aviao} from "./cenasKit";
import {Cena, Nuvem, Svg, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";
import {
	CenaAuge,
	CenaEntrouParou,
	CenaGerenteVe,
	CenaLigaEsposa,
	CenaNaoExplica,
	CenaRisco,
	CenaHoje,
	CenaGraosOrigem,
	DONO,
	GERENTE,
} from "./cenasStarbucksV2";

// Anônima | história 100 (Howard Schultz / Starbucks / Hammarplast). VERSÃO 3 (12/12/2026, Instagram):
// hook direto na aposta (o "Duvido você adivinhar" é só etiqueta na tela), categoria escondida (nenhuma
// cafeteira, xícara, "café" nem "Seattle" na tela), sem as 3 opções. A cena de CTA é a antiga "Comenta aí!".

const N = COR.navy;
const SW = 6;

// Caixa de papelão genérica (aparelho embalado), sem desenho do produto.
const Caixa: React.FC<{x: number; y: number; w?: number; h?: number}> = ({x, y, w = 90, h = 70}) => (
	<g>
		<rect x={x} y={y} width={w} height={h} fill="#D9B27A" stroke={N} strokeWidth={5} />
		<rect x={x + w / 2 - 9} y={y} width={18} height={h} fill="#C79A5E" stroke={N} strokeWidth={3} />
	</g>
);

// 1. Um gerente largou tudo numa única noite.
export const CenaLargouTudo: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={860} cy={640} r={80} fill="#E8E4D0" opacity={0.9} />
			{Array.from({length: 16}).map((_, i) => (
				<circle key={i} cx={(i * 131 + 40) % W} cy={560 + ((i * 277) % 500)} r={3} fill="#fff" opacity={0.5} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Pessoa
				x={540}
				y={1190}
				s={1.1}
				tipo="pai"
				expr="pensativo"
				{...GERENTE}
				oculos
				bracoD={[110, -300]}
				bracoE={[-110, -300]}
				frente={
					<g transform="translate(0 -300)">
						<rect x={-130} y={-60} width={260} height={130} fill="#D9B27A" stroke={N} strokeWidth={6} />
						<rect x={-130} y={-60} width={260} height={24} fill="#C79A5E" stroke={N} strokeWidth={5} />
						<rect x={-50} y={-110} width={90} height={56} fill="#fff" stroke={N} strokeWidth={5} />
					</g>
				}
			/>
		</Svg>
		{hook && <Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaLargouTudoHook: React.FC = () => <CenaLargouTudo hook />;

// 3. Uma rede de só 4 lojas comprava mais aparelhos do que uma gigante do varejo.
const CenaContrasteV3: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1130} width={W} height={H - 1130} fill="#9AA3C7" />
			<rect x={0} y={1124} width={W} height={10} fill={N} />
			<rect x={70} y={860} width={290} height={270} fill="#FFE9C7" stroke={N} strokeWidth={SW + 2} />
			<path d="M 50 870 L 215 760 L 380 870 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={170} y={1010} width={90} height={120} fill="#6E4527" stroke={N} strokeWidth={5} />
			<rect x={640} y={420} width={360} height={710} fill="#B9C4D6" stroke={N} strokeWidth={SW + 2} />
			{Array.from({length: 5}).map((_, r) =>
				Array.from({length: 3}).map((__, c) => <rect key={`${r}-${c}`} x={672 + c * 100} y={460 + r * 120} width={70} height={76} fill="#E8F4FF" stroke={N} strokeWidth={3} />),
			)}
		</Svg>
		<Svg>
			{/* pilha alta de caixas ao lado da loja pequena */}
			{[0, 1, 2, 3, 4].map((i) => <Caixa key={`a${i}`} x={390} y={1054 - i * 72} />)}
			{[0, 1, 2].map((i) => <Caixa key={`b${i}`} x={490} y={1054 - i * 72} w={80} h={70} />)}
			{/* pilha curta na gigante */}
			<Caixa x={780} y={1054} w={80} h={70} />
		</Svg>
		<Etq x={70} y={500} texto="4 lojas" cor={COR.amarelo} rot={-3} fonte={58} />
		<Etq x={600} y={340} texto="gigante do varejo" cor="#fff" rot={3} fonte={34} />
	</Cena>
);

// 6. Pegou um avião para ver com os próprios olhos (sem nome de cidade).
const CenaVooV3: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			{[[280, 620], [720, 500], [480, 860]].map(([cx, cy], i) => (
				<g key={i}>
					<ellipse cx={cx} cy={cy} rx={120} ry={46} fill="#fff" opacity={0.9} />
					<ellipse cx={cx - 70} cy={cy + 10} rx={80} ry={36} fill="#fff" opacity={0.9} />
					<ellipse cx={cx + 70} cy={cy + 6} rx={80} ry={36} fill="#fff" opacity={0.9} />
				</g>
			))}
			<rect x={0} y={1280} width={W} height={H - 1280} fill="#6E8F6E" />
			<rect x={0} y={1274} width={W} height={10} fill={N} />
		</Svg>
		<Aviao x={420} y={940} />
		<Etq x={640} y={760} texto="?" cor={COR.amarelo} rot={-3} fonte={96} />
	</Cena>
);

// 9. Perguntou por que compravam tantos aparelhos.
const CenaPerguntaV3: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1040} width={W} height={H - 1040} fill="#B58C5A" />
			<rect x={0} y={1034} width={W} height={10} fill={N} />
			<rect x={400} y={930} width={340} height={110} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
		</Svg>
		<Svg>
			{[0, 1, 2, 3].map((i) => <Caixa key={i} x={410 + i * 80} y={855} w={70} h={75} />)}
			{[0, 1].map((i) => <Caixa key={`t${i}`} x={450 + i * 110} y={780} w={70} h={75} />)}
		</Svg>
		<Svg>
			<Pessoa x={250} y={1190} s={0.95} tipo="pai" expr="pensativo" {...GERENTE} oculos bracoD={[200, -420]} bracoE={[-70, -260]} />
			<Pessoa x={820} y={1190} s={0.95} tipo="pai" expr="neutro" {...DONO} bracoE={[-200, -420]} bracoD={[70, -260]} />
			<text x={530} y={690} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={90} fill={COR.coral}>
				?
			</text>
		</Svg>
	</Cena>
);

// 10. O dono respondeu: os clientes queriam o melhor, preparado à mão.
const CenaRespostaV3: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pontos de={[700, 800]} para={[600, 640]} />
			<Nuvem cx={400} cy={540} rx={290} ry={150} />
		</Svg>
		<div style={{position: "absolute", left: 130, top: 480, width: 540, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 46, lineHeight: 1.2}}>
			"O MELHOR,
			<br />
			PREPARADO À MÃO"
		</div>
		<Svg>
			<Pessoa x={760} y={1190} s={1.05} tipo="pai" expr="feliz" {...DONO} bracoE={[-70, -260]} bracoD={[110, -420]} />
			<Pessoa x={250} y={1190} s={0.85} tipo="pai" expr="pensativo" {...GERENTE} oculos bracoD={[70, -260]} bracoE={[-70, -260]} />
		</Svg>
		<Estrela x={900} y={800} s={1.1} />
	</Cena>
);

// 12. Ele se juntou àquela pequena rede (sem nome de cidade).
const CenaJuntouV3: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={150} y={700} width={780} height={420} fill="#5A3A24" stroke={N} strokeWidth={SW + 2} />
			<path d="M 120 710 L 540 500 L 960 710 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={460} y={940} width={160} height={180} fill="#6E4527" stroke={N} strokeWidth={5} />
			<rect x={0} y={1120} width={W} height={H - 1120} fill="#9AA3C7" />
			<rect x={0} y={1114} width={W} height={10} fill={N} />
		</Svg>
		<Svg>
			<Pessoa x={370} y={1190} s={0.95} tipo="pai" expr="feliz" {...GERENTE} roupa={DONO.roupa} bracoD={[200, -420]} bracoE={[-70, -260]} />
			<Pessoa x={720} y={1190} s={0.95} tipo="pai" expr="feliz" {...DONO} bracoE={[-200, -420]} bracoD={[70, -260]} />
		</Svg>
		<Etq x={60} y={440} texto="a pequena rede" cor={COR.amarelo} rot={-3} fonte={50} />
	</Cena>
);

const CenaCtaDiretoSB: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export {CenaLigaEsposa};

export const BASE_STARBUCKS_V3: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Um gerente largou tudo numa única noite.", Cena: com({antes: "Largou tudo numa ", destaque: "única noite"}, CenaLargouTudoHook)},
	{n: 2, tempo: "2,4 s", titulo: "O gerente", texto: "No início dos anos 1980, ele trabalhava numa fabricante de utensílios de cozinha.", Cena: com({antes: "Início dos anos ", destaque: "1980"}, CenaGerenteVe)},
	{n: 3, tempo: "6,9 s", titulo: "4 lojas x gigante", texto: "Uma rede de só 4 lojas comprava mais aparelhos do que uma gigante do varejo americano.", Cena: com({antes: "Comprava mais aparelhos do que uma ", destaque: "gigante do varejo"}, CenaContrasteV3)},
	{n: 4, tempo: "12 s", titulo: "Não explica", texto: "Ele não conseguia explicar aquilo. Precisava entender o que estava acontecendo.", Cena: com({antes: "Não conseguia ", destaque: "explicar aquilo"}, CenaNaoExplica)},
	{n: 5, tempo: "16 s", titulo: "Risco", texto: "Deixar um cargo estável por uma rede desconhecida seria arriscado.", Cena: com({antes: "Seria ", destaque: "arriscado"}, CenaRisco)},
	{n: 6, tempo: "20 s", titulo: "Voo", texto: "Ainda assim, pegou um avião para ver com os próprios olhos.", Cena: com({antes: "Pegou um avião para ", destaque: "ver com os próprios olhos"}, CenaVooV3)},
	{n: 7, tempo: "24 s", titulo: "Entrou e parou", texto: "Entrou na loja e parou.", Cena: com({antes: "Entrou na loja e ", destaque: "parou"}, CenaEntrouParou)},
	{n: 8, tempo: "26 s", titulo: "Origens", texto: "Grãos do Quênia, da Etiópia, de Sumatra e da Costa Rica enchiam prateleiras de madeira envelhecida.", Cena: com({antes: "Prateleiras com produtos de ", destaque: "quatro cantos do mundo"}, CenaGraosOrigem)},
	{n: 9, tempo: "31,5 s", titulo: "A pergunta", texto: "Perguntou por que compravam tantos aparelhos.", Cena: com({antes: "Por que compravam ", destaque: "tantos aparelhos"}, CenaPerguntaV3)},
	{n: 10, tempo: "34 s", titulo: "A resposta do dono", texto: "O dono respondeu: os clientes queriam o melhor, preparado à mão.", Cena: com({antes: "Queriam o melhor, ", destaque: "preparado à mão"}, CenaRespostaV3)},
	{n: 11, tempo: "38 s", titulo: "Liga para a esposa", texto: "Naquela mesma noite, ligou para a esposa: ia pedir demissão.", Cena: com({antes: "Ligou para a esposa: ia ", destaque: "pedir demissão"}, CenaLigaEsposa)},
	{n: 12, tempo: "42 s", titulo: "Junta-se à rede", texto: "Ele se juntou àquela pequena rede.", Cena: com({antes: "Juntou-se à ", destaque: "pequena rede"}, CenaJuntouV3)},
	{n: 13, tempo: "44 s", titulo: "No auge", texto: "Em seu auge, a empresa chegou a ter 15 mil lojas em 43 países.", Cena: com({antes: "Chegou a ter ", destaque: "15 mil lojas em 43 países"}, CenaAuge)},
	{n: 14, tempo: "48,5 s", titulo: "Hoje", texto: "Hoje, são mais de 40 mil lojas.", Cena: com({antes: "Hoje, são mais de ", destaque: "40 mil lojas"}, CenaHoje)},
	{n: 15, tempo: "50,8 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoSB},
	{n: 16, tempo: "53,6 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];


