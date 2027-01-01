import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Svg, Nuvem, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 64 (Albino Ongaratto / rodízio / Fogo de Chão). Modelo novo do Instagram
// (12/12/2026): hook direto na aposta, categoria escondida (nunca "churrascaria", "rodízio",
// "carne", "garçom", "restaurante", "comida" na Parte 1). Pessoas desenhadas em src/pessoasV2.tsx.
// Faixa C (resposta não é empresa no livro): adaptado para "qual empresa levou esse sistema para
// o mundo" (Fogo de Chão), mesma lógica já usada no caso MASP.

const N = COR.navy;
const SW = 6;

export const DONO = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#3B6EA5", detalhe: COR.amarelo};
export const ATENDENTE1 = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: COR.turquesa, detalhe: "#fff"};
export const ATENDENTE2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: COR.coral, detalhe: "#fff"};
export const CLIENTE1 = {pele: "#F2C6A0", cabelo: "#6B4226", roupa: "#6A6A8E", detalhe: "#fff"};
export const CLIENTE2 = {pele: "#E0B088", cabelo: "#8A8A8A", roupa: "#2F3E55", detalhe: "#fff"};

// Seta genérica de confusão (duas pontas cruzando), sem nenhum objeto identificável.
const SetaCruzada: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<path d="M -90 -40 L 90 40 M 60 20 L 90 40 L 78 8" fill="none" stroke={COR.coral} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
		<path d="M -90 40 L 90 -40 M -60 -20 L -90 -40 L -78 -8" fill="none" stroke={COR.navy} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
	</g>
);

// Bandeja/item genérico: caixa redonda colorida sem nenhum desenho de comida.
const Item: React.FC<{x: number; y: number; cor: string; s?: number}> = ({x, y, cor, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={0} cy={8} rx={58} ry={14} fill="#00000022" />
		<circle cx={0} cy={0} r={52} fill="#fff" stroke={N} strokeWidth={6} />
		<circle cx={0} cy={0} r={34} fill={cor} stroke={N} strokeWidth={4} />
	</g>
);

const Mesa: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<ellipse cx={0} cy={0} rx={110} ry={38} fill="#D9B27A" stroke={N} strokeWidth={6} />
		<rect x={-14} y={0} width={28} height={50} fill="#B58C5A" stroke={N} strokeWidth={4} />
	</g>
);

// 1. Um erro virou hábito do mundo. (hook: etiqueta só na tela)
const CenaHookRodizio: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 10}).map((_, i) => (
				<circle key={i} cx={(i * 151 + 60) % W} cy={540 + ((i * 233) % 400)} r={3} fill="#fff" opacity={0.5} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1190} s={1.1} tipo="pai" expr="pensativo" {...DONO} bracoE={[-100, -280]} bracoD={[100, -280]} />
			<SetaCruzada x={540} y={560} s={1.3} />
		</Svg>
		{hook && <Etq x={90} y={420} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaHookRodizioHook: React.FC = () => <CenaHookRodizio hook />;

// 2. Ninguém bolou aquilo de propósito.
const CenaNaoPlanejado: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={820} r={420} fill="#9BDDD4" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1300} s={1.1} tipo="pai" expr="neutro" {...DONO} bracoE={[-100, -260]} bracoD={[100, -260]} />
			<Nuvem cx={540} cy={540} rx={250} ry={140} />
		</Svg>
		<div style={{position: "absolute", left: 300, top: 490, width: 480, textAlign: "center", fontFamily: FONTE, fontWeight: 700, color: N, fontSize: 90}}>?</div>
	</Cena>
);

