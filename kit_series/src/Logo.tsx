import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, SEGURA, useOswald, W} from "./base";

const AM = COR.amarelo;
const NV = COR.navy;

type IconeProps = {size: number; redondo?: boolean};

export const IconeBalao: React.FC<IconeProps> = ({size, redondo}) => (
	<svg width={size} height={size} viewBox="0 0 200 200">
		<rect width={200} height={200} rx={redondo ? 100 : 44} fill={AM} />
		<path
			d="M40 50 H160 a20 20 0 0 1 20 20 V120 a20 20 0 0 1 -20 20 H104 L66 172 V140 H40 a20 20 0 0 1 -20 -20 V70 a20 20 0 0 1 20 -20 Z"
			fill={NV}
		/>
		<text x={100} y={121} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={92} fill={AM}>
			?
		</text>
	</svg>
);

export const IconePredio: React.FC<IconeProps> = ({size, redondo}) => (
	<svg width={size} height={size} viewBox="0 0 200 200">
		<rect width={200} height={200} rx={redondo ? 100 : 44} fill={NV} />
		<rect x={52} y={34} width={96} height={134} rx={8} fill={AM} />
		{[0, 1].map((r) =>
			[0, 1].map((c) => (
				<rect key={`${r}${c}`} x={66 + c * 44} y={50 + r * 34} width={26} height={22} rx={3} fill={NV} />
			)),
		)}
		<rect x={78} y={116} width={44} height={52} rx={8} fill={NV} />
		<text x={100} y={157} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={44} fill={AM}>
			?
		</text>
	</svg>
);

export const IconeBola: React.FC<IconeProps> = ({size, redondo}) => {
	const pts = [0, 1, 2, 3, 4].map((k) => {
		const a = ((-90 + 72 * k) * Math.PI) / 180;
		return {a, x: 100 + 24 * Math.cos(a), y: 104 + 24 * Math.sin(a)};
	});
	return (
		<svg width={size} height={size} viewBox="0 0 200 200">
			<rect width={200} height={200} rx={redondo ? 100 : 44} fill={AM} />
			<circle cx={100} cy={106} r={62} fill="#fff" stroke={NV} strokeWidth={8} />
			{pts.map((p, i) => (
				<line
					key={i}
					x1={p.x}
					y1={p.y}
					x2={100 + 60 * Math.cos(p.a)}
					y2={106 + 60 * Math.sin(p.a)}
					stroke={NV}
					strokeWidth={6}
				/>
			))}
			<polygon points={pts.map((p) => `${p.x},${p.y + 2}`).join(" ")} fill={NV} />
			<circle cx={152} cy={52} r={28} fill={COR.coral} stroke="#fff" strokeWidth={5} />
			<text x={152} y={66} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={42} fill="#fff">
				?
			</text>
		</svg>
	);
};

type Icone = React.FC<IconeProps>;

export const MarcaDagua: React.FC<{Icone: Icone; altura?: number}> = ({Icone, altura = 76}) => (
	<div
		style={{
			display: "inline-flex",
			alignItems: "center",
			gap: altura * 0.2,
			background: NV,
			borderRadius: 999,
			padding: `${altura * 0.1}px ${altura * 0.4}px ${altura * 0.1}px ${altura * 0.1}px`,
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: altura * 0.46,
			letterSpacing: altura * 0.04,
			color: "#fff",
			textTransform: "uppercase",
			lineHeight: 1,
			whiteSpace: "nowrap",
		}}
	>
		<Icone size={altura * 0.8} redondo />
		<span>
			Chuta a <span style={{color: AM}}>Empresa</span>
		</span>
	</div>
);

const LogoPrincipal: React.FC<{Icone: Icone}> = ({Icone}) => (
	<div
		style={{
			width: 440,
			height: 330,
			background: NV,
			borderRadius: 36,
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			justifyContent: "center",
			gap: 14,
			fontFamily: FONTE,
			fontWeight: 700,
			textTransform: "uppercase",
			lineHeight: 1,
			color: "#fff",
		}}
	>
		<Icone size={150} />
		<div style={{fontSize: 58, letterSpacing: 4, textAlign: "center", lineHeight: 1.05}}>
			<div>Chuta a</div>
			<div style={{color: AM}}>Empresa</div>
		</div>
	</div>
);

