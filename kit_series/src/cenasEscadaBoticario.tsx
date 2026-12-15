import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardAnonima, Cartao, Etq, com} from "./cenasKit";
import {Cena, Svg} from "./cenasBarbieV2";
import {Pessoa} from "./pessoasV2";
import type {Quadro} from "./Storyboard";

// Escada (teste, 15/12/2026) | história 47 (O Boticário). Empresa secreta até a última frase: nenhuma cena traz o nome
// nem logotipo antes da revelação (a cena 18 mostra só o nome em texto, sem logotipo de verdade).

const N = COR.navy;
const SW = 6;

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#FFFFFF", detalhe: "#9AA3C7"};
const CLIENTE1 = {pele: "#E0B088", cabelo: "#2B1B17", roupa: "#C46A4A", detalhe: "#fff"};
const CLIENTE2 = {pele: "#C78A5E", cabelo: "#1C1C1C", roupa: "#7A5C8A", detalhe: "#fff"};
const CLIENTE3 = {pele: "#F2C6A0", cabelo: "#B5651D", roupa: "#3B6EA5", detalhe: "#fff"};
const COMISSARIA = {pele: "#E0B088", cabelo: "#4A2F1C", roupa: "#1F3A6B", detalhe: COR.amarelo};

const Chao: React.FC<{y?: number; cor?: string}> = ({y = 1200, cor = "#9AA3C7"}) => <rect x={0} y={y} width={W} height={H - y} fill={cor} />;

// Frasco de creme / xampu genéricos (sem marca).
const Creme: React.FC<{x: number; y: number; cor?: string; s?: number}> = ({x, y, cor = "#F4A6A6", s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-26} y={-60} width={52} height={60} rx={10} fill={cor} stroke={N} strokeWidth={5} />
		<rect x={-18} y={-78} width={36} height={20} rx={5} fill="#fff" stroke={N} strokeWidth={5} />
	</g>
);
const Xampu: React.FC<{x: number; y: number; cor?: string; s?: number}> = ({x, y, cor = "#9BD0F0", s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-20} y={-100} width={40} height={100} rx={12} fill={cor} stroke={N} strokeWidth={5} />
		<rect x={-12} y={-118} width={24} height={20} rx={5} fill="#fff" stroke={N} strokeWidth={5} />
	</g>
);
const Perfume: React.FC<{x: number; y: number; cor?: string; s?: number}> = ({x, y, cor = "#C9A6F4", s = 1}) => (
	<g transform={`translate(${x} ${y}) scale(${s})`}>
		<rect x={-34} y={-70} width={68} height={70} rx={10} fill={cor} stroke={N} strokeWidth={5} />
		<rect x={-12} y={-92} width={24} height={24} rx={5} fill={COR.amarelo} stroke={N} strokeWidth={5} />
	</g>
);

// Rótulo colecionável de cada etapa ("Esse é...").
const Rotulo: React.FC<{texto: string; y?: number}> = ({texto, y = 430}) => <Etq x={70} y={y} texto={texto} cor={COR.amarelo} rot={-3} fonte={54} />;

// Ladeira íngreme com a lojinha no meio.
const Ladeira: React.FC<{lojas?: number}> = ({lojas = 1}) => (
	<Svg>
		<rect width={W} height={H} fill="#CFE8F7" />
		<path d={`M 0 1130 L 0 1000 L ${W} 640 L ${W} 1130 Z`} fill="#B8A98C" stroke={N} strokeWidth={SW + 2} strokeLinejoin="round" />
		<path d={`M 0 1000 L ${W} 640`} stroke={N} strokeWidth={SW + 2} />
		{Array.from({length: lojas}).map((_, i) => {
			const x = lojas === 1 ? 520 : 140 + i * 190;
			const y = 1000 - (x / W) * 360;
			return (
				<g key={i} transform={`translate(${x} ${y})`}>
					<rect x={-70} y={-150} width={150} height={150} fill={["#E8553D", "#F4C95D", "#7FD1C7", "#C9A6F4", "#9BD0F0"][i % 5]} stroke={N} strokeWidth={SW} />
					<path d="M -85 -150 L -5 -200 L 95 -150 Z" fill="#8A5A3C" stroke={N} strokeWidth={SW} strokeLinejoin="round" />
					<rect x={-20} y={-90} width={50} height={90} fill="#FFF6E3" stroke={N} strokeWidth={5} />
				</g>
			);
		})}
	</Svg>
);