// 3. Nasceu do caos total de um negócio pequeno, onde o movimento era grande, mas a organização nunca acompanhava.
const CenaNegocioPequeno: React.FC = () => (
	<Cena fundo="#D8E6EA">
		<Svg>
			<rect width={W} height={H} fill="#D8E6EA" />
			<rect x={0} y={1130} width={W} height={H - 1130} fill="#9AA3C7" />
			<rect x={0} y={1124} width={W} height={10} fill={N} />
			{/* fachada pequena e genérica */}
			<rect x={330} y={760} width={420} height={380} fill="#E8D2A8" stroke={N} strokeWidth={SW + 2} />
			<path d="M 300 770 L 540 610 L 780 770 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={470} y={960} width={140} height={180} fill="#6E4527" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			{/* várias pessoas pequenas representando movimento grande, sem nenhum elemento cobrindo os rostos */}
			{[0, 1, 2, 3, 4].map((i) => (
				<Pessoa key={i} x={120 + i * 200} y={1180} s={0.55} tipo={i % 2 ? "mae" : "pai"} expr="neutro" pele="#F2C6A0" cabelo="#4A2F1C" roupa={[COR.coral, COR.turquesa, COR.amarelo, "#6A6A8E", COR.coral][i]} detalhe="#fff" />
			))}
		</Svg>
		<Etq x={640} y={440} texto="movimento grande" cor={COR.amarelo} rot={2} fonte={38} />
	</Cena>
);

// 4. Era 1965, no interior de São Paulo.
const CenaAno: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B58C5A" />
			{/* casinhas simples de interior, sem referência de cidade específica */}
			<rect x={120} y={980} width={220} height={220} fill="#FFE9C7" stroke={N} strokeWidth={SW} />
			<path d="M 100 990 L 230 890 L 360 990 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			<rect x={700} y={1020} width={200} height={180} fill="#D8E6EA" stroke={N} strokeWidth={SW} />
			<path d="M 680 1030 L 800 940 L 920 1030 Z" fill="#6E4527" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
			{Array.from({length: 6}).map((_, i) => (
				<circle key={i} cx={420 + i * 20} cy={700 - (i % 3) * 14} r={34} fill="#CDE8A6" />
			))}
		</Svg>
		<Etq x={60} y={440} texto="1965" cor={COR.amarelo} rot={-3} fonte={80} />
	</Cena>
);

// 5. O dono sonhava em ver aquele negócio sempre cheio.
const CenaSonho: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1240} s={1} tipo="pai" expr="sonhando" {...DONO} bracoE={[-80, -260]} bracoD={[80, -260]} />
			<Nuvem cx={680} cy={620} rx={280} ry={190} />
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<circle key={i} cx={560 + (i % 3) * 140} cy={540 + Math.floor(i / 3) * 140} r={30} fill={[COR.coral, COR.turquesa, COR.amarelo][i % 3]} stroke={N} strokeWidth={3} />
			))}
		</Svg>
		<Pontos de={[500, 900]} para={[560, 760]} />
	</Cena>
);

// 6. Mas os atendentes viviam trocando tudo.
const CenaTrocaTudo: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={0.95} tipo="pai" expr="surpreso" {...ATENDENTE1} bracoD={[220, -380]} bracoE={[-60, -260]} frente={<g transform="translate(160 -380)"><Item x={0} y={0} cor={COR.amarelo} s={0.5} /></g>} />
			<Pessoa x={760} y={1190} s={0.95} tipo="mae" expr="surpreso" espelhar {...ATENDENTE2} bracoD={[-220, -380]} bracoE={[60, -260]} frente={<g transform="translate(-160 -380)"><Item x={0} y={0} cor={COR.turquesa} s={0.5} /></g>} />
			<SetaCruzada x={540} y={900} s={1.1} />
		</Svg>
	</Cena>
);

// 7. Clientes saíam irritados, sem pagar a conta, e o prejuízo se repetia noite após noite.
const CenaClientesIrritados: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={880} cy={480} r={70} fill="#E8E4D0" opacity={0.85} />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#2A2F45" />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1190} s={0.95} tipo="mae" expr="bravo" {...CLIENTE1} bracoD={[200, -420]} bracoE={[-70, -260]} />
			<Pessoa x={700} y={1190} s={0.95} tipo="pai" expr="triste" {...CLIENTE2} bracoE={[-200, -420]} bracoD={[70, -260]} />
			{/* moeda riscada com X: prejuízo */}
			<circle cx={540} cy={760} r={56} fill={COR.amarelo} stroke={N} strokeWidth={6} />
			<g stroke={COR.coral} strokeWidth={14} strokeLinecap="round">
				<line x1={500} y1={720} x2={580} y2={800} />
				<line x1={580} y1={720} x2={500} y2={800} />
			</g>
		</Svg>
	</Cena>
);

