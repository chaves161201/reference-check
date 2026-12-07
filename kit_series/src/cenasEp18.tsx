import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {IconeBalao, MarcaDagua} from "./Logo";
import {LegendaCtx, LegendaTexto} from "./modo";
import {Balao, Balcao, CenaBiblioteca, CenaSorveteria, Estrela, FundoSorveteria, Legenda, Marca, Palco, Pos} from "./cenas";
import {
	Bg,
	BandeiraEUA,
	Cena1961,
	CenaDecisao,
	CenaGancho,
	CenaInventada,
	CenaNovaYork,
	CenaSonho,
	CenaSoouCerto,
	Globo,
	Piso,
} from "./cenasHistoria";
import type {Quadro} from "./Storyboard";

// Quadro 3: há 30 anos, e mesmo assim ninguém ligava
const CenaTrintaAnos: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={680} pesY={980} largura={470}>
			<Personagem tipo="fabricante" expr="triste" largura={470} />
		</Pos>
		<Balcao />
		<div
			style={{
				position: "absolute",
				left: 110,
				top: 470,
				width: 260,
				borderRadius: 22,
				overflow: "hidden",
				background: "#fff",
				border: `6px solid ${COR.navy}`,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				color: COR.navy,
			}}
		>
			<div style={{background: COR.coral, color: "#fff", fontSize: 46, padding: "6px 0", letterSpacing: 6}}>HÁ</div>
			<div style={{fontSize: 130, lineHeight: 1.1}}>30</div>
			<div style={{background: COR.navy, color: "#fff", fontSize: 46, padding: "4px 0", letterSpacing: 6}}>ANOS</div>
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

// Quadro 4: o problema não era o sorvete
const CenaSorveteOk: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Bg>
			<g transform="translate(150,470) scale(3)">
				<path d="M0 80 L56 80 L28 168 Z" fill="#E0A458" />
				<circle cx={28} cy={58} r={38} fill="#F7A8C4" />
				<circle cx={14} cy={46} r={9} fill="#fff" opacity={0.5} />
			</g>
			<circle cx={430} cy={540} r={92} fill="#2E9E5B" stroke={COR.navy} strokeWidth={8} />
			<path d="M385 540 L422 580 L482 500" fill="none" stroke="#fff" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
		</Bg>
		<Pos x={780} pesY={1235} largura={420}>
			<Personagem tipo="fabricante" expr="neutro" bracoAlto largura={420} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

// Quadro 5: era a origem dele
const CenaOrigem: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Bg>
			<ellipse cx={330} cy={650} rx={300} ry={230} fill="#fff" opacity={0.55} />
			<BandeiraEUA x={110} y={500} w={440} />
			<ellipse cx={330} cy={640} rx={290} ry={215} fill="none" stroke={COR.coral} strokeWidth={14} strokeDasharray="30 18" />
		</Bg>
		<Pos x={770} pesY={1235} largura={380}>
			<Personagem tipo="fabricante" expr="triste" largura={380} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

// Quadro 8: ele podia tentar mudar a cabeça de todo mundo
const CenaPodiaMudar: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={290} pesY={1235} largura={440}>
			<Personagem tipo="fabricante" expr="neutro" bracoAlto largura={440} />
		</Pos>
		<Pos x={790} pesY={1235} largura={380}>
			<Personagem
				tipo="cliente"
				expr="pensando"
				espelhar
				largura={380}
				camisaCor="#3B6EA5"
				peleCor="#F2C6A0"
				cabeloCor="#E3B14C"
			/>
		</Pos>
		<Balao x={90} y={460} w={420}>
			Olha só!
		</Balao>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

// Quadro 14: sinônimo de premium em mais de 50 países
const CenaGloboPremium: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Globo />
		<Pos x={770} pesY={1235} largura={360}>
			<Personagem tipo="fabricante" expr="feliz" item="pote" largura={360} />
		</Pos>
		<div
			style={{
				position: "absolute",
				left: 640,
				top: 440,
				width: 290,
				boxSizing: "border-box",
				textAlign: "center",
				background: "#F2B705",
				border: `6px solid ${COR.navy}`,
				borderRadius: 40,
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 52,
				letterSpacing: 3,
				color: COR.navy,
				padding: "10px 0",
			}}
		>
			PREMIUM
		</div>
		<Estrela x={40} y={760} s={80} />
		<Estrela x={900} y={780} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

// Quadro 15: CTA
const Aviao: React.FC = () => (
	<svg width={260} height={260} viewBox="0 0 200 200" style={{position: "absolute", left: 620, top: 800}}>
		<path d="M10 100 L190 20 L150 180 L100 130 Z" fill="#fff" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
		<path d="M100 130 L190 20 L80 112" fill="#DDEFEC" stroke={COR.navy} strokeWidth={8} strokeLinejoin="round" />
	</svg>
);

const CenaCtaDireto: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 80,
				top: 420,
				width: 860,
				boxSizing: "border-box",
				background: COR.amarelo,
				border: `8px solid ${COR.navy}`,
				borderRadius: 60,
				padding: "26px 30px",
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				color: COR.navy,
				textTransform: "uppercase",
			}}
		>
			<div style={{fontSize: 128, lineHeight: 1.08}}>Comenta aí!</div>
			<div style={{fontSize: 44, lineHeight: 1.15, fontWeight: 600}}>que eu te conto a resposta no direct</div>
		</div>
		<Pos x={380} pesY={1235} largura={350}>
			<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={350} />
		</Pos>
		<Aviao />
		<Marca />
	</Palco>
);