// 1. Como criar uma empresa que vende quase 40 bilhões de reais por ano?
const CenaGancho: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<path d="M 540 260 L 220 860 L 860 860 Z" fill="#242A45" opacity={0.7} />
			<Chao cor="#2A2F45" y={1160} />
			{/* lojinha minúscula lá embaixo */}
			<g transform="translate(540 1160)">
				<rect x={-60} y={-90} width={120} height={90} fill="#FFF6E3" stroke={N} strokeWidth={SW} />
				<rect x={-70} y={-120} width={140} height={34} fill="#E8553D" stroke={N} strokeWidth={SW} />
				<rect x={-16} y={-58} width={32} height={58} fill="#8A5A3C" stroke={N} strokeWidth={5} />
			</g>
		</Svg>
		<Cartao x={110} y={470} w={860} topo="UMA EMPRESA DE" num="QUASE 40 BI" base="DE REAIS POR ANO" numFonte={150} baseFonte={40} />
	</Cena>
);

// Cena da capa: a lojinha minúscula embaixo de um cartão com o número absurdo (sem fundo escuro).
export const CenaLojasCapa: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<Chao cor="#D9B986" y={1100} />
			<g transform="translate(540 1100)">
				<rect x={-110} y={-170} width={220} height={170} fill="#FFF6E3" stroke={N} strokeWidth={SW + 2} />
				<rect x={-125} y={-215} width={250} height={56} fill="#E8553D" stroke={N} strokeWidth={SW + 2} />
				<rect x={-28} y={-110} width={56} height={110} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
			</g>
		</Svg>
		<Cartao x={110} y={470} w={860} topo="UMA EMPRESA DE" num="QUASE 40 BI" base="DE REAIS POR ANO" numFonte={150} baseFonte={40} />
	</Cena>
);

// 2. Primeiro, uma lojinha que não feche. Fica até o final pra ver qual empresa a gente criou.
export const CenaLojinha: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			<Chao cor="#D9B986" />
			<g transform="translate(540 1190)">
				<rect x={-200} y={-300} width={400} height={300} fill="#FFF6E3" stroke={N} strokeWidth={SW + 2} />
				<rect x={-225} y={-370} width={450} height={80} fill="#E8553D" stroke={N} strokeWidth={SW + 2} />
				<rect x={-50} y={-210} width={100} height={210} fill="#8A5A3C" stroke={N} strokeWidth={SW} />
				<rect x={-170} y={-250} width={90} height={110} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
				<rect x={80} y={-250} width={90} height={110} fill="#BFE6F2" stroke={N} strokeWidth={SW} />
				<rect x={-62} y={-420} width={124} height={44} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
				<text x={0} y={-388} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={30} fill={N}>
					ABERTO
				</text>
			</g>
		</Svg>
		<Etq x={110} y={440} texto="fica até o final" cor="#fff" rot={-3} fonte={52} />
	</Cena>
);

