import {com} from "./cenasKit";
import {
	CenaAprovado,
	CenaAssistenteVai,
	CenaCacauErrado,
	CenaConcorrentes,
	CenaDesignerUsa,
	CenaEscuro,
	CenaFabricaVidro,
	CenaMuseu,
	CenaPlantasNome,
	CenaPresidenteQuer,
	CenaTeaser,
} from "./cenasCocaColaV2";
import {CenaIconeV3} from "./cenasCocaColaV3";
import {CenaCardP2, CenaCtaP2, CenaRevelacaoCoca, comRotulo, p2} from "./cenasCocaColaP2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Coca-Cola, V3 (12/12/2026). Abre direto na revelação ("Era a Coca-Cola!") e conta o que a
// Parte 1 deixou de fora (Pepsi-Cola entre os concorrentes, Asa Cadler, Root Glass Company, noz de cola e folha de
// coca, Andy Warhol e MoMA). Aqui o nome da empresa, do produto e das pessoas PODE aparecer.
export const QUADROS_COCACOLA_P2V3: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Revela", texto: "Era a Coca-Cola!", Cena: com({antes: "Era a ", destaque: "Coca-Cola"}, p2(CenaRevelacaoCoca))},
	{n: 2, tempo: "1,7 s", titulo: "Engano de biblioteca", texto: "E a garrafa mais famosa do mundo nasceu de um engano de biblioteca.", Cena: com({antes: "Nasceu de um ", destaque: "engano de biblioteca"}, p2(CenaTeaser))},
	{n: 3, tempo: "5,1 s", titulo: "153 marcas de cola", texto: "Em 1917, havia 153 marcas de cola no mercado, entre elas a Pepsi-Cola.", Cena: com({antes: "153 marcas, entre elas a ", destaque: "Pepsi-Cola"}, p2(CenaConcorrentes))},
	{n: 4, tempo: "10,6 s", titulo: "Asa Cadler", texto: "O presidente, Asa Cadler, encomendou uma garrafa exclusiva e deixou o recado:", Cena: com({antes: "O presidente, ", destaque: "Asa Cadler"}, p2(CenaPresidenteQuer))},
	{n: 5, tempo: "15,5 s", titulo: "Inconfundível", texto: "a embalagem deve ser inconfundível, reconhecível até no escuro.", Cena: com({antes: "Reconhecível até no ", destaque: "escuro"}, p2(CenaEscuro))},
	{n: 6, tempo: "19,4 s", titulo: "Root Glass Company", texto: "A fábrica escolhida foi a Root Glass Company, de Indiana.", Cena: com({antes: "A ", destaque: "Root Glass Company"}, p2(CenaFabricaVidro))},
	{n: 7, tempo: "22,8 s", titulo: "Noz de cola e folha de coca", texto: "A ideia era se inspirar na noz de cola e na folha de coca, as plantas que davam nome ao produto.", Cena: com({antes: "Noz de cola e ", destaque: "folha de coca"}, p2(CenaPlantasNome))},
	{n: 8, tempo: "27,8 s", titulo: "Assistente na biblioteca", texto: "Só que o assistente mandado à biblioteca da cidade", Cena: com({antes: "O assistente na ", destaque: "biblioteca"}, p2(CenaAssistenteVai))},
	{n: 9, tempo: "30,3 s", titulo: "Voltou com um cacau", texto: "confundiu tudo e voltou com a ilustração de um cacau.", Cena: com({antes: "Voltou com um ", destaque: "cacau"}, p2(CenaCacauErrado))},
	{n: 10, tempo: "33,2 s", titulo: "Todos aprovaram", texto: "O designer, os donos e a própria Coca-Cola aprovaram,", Cena: com({antes: "Nem a própria ", destaque: "Coca-Cola"}, p2(CenaAprovado))},
	{n: 11, tempo: "36,4 s", titulo: "Forma perfeita", texto: "achando a forma bojuda e cheia de gomos perfeita.", Cena: com({antes: "Bojuda e cheia de ", destaque: "gomos"}, p2(CenaDesignerUsa))},
	{n: 12, tempo: "39,3 s", titulo: "Warhol e MoMA", texto: "Ela virou tema de um quadro de Andy Warhol, exposto no MoMA, em Nova York.", Cena: com({antes: "Um quadro de ", destaque: "Andy Warhol"}, p2(comRotulo(CenaMuseu, "ANDY WARHOL · MoMA", 40, 1128, 560, 38)))},
	{n: 13, tempo: "44,1 s", titulo: "Lição", texto: "Um engano de biblioteca criou a embalagem mais famosa do mundo.", Cena: com({antes: "A embalagem mais ", destaque: "famosa do mundo"}, p2(CenaIconeV3))},
	{n: 14, tempo: "48,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaP2},
	{n: 15, tempo: "53,5 s", titulo: "Card final", texto: "Coca-Cola, Chuta a Empresa", Cena: CenaCardP2},
];
