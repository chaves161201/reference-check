import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela, Balao} from "./cenas";
import {CardAnonima, Cartao, Etq, com, CtaDireto} from "./cenasKit";
import {Cena, Svg, Nuvem, Pontos} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Anônima | história 73 (King Camp Gillette / Gillette). Instagram, modelo novo (12/12/2026):
// hook direto na aposta ("Duvido você adivinhar" é só etiqueta na tela), categoria escondida
// (nunca "navalha", "lâmina", "barba", "barbear" nem "aço"). Nome do protagonista, do amigo
// (William Painter) e o produto (lâmina de barbear descartável) ficam para a Parte 2.

const N = COR.navy;
const SW = 6;

export const GILLETTE = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#6E4527", detalhe: "#D9B986"};
export const PAINTER = {pele: "#F2C6A0", cabelo: "#4A2F1C", roupa: "#2F8F83", detalhe: "#FFE135"};

// Fundo de loja simples, época (balcão de madeira, prateleira), sem nome de cidade.
export const FundoLojinha: React.FC<{fundo?: string}> = ({fundo = "#FFE9C7"}) => (
	<Svg>
		<rect width={W} height={H} fill={fundo} />
		<rect x={0} y={1200} width={W} height={H - 1200} fill="#8A5A3C" />
		<rect x={0} y={1194} width={W} height={10} fill={N} />
		<rect x={140} y={1020} width={800} height={190} rx={8} fill="#6E4527" stroke={N} strokeWidth={SW} />
	</Svg>
);

// Rolha genérica (cilindro curto), decoy do primeiro emprego -- não revela a categoria do produto final.
export const Rolha: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-18} y={-40} width={36} height={80} rx={10} fill="#E8C99A" stroke={N} strokeWidth={5} />
		<ellipse cx={0} cy={-40} rx={18} ry={7} fill="#F2DFC0" stroke={N} strokeWidth={4} />
	</g>
);

// 1. Vendia rolhas e vivia com medo do futuro. (hook)
export const CenaHookGillette: React.FC<{hook?: boolean}> = ({hook = true}) => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#2A2F45" />
			<rect x={160} y={1040} width={760} height={180} rx={8} fill="#242A45" stroke="#3A4060" strokeWidth={5} />
		</Svg>
		<Svg>
			{[260, 360, 460, 560, 660, 760].map((x, i) => (
				<Rolha key={i} x={x} y={1040} s={0.85} />
			))}
			<Pessoa x={540} y={1290} s={1.1} tipo="pai" expr="triste" {...GILLETTE} bracoD={[100, -300]} bracoE={[-90, -280]} />
		</Svg>
		{hook && <Etq x={90} y={430} texto="Duvido você adivinhar a empresa" cor={COR.amarelo} rot={-2} fonte={40} />}
	</Cena>
);
const CenaHookGilletteHook: React.FC = () => <CenaHookGillette hook />;

// 2. O salário vinha e ia, sem nenhuma garantia de verdade.
const CenaSalarioIncerto: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#9AA3C7" />
		</Svg>
		<Svg>
			{[[380, 1150, 9], [430, 1170, 5], [480, 1130, 11]].map(([cx, cy, r], i) => (
				<circle key={i} cx={cx as number} cy={cy as number} r={r as number} fill={COR.amarelo} stroke={N} strokeWidth={4} />
			))}
			<Pessoa x={560} y={1290} s={1.05} tipo="pai" expr="triste" {...GILLETTE} bracoD={[90, -260]} bracoE={[-100, -250]} />
		</Svg>
		<div style={{position: "absolute", left: 90, top: 700, transform: "rotate(-7deg)", border: `10px solid ${COR.coral}`, borderRadius: 18, padding: "8px 26px", fontFamily: FONTE, fontWeight: 700, fontSize: 68, color: COR.coral, background: "#E4E7F7", whiteSpace: "nowrap"}}>
			SEM GARANTIA
		</div>
	</Cena>
);