// 3. Fim dos anos 1970, Curitiba. Você é recém-formado em bioquímica e quer abrir uma farmácia de manipulação.
const CenaFormado: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<Chao y={1100} cor="#B8A98C" />
			{/* prateleiras de manipulação: frascos e um pilão */}
			<rect x={560} y={560} width={400} height={16} fill="#8A5A3C" stroke={N} strokeWidth={5} />
			<rect x={560} y={760} width={400} height={16} fill="#8A5A3C" stroke={N} strokeWidth={5} />
			{[0, 1, 2, 3].map((i) => (
				<g key={i} transform={`translate(${600 + i * 95} 560)`}>
					<rect x={-26} y={-90} width={52} height={90} rx={12} fill={["#7FD1C7", "#F4A6A6", "#9BD0F0", "#F4C95D"][i]} stroke={N} strokeWidth={5} />
				</g>
			))}
			<path d="M 640 760 Q 640 700 700 700 Q 760 700 760 760 Z" fill="#C9C9D6" stroke={N} strokeWidth={6} />
			<rect x={700} y={650} width={20} height={80} rx={8} fill="#8A5A3C" stroke={N} strokeWidth={5} transform="rotate(25 710 700)" />
		</Svg>
		<Svg>
			<Pessoa
				x={330}
				y={1190}
				s={1.05}
				tipo="pai"
				expr="feliz"
				{...VOCE}
				bracoD={[110, -430]}
				bracoE={[-30, -250]}
				frente={
					<g transform="translate(110 -430)">
						<rect x={-60} y={-18} width={120} height={36} rx={6} fill="#FFF6E3" stroke={N} strokeWidth={5} transform="rotate(-20)" />
						<circle cx={0} cy={0} r={9} fill={COR.coral} stroke={N} strokeWidth={4} />
					</g>
				}
			/>
		</Svg>
		<Etq x={70} y={430} texto="Curitiba, anos 1970" cor={COR.amarelo} rot={-3} fonte={50} />
	</Cena>
);

// 4. Só consegue pagar um ponto no meio de uma ladeira íngreme. Aluguel barato, porque ninguém sobe ali.
const CenaLadeira: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Ladeira />
		<Svg>
			<Pessoa x={250} y={1190} s={0.8} tipo="pai" expr="triste" {...CLIENTE2} bracoE={[-40, -200]} bracoD={[60, -180]} />
			<g transform="translate(540 700)">
				<rect x={-90} y={-40} width={180} height={64} rx={8} fill="#fff" stroke={N} strokeWidth={5} />
				<text x={0} y={5} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={34} fill={COR.coral}>
					ALUGA-SE
				</text>
			</g>
		</Svg>
		<Etq x={90} y={440} texto="aluguel barato" cor="#fff" rot={-3} fonte={52} />
	</Cena>
);

// 5. Esse é o ponto que ninguém quer. (rótulo 1)
export const CenaRotulo1: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Ladeira />
		<Svg>
			<Pessoa x={260} y={1190} s={0.8} tipo="pai" expr="triste" {...CLIENTE2} bracoE={[-40, -200]} bracoD={[60, -180]} />
			<Pessoa x={860} y={1190} s={0.8} tipo="mae" expr="neutro" {...CLIENTE1} bracoE={[-40, -200]} bracoD={[40, -190]} />
		</Svg>
		<Rotulo texto="Esse é o ponto que ninguém quer" y={440} />
	</Cena>
);

// 6. Mas quem sobe a ladeira não quer descer e subir de novo. As clientes esperam o remédio dentro da loja.
const CenaEspera: React.FC = () => (
	<Cena fundo="#F3E6D0">
		<Svg>
			<rect width={W} height={H} fill="#F3E6D0" />
			<Chao y={1100} cor="#9B6B43" />
			{/* janela mostrando a ladeira lá fora */}
			<rect x={600} y={440} width={340} height={300} rx={10} fill="#CFE8F7" stroke={N} strokeWidth={8} />
			<path d="M 600 700 L 940 520" stroke={N} strokeWidth={6} />
			<path d="M 600 740 L 600 700 L 940 520 L 940 740 Z" fill="#B8A98C" />
			{/* balcão */}
			<rect x={80} y={900} width={460} height={200} fill="#8A5A3C" stroke={N} strokeWidth={SW + 2} />
			<Creme x={180} y={900} />
			<g transform="translate(400 900)">
				<rect x={-22} y={-70} width={44} height={70} rx={10} fill="#CDEBF5" stroke={N} strokeWidth={5} />
				<rect x={-26} y={-88} width={52} height={20} rx={5} fill={COR.coral} stroke={N} strokeWidth={5} />
			</g>
		</Svg>
		<Svg>
			<Pessoa x={780} y={1190} s={1.0} tipo="mae" expr="neutro" {...CLIENTE1} bracoE={[-50, -220]} bracoD={[60, -400]} />
			<Pessoa x={300} y={1190} s={0.95} tipo="pai" expr="feliz" {...VOCE} bracoD={[100, -260]} bracoE={[-30, -230]} />
		</Svg>
		<Etq x={70} y={430} texto="esperando o remédio" cor="#fff" rot={-3} fonte={50} />
	</Cena>
);

