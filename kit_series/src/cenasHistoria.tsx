import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Personagem} from "./Personagem";
import {Balao, Balcao, Estrela, FundoSorveteria, Legenda, Marca, Palco, Pos} from "./cenas";

export const Bg: React.FC<{children: React.ReactNode}> = ({children}) => (
	<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
		{children}
	</svg>
);

export const Piso: React.FC<{y: number; cor: string; linha: string}> = ({y, cor, linha}) => (
	<>
		<rect x={0} y={y} width={W} height={H - y} fill={cor} />
		{Array.from({length: 5}).map((_, i) => (
			<rect key={i} x={0} y={y + 70 + i * 120} width={W} height={4} fill={linha} />
		))}
	</>
);

export const Nuvem: React.FC<{cx: number; cy: number; rx: number; ry: number; rastro: [number, number, number][]}> = ({
	cx,
	cy,
	rx,
	ry,
	rastro,
}) => (
	<>
		<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fff" stroke={COR.navy} strokeWidth={6} />
		{rastro.map(([x, y, r], i) => (
			<circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke={COR.navy} strokeWidth={5} />
		))}
	</>
);

export const Chale: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x},${y})`}>
		<rect x={0} y={60} width={150} height={100} fill="#D9534F" />
		<polygon points="-15,66 75,0 165,66" fill="#8A3B2E" />
		<rect x={60} y={100} width={30} height={60} fill="#F4D58D" />
		<rect x={14} y={86} width={30} height={30} fill="#BFE6F2" />
		<rect x={106} y={86} width={30} height={30} fill="#BFE6F2" />
	</g>
);

export const ConeSvg: React.FC<{x: number; y: number}> = ({x, y}) => (
	<g transform={`translate(${x},${y})`}>
		<path d="M0 80 L56 80 L28 168 Z" fill="#E0A458" />
		<circle cx={28} cy={58} r={38} fill="#F7A8C4" />
		<circle cx={14} cy={46} r={9} fill="#fff" opacity={0.5} />
	</g>
);

export const BandeiraDK: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
	const h = w * 0.74;
	return (
		<g transform={`translate(${x},${y})`}>
			<rect x={-6} y={-6} width={w + 12} height={h + 12} rx={8} fill="#fff" stroke={COR.navy} strokeWidth={4} />
			<rect width={w} height={h} fill="#C8102E" />
			<rect x={w * 0.3} y={0} width={w * 0.12} height={h} fill="#fff" />
			<rect x={0} y={h * 0.42} width={w} height={h * 0.16} fill="#fff" />
		</g>
	);
};

export const CenaGancho: React.FC = () => (
	<Palco fundo="#CDB8F5">
		<Bg>
			<circle cx={540} cy={800} r={560} fill="#DCCBFA" />
			<circle cx={540} cy={800} r={380} fill="#E9DDFD" />
			<Piso y={1190} cor="#B79BEA" linha="#A689DB" />
		</Bg>
		<Estrela x={130} y={520} s={90} />
		<Estrela x={880} y={880} s={80} />
		<Estrela x={190} y={900} s={60} />
		<Pos x={400} pesY={1235} largura={480}>
			<Personagem tipo="fabricante" expr="surpreso" item="pote" largura={480} />
		</Pos>
		<Balao x={500} y={400} w={420}>
			???
		</Balao>
		<Marca />
		<Legenda antes="Um nome que não significa " destaque="nada" />
	</Palco>
);

export const CenaNovaYork: React.FC = () => (
	<Palco fundo="#FFB88C">
		<Bg>
			<defs>
				<linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#FF9E7A" />
					<stop offset="1" stopColor="#FFE3B3" />
				</linearGradient>
			</defs>
			<rect width={W} height={H} fill="url(#ceu)" />
			<circle cx={300} cy={470} r={110} fill="#FFF3C4" opacity={0.9} />
			{Array.from({length: 10}).map((_, i) => {
				const h = 320 + ((i * 97) % 380);
				const x = i * 112 - 20;
				return (
					<g key={i}>
						<rect x={x} y={1190 - h} width={100} height={h} fill="#3A3F5C" />
						{Array.from({length: Math.floor(h / 64)}).map((_, r) =>
							[0, 1, 2].map((c) => (
								<rect
									key={`${r}-${c}`}
									x={x + 12 + c * 30}
									y={1190 - h + 16 + r * 64}
									width={18}
									height={30}
									fill={COR.amarelo}
									opacity={(i + r + c) % 3 === 0 ? 0.15 : 0.75}
								/>
							)),
						)}
					</g>
				);
			})}
			<Piso y={1190} cor="#4B4B5E" linha="#3C3C4D" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 650,
				top: 420,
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
			<div style={{background: COR.coral, color: "#fff", fontSize: 46, padding: "6px 0", letterSpacing: 6}}>
				ANOS
			</div>
			<div style={{fontSize: 130, lineHeight: 1.1}}>60</div>
		</div>
		<Pos x={450} pesY={1235} largura={480}>
			<Personagem tipo="fabricante" expr="feliz" item="cone" largura={480} />
		</Pos>
		<Marca />
		<Legenda antes="Sorvete de qualidade " destaque="altíssima" />
	</Palco>
);

export const BandeiraEUA: React.FC<{x: number; y: number; w: number}> = ({x, y, w}) => {
	const h = w * 0.6;
	return (
		<g transform={`translate(${x},${y})`}>
			<rect x={-8} y={-8} width={w + 16} height={h + 16} rx={8} fill="#fff" />
			{Array.from({length: 7}).map((_, i) => (
				<rect key={i} y={(i * h) / 7} width={w} height={h / 7 + 0.5} fill={i % 2 === 0 ? "#C8312B" : "#F4F4F4"} />
			))}
			<rect width={w * 0.45} height={(h * 4) / 7} fill="#2B3F8F" />
		</g>
	);
};

export const CenaNinguemLigava: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Bg>
			<BandeiraEUA x={110} y={420} w={240} />
			<circle cx={850} cy={500} r={80} fill="#fff" stroke={COR.navy} strokeWidth={8} />
			<line x1={850} y1={500} x2={850} y2={450} stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
			<line x1={850} y1={500} x2={885} y2={515} stroke={COR.navy} strokeWidth={8} strokeLinecap="round" />
		</Bg>
		<Pos x={540} pesY={820 + 160} largura={470}>
			<Personagem tipo="fabricante" expr="triste" largura={470} />
		</Pos>
		<Balcao />
		<Marca />
		<Legenda antes="Ninguém ligava: era " destaque="americano" />
	</Palco>
);

export const CenaSonho: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Bg>
			<Nuvem
				cx={540}
				cy={560}
				rx={380}
				ry={210}
				rastro={[
					[420, 830, 30],
					[470, 905, 18],
				]}
			/>
			<Chale x={380} y={480} />
			<BandeiraDK x={500} y={380} w={150} />
			<ConeSvg x={610} y={440} />
		</Bg>
		<Estrela x={640} y={400} s={70} />
		<Pos x={260} pesY={1235} largura={420}>
			<Personagem tipo="cliente" expr="pensando" largura={420} />
		</Pos>
		<Pos x={820} pesY={1235} largura={420}>
			<Personagem
				tipo="cliente"
				expr="pensando"
				espelhar
				largura={420}
				camisaCor="#3B6EA5"
				peleCor="#F2C6A0"
				cabeloCor="#E3B14C"
			/>
		</Pos>
		<Marca />
		<Legenda antes="O melhor sorvete era o " destaque="dinamarquês" />
	</Palco>
);

export const CenaDecisao: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Bg>
			<g transform="translate(700,380)">
				<path
					d="M20 20 H200 a30 30 0 0 1 30 30 V130 a30 30 0 0 1 -30 30 H110 L60 205 V160 H20 a30 30 0 0 1 -30 -30 V50 a30 30 0 0 1 30 -30 Z"
					fill="#fff"
					stroke={COR.navy}
					strokeWidth={8}
					transform="translate(10,0)"
				/>
				<circle cx={115} cy={90} r={120} fill="none" stroke="#D62828" strokeWidth={18} />
				<line x1={30} y1={5} x2={200} y2={175} stroke="#D62828" strokeWidth={18} strokeLinecap="round" />
			</g>
		</Bg>
		<Pos x={400} pesY={1235} largura={480}>
			<Personagem tipo="fabricante" expr="neutro" bracoAlto largura={480} />
		</Pos>
		<Marca />
		<Legenda antes="Ele " destaque="não tentou combater" depois=" o preconceito" />
	</Palco>
);

export const CenaInventada: React.FC = () => {
	const letras: [string, number, number, number][] = [
		["Q", 150, 530, -12],
		["Z", 290, 370, 10],
		["X", 430, 350, 6],
		["W", 570, 360, -8],
		["K", 710, 350, 14],
		["?", 900, 380, -6],
	];
	return (
		<Palco fundo="#E8D5B5">
			<Bg>
				<g transform="translate(0,150)">
				<rect x={70} y={250} width={940} height={470} rx={16} fill="#2F5D50" stroke="#8A5A3C" strokeWidth={24} />
				{letras.map(([l, x, y, r]) => (
					<text
						key={l + x}
						x={x}
						y={y}
						fontFamily={FONTE}
						fontWeight={700}
						fontSize={120}
						fill="#F4F4F4"
						opacity={0.85}
						transform={`rotate(${r} ${x} ${y})`}
					>
						{l}
					</text>
				))}
				<g transform="rotate(-9 710 510)">
					<rect x={450} y={440} width={520} height={140} rx={14} fill="none" stroke="#E8553D" strokeWidth={14} />
					<text
						x={710}
						y={555}
						textAnchor="middle"
						fontFamily={FONTE}
						fontWeight={700}
						fontSize={96}
						letterSpacing={6}
						fill="#E8553D"
					>
						INVENTADA
					</text>
				</g>
				</g>
				<Piso y={1190} cor="#8A5A3C" linha="#774C31" />
			</Bg>
			<Pos x={260} pesY={1235} largura={380}>
				<Personagem tipo="fabricante" expr="pensando" bracoAlto largura={380} />
			</Pos>
			<Marca />
			<Legenda antes="Uma palavra " destaque="inventada" />
		</Palco>
	);
};

export const Ondas: React.FC<{x: number; y: number; lado: 1 | -1}> = ({x, y, lado}) => (
	<g fill="none" stroke={COR.coral} strokeWidth={10} strokeLinecap="round">
		{[40, 80, 120].map((r) => (
			<path key={r} d={`M${x + lado * r * 0.5} ${y - r * 0.6} Q${x + lado * r} ${y} ${x + lado * r * 0.5} ${y + r * 0.6}`} />
		))}
	</g>
);

export const CenaSoouCerto: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={580} pesY={820 + 160} largura={430}>
			<Personagem tipo="fabricante" expr="feliz" largura={430} />
		</Pos>
		<Balcao />
		<Bg>
			<Ondas x={720} y={560} lado={1} />
			<Ondas x={360} y={560} lado={-1} />
		</Bg>
		<Pos x={230} pesY={1235} largura={400}>
			<Personagem tipo="cliente" expr="feliz" largura={400} />
		</Pos>
		<Pos x={850} pesY={1235} largura={400}>
			<Personagem
				tipo="cliente"
				expr="surpreso"
				espelhar
				largura={400}
				camisaCor="#3B6EA5"
				peleCor="#F2C6A0"
				cabeloCor="#E3B14C"
			/>
		</Pos>
		<Estrela x={120} y={600} s={70} />
		<Estrela x={900} y={640} s={70} />
		<Marca />
		<Legenda antes="Soava " destaque="exatamente" depois=" como esperavam" />
	</Palco>
);

export const Cena1961: React.FC = () => (
	<Palco fundo="#9ED8F5">
		<Bg>
			<rect width={W} height={H} fill="#9ED8F5" />
			<rect x={0} y={250} width={W} height={940} fill="#FFE9C7" />
			{Array.from({length: 9}).map((_, i) => (
				<g key={i}>
					<rect x={i * 120} y={250} width={120} height={150} fill={i % 2 ? "#FFFFFF" : "#F2B705"} />
					<circle cx={i * 120 + 60} cy={400} r={60} fill={i % 2 ? "#FFFFFF" : "#F2B705"} />
				</g>
			))}
			<rect x={190} y={500} width={700} height={130} rx={24} fill="#F2B705" stroke="#B88700" strokeWidth={8} />
			<rect x={130} y={680} width={820} height={300} rx={20} fill="#BFE6F2" stroke="#8A5A3C" strokeWidth={14} />
			<Piso y={1190} cor="#8D8D9B" linha="#7C7C8A" />
		</Bg>
		<Estrela x={460} y={525} s={80} />
		<div
			style={{
				position: "absolute",
				left: 80,
				top: 720,
				width: 440,
				textAlign: "center",
				background: COR.navy,
				color: COR.amarelo,
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 170,
				lineHeight: 1.1,
				borderRadius: 30,
			}}
		>
			1961
		</div>
		<Pos x={770} pesY={1235} largura={440}>
			<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={440} />
		</Pos>
		<Estrela x={60} y={1000} s={80} />
		<Estrela x={420} y={1060} s={90} />
		<Marca />
		<Legenda antes="Nascia a grife dos " destaque="sorvetes finos" />
	</Palco>
);

export const Globo: React.FC = () => {
	const pinos: [number, number][] = [
		[-120, -80], [-40, -140], [60, -110], [130, -30], [90, 70], [-20, 40],
		[-110, 60], [10, -30], [-60, -30], [150, -90], [40, 130], [-150, -10], [100, -160],
	];
	return (
		<Bg>
			<g transform="translate(0,110)">
			<defs>
				<clipPath id="globo">
					<circle cx={400} cy={520} r={230} />
				</clipPath>
			</defs>
			<circle cx={400} cy={520} r={230} fill="#4FA3E0" />
			<g clipPath="url(#globo)">
				<ellipse cx={310} cy={450} rx={90} ry={60} fill="#7BC96F" />
				<ellipse cx={470} cy={560} rx={70} ry={100} fill="#7BC96F" />
				<ellipse cx={520} cy={430} rx={60} ry={40} fill="#7BC96F" />
				<ellipse cx={400} cy={520} rx={110} ry={230} fill="none" stroke="#fff" strokeWidth={3} opacity={0.5} />
				<line x1={170} y1={520} x2={630} y2={520} stroke="#fff" strokeWidth={3} opacity={0.5} />
			</g>
			<circle cx={400} cy={520} r={230} fill="none" stroke={COR.navy} strokeWidth={8} />
			{pinos.map(([dx, dy], i) => (
				<g key={i}>
					<circle cx={400 + dx} cy={520 + dy} r={16} fill="#D62828" stroke="#fff" strokeWidth={4} />
				</g>
			))}
			<rect x={210} y={770} width={380} height={90} rx={45} fill={COR.navy} />
			<text x={400} y={836} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={58} fill={COR.amarelo}>
				50+ PAÍSES
			</text>
			</g>
			<Piso y={1190} cor="#B8D8E8" linha="#A5C6D8" />
		</Bg>
	);
};

export const CenaGlobo: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Globo />
		<Pos x={770} pesY={1235} largura={360}>
			<Personagem tipo="fabricante" expr="feliz" item="pote" largura={360} />
		</Pos>
		<Estrela x={40} y={300} s={80} />
		<Estrela x={880} y={400} s={90} />
		<Marca />
		<Legenda antes="Vendida em mais de " destaque="cinquenta países" />
	</Palco>
);

const CartaoLicao: React.FC<{
	y: number;
	marca: string;
	frase: string;
	icone: React.ReactNode;
}> = ({y, marca, frase, icone}) => (
	<div
		style={{
			position: "absolute",
			left: 80,
			top: y,
			width: 860,
			height: 250,
			background: "#fff",
			border: `6px solid ${COR.navy}`,
			borderRadius: 36,
			display: "flex",
			alignItems: "center",
			gap: 30,
			padding: "0 30px",
			fontFamily: FONTE,
			color: COR.navy,
		}}
	>
		<svg width={200} height={200} viewBox="0 0 200 200" style={{flexShrink: 0}}>
			{icone}
		</svg>
		<div>
			<div style={{fontSize: 60, fontWeight: 700, lineHeight: 1.05, textTransform: "uppercase"}}>{marca}</div>
			<div style={{fontSize: 44, fontWeight: 500, lineHeight: 1.1, color: COR.coral, textTransform: "uppercase"}}>
				{frase}
			</div>
		</div>
	</div>
);

export const CenaLicao: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<CartaoLicao
			y={290}
			marca="Havaianas"
			frase="Não é do Havaí"
			icone={
				<>
					<ellipse cx={100} cy={170} rx={90} ry={20} fill="#F2D49B" />
					<rect x={96} y={70} width={14} height={100} rx={6} fill="#8A5A3C" />
					<ellipse cx={70} cy={60} rx={42} ry={14} fill="#4E9A6B" transform="rotate(-25 70 60)" />
					<ellipse cx={140} cy={58} rx={42} ry={14} fill="#4E9A6B" transform="rotate(25 140 58)" />
					<ellipse cx={104} cy={44} rx={36} ry={12} fill="#6BB57F" />
					<ellipse cx={55} cy={160} rx={16} ry={30} fill="#E8553D" transform="rotate(20 55 160)" />
					<ellipse cx={150} cy={160} rx={16} ry={30} fill="#E8553D" transform="rotate(-20 150 160)" />
				</>
			}
		/>
		<CartaoLicao
			y={580}
			marca="Lojas Americanas"
			frase="É brasileira"
			icone={
				<>
					<rect x={20} y={40} width={160} height={130} rx={10} fill="#D9534F" />
					<rect x={20} y={40} width={160} height={30} fill="#F2B705" />
					<rect x={40} y={90} width={50} height={80} fill="#BFE6F2" />
					<rect x={110} y={90} width={50} height={50} fill="#BFE6F2" />
					<rect x={100} y={0} width={80} height={56} fill="#2E8B57" />
					<polygon points="140,8 172,28 140,48 108,28" fill="#FFE135" />
					<circle cx={140} cy={28} r={11} fill="#2B3F8F" />
				</>
			}
		/>
		<CartaoLicao
			y={870}
			marca="Antarctica"
			frase="Não vem do continente gelado"
			icone={
				<>
					<polygon points="10,190 70,70 120,150 150,100 195,190" fill="#EAF6FB" stroke="#8FC8E6" strokeWidth={4} />
					<rect x={70} y={30} width={26} height={30} rx={6} fill="#8A5A3C" />
					<rect x={56} y={56} width={54} height={110} rx={14} fill="#B5651D" />
					<rect x={60} y={96} width={46} height={36} fill="#F4D58D" />
				</>
			}
		/>
		<Marca />
		<Legenda antes="O nome não precisa ter ligação com a " destaque="origem" />
	</Palco>
);

export const CenaCTA: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Bg>
			<circle cx={540} cy={900} r={520} fill="#9BDDD4" />
			<Piso y={1190} cor="#5DB8AD" linha="#4FA79C" />
		</Bg>
		<div
			style={{
				position: "absolute",
				left: 80,
				top: 240,
				width: 860,
				background: COR.amarelo,
				border: `8px solid ${COR.navy}`,
				borderRadius: 60,
				padding: "30px 30px",
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 118,
				lineHeight: 1.08,
				color: COR.navy,
				textTransform: "uppercase",
			}}
		>
			Qual empresa é essa?
		</div>
		<Pos x={540} pesY={1235} largura={380}>
			<Personagem tipo="fabricante" expr="feliz" bracoAlto largura={380} />
		</Pos>
		<Marca />
	</Palco>
);

export const CenaCard: React.FC = () => (
	<Palco fundo={COR.navy}>
		<div
			style={{
				position: "absolute",
				left: 80,
				right: 80,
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
			<div style={{width: 160, height: 10, background: COR.amarelo, marginBottom: 60}} />
			<div style={{fontSize: 120, fontWeight: 700, color: COR.branco, lineHeight: 1.15}}>Oportunidades</div>
			<div style={{fontSize: 120, fontWeight: 700, color: COR.amarelo, lineHeight: 1.15}}>Disfarçadas</div>
			<div style={{fontSize: 80, fontWeight: 300, color: COR.branco, marginTop: 70, letterSpacing: 4}}>
				Você sabe qual é?
			</div>
		</div>
	</Palco>
);
