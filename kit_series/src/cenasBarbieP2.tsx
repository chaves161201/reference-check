import React from "react";
import {COR, FONTE} from "./base";
import {Personagem} from "./Personagem";
import {Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, Piso} from "./cenasHistoria";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {BonecaAdulta, Fabrica, FILHA, MAE, PAI, RevistaRecorte, Vitrine} from "./cenasBarbie";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Barbie / Mattel (história 94). Recap rápido + revela a boneca/empresa + informação nova do .md.
// Aqui o nome da boneca, da empresa e das pessoas PODEM aparecer (a Parte 1 já foi o "adivinha").

const Selo: React.FC<{top?: number}> = ({top = 324}) => (
	<div style={{position: "absolute", left: 660, top}}>
		<Etq x={0} y={0} texto="Parte 2" cor={COR.amarelo} rot={2} fonte={46} />
	</div>
);

const p2 = (C: React.FC, top?: number): React.FC => {
	const W2: React.FC = () => (
		<>
			<C />
			<Selo top={top} />
		</>
	);
	return W2;
};

const CenaRecap: React.FC = () => (
	<Palco fundo="#FFF0D6">
		<Bg>
			<Piso y={1230} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Etq x={300} y={420} texto="Lembra?" cor={COR.amarelo} rot={-3} fonte={96} />
		<Pos x={620} pesY={1300} largura={280}>
			<Personagem tipo="cliente" expr="feliz" largura={280} {...FILHA} />
		</Pos>
		<RevistaRecorte x={150} y={700} s={1.3} />
		<RevistaRecorte x={330} y={560} s={0.9} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaRevela: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFD9A0" />
			<circle cx={540} cy={900} r={340} fill="#FFE9C7" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 470,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 190,
				lineHeight: 1,
				letterSpacing: 4,
				color: COR.amarelo,
				WebkitTextStroke: `16px ${COR.navy}`,
				paintOrder: "stroke fill",
				textShadow: `0 10px 0 ${COR.navy}`,
			}}
		>
			BARBIE
		</div>
		<BonecaAdulta x={470} y={730} s={1.05} />
		<Estrela x={110} y={760} s={90} />
		<Estrela x={900} y={700} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaNomes: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<Piso y={1230} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Pos x={280} pesY={1300} largura={380}>
			<Personagem tipo="cliente" expr="feliz" largura={380} {...MAE} />
		</Pos>
		<Pos x={680} pesY={1300} largura={260}>
			<Personagem tipo="cliente" expr="feliz" largura={260} {...FILHA} />
		</Pos>
		<Etq x={80} y={420} texto="Ruth Handler" cor="#fff" rot={-3} fonte={58} />
		<Etq x={620} y={460} texto="Bárbara" cor={COR.amarelo} rot={3} fonte={58} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaSuica: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<Piso y={1280} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Vitrine x={430} y={360} s={1.1} />
		<BonecaAdulta x={540} y={480} s={0.95} />
		<Pos x={180} pesY={1340} largura={340}>
			<Personagem tipo="cliente" expr="surpreso" largura={340} {...MAE} />
		</Pos>
		<Etq x={600} y={300} texto="Suíça, 1956" cor="#fff" rot={-3} fonte={56} />
		<Etq x={640} y={1300} texto="Lili" cor={COR.amarelo} rot={2} fonte={60} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaReferencia: React.FC = () => (
	<Palco fundo="#FFF0D6">
		<Bg>
			<Piso y={1230} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<BonecaAdulta x={260} y={620} s={1.1} />
		<div style={{position: "absolute", left: 0, right: 0, top: 740, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 120, color: COR.navy}}>=</div>
		<BonecaAdulta x={620} y={620} s={1.1} cor="#FFE135" />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCasinhas: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<Piso y={1280} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Fabrica x={200} y={880} w={320} />
		<Pos x={780} pesY={1230} largura={340}>
			<Personagem tipo="cliente" expr="neutro" largura={340} {...PAI} />
		</Pos>
		<Etq x={120} y={470} texto="Elliot" cor="#fff" rot={-3} fonte={64} />
		<Etq x={620} y={520} texto="Mattel" cor={COR.amarelo} rot={3} fonte={64} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaNovaYork: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<Piso y={1280} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Cartao x={700} y={760} w={320} topo="LANÇAMENTO" num="1959" base="NOVA YORK" numFonte={120} baseFonte={38} />
		<Pos x={220} pesY={1340} largura={360}>
			<Personagem tipo="cliente" expr="feliz" bracoAlto largura={360} {...MAE} />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaGrifes: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#FFE98A" />
		</Bg>
		<BonecaAdulta x={460} y={560} s={1.3} cor="#FFE135" />
		<Etq x={70} y={430} texto="Yves Saint-Laurent" cor="#fff" rot={-2} fonte={44} />
		<Etq x={120} y={1180} texto="Dior" cor={COR.amarelo} rot={2} fonte={54} />
		<Etq x={740} y={480} texto="Versace" cor="#fff" rot={3} fonte={48} />
		<Etq x={700} y={1200} texto="Armani" cor={COR.amarelo} rot={-2} fonte={48} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaLicao: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<Piso y={1230} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<Pos x={280} pesY={1300} largura={380}>
			<Personagem tipo="cliente" expr="feliz" largura={380} {...MAE} />
		</Pos>
		<Pos x={680} pesY={1360} largura={260}>
			<Personagem tipo="cliente" expr="feliz" largura={260} {...FILHA} />
		</Pos>
		<Etq x={120} y={420} texto="Observação simples" cor="#fff" rot={-3} fonte={54} />
		<Estrela x={780} y={520} s={90} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={MAE.camisaCor} peleCor={MAE.peleCor} cabeloCor={MAE.cabeloCor} />;
const CenaCard: React.FC = () => <CardOriginal nome="BARBIE" fonte={180} />;

export const QUADROS_BARBIE_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra da mãe que viu a filha recortando fotos de revista em vez de brincar com bonecas bebê?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "7,8 s", titulo: "Revela a marca", texto: "Era a Barbie, da Mattel.", Cena: com({antes: "Era a ", destaque: "Barbie"}, p2(CenaRevela))},
	{n: 3, tempo: "9,5 s", titulo: "Nomes", texto: "A mãe se chamava Ruth Handler, e a filha, Bárbara: foi o apelido dela que deu nome à boneca.", Cena: com({antes: "A mãe se chamava ", destaque: "Ruth Handler"}, p2(CenaNomes))},
	{n: 4, tempo: "16,2 s", titulo: "Suíça e Lili", texto: "Em 1956, numa viagem à Suíça, Ruth avistou numa vitrine uma boneca com rosto e corpo de mulher, chamada Lili.", Cena: com({antes: "Numa vitrine na ", destaque: "Suíça"}, p2(CenaSuica))},
	{n: 5, tempo: "23,8 s", titulo: "Referência", texto: "Era exatamente o que ela sonhava criar, e usou aquilo como referência para o produto final.", Cena: com({antes: "Usou como ", destaque: "referência"}, p2(CenaReferencia))},
	{n: 6, tempo: "29,8 s", titulo: "Casinhas e Elliot", texto: "Ela e o marido, Elliot, fabricavam casinhas de madeira antes de fundar a Mattel.", Cena: com({antes: "O marido ", destaque: "Elliot"}, p2(CenaCasinhas))},
	{n: 7, tempo: "34,8 s", titulo: "Nova York", texto: "O lançamento aconteceu em 1959, numa feira de brinquedos em Nova York.", Cena: com({antes: "Lançamento em ", destaque: "Nova York"}, p2(CenaNovaYork))},
	{n: 8, tempo: "39,3 s", titulo: "Grifes", texto: "A Barbie já foi vestida por grifes como Yves Saint-Laurent, Dior, Versace, Armani e Calvin Klein.", Cena: com({antes: "Vestida por ", destaque: "grifes"}, p2(CenaGrifes))},
	{n: 9, tempo: "45,2 s", titulo: "Lição", texto: "De uma observação simples sobre a própria filha, nasceu o brinquedo mais vendido da história.", Cena: com({antes: "Nasceu o brinquedo ", destaque: "mais vendido"}, p2(CenaLicao))},
	{n: 10, tempo: "50,8 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 11, tempo: "53,8 s", titulo: "Card final", texto: "Barbie, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