// 7/8. Cremes e xampus na vitrine; clientes experimentando.
const Vitrine: React.FC = () => (
	<Svg>
		<rect width={W} height={H} fill="#FDE3DD" />
		<Chao y={1120} cor="#B98E86" />
		<rect x={80} y={560} width={920} height={20} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<rect x={80} y={780} width={920} height={20} fill="#8A5A3C" stroke={N} strokeWidth={5} />
		<rect x={80} y={560} width={920} height={560} fill="none" stroke={N} strokeWidth={8} />
		{[0, 1, 2, 3, 4].map((i) => (
			<Creme key={`c${i}`} x={180 + i * 180} y={560} cor={["#F4A6A6", "#9BD0F0", "#B7E0B0", "#C9A6F4", "#F4C95D"][i]} />
		))}
		{[0, 1, 2, 3, 4].map((i) => (
			<Xampu key={`x${i}`} x={140 + i * 180} y={780} cor={["#7FD1C7", "#F4A6A6", "#9BD0F0", "#F4C95D", "#C9A6F4"][i]} />
		))}
	</Svg>
);
const CenaVitrine: React.FC = () => (
	<Cena fundo="#FDE3DD">
		<Vitrine />
		<Svg>
			<Pessoa x={300} y={1190} s={0.95} tipo="mae" expr="feliz" {...CLIENTE1} bracoD={[110, -520]} bracoE={[-30, -230]} />
			<Pessoa x={760} y={1190} s={0.95} tipo="mae" expr="surpreso" {...CLIENTE3} bracoE={[-110, -420]} bracoD={[30, -220]} />
		</Svg>
		<Etq x={70} y={440} texto="linha própria" cor={COR.amarelo} rot={-3} fonte={52} />
	</Cena>
);
const CenaRotulo2: React.FC = () => (
	<Cena fundo="#FDE3DD">
		<Vitrine />
		<Svg>
			<Pessoa x={300} y={1190} s={0.95} tipo="mae" expr="feliz" {...CLIENTE1} bracoD={[110, -520]} bracoE={[-30, -230]} />
			<Pessoa x={760} y={1190} s={0.95} tipo="mae" expr="feliz" {...CLIENTE2} bracoE={[-110, -420]} bracoD={[30, -220]} />
		</Svg>
		<Rotulo texto="Essa é a sala de espera que vende" y={440} />
		<Estrela x={900} y={1000} s={1} />
	</Cena>
);

// Aeroporto: pista, avião e saguão.
const Aviao: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
	<g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
		<path d="M -140 0 Q -140 -34 -90 -34 L 120 -34 Q 170 -34 170 0 Q 170 34 120 34 L -90 34 Q -140 34 -140 0 Z" fill="#fff" stroke={N} strokeWidth={6} />
		<path d="M -20 -30 L -90 -110 L -50 -110 L 40 -30 Z" fill="#E4E7F7" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -20 30 L -90 110 L -50 110 L 40 30 Z" fill="#E4E7F7" stroke={N} strokeWidth={6} strokeLinejoin="round" />
		<path d="M -140 -10 L -170 -70 L -120 -34 Z" fill={COR.coral} stroke={N} strokeWidth={6} strokeLinejoin="round" />
		{[0, 1, 2, 3].map((i) => (
			<circle key={i} cx={60 + i * 24} cy={-6} r={7} fill="#9BD0F0" stroke={N} strokeWidth={3} />
		))}
	</g>
);

