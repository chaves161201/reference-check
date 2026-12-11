import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Estrela} from "./cenas";
import {CardOriginal, CtaOriginal, Etq, com} from "./cenasKit";
import {Pessoa} from "./pessoasV2";
import {
	BonecaA,
	Cena,
	CenaBilhao,
	CenaFeiraNY,
	CenaGigante,
	CenaMaeEntendeu,
	CenaReferenciaV2,
	CenaSuica,
	CenaVitrineBoneca,
	MAE_V,
	MENINA_V,
	PAI_V,
	Nuvem,
	Pontos,
	PELE,
	Recorte,
	SalaFundo,
	Svg,
} from "./cenasBarbieV2";
import type {Quadro} from "./Storyboard";

// Parte 2 (TikTok) | Barbie / Mattel, versão 2 (11/12/2026). Mesmo padrão da Parte 1 v2: história com tensão e ilustração específica por cena.
// Aqui o nome da boneca, da empresa e das pessoas PODEM aparecer.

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

// 2. Era a Ruth Handler, e a boneca que ela criou era a Barbie.
const CenaRevelacao: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<Svg>
			<rect width={W} height={H} fill="#FFE9C7" />
			{/* raios atrás da boneca */}
			{Array.from({length: 16}).map((_, i) => (
				<path key={i} d={`M 540 820 L ${540 + Math.cos((i / 16) * 2 * Math.PI) * 900} ${820 + Math.sin((i / 16) * 2 * Math.PI) * 900} L ${540 + Math.cos(((i + 0.5) / 16) * 2 * Math.PI) * 900} ${820 + Math.sin(((i + 0.5) / 16) * 2 * Math.PI) * 900} Z`} fill={i % 2 ? "#FFD9A0" : "#FFE9C7"} />
			))}
			<rect x={0} y={1180} width={W} height={H - 1180} fill="#E8C99A" />
			<rect x={0} y={1174} width={W} height={10} fill={N} />
			<BonecaA x={600} y={885} s={1.05} vestido="#3B8FD9" />
			<Pessoa x={300} y={1190} s={1.05} tipo="mae" expr="feliz" {...MAE_V} bracoD={[250, -330]} bracoE={[-84, -250]} />
		</Svg>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 395,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 150,
				letterSpacing: 6,
				color: COR.amarelo,
				WebkitTextStroke: `16px ${N}`,
				paintOrder: "stroke fill",
				textTransform: "uppercase",
			}}
		>
			Barbie
		</div>
		<Etq x={70} y={1010} texto="Ruth Handler" cor="#fff" rot={-4} fonte={52} />
	</Cena>
);

// 3. O nome veio do apelido da filha, Bárbara.
const CenaNomeApelido: React.FC = () => (
	<Cena fundo="#FFE9C7">
		<SalaFundo />
		<Svg>
			<Pessoa x={250} y={1190} s={1.0} tipo="menina" expr="feliz" {...MENINA_V} bracoD={[84, -300]} bracoE={[-60, -250]} />
			<rect x={560} y={1100} width={280} height={34} rx={6} fill="#9C7CD1" stroke={N} strokeWidth={SW} />
			<BonecaA x={700} y={1100} s={1.5} vestido="#3B8FD9" />
			{/* seta curva do nome para a boneca */}
			<path d="M 380 500 Q 520 410 640 500" fill="none" stroke={N} strokeWidth={22} strokeLinecap="round" />
			<path d="M 380 500 Q 520 410 640 500" fill="none" stroke={COR.amarelo} strokeWidth={9} strokeLinecap="round" />
			<path d="M 600 460 L 650 506 L 592 530" fill="none" stroke={N} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
			<path d="M 600 460 L 650 506 L 592 530" fill="none" stroke={COR.amarelo} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
		</Svg>
		<Etq x={40} y={480} texto="Bárbara" cor="#fff" rot={-4} fonte={72} />
		<Etq x={650} y={520} texto="Barbie" cor={COR.amarelo} rot={3} fonte={72} />
	</Cena>
);

