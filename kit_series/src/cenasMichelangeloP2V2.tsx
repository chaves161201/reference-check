import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, Cartao, CtaOriginal, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import {ARTISTA, AUTORIDADE, CONSELHEIRO1, CONSELHEIRO2, Pincel, BlocoMarmore} from "./cenasMichelangeloV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Michelangelo / Capela Sistina (história 128). Aqui o nome do artista, do Papa
// e da obra PODEM aparecer. Mesmo padrão de qualidade da Parte 1: história com tensão e ilustração
// específica por cena, pessoas de pessoasV2.

const N = COR.navy;
const SW = 6;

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

// 1. Parte 2. Lembra do artista que odiava tanto aquele trabalho...
const CenaRecapMichelangelo: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<Pessoa x={420} y={1220} s={1.1} tipo="pai" expr="pensativo" {...ARTISTA} bracoE={[-80, -260]} bracoD={[80, -260]} />
			<ellipse cx={700} cy={620} rx={190} ry={150} fill="#fff" stroke={N} strokeWidth={SW} />
		</Svg>
		<div style={{position: "absolute", left: 620, top: 520, fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral}}>?</div>
	</Cena>
);

// 2. Era Michelangelo Buonarroti, um dos maiores escultores da história.
const CenaRevelacaoMichelangelo: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
		</Svg>
		<Cartao x={130} y={560} w={820} topo="ERA" num="MICHELANGELO" base="BUONARROTI" numFonte={84} baseFonte={40} />
		<Etq x={330} y={900} texto="escultor" cor={COR.amarelo} rot={-2} fonte={44} />
	</Cena>
);

// 3. Quem o convidou, no início, foi o Papa Júlio II.
const CenaPapaJulio: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1220} s={1.15} tipo="pai" expr="feliz" {...AUTORIDADE} chapeu="#FFE135" bracoE={[-90, -260]} bracoD={[90, -260]} />
		</Svg>
		<Cartao x={610} y={500} w={360} topo="O PAPA" num="JÚLIO II" base="" numFonte={84} baseFonte={1} />
	</Cena>
);

// 4. Mas não era para pintar: era para construir o mausoléu do próprio Papa.
export const CenaMausoleu: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
			<rect x={360} y={660} width={360} height={420} rx={10} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
			<path d="M 410 1000 L 540 760 L 670 1000 Z" fill="#E8D2A8" stroke={N} strokeWidth={5} strokeLinejoin="round" />
			<rect x={500} y={900} width={80} height={100} fill="#C9C9D6" stroke={N} strokeWidth={4} />
		</Svg>
		<Etq x={330} y={420} texto="mausoléu" cor={COR.amarelo} rot={-2} fonte={52} />
	</Cena>
);

// 5. Um projeto enorme, do jeito que um escultor sabia fazer.
const CenaEscultorConfiante: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<BlocoMarmore x={700} y={1180} s={1.1} />
			<Pessoa x={320} y={1190} s={1.05} tipo="pai" expr="feliz" {...ARTISTA} bracoD={[190, -400]} bracoE={[-80, -260]} />
		</Svg>
	</Cena>
);

// 6. Conselheiros ciumentos convenceram o Papa a cancelar tudo.
const CenaConselheirosCiumentos: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
		</Svg>
		<Svg>
			<Pessoa x={260} y={1220} s={0.85} tipo="pai" expr="bravo" {...CONSELHEIRO1} bracoE={[-60, -210]} bracoD={[90, -260]} />
			<Pessoa x={440} y={1220} s={0.85} tipo="pai" expr="bravo" {...CONSELHEIRO2} bracoE={[-90, -260]} bracoD={[60, -210]} />
			<Pessoa x={760} y={1210} s={1} tipo="pai" expr="surpreso" {...AUTORIDADE} chapeu="#FFE135" bracoE={[-80, -260]} bracoD={[80, -260]} />
		</Svg>
		<Etq x={550} y={440} texto="inveja" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 7. Michelangelo já tinha começado o trabalho, e temia que cancelar tudo manchasse sua imagem.
const CenaTemiaImagem: React.FC = () => (
	<Cena fundo="#CFCFCF">
		<Svg>
			<rect width={W} height={H} fill="#CFCFCF" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<BlocoMarmore x={720} y={1180} s={0.95} />
			<Pessoa x={320} y={1210} s={1} tipo="pai" expr="triste" {...ARTISTA} bracoE={[-90, -260]} bracoD={[90, -260]} />
		</Svg>
		<Etq x={60} y={430} texto="manchar o nome?" cor={COR.amarelo} rot={-2} fonte={42} />
	</Cena>
);