// 8. O lugar vivia lotado, mas a confusão virava rotina.
const CenaLotadoConfuso: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B58C5A" />
		</Svg>
		<Svg>
			{/* uma fileira só de mesas e pessoas, bem próximas umas das outras, para passar a ideia de lotado */}
			{[0, 1, 2, 3].map((i) => (
				<Mesa key={`m${i}`} x={130 + i * 280} y={1110} s={0.72} />
			))}
			{[0, 1, 2, 3].map((i) => (
				<Pessoa key={`p${i}`} x={130 + i * 280} y={1140} s={0.58} tipo={i % 2 ? "mae" : "pai"} expr="neutro" pele="#F2C6A0" cabelo="#4A2F1C" roupa={[COR.coral, COR.turquesa, COR.amarelo, "#6A6A8E"][i]} detalhe="#fff" sentada />
			))}
		</Svg>
		<Etq x={640} y={430} texto="lotado" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 9. Toda noite, ele brigava com a equipe, e nada mudava.
const CenaBrigaNoite: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={900} cy={470} r={60} fill="#E8E4D0" opacity={0.85} />
		</Svg>
		<Svg>
			<Pessoa x={360} y={1200} s={1} tipo="pai" expr="bravo" {...DONO} bracoD={[230, -360]} bracoE={[-70, -260]} />
			<Pessoa x={730} y={1200} s={0.95} tipo="pai" expr="triste" {...ATENDENTE1} bracoE={[-230, -360]} bracoD={[70, -260]} />
		</Svg>
	</Cena>
);

// 10. Cansado de brigar com aquilo, ele parou, e ali teve uma ideia que parecia loucura.
const CenaIdeiaLoucura: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1280} s={1.15} tipo="pai" expr="sonhando" {...DONO} bracoE={[-80, -260]} bracoD={[80, -260]} cabecaRot={-4} />
			<circle cx={760} cy={560} r={44} fill={COR.amarelo} stroke={N} strokeWidth={6} />
			<circle cx={840} cy={480} r={24} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			<circle cx={890} cy={420} r={14} fill={COR.amarelo} stroke={N} strokeWidth={4} />
		</Svg>
		<Etq x={60} y={440} texto="loucura?" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 11. Em vez de corrigir o caos, decidiu abraçá-lo. (virada: usada na capa)
export const CenaAbracaCaos: React.FC = () => (
	<Cena fundo="#CFE0F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE0F7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1280} s={1.15} tipo="pai" expr="feliz" {...DONO} bracoE={[-280, -420]} bracoD={[280, -420]} />
			<Item x={300} y={700} cor={COR.coral} s={0.6} />
			<Item x={780} y={700} cor={COR.turquesa} s={0.6} />
			<Item x={540} y={560} cor={COR.amarelo} s={0.6} />
		</Svg>
	</Cena>
);

// 12. Orientou a equipe a servir um pouco de tudo para todo mundo, por um preço fixo.
const CenaPrecoFixo: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={1} tipo="pai" expr="feliz" {...DONO} bracoD={[230, -400]} bracoE={[-70, -260]} />
			<Pessoa x={700} y={1190} s={0.95} tipo="mae" expr="feliz" {...ATENDENTE2} bracoE={[-230, -400]} bracoD={[70, -260]} />
		</Svg>
		<Cartao x={700} y={420} w={330} topo="VALOR" num="FIXO" base="" numFonte={90} baseFonte={1} />
	</Cena>
);

// 13. Cada atendente saía com um item diferente e passava o mesmo em todas as mesas.
const CenaRodizioItens: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
		</Svg>
		<Svg>
			<Mesa x={220} y={1110} s={0.78} />
			<Mesa x={860} y={1110} s={0.78} />
			<Pessoa x={540} y={1190} s={1} tipo="pai" expr="feliz" {...ATENDENTE1} bracoD={[160, -420]} bracoE={[-60, -260]} frente={<g transform="translate(120 -420)"><Item x={0} y={0} cor={COR.coral} s={0.55} /></g>} />
			<Item x={220} y={1080} cor={COR.coral} s={0.4} />
			<Item x={860} y={1080} cor={COR.coral} s={0.4} />
		</Svg>
	</Cena>
);