// 9. Mas uma loja na ladeira só vai até certo ponto. Você escolhe outro ponto desvalorizado: o saguão do aeroporto.
const CenaAeroporto: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<Chao y={1060} cor="#8C97B8" />
			<rect x={0} y={1060} width={W} height={14} fill={N} />
			{/* terminal com janelões */}
			<rect x={60} y={720} width={960} height={340} fill="#E4E7F7" stroke={N} strokeWidth={SW + 2} />
			{[0, 1, 2, 3, 4].map((i) => (
				<rect key={i} x={100 + i * 180} y={770} width={140} height={160} fill="#BFE6F2" stroke={N} strokeWidth={5} />
			))}
			<rect x={380} y={960} width={320} height={100} fill="#FFF6E3" stroke={N} strokeWidth={5} />
			<Aviao x={700} y={560} s={0.9} rot={-8} />
		</Svg>
		<Svg>
			<Pessoa x={190} y={1190} s={0.9} tipo="pai" expr="feliz" {...VOCE} bracoD={[100, -300]} bracoE={[-30, -230]} />
		</Svg>
		<Etq x={70} y={430} texto="outro ponto desvalorizado" cor={COR.amarelo} rot={-3} fonte={46} />
	</Cena>
);

// 10. Na época, ninguém vendia perfume em aeroporto. Esse é o ponto impossível.
const CenaImpossivel: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<Chao y={1100} cor="#B8B8D0" />
			<rect x={560} y={620} width={420} height={480} fill="#fff" stroke={N} strokeWidth={SW + 2} />
			<rect x={560} y={800} width={420} height={14} fill="#8A5A3C" stroke={N} strokeWidth={4} />
			{[0, 1, 2].map((i) => (
				<Perfume key={i} x={650 + i * 130} y={800} cor={["#C9A6F4", "#F4A6A6", "#7FD1C7"][i]} />
			))}
			{[0, 1].map((i) => (
				<Perfume key={`b${i}`} x={715 + i * 130} y={1100} cor={["#9BD0F0", "#F4C95D"][i]} s={1.2} />
			))}
		</Svg>
		<Svg>
			<Pessoa x={250} y={1190} s={0.9} tipo="pai" expr="surpreso" {...CLIENTE2} bracoE={[-30, -220]} bracoD={[110, -420]} />
			<Pessoa x={440} y={1190} s={0.85} tipo="mae" expr="surpreso" {...CLIENTE3} bracoE={[-50, -230]} bracoD={[40, -220]} />
			{/* mala */}
			<rect x={120} y={1100} width={80} height={90} rx={8} fill="#8C3B3B" stroke={N} strokeWidth={5} />
		</Svg>
		<Rotulo texto="Esse é o ponto impossível" y={430} />
	</Cena>
);

// 11. Agora você finalmente tem tudo. Até que: como chegar ao país inteiro sem publicidade tradicional?
const CenaFalsaConclusao: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<Chao cor="#2A2F45" y={1180} />
			<circle cx={760} cy={780} r={290} fill="#2E3558" opacity={0.85} />
			<text x={760} y={930} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={460} fill={COR.amarelo} stroke={N} strokeWidth={8}>
				?
			</text>
		</Svg>
		<Svg>
			<Pessoa x={330} y={1190} s={1.0} tipo="pai" expr="pensativo" {...VOCE} bracoD={[120, -520]} bracoE={[-120, -300]} />
			{/* dois checks */}
			<g transform="translate(130 680)">
				<circle r={60} fill="#7FD1C7" stroke={N} strokeWidth={6} />
				<path d="M -26 0 L -6 22 L 28 -22" fill="none" stroke={N} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
			</g>
			<g transform="translate(540 700)">
				<circle r={60} fill="#7FD1C7" stroke={N} strokeWidth={6} />
				<path d="M -26 0 L -6 22 L 28 -22" fill="none" stroke={N} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
			</g>
		</Svg>
		<Etq x={110} y={430} texto="e o resto do país?" cor="#fff" rot={-3} fonte={52} />
	</Cena>
);