// 4. Só que o marido, Elliot, arquivou a ideia: ficaria cara demais.
const CenaElliotArquiva: React.FC = () => (
	<Cena fundo="#E4E7F7">
		<Svg>
			<rect width={W} height={H} fill="#E4E7F7" />
			{Array.from({length: 11}).map((_, i) => (
				<rect key={i} x={i * 100} y={380} width={50} height={560} fill="#D6DAF0" />
			))}
			<rect x={0} y={950} width={W} height={H - 950} fill="#9AA3C7" />
			<rect x={0} y={940} width={W} height={16} fill={N} />
			{/* arquivo de aço com a gaveta aberta */}
			<rect x={810} y={700} width={220} height={490} rx={10} fill="#8C97B8" stroke={N} strokeWidth={SW + 2} />
			<rect x={830} y={730} width={180} height={140} rx={6} fill="#A5B0CE" stroke={N} strokeWidth={5} />
			<rect x={830} y={890} width={180} height={140} rx={6} fill="#A5B0CE" stroke={N} strokeWidth={5} />
			<rect x={830} y={1050} width={180} height={120} rx={6} fill="#A5B0CE" stroke={N} strokeWidth={5} />
			<rect x={895} y={790} width={50} height={14} rx={6} fill={COR.amarelo} stroke={N} strokeWidth={4} />
			<rect x={895} y={950} width={50} height={14} rx={6} fill={COR.amarelo} stroke={N} strokeWidth={4} />
		</Svg>
		<Svg>
			<Pessoa x={560} y={1190} s={1.0} tipo="pai" expr="bravo" {...PAI_V} oculos bracoD={[150, -330]} bracoE={[-60, -240]} />
			<Pessoa x={190} y={1190} s={0.92} tipo="mae" expr="triste" {...MAE_V} bracoD={[110, -280]} bracoE={[-40, -250]} />
			{/* esboço da boneca na mão do marido, indo para o arquivo */}
			<g transform="rotate(10 720 780)">
				<rect x={650} y={640} width={170} height={220} fill="#FFF6E3" stroke={N} strokeWidth={5} />
				<BonecaA x={735} y={830} s={0.5} vestido="#3B8FD9" />
			</g>
		</Svg>
		<div style={{position: "absolute", left: 70, top: 440, transform: "rotate(-7deg)", border: `14px solid ${COR.coral}`, borderRadius: 18, padding: "6px 30px", fontFamily: FONTE, fontWeight: 700, fontSize: 104, letterSpacing: 5, color: COR.coral, background: "rgba(255,246,227,0.85)", whiteSpace: "nowrap"}}>
			ARQUIVADO
		</div>
		<Etq x={610} y={520} texto="Elliot" cor="#fff" rot={-3} fonte={54} />
	</Cena>
);

// 8. Em 1959, na feira de brinquedos de Nova York, nascia a Barbie.
const CenaFeiraBarbie: React.FC = () => (
	<>
		<CenaFeiraNY />
		<div style={{position: "absolute", left: 700, top: 610, width: 340, height: 80, background: N, border: `6px solid ${COR.amarelo}`, borderRadius: 12, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 60, letterSpacing: 8, color: COR.amarelo, lineHeight: "80px"}}>
			BARBIE
		</div>
	</>
);

// 9. O casal fabricava casinhas de madeira e acabou criando a gigante Mattel.
const CenaMattel: React.FC = () => (
	<>
		<CenaGigante />
		<div style={{position: "absolute", left: 360, top: 846, width: 360, height: 80, background: N, border: `6px solid ${COR.amarelo}`, borderRadius: 12, textAlign: "center", fontFamily: FONTE, fontWeight: 700, fontSize: 64, letterSpacing: 8, color: COR.amarelo, lineHeight: "80px"}}>
			MATTEL
		</div>
	</>
);

// 11. E a Barbie já foi vestida por Yves Saint-Laurent, Dior, Versace, Armani e Calvin Klein.
const GRIFES: {nome: string; cor: string}[] = [
	{nome: "Yves Saint-Laurent", cor: "#2B2B44"},
	{nome: "Dior", cor: "#C8CBD6"},
	{nome: "Versace", cor: "#FFE135"},
	{nome: "Armani", cor: "#3F5B6B"},
	{nome: "Calvin Klein", cor: "#E8553D"},
];
const CenaGrifes: React.FC = () => (
	<Cena fundo="#F3D9EC">
		<Svg>
			<rect width={W} height={H} fill="#F3D9EC" />
			{/* cortina de palco */}
			<path d="M 0 360 L 1080 360 L 1080 470 Q 540 520 0 470 Z" fill="#8C2F5B" stroke={N} strokeWidth={SW} />
			{[0, 1, 2, 3, 4].map((i) => (
				<path key={i} d={`M ${108 + i * 216} 480 L ${20 + i * 216} 1040 L ${196 + i * 216} 1040 Z`} fill="#FFF6C8" opacity={0.55} />
			))}
			{[0, 1, 2, 3, 4].map((i) => (
				<circle key={i} cx={108 + i * 216} cy={470} r={22} fill={COR.amarelo} stroke={N} strokeWidth={5} />
			))}
			{/* passarela */}
			<rect x={0} y={1040} width={W} height={150} fill="#fff" stroke={N} strokeWidth={SW} />
			<rect x={0} y={1040} width={W} height={26} fill="#E36FA0" />
			{GRIFES.map((g, i) => (
				<BonecaA key={i} x={108 + i * 216} y={1040} s={0.9} vestido={g.cor} />
			))}
			<Estrela x={40} y={560} s={50} />
			<Estrela x={990} y={620} s={50} />
		</Svg>
		{GRIFES.map((g, i) => (
			<div key={i} style={{position: "absolute", left: 108 + i * 216 - 100, top: 1076, width: 200, textAlign: "center", background: "#fff", border: `5px solid ${N}`, borderRadius: 14, fontFamily: FONTE, fontWeight: 700, fontSize: 36, lineHeight: 1.05, padding: "6px 4px", color: N, textTransform: "uppercase"}}>
				{g.nome}
			</div>
		))}
	</Cena>
);

