import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Estrela, Legenda, Marca, Palco, Pos} from "./cenas";
import {Bg, BandeiraEUA, Piso} from "./cenasHistoria";
import {BandeiraJP, Carro, CardOriginal, Cartao, CtaOriginal, Etq, FundoRua, Fumaca, Treme, com} from "./cenasKit";
import {CenaDiscordou, CenaRepresentante, ENG, FundoGaragem} from "./cenasToyota";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Toyota (história 86). Recap rápido + revela a empresa + conta o resto da história.
// Aqui o nome da empresa PODE aparecer (a Parte 1 já foi o "adivinha").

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
	<Palco fundo="#D9F0FF">
		<FundoRua />
		<Treme x={290} y={860} w={620} />
		<Fumaca x={60} y={720} s={1.4} />
		<div style={{position: "absolute", left: 270, top: 810}}>
			<Carro w={620} cor={COR.coral} />
		</div>
		<svg width={90} height={120} viewBox="0 0 90 120" style={{position: "absolute", left: 740, top: 1060}}>
			<path d="M45 6 Q80 56 70 86 Q60 112 45 112 Q30 112 20 86 Q10 56 45 6 Z" fill="#2B2B3A" stroke={COR.navy} strokeWidth={5} />
		</svg>
		<Etq x={300} y={470} texto="Lembra?" cor={COR.amarelo} rot={-3} fonte={96} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaRevela: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#FFD9A0" />
			<Piso y={1180} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 440,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 250,
				lineHeight: 1,
				letterSpacing: 6,
				color: COR.amarelo,
				WebkitTextStroke: `16px ${COR.navy}`,
				paintOrder: "stroke fill",
				textShadow: `0 10px 0 ${COR.navy}`,
			}}
		>
			TOYOTA
		</div>
		<Etq x={380} y={720} texto="Crown" cor="#fff" rot={-3} fonte={84} />
		<div style={{position: "absolute", left: 220, top: 860}}>
			<Carro w={640} taxi cor={COR.amarelo} />
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaGuerra: React.FC = () => (
	<Palco fundo="#DCE3F2">
		<FundoRua />
		<Cartao x={330} y={480} w={420} topo="LOGO APÓS A" num="2ª" base="GUERRA MUNDIAL" numFonte={220} baseFonte={34} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaEuforia: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={860} r={460} fill="#D9F0FF" />
			<Piso y={1170} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<Etq x={190} y={450} texto="Segundo carro" cor={COR.amarelo} rot={-3} fonte={84} />
		<Etq x={170} y={620} texto="Menor e mais econômico" cor="#fff" rot={2} fonte={52} />
		<div style={{position: "absolute", left: 70, top: 900}}>
			<Carro w={430} cor={COR.turquesa} />
		</div>
		<div style={{position: "absolute", left: 540, top: 900}}>
			<Carro w={430} cor={COR.coral} />
		</div>
		<Estrela x={110} y={800} s={80} />
		<Estrela x={910} y={790} s={70} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaDecidiu: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={440} fill="#FFD9A0" />
			<Piso y={1180} cor="#E8C99A" linha="#D9B986" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<BandeiraJP x={90} y={440} w={300} />
			<BandeiraEUA x={690} y={440} w={300} />
			<path d="M410 560 L670 560" stroke={COR.navy} strokeWidth={14} strokeLinecap="round" />
			<path d="M630 520 L680 560 L630 600" stroke={COR.navy} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none" />
		</svg>
		<Etq x={250} y={690} texto="Japão devastado" cor="#fff" rot={-2} fonte={70} />
		<div style={{position: "absolute", left: 220, top: 850}}>
			<Carro w={640} cor={COR.coral} />
		</div>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaKato: React.FC = () => (
	<>
		<CenaRepresentante />
		<Etq x={60} y={430} texto="Seisi Kato" cor={COR.amarelo} rot={-3} fonte={52} />
	</>
);

const CenaEngHumilhados: React.FC = () => (
	<Palco fundo="#DCE3F2">
		<FundoGaragem />
		<Etq x={120} y={450} texto="Engenheiros humilhados" cor={COR.amarelo} rot={-2} fonte={58} />
		<div style={{position: "absolute", left: 340, top: 860}}>
			<Carro w={400} cor={COR.coral} />
		</div>
		<Pos x={150} pesY={1235} largura={320}>
			<Personagem tipo="cliente" expr="triste" largura={320} {...ENG} />
		</Pos>
		<Pos x={930} pesY={1235} largura={320}>
			<Personagem tipo="cliente" expr="pensando" espelhar largura={320} {...ENG} camisaCor="#3B6EA5" />
		</Pos>
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaModelos: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
			<Piso y={1130} cor="#9BDDD4" linha="#8CCDC4" />
		</Bg>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<BandeiraEUA x={420} y={420} w={240} />
		</svg>
		<div style={{position: "absolute", left: 40, top: 760}}>
			<Carro w={560} cor={COR.turquesa} />
		</div>
		<div style={{position: "absolute", left: 470, top: 900}}>
			<Carro w={560} cor={COR.amarelo} />
		</div>
		<Etq x={110} y={660} texto="Corolla" cor="#fff" rot={-3} fonte={76} />
		<Etq x={640} y={810} texto="Celica" cor="#fff" rot={3} fonte={76} />
		<Estrela x={110} y={470} s={90} />
		<Estrela x={900} y={560} s={80} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const Globo: React.FC = () => (
	<svg width={420} height={420} viewBox="0 0 420 420" style={{position: "absolute", left: 540, top: 470}}>
		<circle cx={210} cy={210} r={190} fill="#BFE6F2" stroke={COR.navy} strokeWidth={10} />
		<ellipse cx={210} cy={210} rx={90} ry={190} fill="none" stroke={COR.navy} strokeWidth={7} />
		<line x1={210} y1={20} x2={210} y2={400} stroke={COR.navy} strokeWidth={7} />
		<line x1={20} y1={210} x2={400} y2={210} stroke={COR.navy} strokeWidth={7} />
		<path d="M44 120 Q210 160 376 120" fill="none" stroke={COR.navy} strokeWidth={7} />
		<path d="M44 300 Q210 260 376 300" fill="none" stroke={COR.navy} strokeWidth={7} />
		<circle cx={150} cy={150} r={26} fill={COR.turquesa} stroke={COR.navy} strokeWidth={6} />
		<circle cx={280} cy={260} r={30} fill={COR.amarelo} stroke={COR.navy} strokeWidth={6} />
	</svg>
);

const CenaGlobal: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#9BDDD4" />
			<Piso y={1170} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<Cartao x={80} y={470} w={420} topo="COM" num="30" base="ANOS DE ANTECEDÊNCIA" numFonte={200} baseFonte={30} />
		<Globo />
		<Etq x={290} y={980} texto="Globalização" cor={COR.amarelo} rot={-2} fonte={84} />
		<Marca />
		<Legenda destaque="" />
	</Palco>
);

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={COR.coral} />;
const CenaCard: React.FC = () => <CardOriginal nome="TOYOTA" fonte={240} />;

export const QUADROS_TOYOTA_P2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra do carro que tremia e queimava óleo nos Estados Unidos?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaRecap))},
	{n: 2, tempo: "4,9 s", titulo: "Revela a empresa", texto: "Era o Toyota Crown, e a empresa era a Toyota.", Cena: com({antes: "", destaque: "Toyota Crown"}, p2(CenaRevela))},
	{n: 3, tempo: "7,8 s", titulo: "Pós-guerra", texto: "Tudo começou depois da Segunda Guerra Mundial.", Cena: com({antes: "", destaque: "guerra"}, p2(CenaGuerra))},
	{n: 4, tempo: "10,2 s", titulo: "Segundo carro", texto: "Os americanos viviam uma euforia econômica, e as famílias passaram a comprar um segundo carro, menor e mais econômico, como os da Volkswagen.", Cena: com({antes: "", destaque: "segundo carro"}, p2(CenaEuforia))},
	{n: 5, tempo: "18,3 s", titulo: "Decidiu entrar", texto: "A Toyota percebeu essa tendência e decidiu entrar, mesmo com o Japão devastado pela guerra.", Cena: com({antes: "", destaque: "Japão devastado"}, p2(CenaDecidiu))},
	{n: 6, tempo: "24 s", titulo: "Seisi Kato", texto: "Quando o Crown fracassou, o representante americano, Seisi Kato, recomendou abandonar o mercado antes de queimar a marca.", Cena: com({antes: "", destaque: "abandonar"}, p2(CenaKato, 250))},
	{n: 7, tempo: "31,1 s", titulo: "Discordou", texto: "A matriz discordou.", Cena: com({antes: "A matriz ", destaque: "discordou"}, p2(CenaDiscordou, 250))},
	{n: 8, tempo: "32,5 s", titulo: "Engenheiros humilhados", texto: "No Japão, havia engenheiros humilhados que não descansariam enquanto não resgatassem a imagem de competência da empresa.", Cena: com({antes: "", destaque: "humilhados"}, p2(CenaEngHumilhados))},
	{n: 9, tempo: "39 s", titulo: "Corolla e Celica", texto: "Eles aprenderam com o fracasso e criaram o Corolla e o Celica, pensados para o mercado americano.", Cena: com({antes: "", destaque: "Corolla e Celica"}, p2(CenaModelos))},
	{n: 10, tempo: "45,1 s", titulo: "Globalização", texto: "Com 30 anos de antecedência, a Toyota aprendeu os princípios da globalização: não dá para impor o mesmo produto a mercados diferentes.", Cena: com({antes: "", destaque: "globalização"}, p2(CenaGlobal))},
	{n: 11, tempo: "53 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 12, tempo: "57,5 s", titulo: "Card final", texto: "Toyota, Chuta a Empresa (4,5 s)", Cena: CenaCard},
];