// 8. Como vingança, ofereceram a ele pintar os afrescos de uma capela pequena, dentro do Vaticano.
const CenaOfertaVaticano: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
			<rect x={600} y={960} width={160} height={120} rx={8} fill="#FFF6E3" stroke={N} strokeWidth={5} />
		</Svg>
		<Svg>
			<Pessoa x={330} y={1220} s={0.95} tipo="pai" expr="feliz" {...AUTORIDADE} chapeu="#FFE135" bracoD={[230, -380]} bracoE={[-80, -260]} frente={<Pincel x={238} y={-386} s={0.6} rot={-10} />} />
			<Pessoa x={760} y={1220} s={1} tipo="pai" expr="surpreso" {...ARTISTA} bracoE={[-80, -260]} bracoD={[80, -260]} />
		</Svg>
		<Etq x={60} y={430} texto="no Vaticano" cor={COR.amarelo} rot={-2} fonte={52} />
	</Cena>
);

// 9. Ele nunca tinha pintado um afresco antes na vida.
const CenaNuncaPintou: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1260} s={1.15} tipo="pai" expr="surpreso" {...ARTISTA} bracoD={[230, -420]} bracoE={[-80, -260]} frente={<Pincel x={230} y={-426} s={0.85} rot={-8} />} />
		</Svg>
		<Etq x={470} y={440} texto="pela 1ª vez" cor={COR.amarelo} rot={-3} fonte={48} />
	</Cena>
);

// 10. A obra que ele tanto odiou é a Capela Sistina. (revelação)
const CenaRevelacaoSistina: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
		</Svg>
		<Estrela x={160} y={560} s={70} />
		<Estrela x={900} y={620} s={80} />
		<Estrela x={540} y={420} s={56} />
		<div style={{position: "absolute", left: 80, right: 80, top: 700, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 112, lineHeight: 1.1, color: COR.amarelo, letterSpacing: 2}}>CAPELA SISTINA</div>
	</Cena>
);

// 11. Hoje, ela recebe mais de 6 milhões de visitantes todo ano.
const CenaVisitantesAno: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Estrela x={540} y={540} s={140} />
		<Cartao x={150} y={640} w={780} topo="MAIS DE" num="6 MILHÕES" base="VISITANTES POR ANO" numFonte={110} baseFonte={36} />
	</Cena>
);

// 12. Quase todos os turistas que passam pelos Museus do Vaticano.
const CenaMuseusVaticano: React.FC = () => (
	<Cena fundo="#CFE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CFE8D6" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#B8A98C" />
			<rect x={220} y={780} width={640} height={400} fill="#E8D2A8" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={260 + i * 120} y={820} width={36} height={360} fill="#fff" stroke={N} strokeWidth={4} />
			))}
			<rect x={160} y={720} width={760} height={60} fill={N} />
		</Svg>
		<div style={{position: "absolute", left: 160, top: 720, width: 760, height: 60, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 36, color: "#fff", letterSpacing: 4}}>MUSEUS DO VATICANO</div>
		<Svg>
			{[150, 300, 780, 930].map((x, i) => (
				<Pessoa key={i} x={x} y={1210} s={0.42} tipo="pai" expr="feliz" pele="#E0B088" cabelo={["#2B1B17", "#6B4226", "#8A8A8A", "#2B1B17"][i]} roupa={["#3B8FD9", "#E8553D", "#2DAF8A", "#9C7CD1"][i]} detalhe="#fff" bracoE={[-40, -220]} bracoD={[40, -220]} />
			))}
		</Svg>
	</Cena>
);

// 13. Ele nunca mais quis pintar de novo.
const CenaNuncaMaisPintou: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#D9B986" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1220} s={1.15} tipo="pai" expr="bravo" {...ARTISTA} bracoE={[-100, -240]} bracoD={[100, -240]} frente={<Pincel x={320} y={30} s={0.8} rot={70} riscado />} />
		</Svg>
	</Cena>
);

// 14. Mas aquele teto que ele odiava virou mais famoso do que qualquer escultura sua. (antes/depois)
const CenaMaisFamoso: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#C9C9D6" />
		</Svg>
		<Svg>
			<BlocoMarmore x={280} y={1150} s={0.8} />
		</Svg>
		<Etq x={60} y={1260} texto="suas esculturas" cor="#fff" rot={-2} fonte={36} />
		<Estrela x={760} y={560} s={150} />
		<Estrela x={920} y={700} s={60} />
		<Estrela x={640} y={720} s={50} />
		<Etq x={640} y={920} texto="a Capela Sistina" cor={COR.amarelo} rot={2} fonte={42} />
	</Cena>
);