// 14. Para a surpresa de todos, as pessoas adoraram a novidade, voltavam sempre e traziam amigos.
const CenaAdoraram: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CFE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
		</Svg>
		<Svg>
			{[0, 1, 2, 3, 4, 5].map((i) => (
				<Pessoa key={i} x={140 + i * 165} y={1260} s={0.72} tipo={i % 2 ? "mae" : "pai"} expr="feliz" pele="#F2C6A0" cabelo="#4A2F1C" roupa={[COR.coral, COR.turquesa, COR.amarelo, "#6A6A8E", COR.coral, COR.turquesa][i]} detalhe="#fff" />
			))}
		</Svg>
		<Estrela x={200} y={560} s={0.9} />
		<Estrela x={880} y={540} s={1} />
		<Estrela x={540} y={480} s={0.8} />
	</Cena>
);

// 15. O método se espalhou pelos quatro cantos do país.
const CenaQuatroCantos: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
		</Svg>
		<Svg>
			<circle cx={540} cy={860} r={54} fill={COR.amarelo} stroke={N} strokeWidth={6} />
			{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy], i) => (
				<g key={i}>
					<line x1={540} y1={860} x2={540 + dx * 380} y2={860 + dy * 360} stroke={N} strokeWidth={10} strokeLinecap="round" />
					<circle cx={540 + dx * 380} cy={860 + dy * 360} r={24} fill={COR.coral} stroke={N} strokeWidth={5} />
				</g>
			))}
		</Svg>
		<Etq x={60} y={440} texto="o país inteiro" cor="#fff" rot={-2} fonte={44} />
	</Cena>
);

// 16. O que começou como remendo virou padrão, e ganhou o mundo inteiro.
const CenaGanhouMundo: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			{Array.from({length: 14}).map((_, i) => (
				<circle key={i} cx={(i * 131 + 30) % W} cy={560 + ((i * 197) % 550)} r={3} fill="#fff" opacity={0.6} />
			))}
		</Svg>
		<Svg>
			{/* globo simples e genérico: círculo com meridianos, sem nenhum continente desenhado */}
			<circle cx={540} cy={760} r={260} fill="#9BDDD4" stroke={N} strokeWidth={8} />
			<ellipse cx={540} cy={760} rx={110} ry={260} fill="none" stroke={N} strokeWidth={5} />
			<ellipse cx={540} cy={760} rx={260} ry={90} fill="none" stroke={N} strokeWidth={5} />
			<line x1={280} y1={760} x2={800} y2={760} stroke={N} strokeWidth={5} />
		</Svg>
		<Estrela x={200} y={460} s={0.8} />
		<Estrela x={880} y={480} s={0.9} />
	</Cena>
);

const CenaCtaRodizio: React.FC = () => <CtaDireto tipo="cliente" camisaCor={DONO.roupa} peleCor={DONO.pele} cabeloCor={DONO.cabelo} />;

