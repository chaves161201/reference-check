import React from "react";
import {COR, H, W} from "./base";
import {CardAnonima, Etq, com, CtaDireto} from "./cenasKit";
import type {Quadro} from "./Storyboard";
import {
	CapaMock,
	CarimboTexto,
	Cena,
	CenaAmigoSugere,
	CenaBancaMasculina,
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
// (o "Duvido você adivinhar" é só etiqueta na tela), "revista" escondida (a narração diz "publicação"),
// sem as 3 opções. Reaproveita as cenas da V2, que já não mostram nome nem logotipo.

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

const CenaCtaDiretoPB: React.FC = () => <CtaDireto tipo="cliente" camisaCor={COR.coral} />;

export const BASE_PLAYBOY_V3: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Quase ficou sem nome.", Cena: com({antes: "Quase ficou sem ", destaque: "nome"}, CenaSemNomeHookTela)},
	{n: 2, tempo: "2,2 s", titulo: "24 horas", texto: "Na véspera do lançamento, tudo mudou em menos de 24 horas.", Cena: com({antes: "Tudo mudou em menos de ", destaque: "24 horas"}, CenaRelogio24h)},
	{n: 3, tempo: "5,3 s", titulo: "Editor, 1953", texto: "Em 1953, nos Estados Unidos, um editor de 27 anos trabalhava numa publicação infantil.", Cena: com({antes: "Um editor de ", destaque: "27 anos"}, CenaEditorInfantil)},
	{n: 4, tempo: "10 s", titulo: "Espaço vazio", texto: "Ele enxergou um espaço vazio.", Cena: com({antes: "Ele enxergou um espaço ", destaque: "vazio"}, CenaEspacoVazio)},
	{n: 5, tempo: "12 s", titulo: "Público masculino", texto: "Não existia nada de qualidade para o público masculino adulto.", Cena: com({antes: "Para o público ", destaque: "masculino adulto"}, CenaBancaMasculina)},
	{n: 6, tempo: "15,5 s", titulo: "Comprou fotos", texto: "Juntou quinhentos dólares com amigos e comprou fotos de uma modelo desconhecida.", Cena: com({antes: "Juntou ", destaque: "quinhentos dólares"}, CenaCompraFotos)},
	{n: 7, tempo: "20 s", titulo: "Nome ocupado", texto: "Na véspera de lançar, descobriu que o nome escolhido já pertencia a outra publicação.", Cena: com({antes: "O nome escolhido já pertencia a ", destaque: "outra publicação"}, CenaNomeOcupado)},
	{n: 8, tempo: "25,5 s", titulo: "Rabiscos", texto: "Rabiscou nomes, nenhum convencia.", Cena: com({antes: "Rabiscou nomes, ", destaque: "nenhum convencia"}, CenaRabiscos)},
	{n: 9, tempo: "27,2 s", titulo: "Amigo sugere", texto: "Um amigo sugeriu um nome novo.", Cena: com({antes: "Um amigo sugeriu um nome ", destaque: "novo"}, CenaAmigoSugere)},
	{n: 10, tempo: "29 s", titulo: "Fábrica de carro", texto: "Ele hesitou, achava que era nome de fábrica de carro.", Cena: com({antes: "Achava que era nome de ", destaque: "fábrica de carro"}, CenaPensaFabrica)},
	{n: 11, tempo: "32 s", titulo: "Fábrica falida", texto: "O amigo respondeu que a fábrica tinha falido fazia anos.", Cena: com({antes: "A fábrica tinha ", destaque: "falido fazia anos"}, CenaFabricaFalida)},
	{n: 12, tempo: "35 s", titulo: "Nome ficou", texto: "Ainda assim, o nome ficou.", Cena: com({antes: "Ainda assim, o nome ", destaque: "ficou"}, CenaNomeFicou)},
	{n: 13, tempo: "36,6 s", titulo: "Dezembro de 1953", texto: "A primeira edição saiu em dezembro daquele ano.", Cena: com({antes: "A primeira edição saiu em ", destaque: "dezembro"}, CenaImpressao)},
	{n: 14, tempo: "39 s", titulo: "Sem número", texto: "Ele estava tão inseguro que nem numerou essa primeira edição.", Cena: com({antes: "Nem ", destaque: "numerou"}, CenaSemNumero)},
	{n: 15, tempo: "42,5 s", titulo: "Números", texto: "Dos 69.500 exemplares impressos, 54.175 foram vendidos em poucas semanas.", Cena: com({antes: "", destaque: "69.500 impressos, 54.175 vendidos"}, CenaNumeros)},
	{n: 16, tempo: "46,3 s", titulo: "Porta-voz", texto: "Virou o maior porta-voz do universo masculino.", Cena: com({antes: "O maior ", destaque: "porta-voz do universo masculino"}, CenaPortaVoz)},
	{n: 17, tempo: "50 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoPB},
	{n: 18, tempo: "53,8 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