// 12. Passageiros e comissárias compram e levam os produtos para outras cidades. Sem um anúncio, sua marca viaja pelo Brasil.
const CenaComissarias: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Svg>
			<rect width={W} height={H} fill="#CFE8F7" />
			<Chao y={1100} cor="#8C97B8" />
			<Aviao x={640} y={640} s={1.0} rot={-5} />
		</Svg>
		<Svg>
			<Pessoa x={250} y={1190} s={1.0} tipo="mae" expr="feliz" {...COMISSARIA} chapeu="#1F3A6B" bracoD={[110, -400]} bracoE={[-30, -220]} />
			<Pessoa x={560} y={1190} s={0.95} tipo="pai" expr="feliz" {...CLIENTE2} bracoE={[-60, -300]} bracoD={[60, -240]} />
			<Pessoa x={820} y={1190} s={0.9} tipo="mae" expr="feliz" {...CLIENTE3} bracoE={[-60, -300]} bracoD={[50, -230]} />
			{/* sacolas */}
			<g transform="translate(360 1110)">
				<rect x={-34} y={-70} width={68} height={70} fill={COR.coral} stroke={N} strokeWidth={5} />
			</g>
			<g transform="translate(940 1120)">
				<rect x={-30} y={-62} width={60} height={62} fill="#7FD1C7" stroke={N} strokeWidth={5} />
			</g>
		</Svg>
		<Etq x={70} y={430} texto="sem um anúncio" cor="#fff" rot={-3} fonte={52} />
	</Cena>
);

// 13. Essa é a propaganda que voa. (rótulo 3)
const CenaRotulo3: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={780} r={330} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
			<Aviao x={540} y={780} s={1.5} rot={-10} />
			{[[200, 560], [880, 960], [180, 1000], [920, 600]].map(([x, y], i) => (
				<g key={i} transform={`translate(${x} ${y})`}>
					<rect x={-30} y={-52} width={60} height={52} fill={["#E8553D", "#F4C95D", "#C9A6F4", "#9BD0F0"][i]} stroke={N} strokeWidth={5} />
				</g>
			))}
		</Svg>
		<Rotulo texto="Essa é a propaganda que voa" y={420} />
	</Cena>
);

// 14. Mas a procura passa da sua loja. Chegam convites de franquia de outros aeroportos. Essa é a franquia.
const CenaFranquia: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			<Chao y={1100} cor="#B8A98C" />
			{/* envelopes chegando */}
			{[[230, 700, -14], [520, 640, 8], [830, 740, -6], [400, 900, 12]].map(([x, y, r], i) => (
				<g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
					<rect x={-80} y={-50} width={160} height={100} rx={6} fill="#fff" stroke={N} strokeWidth={5} />
					<path d="M -80 -50 L 0 12 L 80 -50" fill="none" stroke={N} strokeWidth={5} />
					<circle cx={52} cy={30} r={12} fill={COR.coral} />
				</g>
			))}
		</Svg>
		<Svg>
			<Pessoa x={760} y={1190} s={1.0} tipo="pai" expr="surpreso" {...VOCE} bracoE={[-110, -480]} bracoD={[50, -240]} />
			<Pessoa x={300} y={1190} s={0.9} tipo="mae" expr="feliz" {...COMISSARIA} chapeu="#1F3A6B" bracoD={[90, -260]} bracoE={[-30, -230]} />
		</Svg>
		<Rotulo texto="Essa é a franquia" y={430} />
	</Cena>
);

// 15. Na época, eram 2.400 lojas em 24 países.
const CenaLojas: React.FC = () => (
	<Cena fundo="#7FD1C7">
		<Svg>
			<rect width={W} height={H} fill="#7FD1C7" />
			<circle cx={540} cy={760} r={340} fill="none" stroke="#fff" strokeWidth={6} opacity={0.6} />
			<path d="M 200 760 L 880 760 M 540 420 L 540 1100" stroke="#fff" strokeWidth={4} opacity={0.5} />
		</Svg>
		<Cartao x={150} y={470} w={780} topo="NA ÉPOCA" num="2.400 LOJAS" base="EM 24 PAÍSES" numFonte={120} baseFonte={40} />
		<Estrela x={130} y={900} s={1} />
		<Estrela x={900} y={420} s={0.9} />
	</Cena>
);