// 3. Final do século 19, nos Estados Unidos, ele queria uma ideia que rendesse dinheiro sem parar.
const CenaEstadosUnidos19: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<g transform="rotate(-3 220 540)">
				<rect x={90} y={420} width={260} height={270} rx={12} fill="#fff" stroke={N} strokeWidth={SW + 2} />
				<rect x={90} y={420} width={260} height={72} rx={12} fill={COR.coral} stroke={N} strokeWidth={SW + 2} />
				<text x={220} y={640} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={82} fill={N}>
					1890s
				</text>
			</g>
		</Svg>
		<Svg>
			<Nuvem cx={740} cy={560} rx={240} ry={150} />
			<text x={740} y={580} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={120} fill={COR.coral}>
				$ $
			</text>
			<Pessoa x={700} y={1300} s={1.05} tipo="pai" expr="pensativo" {...GILLETTE} bracoE={[-80, -300]} bracoD={[70, -260]} />
		</Svg>
		<Etq x={60} y={1000} texto="Estados Unidos" cor="#fff" rot={-3} fonte={46} />
	</Cena>
);

// 4. Um amigo tinha enriquecido vendendo tampinhas descartáveis para garrafas.
const CenaAmigoRico: React.FC = () => (
	<Cena fundo="#CDE8D6">
		<Svg>
			<rect width={W} height={H} fill="#CDE8D6" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#8DBFA0" />
			{/* garrafas genéricas com tampinhas */}
			{[260, 420, 580].map((x, i) => (
				<g key={i}>
					<rect x={x - 30} y={980} width={60} height={200} rx={10} fill="#BFE6F2" stroke={N} strokeWidth={5} />
					<rect x={x - 14} y={940} width={28} height={50} fill="#BFE6F2" stroke={N} strokeWidth={4} />
					<circle cx={x} cy={936} r={16} fill={COR.amarelo} stroke={N} strokeWidth={4} />
				</g>
			))}
		</Svg>
		<Svg>
			<Pessoa x={760} y={1300} s={1.1} tipo="pai" expr="feliz" {...PAINTER} chapeu="#2B1B17" bracoD={[100, -480]} bracoE={[-80, -260]} />
		</Svg>
		<Etq x={60} y={460} texto="enriqueceu" cor={COR.amarelo} rot={-3} fonte={56} />
	</Cena>
);

// 5. Ele deu um conselho: crie algo que as pessoas usem e joguem fora.
const CenaConselho: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={320} y={1300} s={1} tipo="pai" expr="feliz" {...PAINTER} chapeu="#2B1B17" bracoD={[90, -460]} bracoE={[-70, -260]} />
			<Pessoa x={760} y={1300} s={1} tipo="pai" expr="pensativo" {...GILLETTE} bracoE={[-70, -260]} bracoD={[60, -260]} />
		</Svg>
		<Balao x={60} y={430} w={640}>
			Crie algo que jogue fora
		</Balao>
	</Cena>
);

// 6. A frase não saía da cabeça dele de jeito nenhum.
const CenaObsessao: React.FC = () => (
	<Cena fundo="#D9F0FF">
		<Svg>
			<rect width={W} height={H} fill="#D9F0FF" />
		</Svg>
		<Svg>
			<Pontos de={[560, 1000]} para={[560, 760]} />
			<Nuvem cx={560} cy={580} rx={260} ry={150} />
			<text x={560} y={610} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={110} fill={COR.coral}>
				?
			</text>
			<Pessoa x={560} y={1300} s={1.1} tipo="pai" expr="pensativo" {...GILLETTE} bracoE={[-70, -260]} bracoD={[60, -300]} />
		</Svg>
	</Cena>
);

// 7. Toda manhã, pensava nisso enquanto se arrumava com o instrumento comum da época.
const CenaRitualManha: React.FC = () => (
	<Cena fundo="#FFD9A0">
		<Svg>
			<rect width={W} height={H} fill="#FFD9A0" />
			<rect x={0} y={1220} width={W} height={H - 1220} fill="#D9B986" />
			{/* janela com luz da manhã */}
			<rect x={700} y={420} width={260} height={340} fill="#FFF3D0" stroke={N} strokeWidth={SW} />
			<line x1={830} y1={420} x2={830} y2={760} stroke={N} strokeWidth={5} />
			<line x1={700} y1={590} x2={960} y2={590} stroke={N} strokeWidth={5} />
			{/* espelho pequeno */}
			<ellipse cx={360} cy={760} rx={140} ry={180} fill="#E8F4FF" stroke={N} strokeWidth={SW + 2} />
		</Svg>
		<Svg>
			<Pessoa
				x={420}
				y={1300}
				s={1.1}
				tipo="pai"
				expr="neutro"
				{...GILLETTE}
				bracoD={[70, -560]}
				bracoE={[-90, -300]}
				frente={
					<g transform="translate(70 -560) rotate(-30)">
						<rect x={-10} y={-70} width={20} height={140} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
					</g>
				}
			/>
		</Svg>
		<Etq x={70} y={430} texto="todo santo dia" cor="#fff" rot={-3} fonte={44} />
	</Cena>
);