// 12. Tudo isso porque uma mãe prestou atenção na brincadeira da filha.
const CenaLicaoMae: React.FC = () => (
	<Cena>
		<SalaFundo />
		<Svg>
			<Recorte x={820} y={1210} s={0.6} vestido="#9C7CD1" rot={14} />
			<Pessoa
				x={760}
				y={1150}
				s={1.0}
				tipo="menina"
				sentada
				expr="feliz"
				{...MENINA_V}
				bracoE={[-100, -230]}
				bracoD={[90, -270]}
				frente={<Recorte x={96} y={-280} s={0.28} vestido="#E36FA0" />}
			/>
			<Pessoa x={250} y={1190} s={1.05} tipo="mae" expr="sonhando" {...MAE_V} bracoD={[60, -330]} bracoE={[-60, -250]} cabecaRot={-6} />
			{/* ideia: lâmpada com a boneca dentro do balão */}
			<Pontos de={[340, 740]} para={[480, 650]} />
			<Nuvem cx={610} cy={570} rx={220} ry={110} />
			<BonecaA x={610} y={650} s={0.78} vestido="#3B8FD9" />
			<circle cx={330} cy={380} r={0} />
		</Svg>
	</Cena>
);

const CenaBilhaoEpoca: React.FC = () => <CenaBilhao topo="NA ÉPOCA" />;

const CenaCta: React.FC = () => <CtaOriginal tipo="cliente" camisaCor={MAE_V.roupa} peleCor={PELE} cabeloCor={MAE_V.cabelo} />;
const CenaCard: React.FC = () => <CardOriginal nome="BARBIE" fonte={180} />;

export const QUADROS_BARBIE_P2V2: Quadro[] = [
	{n: 1, tempo: "0,5 s", titulo: "Recap", texto: "Parte 2. Lembra da mãe que viu a filha recortando mulheres de revista?", Cena: com({antes: "", destaque: "Parte 2"}, p2(CenaMaeEntendeu))},
	{n: 2, tempo: "5 s", titulo: "Revela", texto: "Era a Ruth Handler, e a boneca que ela criou era a Barbie.", Cena: com({antes: "Era a ", destaque: "Barbie"}, p2(CenaRevelacao))},
	{n: 3, tempo: "9 s", titulo: "Nome", texto: "O nome veio do apelido da filha, Bárbara.", Cena: com({antes: "O apelido da filha, ", destaque: "Bárbara"}, p2(CenaNomeApelido))},
	{n: 4, tempo: "12 s", titulo: "Elliot", texto: "Só que o marido, Elliot, arquivou a ideia: ficaria cara demais.", Cena: com({antes: "O marido, ", destaque: "Elliot"}, p2(CenaElliotArquiva))},
	{n: 5, tempo: "17 s", titulo: "Suíça", texto: "Mas a ideia não saiu da cabeça dela. Em 1956, na Suíça, viu numa vitrine a boneca Lili.", Cena: com({antes: "Em 1956, na ", destaque: "Suíça"}, p2(CenaSuica))},
	{n: 6, tempo: "24 s", titulo: "Possível", texto: "Rosto e corpo de mulher: a prova de que o sonho era possível.", Cena: com({antes: "A prova de que era ", destaque: "possível"}, p2(CenaVitrineBoneca))},
	{n: 7, tempo: "29 s", titulo: "Referência", texto: "Voltou aos Estados Unidos e usou a Lili como referência.", Cena: com({antes: "A Lili como ", destaque: "referência"}, p2(CenaReferenciaV2))},
	{n: 8, tempo: "35 s", titulo: "1959", texto: "Em 1959, na feira de brinquedos de Nova York, nascia a Barbie.", Cena: com({antes: "Em ", destaque: "1959"}, p2(CenaFeiraBarbie))},
	{n: 9, tempo: "39 s", titulo: "Mattel", texto: "O casal fabricava casinhas de madeira e acabou criando a gigante Mattel.", Cena: com({antes: "A gigante ", destaque: "Mattel"}, p2(CenaMattel))},
	{n: 10, tempo: "43 s", titulo: "1 bilhão", texto: "Na época, já eram mais de 1 bilhão de bonecas vendidas.", Cena: com({antes: "Mais de ", destaque: "1 bilhão"}, p2(CenaBilhaoEpoca))},
	{n: 11, tempo: "47 s", titulo: "Grifes", texto: "E a Barbie já foi vestida por Yves Saint-Laurent, Dior, Versace, Armani e Calvin Klein.", Cena: com({antes: "Vestida por ", destaque: "grifes"}, p2(CenaGrifes))},
	{n: 12, tempo: "52 s", titulo: "Lição", texto: "Tudo isso porque uma mãe prestou atenção na brincadeira da filha.", Cena: com({antes: "Uma mãe ", destaque: "prestou atenção"}, p2(CenaLicaoMae))},
	{n: 13, tempo: "56 s", titulo: "CTA", texto: "Salva e comenta: qual empresa você quer ver aqui?", Cena: CenaCta},
	{n: 14, tempo: "59 s", titulo: "Card final", texto: "Barbie, Chuta a Empresa", Cena: CenaCard},
];