// 16. Em 2025, o grupo chegou a 38 bilhões de reais em vendas ao consumidor.
const CenaVendas: React.FC = () => (
	<Cena fundo="#171A2E">
		<Svg>
			<rect width={W} height={H} fill="#171A2E" />
			<circle cx={540} cy={760} r={340} fill="#242A45" opacity={0.8} />
			<Chao cor="#2A2F45" y={1180} />
		</Svg>
		<Cartao x={130} y={470} w={820} topo="EM 2025, O GRUPO VENDEU" num="R$ 38 BI" base="AO CONSUMIDOR" numFonte={160} baseFonte={40} />
		<Estrela x={120} y={900} s={1.1} />
		<Estrela x={900} y={430} s={0.9} />
		<Estrela x={890} y={980} s={1} />
	</Cena>
);

// 17. Tudo nasceu num ponto que ninguém queria. (fechamento circular)
const CenaCircular: React.FC = () => (
	<Cena fundo="#CFE8F7">
		<Ladeira lojas={5} />
		<Svg>
			<Pessoa x={180} y={1190} s={0.85} tipo="pai" expr="feliz" {...VOCE} bracoD={[100, -420]} bracoE={[-30, -230]} />
		</Svg>
		<Etq x={70} y={430} texto="a ladeira que ninguém queria" cor="#fff" rot={-3} fonte={48} />
	</Cena>
);

// 18. Pronto. Você acabou de criar O Boticário. (a revelação: nome só em texto, sem logotipo)
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE135">
		<Svg>
			<rect width={W} height={H} fill="#FFE135" />
			<circle cx={540} cy={760} r={400} fill="#FFD400" />
			<circle cx={540} cy={760} r={300} fill="#FFE135" />
		</Svg>
		<div style={{position: "absolute", left: 90, top: 560, width: 900, padding: "36px 20px", background: "#fff", border: `10px solid ${N}`, borderRadius: 24, textAlign: "center", transform: "rotate(-2deg)"}}>
			<div style={{fontFamily: FONTE, fontWeight: 500, fontSize: 48, color: N, letterSpacing: 2}}>VOCÊ CRIOU</div>
			<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 150, color: COR.coral, lineHeight: 1.05}}>O BOTICÁRIO</div>
		</div>
		<Estrela x={110} y={460} s={1.2} />
		<Estrela x={880} y={430} s={1.1} />
		<Estrela x={900} y={1040} s={1.2} />
		<Estrela x={90} y={1000} s={1} />
	</Cena>
);