const CenaCtaMichelangeloP2: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={ARTISTA.roupa} peleCor={ARTISTA.pele} cabeloCor={ARTISTA.cabelo} />;
const CenaCardMichelangelo: React.FC = () => <CardOriginal nome="CAPELA SISTINA" fonte={130} />;

export const QUADROS_MICHELANGELO_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Lembrete", texto: "Parte 2. Lembra do artista que odiava tanto aquele trabalho, e ficou trancado quatro anos para terminar?", Cena: com({antes: "E ficou trancado quatro anos para ", destaque: "terminar"}, p2(CenaRecapMichelangelo))},
	{n: 2, tempo: "6,3 s", titulo: "Revelação", texto: "Era Michelangelo Buonarroti, um dos maiores escultores da história.", Cena: com({antes: "Era Michelangelo Buonarroti, um dos maiores ", destaque: "escultores"}, p2(CenaRevelacaoMichelangelo))},
	{n: 3, tempo: "10,1 s", titulo: "Papa Júlio II", texto: "Quem o convidou, no início, foi o Papa Júlio II.", Cena: com({antes: "Quem o convidou, no início, foi o ", destaque: "Papa Júlio II"}, p2(CenaPapaJulio))},
	{n: 4, tempo: "14,2 s", titulo: "Mausoléu", texto: "Mas não era para pintar: era para construir o mausoléu do próprio Papa.", Cena: com({antes: "Era para construir o ", destaque: "mausoléu"}, p2(CenaMausoleu))},
	{n: 5, tempo: "18,8 s", titulo: "Projeto de escultor", texto: "Um projeto enorme, do jeito que um escultor sabia fazer.", Cena: com({antes: "Um projeto ", destaque: "enorme"}, p2(CenaEscultorConfiante))},
	{n: 6, tempo: "22,7 s", titulo: "Cancelado por inveja", texto: "Conselheiros ciumentos convenceram o Papa a cancelar tudo.", Cena: com({antes: "Conselheiros ciumentos convenceram o Papa a ", destaque: "cancelar tudo"}, p2(CenaConselheirosCiumentos))},
	{n: 7, tempo: "26,4 s", titulo: "Temia pela imagem", texto: "Michelangelo já tinha começado o trabalho, e temia que cancelar tudo manchasse sua imagem.", Cena: com({antes: "Temia que cancelar tudo ", destaque: "manchasse sua imagem"}, p2(CenaTemiaImagem))},
	{n: 8, tempo: "31,2 s", titulo: "A oferta no Vaticano", texto: "Como vingança, ofereceram a ele pintar os afrescos de uma capela pequena, dentro do Vaticano.", Cena: com({antes: "Uma capela pequena, dentro do ", destaque: "Vaticano"}, p2(CenaOfertaVaticano))},
	{n: 9, tempo: "36,3 s", titulo: "Primeira vez", texto: "Ele nunca tinha pintado um afresco antes na vida.", Cena: com({antes: "Nunca tinha pintado um afresco ", destaque: "antes na vida"}, p2(CenaNuncaPintou))},
	{n: 10, tempo: "39,8 s", titulo: "Revelação: Capela Sistina", texto: "A obra que ele tanto odiou é a Capela Sistina.", Cena: com({antes: "A obra que ele tanto odiou é a ", destaque: "Capela Sistina"}, p2(CenaRevelacaoSistina))},
	{n: 11, tempo: "43,3 s", titulo: "6 milhões de visitantes", texto: "Hoje, ela recebe mais de 6 milhões de visitantes todo ano.", Cena: com({antes: "Mais de ", destaque: "6 milhões de visitantes"}, p2(CenaVisitantesAno))},
	{n: 12, tempo: "47,0 s", titulo: "Museus do Vaticano", texto: "Quase todos os turistas que passam pelos Museus do Vaticano.", Cena: com({antes: "Passam pelos ", destaque: "Museus do Vaticano"}, p2(CenaMuseusVaticano))},
	{n: 13, tempo: "50,5 s", titulo: "Nunca mais pintou", texto: "Ele nunca mais quis pintar de novo.", Cena: com({antes: "Nunca mais quis pintar ", destaque: "de novo"}, p2(CenaNuncaMaisPintou))},
	{n: 14, tempo: "52,8 s", titulo: "Mais famoso", texto: "Mas aquele teto que ele odiava virou mais famoso do que qualquer escultura sua.", Cena: com({antes: "Virou mais ", destaque: "famoso"}, p2(CenaMaisFamoso))},
	{n: 15, tempo: "56,5 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCtaMichelangeloP2},
	{n: 16, tempo: "59 s", titulo: "Card final", texto: "Capela Sistina, Chuta a Empresa (4,5 s)", Cena: CenaCardMichelangelo},
];
