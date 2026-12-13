import React from "react";
import {COR, H, W} from "./base";
import {CardAnonima, Etq, com, CtaDireto} from "./cenasKit";
import type {Quadro} from "./Storyboard";
import {
	BancaRevistas,
	CapaMock,
	CarimboTexto,
	Cena,
	CenaAmigoSugere,
	CenaCompraFotos,
	CenaEditorInfantil,
	CenaEspacoVazio,
	CenaFabricaFalida,
	CenaImpressao,
	CenaNomeFicou,
	CenaNomeOcupado,
	CenaNumeros,
	CenaPensaFabrica,
	CenaPortaVoz,
	CenaRabiscos,
	CenaRelogio24h,
	Svg,
} from "./cenasPlayboyV2";

// Anônima | história 78 (Hugh Hefner / Playboy). VERSÃO 3 (13/12/2026, Instagram): hook direto na aposta
// (o "Duvido você adivinhar" é só etiqueta na tela), sem falar de público masculino nem de modelo (pedido do
// usuário: "uma revista famosa dos Estados Unidos que quase ficou sem nome"), sem as 3 opções. Reaproveita as cenas da V2, que já não mostram nome nem logotipo.

const N = COR.navy;

// 1. Quase ficou sem nome. (etiqueta do hook na tela)
export const CenaSemNomeHook: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<CapaMock x={540} y={960} s={1.25} titulo="borrado" />
		</Svg>
		<CarimboTexto texto="SEM NOME?" cor={COR.coral} top={560} left={240} fonte={96} />
		{hook && <Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaSemNomeHookTela: React.FC = () => <CenaSemNomeHook hook />;

// 14. Ele estava tão inseguro que nem numerou essa primeira edição.
export const CenaSemNumero: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#D9B986" />
			<CapaMock x={540} y={900} s={1.4} titulo="vazio" cor="#9C7CD1" />
			<rect x={380} y={560} width={320} height={80} rx={10} fill="#fff" stroke={N} strokeWidth={5} />
			<text x={540} y={620} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={60} fill={N}>
				Nº ?
			</text>
		</Svg>
		<CarimboTexto texto="SEM NÚMERO" cor={COR.coral} rot={-8} top={400} left={250} fonte={84} />
	</Cena>
);

// 5. A sociedade americana era conservadora, e as editoras evitavam o risco.
export const CenaEvitavamRisco: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#9AA3C7" />
			<rect x={100} y={700} width={880} height={480} rx={10} fill="#B9824F" stroke={N} strokeWidth={8} />
			{[0, 1, 2, 3].map((i) => (
				<g key={i} transform={`translate(${200 + i * 215} 860)`}>
					<BancaRevistas tipo={(["esporte", "carro", "caca", "esporte"] as const)[i]} />
				</g>
			))}
		</Svg>
		<CarimboTexto texto="EVITAR O RISCO" cor={COR.coral} rot={-6} top={440} left={140} fonte={96} />
	</Cena>
);

const CenaCtaDiretoPB: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_PLAYBOY_V3: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Uma revista famosa quase ficou sem nome.", Cena: com({antes: "Uma revista famosa quase ficou sem ", destaque: "nome"}, CenaSemNomeHookTela)},
	{n: 2, tempo: "2,6 s", titulo: "24 horas", texto: "Na véspera do lançamento, tudo mudou em menos de 24 horas.", Cena: com({antes: "Tudo mudou em menos de ", destaque: "24 horas"}, CenaRelogio24h)},
	{n: 3, tempo: "6 s", titulo: "Editor, 1953", texto: "Em 1953, nos Estados Unidos, um editor de 27 anos trabalhava numa revista infantil.", Cena: com({antes: "Um editor de ", destaque: "27 anos"}, CenaEditorInfantil)},
	{n: 4, tempo: "10,6 s", titulo: "Espaço vazio", texto: "Ele enxergou um espaço vazio no mercado.", Cena: com({antes: "Ele enxergou um espaço ", destaque: "vazio"}, CenaEspacoVazio)},
	{n: 5, tempo: "12,8 s", titulo: "Evitavam o risco", texto: "A sociedade americana era conservadora, e as editoras evitavam o risco.", Cena: com({antes: "As editoras evitavam o ", destaque: "risco"}, CenaEvitavamRisco)},
	{n: 6, tempo: "16,5 s", titulo: "Comprou fotos", texto: "Juntou quinhentos dólares com amigos e comprou fotos para a primeira edição.", Cena: com({antes: "Juntou ", destaque: "quinhentos dólares"}, CenaCompraFotos)},
	{n: 7, tempo: "20,5 s", titulo: "Nome ocupado", texto: "Na véspera de lançar, descobriu que o nome escolhido já pertencia a outra revista.", Cena: com({antes: "O nome escolhido já pertencia a ", destaque: "outra revista"}, CenaNomeOcupado)},
	{n: 8, tempo: "25,5 s", titulo: "Rabiscos", texto: "Rabiscou nomes, nenhum convencia.", Cena: com({antes: "Rabiscou nomes, ", destaque: "nenhum convencia"}, CenaRabiscos)},
	{n: 9, tempo: "27,2 s", titulo: "Amigo sugere", texto: "Um amigo sugeriu um nome novo.", Cena: com({antes: "Um amigo sugeriu um nome ", destaque: "novo"}, CenaAmigoSugere)},
	{n: 10, tempo: "29 s", titulo: "Fábrica de carro", texto: "Ele hesitou, achava que era nome de fábrica de carro.", Cena: com({antes: "Achava que era nome de ", destaque: "fábrica de carro"}, CenaPensaFabrica)},
	{n: 11, tempo: "32 s", titulo: "Fábrica falida", texto: "O amigo respondeu que a fábrica tinha falido fazia anos.", Cena: com({antes: "A fábrica tinha ", destaque: "falido fazia anos"}, CenaFabricaFalida)},
	{n: 12, tempo: "35 s", titulo: "Nome ficou", texto: "Ainda assim, o nome ficou.", Cena: com({antes: "Ainda assim, o nome ", destaque: "ficou"}, CenaNomeFicou)},
	{n: 13, tempo: "36,6 s", titulo: "Dezembro de 1953", texto: "A primeira edição saiu em dezembro daquele ano.", Cena: com({antes: "A primeira edição saiu em ", destaque: "dezembro"}, CenaImpressao)},
	{n: 14, tempo: "39 s", titulo: "Números", texto: "Dos 69.500 exemplares impressos, 54.175 foram vendidos em poucas semanas.", Cena: com({antes: "", destaque: "69.500 impressos, 54.175 vendidos"}, CenaNumeros)},
	{n: 15, tempo: "43 s", titulo: "Uma das maiores", texto: "Ela chegou a ser uma das maiores revistas do mundo.", Cena: com({antes: "Uma das ", destaque: "maiores revistas do mundo"}, CenaPortaVoz)},
	{n: 16, tempo: "46,8 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoPB},
	{n: 17, tempo: "50,6 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