export const BASE_RODIZIO: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Um erro virou hábito do mundo.", Cena: com({antes: "Um erro virou hábito do ", destaque: "mundo"}, CenaHookRodizioHook)},
	{n: 2, tempo: "2,8 s", titulo: "Não planejado", texto: "Ninguém bolou aquilo de propósito.", Cena: com({antes: "Ninguém bolou aquilo de ", destaque: "propósito"}, CenaNaoPlanejado)},
	{n: 3, tempo: "5,2 s", titulo: "Negócio pequeno", texto: "Nasceu do caos total de um negócio pequeno, onde o movimento era grande, mas a organização nunca acompanhava.", Cena: com({antes: "Nasceu do ", destaque: "caos total"}, CenaNegocioPequeno)},
	{n: 4, tempo: "13,6 s", titulo: "1965", texto: "Era 1965, no interior de São Paulo.", Cena: com({antes: "Era ", destaque: "1965"}, CenaAno)},
	{n: 5, tempo: "16,8 s", titulo: "Sonho", texto: "O dono sonhava em ver aquele negócio sempre cheio.", Cena: com({antes: "O dono sonhava em ver aquele negócio ", destaque: "sempre cheio"}, CenaSonho)},
	{n: 6, tempo: "20,7 s", titulo: "Trocavam tudo", texto: "Mas os atendentes viviam trocando tudo.", Cena: com({antes: "Os atendentes viviam ", destaque: "trocando tudo"}, CenaTrocaTudo)},
	{n: 7, tempo: "23,1 s", titulo: "Clientes irritados", texto: "Clientes saíam irritados, sem pagar a conta, e o prejuízo se repetia noite após noite.", Cena: com({antes: "Clientes saíam irritados, sem pagar a ", destaque: "conta"}, CenaClientesIrritados)},
	{n: 8, tempo: "29,7 s", titulo: "Lotado e confuso", texto: "O lugar vivia lotado, mas a confusão virava rotina.", Cena: com({antes: "O lugar vivia lotado, mas a ", destaque: "confusão virava rotina"}, CenaLotadoConfuso)},
	{n: 9, tempo: "33,2 s", titulo: "Briga de noite", texto: "Toda noite, ele brigava com a equipe, e nada mudava.", Cena: com({antes: "Toda noite, ele brigava com a equipe, e ", destaque: "nada mudava"}, CenaBrigaNoite)},
	{n: 10, tempo: "37 s", titulo: "Ideia de loucura", texto: "Cansado de brigar com aquilo, ele parou, e ali teve uma ideia que parecia loucura.", Cena: com({antes: "Teve uma ideia que parecia ", destaque: "loucura"}, CenaIdeiaLoucura)},
	{n: 11, tempo: "43 s", titulo: "Abraçou o caos", texto: "Em vez de corrigir o caos, decidiu abraçá-lo.", Cena: com({antes: "Em vez de corrigir o caos, decidiu ", destaque: "abraçá-lo"}, CenaAbracaCaos)},
	{n: 12, tempo: "46,3 s", titulo: "Preço fixo", texto: "Orientou a equipe a servir um pouco de tudo para todo mundo, por um preço fixo.", Cena: com({antes: "Para todo mundo, por um ", destaque: "preço fixo"}, CenaPrecoFixo)},
	{n: 13, tempo: "52,1 s", titulo: "Itens do rodízio", texto: "Cada atendente saía com um item diferente e passava o mesmo em todas as mesas.", Cena: com({antes: "Passava o mesmo em ", destaque: "todas as mesas"}, CenaRodizioItens)},
	{n: 14, tempo: "58,5 s", titulo: "Adoraram", texto: "Para a surpresa de todos, as pessoas adoraram a novidade, voltavam sempre e traziam amigos.", Cena: com({antes: "As pessoas ", destaque: "adoraram a novidade"}, CenaAdoraram)},
	{n: 15, tempo: "64 s", titulo: "Quatro cantos", texto: "O método se espalhou pelos quatro cantos do país.", Cena: com({antes: "O método se espalhou pelos ", destaque: "quatro cantos do país"}, CenaQuatroCantos)},
	{n: 16, tempo: "67,4 s", titulo: "Ganhou o mundo", texto: "O que começou como remendo virou padrão, e ganhou o mundo inteiro.", Cena: com({antes: "E ", destaque: "ganhou o mundo inteiro"}, CenaGanhouMundo)},
	{n: 17, tempo: "72,1 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaRodizio},
	{n: 18, tempo: "74,9 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];

// 3 opções (etapa 4A, só para a Parte 1 do TikTok): a certa (Fogo de Chão) + 2 redes de churrascaria
// reais e conhecidas no Brasil, de fama parecida. Alternando a posição da certa (últimas entradas do
// producao.json usaram A e C): aqui a certa fica em B.
export const OPCOES_RODIZIO: [string, string, string] = ["Galpão Crioulo", "Fogo de Chão", "Texas de Brazil"];