// 8. Era grande, difícil de manusear e vivia precisando de reparo.
const CenaDificilManusear: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
		</Svg>
		<Svg>
			<g transform="translate(540 760) rotate(-18)">
				<rect x={-14} y={-130} width={28} height={260} rx={8} fill="#fff" stroke={N} strokeWidth={SW} />
			</g>
			<Pessoa x={540} y={1300} s={1.05} tipo="pai" expr="bravo" {...GILLETTE} bracoE={[-90, -300]} bracoD={[80, -280]} />
		</Svg>
		<div style={{position: "absolute", left: 640, top: 540, transform: "rotate(8deg)", background: "#fff", border: `8px solid ${N}`, borderRadius: 24, padding: "10px 24px", fontFamily: FONTE, fontWeight: 700, fontSize: 56, color: COR.coral}}>
			CONSERTO
		</div>
		<Etq x={70} y={440} texto="difícil" cor="#fff" rot={-3} fonte={64} />
	</Cena>
);

// 9. Num dia qualquer, se distraiu e se cortou.
const CenaCorte: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{/* passarinho na janela, a distração */}
			<circle cx={820} cy={560} r={70} fill="#E8F4FF" stroke={N} strokeWidth={SW} />
			<ellipse cx={820} cy={560} rx={22} ry={16} fill="#D9A441" stroke={N} strokeWidth={3} />
		</Svg>
		<Svg>
			<Pessoa x={480} y={1300} s={1.1} tipo="pai" expr="surpreso" {...GILLETTE} bracoD={[90, -560]} bracoE={[-80, -280]} cabecaRot={16} />
			<circle cx={540} cy={790} r={9} fill={COR.coral} />
			<circle cx={556} cy={812} r={6} fill={COR.coral} />
		</Svg>
		<Etq x={620} y={960} texto="se cortou!" cor={COR.coral} rot={-4} fonte={52} />
	</Cena>
);

// 10. Ficou bastante irritado com aquilo.
const CenaIrritado: React.FC = () => (
	<Cena fundo="#F7C6CF">
		<Svg>
			<rect width={W} height={H} fill="#F7C6CF" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1340} s={1.5} tipo="pai" expr="bravo" {...GILLETTE} bracoD={[110, -320]} bracoE={[-100, -300]} />
			<circle cx={660} cy={760} r={10} fill={COR.coral} />
		</Svg>
		<div style={{position: "absolute", left: 90, top: 420, transform: "rotate(-6deg)", border: `10px solid ${COR.coral}`, borderRadius: 18, padding: "6px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: 110, color: COR.coral, background: "#F7C6CF"}}>
			AI!
		</div>
	</Cena>
);

// 11. Mas aquilo também o fez pensar bem melhor.
const CenaIdeiaMelhor: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
		</Svg>
		<Svg>
			<Pessoa x={540} y={1300} s={1.4} tipo="pai" expr="surpreso" {...GILLETTE} bracoD={[110, -520]} bracoE={[-100, -400]} />
		</Svg>
		<text x={760} y={480} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={140} fill={COR.amarelo} stroke={N} strokeWidth={6}>
			!
		</text>
		<Estrela x={820} y={420} s={1} />
		<Estrela x={240} y={520} s={0.8} />
	</Cena>
);