const Opcao: React.FC<{letra: string; nome: string; Icone: Icone}> = ({letra, nome, Icone}) => (
	<div style={{marginBottom: 56}}>
		<div style={{display: "flex", alignItems: "baseline", gap: 18, marginBottom: 16}}>
			<div
				style={{
					background: NV,
					color: AM,
					fontFamily: FONTE,
					fontWeight: 700,
					fontSize: 44,
					padding: "2px 22px",
					borderRadius: 24,
				}}
			>
				{letra}
			</div>
			<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 48, color: NV, textTransform: "uppercase"}}>
				{nome}
			</div>
		</div>
		<div style={{display: "flex", gap: 40, alignItems: "center"}}>
			<LogoPrincipal Icone={Icone} />
			<div style={{textAlign: "center", fontFamily: FONTE, color: NV, fontSize: 26}}>
				<Icone size={230} redondo />
				<div style={{marginTop: 8}}>FOTO DE PERFIL</div>
			</div>
			<div style={{display: "flex", flexDirection: "column", gap: 20}}>
				<div style={{background: "#2A2A3A", padding: "22px 30px", borderRadius: 18}}>
					<MarcaDagua Icone={Icone} />
				</div>
				<div style={{background: "#FFE9C7", padding: "22px 30px", borderRadius: 18}}>
					<MarcaDagua Icone={Icone} />
				</div>
				<div style={{fontFamily: FONTE, color: NV, fontSize: 26, textAlign: "center"}}>
					MARCA D'ÁGUA, em fundo escuro e claro
				</div>
			</div>
		</div>
	</div>
);

export const LogoOpcoes: React.FC = () => {
	useOswald();
	return (
		<AbsoluteFill style={{background: "#FFF6E3"}}>
			<div style={{position: "absolute", top: 44, left: 56, right: 56}}>
				<div style={{fontFamily: FONTE, fontWeight: 700, fontSize: 72, color: NV, letterSpacing: 3, marginBottom: 36}}>
					LOGO · CHUTA A EMPRESA
				</div>
				<Opcao letra="A" nome="Balão com interrogação" Icone={IconeBalao} />
				<Opcao letra="B" nome="Prédio misterioso" Icone={IconePredio} />
				<Opcao letra="C" nome="Chute (bola)" Icone={IconeBola} />
			</div>
		</AbsoluteFill>
	);
};

export const LogoZona: React.FC = () => {
	useOswald();
	const corte = 285;
	return (
		<AbsoluteFill style={{background: "#FFE9C7"}}>
			<div style={{position: "absolute", top: 0, left: 0, width: W, height: SEGURA.top, background: "#F3C9C0"}} />
			<div
				style={{
					position: "absolute",
					bottom: 0,
					left: 0,
					width: W,
					height: SEGURA.bottom,
					background: "#F3C9C0",
				}}
			/>
			<div
				style={{
					position: "absolute",
					top: SEGURA.top,
					bottom: SEGURA.bottom,
					right: 0,
					width: SEGURA.right,
					background: "#F3C9C0",
				}}
			/>
			<div style={{position: "absolute", top: corte, left: 0, width: W, borderTop: `5px dashed ${NV}`}} />
			<div style={{position: "absolute", bottom: corte, left: 0, width: W, borderTop: `5px dashed ${NV}`}} />
			<div style={{position: "absolute", top: 90, left: 80, fontFamily: FONTE, fontSize: 40, color: NV}}>
				BOTÕES DA INTERFACE
			</div>
			<div style={{position: "absolute", top: corte + 14, right: SEGURA.right + 20, fontFamily: FONTE, fontSize: 34, color: NV}}>
				DENTRO DO RECORTE 4:5
			</div>
			<div style={{position: "absolute", top: 320, left: SEGURA.left}}>
				<MarcaDagua Icone={IconeBalao} altura={84} />
			</div>
			<div
				style={{
					position: "absolute",
					top: 900,
					left: SEGURA.left,
					right: SEGURA.right,
					fontFamily: FONTE,
					fontSize: 52,
					color: NV,
					textAlign: "center",
				}}
			>
				A marca d'água fica no canto superior esquerdo, abaixo da interface e dentro do recorte do feed.
			</div>
		</AbsoluteFill>
	);
};

export const FotoPerfil: React.FC = () => {
	useOswald();
	return (
		<AbsoluteFill style={{background: AM, alignItems: "center", justifyContent: "center"}}>
			<svg width={900} height={900} viewBox="0 0 200 200">
				<path
					d="M30 52 H170 a22 22 0 0 1 22 22 V122 a22 22 0 0 1 -22 22 H112 L72 178 V144 H30 a22 22 0 0 1 -22 -22 V74 a22 22 0 0 1 22 -22 Z"
					fill={NV}
				/>
				<text x={100} y={125} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={84} fill={AM}>
					?
				</text>
			</svg>
		</AbsoluteFill>
	);
};

export const FotoPerfilMarinho: React.FC = () => {
	useOswald();
	return (
		<AbsoluteFill style={{background: NV, alignItems: "center", justifyContent: "center"}}>
			<svg width={900} height={900} viewBox="0 0 200 200">
				<path
					d="M30 52 H170 a22 22 0 0 1 22 22 V122 a22 22 0 0 1 -22 22 H112 L72 178 V144 H30 a22 22 0 0 1 -22 -22 V74 a22 22 0 0 1 22 -22 Z"
					fill={AM}
				/>
				<text x={100} y={125} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={84} fill={NV}>
					?
				</text>
			</svg>
		</AbsoluteFill>
	);
};