// Quadro 16: card final
const CenaCardEp18: React.FC = () => (
	<Palco fundo={COR.navy}>
		<div
			style={{
				position: "absolute",
				left: 80,
				right: 140,
				top: 0,
				bottom: 0,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				textAlign: "center",
				fontFamily: FONTE,
				textTransform: "uppercase",
			}}
		>
			<IconeBalao size={230} redondo />
			<div style={{width: 160, height: 10, background: COR.amarelo, margin: "50px 0"}} />
			<div style={{fontSize: 118, fontWeight: 700, color: COR.branco, lineHeight: 1.15}}>Oportunidades</div>
			<div style={{fontSize: 118, fontWeight: 700, color: COR.amarelo, lineHeight: 1.15}}>Disfarçadas</div>
			<div style={{fontSize: 76, fontWeight: 300, color: COR.branco, marginTop: 56, letterSpacing: 4}}>
				Você sabe qual é?
			</div>
			<div style={{marginTop: 70, background: "#2A2A44", borderRadius: 999, padding: 6}}>
				<MarcaDagua Icone={IconeBalao} altura={80} />
			</div>
		</div>
	</Palco>
);

const com = (t: LegendaTexto, Cena: React.FC): React.FC => {
	const C: React.FC = () => (
		<LegendaCtx.Provider value={t}>
			<Cena />
		</LegendaCtx.Provider>
	);
	return C;
};

export const QUADROS_EP18: Quadro[] = [
	{n: 1, tempo: "0 s", titulo: "Gancho", texto: "Duvido você adivinhar o nome dessa empresa.", Cena: com({antes: "Duvido você adivinhar o nome ", destaque: "dessa empresa"}, CenaGancho)},
	{n: 2, tempo: "2,3 s", titulo: "Nova York", texto: "No início dos anos 60, em Nova York, um imigrante fazia sorvete de qualidade altíssima.", Cena: com({antes: "Um imigrante fazia sorvete de qualidade ", destaque: "altíssima"}, CenaNovaYork)},
	{n: 3, tempo: "7,5 s", titulo: "30 anos", texto: "Já fazia isso havia 30 anos, e mesmo assim ninguém ligava.", Cena: com({antes: "E mesmo assim ", destaque: "ninguém ligava"}, CenaTrintaAnos)},
	{n: 4, tempo: "11 s", titulo: "Não era o sorvete", texto: "O problema não era o sorvete.", Cena: com({antes: "O problema ", destaque: "não era", depois: " o sorvete"}, CenaSorveteOk)},
	{n: 5, tempo: "12,6 s", titulo: "A origem", texto: "Era a origem dele.", Cena: com({antes: "Era a ", destaque: "origem", depois: " dele"}, CenaOrigem)},
	{n: 6, tempo: "13,8 s", titulo: "O sonho", texto: "As pessoas acreditavam que o melhor sorvete do mundo era o dinamarquês.", Cena: com({antes: "O melhor sorvete era o ", destaque: "dinamarquês"}, CenaSonho)},
	{n: 7, tempo: "17,6 s", titulo: "Decepção", texto: "Então, quando descobriam que o dele era americano, vinha a mesma frase: puxa, jurava que era dinamarquês.", Cena: com({antes: "Puxa, jurava que era ", destaque: "dinamarquês"}, CenaSorveteria)},
	{n: 8, tempo: "23,9 s", titulo: "Podia mudar", texto: "Ele podia tentar mudar a cabeça de todo mundo.", Cena: com({antes: "Ele podia tentar ", destaque: "mudar a cabeça", depois: " de todo mundo"}, CenaPodiaMudar)},
	{n: 9, tempo: "26,5 s", titulo: "Fez o contrário", texto: "Fez o contrário.", Cena: com({antes: "Fez o ", destaque: "contrário"}, CenaDecisao)},
	{n: 10, tempo: "27,6 s", titulo: "Biblioteca", texto: "Foi até uma biblioteca, pesquisou o idioma dinamarquês e inventou uma palavra que soava escandinava.", Cena: com({antes: "Inventou uma palavra que soava ", destaque: "escandinava"}, CenaBiblioteca)},
	{n: 11, tempo: "33,6 s", titulo: "Inventada", texto: "Só que ela não significava nada.", Cena: com({antes: "Só que ela não significava ", destaque: "nada"}, CenaInventada)},
	{n: 12, tempo: "35,4 s", titulo: "Soou certo", texto: "Mas soava exatamente como todo mundo imaginava que um sorvete dinamarquês deveria soar.", Cena: com({antes: "Soava ", destaque: "exatamente", depois: " como esperavam"}, CenaSoouCerto)},
	{n: 13, tempo: "40,3 s", titulo: "1961", texto: "E foi assim que, em 1961, nasceu a grife dos sorvetes finos.", Cena: com({antes: "Em ", destaque: "1961", depois: ", nasceu a grife dos sorvetes finos"}, Cena1961)},
	{n: 14, tempo: "45,3 s", titulo: "Mundo afora", texto: "Hoje, essa marca é sinônimo de sorvete premium em mais de 50 países, com um nome que não existe em idioma nenhum.", Cena: com({antes: "Sorvete ", destaque: "premium", depois: " em mais de 50 países"}, CenaGloboPremium)},
	{n: 15, tempo: "52,3 s", titulo: "CTA", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDireto},
	{n: 16, tempo: "≈ 56 s", titulo: "Card final", texto: "Oportunidades Disfarçadas, Você sabe qual é? (4,5 s)", Cena: CenaCardEp18},
];