// 12. Ali mesmo, sem pensar duas vezes, decidiu agir direto.
const CenaDecisao: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<rect x={0} y={1200} width={W} height={H - 1200} fill="#B8A98C" />
			<rect x={320} y={1060} width={440} height={150} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			<rect x={360} y={1030} width={160} height={70} rx={4} fill="#fff" stroke={N} strokeWidth={4} />
		</Svg>
		<Svg>
			<Pessoa
				x={620}
				y={1300}
				s={1.05}
				tipo="pai"
				expr="feliz"
				{...GILLETTE}
				bracoD={[-40, -480]}
				bracoE={[-100, -300]}
				frente={
					<g transform="translate(-40 -480) rotate(30)">
						<rect x={-6} y={-50} width={12} height={100} rx={4} fill="#6E4527" stroke={N} strokeWidth={4} />
					</g>
				}
			/>
		</Svg>
		<Etq x={620} y={460} texto="decidiu agir" cor={COR.amarelo} rot={3} fonte={48} />
	</Cena>
);

// 13. Ainda com sangue no rosto, esboçou outro projeto: pequeno, seguro e descartável.
const CenaEsboco: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<rect x={300} y={1000} width={480} height={340} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<rect x={340} y={1060} width={120} height={60} rx={10} fill="none" stroke={N} strokeWidth={6} strokeDasharray="8 8" />
			<circle cx={520} cy={1090} r={30} fill="none" stroke={N} strokeWidth={5} strokeDasharray="5 6" />
		</Svg>
		<Svg>
			<Pessoa x={560} y={1340} s={1.05} tipo="pai" expr="pensativo" {...GILLETTE} bracoD={[0, -420]} bracoE={[-90, -300]} />
			<circle cx={600} cy={900} r={8} fill={COR.coral} />
		</Svg>
		<Etq x={60} y={440} texto="pequeno e seguro" cor="#fff" rot={-3} fonte={44} />
	</Cena>
);

// 14. Levou 5 anos para sair do papel.
const CenaCincoAnos: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Cartao x={150} y={650} w={780} topo="LEVOU" num="5" base="ANOS PARA SAIR DO PAPEL" numFonte={170} baseFonte={40} />
	</Cena>
);

// 15. Vendeu milhões de unidades só nos Estados Unidos.
const CenaMilhoes: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={660} r={320} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
		</Svg>
		<Cartao x={150} y={620} w={780} topo="VENDEU" num="MILHÕES" base="DE UNIDADES NOS EUA" numFonte={118} baseFonte={38} />
		<Estrela x={110} y={560} s={1} />
		<Estrela x={920} y={520} s={1.1} />
	</Cena>
);

// 16. O nome dele virou sinônimo do produto que ele mesmo inventou.
const CenaSinonimo: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{Array.from({length: 14}).map((_, i) => {
				const a = (i / 14) * Math.PI * 2;
				return <path key={i} d={`M 540 760 L ${540 + Math.cos(a) * 1000} ${760 + Math.sin(a) * 1000} L ${540 + Math.cos(a + 0.13) * 1000} ${760 + Math.sin(a + 0.13) * 1000} Z`} fill="#FFD9A0" opacity={0.5} />;
			})}
		</Svg>
		<div style={{position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 112, lineHeight: 1.1, color: COR.amarelo, WebkitTextStroke: `14px ${N}`, paintOrder: "stroke fill", textTransform: "uppercase"}}>
			Sinônimo
			<br />
			do produto
		</div>
		<Etq x={300} y={1180} texto="ele mesmo inventou" cor="#fff" rot={-3} fonte={40} />
	</Cena>
);

const CenaCtaDiretoGillette: React.FC = () => <CtaDireto tipo="cliente" camisaCor={GILLETTE.roupa} peleCor={GILLETTE.pele} cabeloCor={GILLETTE.cabelo} />;

export {CenaCorte as CenaCapaGillette};

// 3 opções (só na Parte 1 do TikTok): a certa (Gillette) + 2 marcas reais e conhecidas de lâminas
// descartáveis no Brasil. Posição alternada (ver producao.json: O Boticário usou B; esta usa A).
export const OPCOES_GILLETTE: [string, string, string] = ["Gillette", "Bic", "Prestobarba"];