export const BASE_ESCADA_BOTICARIO: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Gancho", texto: "Como criar uma empresa que vende quase 40 bilhões de reais por ano?", Cena: com({antes: "Uma empresa que vende quase ", destaque: "40 bilhões de reais"}, CenaGancho)},
	{n: 2, tempo: "3,8 s", titulo: "Lojinha", texto: "Primeiro, uma lojinha que não feche. Fica até o final pra ver qual empresa a gente criou.", Cena: com({antes: "Fica até o final pra ver ", destaque: "qual empresa"}, CenaLojinha)},
	{n: 3, tempo: "8,1 s", titulo: "Anos 1970", texto: "Fim dos anos 1970, Curitiba. Você é recém-formado em bioquímica e quer abrir uma farmácia de manipulação.", Cena: com({antes: "Fim dos anos ", destaque: "1970"}, CenaFormado)},
	{n: 4, tempo: "15,5 s", titulo: "Ladeira", texto: "Só consegue pagar um ponto no meio de uma ladeira íngreme. Aluguel barato, porque ninguém sobe ali.", Cena: com({antes: "Um ponto no meio de uma ", destaque: "ladeira íngreme"}, CenaLadeira)},
	{n: 5, tempo: "20,7 s", titulo: "Rótulo 1", texto: "Esse é o ponto que ninguém quer.", Cena: com({antes: "Esse é o ponto que ", destaque: "ninguém quer"}, CenaRotulo1)},
	{n: 6, tempo: "22,2 s", titulo: "Espera", texto: "Mas quem sobe a ladeira não quer descer e subir de novo. As clientes esperam o remédio dentro da loja.", Cena: com({antes: "As clientes ", destaque: "esperam"}, CenaEspera)},
	{n: 7, tempo: "27,5 s", titulo: "Vitrine", texto: "Você põe cremes e xampus na vitrine e cria uma linha própria para elas experimentarem.", Cena: com({antes: "Cremes e xampus na ", destaque: "vitrine"}, CenaVitrine)},
	{n: 8, tempo: "32,3 s", titulo: "Rótulo 2", texto: "Essa é a sala de espera que vende.", Cena: com({antes: "A sala de espera que ", destaque: "vende"}, CenaRotulo2)},
	{n: 9, tempo: "34,1 s", titulo: "Aeroporto", texto: "Mas uma loja na ladeira só vai até certo ponto. Você escolhe outro ponto desvalorizado: o saguão do aeroporto.", Cena: com({antes: "O saguão do ", destaque: "aeroporto"}, CenaAeroporto)},
	{n: 10, tempo: "40,8 s", titulo: "Impossível", texto: "Na época, ninguém vendia perfume em aeroporto. Esse é o ponto impossível.", Cena: com({antes: "Ninguém vendia ", destaque: "perfume"}, CenaImpossivel)},
	{n: 11, tempo: "44,7 s", titulo: "Falsa conclusão", texto: "Agora você finalmente tem tudo. Até que: como chegar ao país inteiro sem publicidade tradicional?", Cena: com({antes: "Até que: como chegar ao ", destaque: "país inteiro"}, CenaFalsaConclusao)},
	{n: 12, tempo: "50 s", titulo: "Comissárias", texto: "Passageiros e comissárias compram e levam os produtos para outras cidades. Sem um anúncio, sua marca viaja pelo Brasil.", Cena: com({antes: "Sua marca viaja pelo ", destaque: "Brasil"}, CenaComissarias)},
	{n: 13, tempo: "56,6 s", titulo: "Rótulo 3", texto: "Essa é a propaganda que voa.", Cena: com({antes: "A propaganda que ", destaque: "voa"}, CenaRotulo3)},
	{n: 14, tempo: "58,2 s", titulo: "Franquia", texto: "Mas a procura passa da sua loja. Chegam convites de franquia de outros aeroportos. Essa é a franquia.", Cena: com({antes: "Essa é a ", destaque: "franquia"}, CenaFranquia)},
	{n: 15, tempo: "64,1 s", titulo: "2.400 lojas", texto: "Na época, eram 2.400 lojas em 24 países.", Cena: com({antes: "Na época, eram ", destaque: "2.400 lojas"}, CenaLojas)},
	{n: 16, tempo: "67,4 s", titulo: "38 bilhões", texto: "Em 2025, o grupo chegou a 38 bilhões de reais em vendas ao consumidor.", Cena: com({antes: "Em 2025, o grupo chegou a ", destaque: "38 bilhões de reais"}, CenaVendas)},
	{n: 17, tempo: "72,8 s", titulo: "Circular", texto: "Tudo nasceu num ponto que ninguém queria.", Cena: com({antes: "Tudo nasceu num ponto que ", destaque: "ninguém queria"}, CenaCircular)},
	{n: 18, tempo: "75 s", titulo: "Revelação", texto: "Pronto. Você acabou de criar O Boticário.", Cena: com({antes: "Você acabou de criar ", destaque: "O Boticário"}, CenaRevelacao)},
	{n: 19, tempo: "78,6 s", titulo: "Card final", texto: "Chuta a Empresa, Você sabe qual é? (3 s)", Cena: CardAnonima},
];