export const BASE_GILLETTE: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Hook", texto: "Vendia rolhas e vivia com medo do futuro.", Cena: com({antes: "Vendia rolhas e vivia com ", destaque: "medo do futuro"}, CenaHookGilletteHook)},
	{n: 2, tempo: "2,9 s", titulo: "Salário incerto", texto: "O salário vinha e ia, sem nenhuma garantia de verdade.", Cena: com({antes: "Sem nenhuma ", destaque: "garantia de verdade"}, CenaSalarioIncerto)},
	{n: 3, tempo: "6,5 s", titulo: "EUA, séc. 19", texto: "Final do século 19, nos Estados Unidos, ele queria uma ideia que rendesse dinheiro sem parar.", Cena: com({antes: "Uma ideia que rendesse dinheiro ", destaque: "sem parar"}, CenaEstadosUnidos19)},
	{n: 4, tempo: "12 s", titulo: "Amigo rico", texto: "Um amigo tinha enriquecido vendendo tampinhas descartáveis para garrafas.", Cena: com({antes: "Tinha enriquecido vendendo ", destaque: "tampinhas descartáveis"}, CenaAmigoRico)},
	{n: 5, tempo: "15,5 s", titulo: "Conselho", texto: "Ele deu um conselho: crie algo que as pessoas usem e joguem fora.", Cena: com({antes: "Crie algo que as pessoas usem e ", destaque: "joguem fora"}, CenaConselho)},
	{n: 6, tempo: "19,8 s", titulo: "Obsessão", texto: "A frase não saía da cabeça dele de jeito nenhum.", Cena: com({antes: "Não saía da ", destaque: "cabeça"}, CenaObsessao)},
	{n: 7, tempo: "23 s", titulo: "Ritual da manhã", texto: "Toda manhã, pensava nisso enquanto se arrumava com o instrumento comum da época.", Cena: com({antes: "Se arrumava com o ", destaque: "instrumento comum da época"}, CenaRitualManha)},
	{n: 8, tempo: "28,3 s", titulo: "Difícil de usar", texto: "Era grande, difícil de manusear e vivia precisando de reparo.", Cena: com({antes: "Era grande, ", destaque: "difícil de manusear"}, CenaDificilManusear)},
	{n: 9, tempo: "31,8 s", titulo: "O corte", texto: "Num dia qualquer, se distraiu e se cortou.", Cena: com({antes: "Se distraiu e se ", destaque: "cortou"}, CenaCorte)},
	{n: 10, tempo: "34,3 s", titulo: "Irritado", texto: "Ficou bastante irritado com aquilo.", Cena: com({antes: "Ficou bastante ", destaque: "irritado"}, CenaIrritado)},
	{n: 11, tempo: "36,2 s", titulo: "Ideia melhor", texto: "Mas aquilo também o fez pensar bem melhor.", Cena: com({antes: "Também o fez pensar ", destaque: "bem melhor"}, CenaIdeiaMelhor)},
	{n: 12, tempo: "38,6 s", titulo: "Decisão", texto: "Ali mesmo, sem pensar duas vezes, decidiu agir direto.", Cena: com({antes: "Sem pensar duas vezes, ", destaque: "decidiu agir"}, CenaDecisao)},
	{n: 13, tempo: "41,6 s", titulo: "Esboço", texto: "Ainda com sangue no rosto, esboçou outro projeto: pequeno, seguro e descartável.", Cena: com({antes: "Esboçou outro projeto: ", destaque: "pequeno, seguro e descartável"}, CenaEsboco)},
	{n: 14, tempo: "46,5 s", titulo: "5 anos", texto: "Levou 5 anos para sair do papel.", Cena: com({antes: "Levou ", destaque: "5 anos"}, CenaCincoAnos)},
	{n: 15, tempo: "48,5 s", titulo: "Milhões", texto: "Vendeu milhões de unidades só nos Estados Unidos.", Cena: com({antes: "Vendeu ", destaque: "milhões de unidades"}, CenaMilhoes)},
	{n: 16, tempo: "50,8 s", titulo: "Sinônimo", texto: "O nome dele virou sinônimo do produto que ele mesmo inventou.", Cena: com({antes: "Virou ", destaque: "sinônimo do produto"}, CenaSinonimo)},
	{n: 17, titulo: "CTA", tempo: "53,2 s", texto: "Comenta que eu te conto a resposta no direct.", Cena: CenaCtaDiretoGillette},
	{n: 18, titulo: "Card final", tempo: "56 s", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
