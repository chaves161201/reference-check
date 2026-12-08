import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Palco} from "./cenas";
import {Bg} from "./cenasHistoria";
import {Carro, FundoRua, Fumaca, Treme} from "./cenasKit";
import {FaixaGancho, Pista, Rodape} from "./Capas";

// Capas V1 da produção noturna. Mesmo molde das capas aprovadas (frase-pista, faixa do gancho, marca no rodapé).

export const CapaAnonimaToyota: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<FundoRua />
		<Treme x={190} y={820} w={700} />
		<Fumaca x={20} y={700} s={1.5} />
		<div style={{position: "absolute", left: 190, top: 770}}>
			<Carro w={700} cor={COR.coral} />
		</div>
		<Pista linhas={["Carro que", "virou chacota"]} />
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaToyotaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaToyota />
		</div>
	</div>
);

// Capa do Original (Pilates): no Original a empresa já é revelada, então o nome entra na frase-pista.
const FaixaGanchoPilates: React.FC = () => (
	<div
		style={{
			position: "absolute",
			left: 80,
			right: 80,
			top: 1250,
			background: "#FFF6E3",
			color: COR.navy,
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 52,
			lineHeight: 1.2,
			textAlign: "center",
			textTransform: "uppercase",
			padding: "22px 36px",
			borderRadius: 6,
			transform: "rotate(-1.5deg)",
			boxShadow: "0 14px 22px rgba(0,0,0,0.35)",
		}}
	>
		Você vai se surpreender como o{" "}
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>Pilates</span> nasceu num campo de prisioneiros de guerra
	</div>
);

export const CapaOriginalPilates: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={960} r={470} fill="#FFE98A" />
			<circle cx={540} cy={960} r={340} fill="#FFF0B8" />
			<rect x={150} y={1010} width={780} height={160} rx={30} fill="#FFD9A0" />
		</Bg>
		<Pista linhas={["Pilates nasceu", "na guerra"]} />
		<div style={{position: "absolute", left: 250, top: 790}}>
			<svg width={600} height={300} viewBox="0 0 500 250" style={{overflow: "visible"}}>
				<rect x={30} y={150} width={14} height={90} fill="#6E6E84" stroke={COR.navy} strokeWidth={5} />
				<rect x={456} y={150} width={14} height={90} fill="#6E6E84" stroke={COR.navy} strokeWidth={5} />
				<rect x={10} y={130} width={480} height={34} rx={14} fill="#B8B8CC" stroke={COR.navy} strokeWidth={7} />
				<ellipse cx={90} cy={104} rx={62} ry={28} fill="#fff" stroke={COR.navy} strokeWidth={6} />
				<circle cx={96} cy={78} r={46} fill="#F2C6A0" stroke={COR.navy} strokeWidth={6} />
				<path d="M56 60 Q96 18 138 60 L138 66 L56 66 Z" fill="#6B3F2A" />
				<rect x={52} y={58} width={90} height={18} fill="#fff" stroke={COR.navy} strokeWidth={4} />
				<circle cx={80} cy={96} r={5} fill={COR.navy} />
				<circle cx={112} cy={96} r={5} fill={COR.navy} />
				<path d="M82 112 Q96 106 110 112" stroke={COR.navy} strokeWidth={4} fill="none" strokeLinecap="round" />
				<path d="M150 120 Q260 70 480 112 L480 138 L150 138 Z" fill="#9BB7D4" stroke={COR.navy} strokeWidth={7} strokeLinejoin="round" />
			</svg>
		</div>
		<FaixaGanchoPilates />
		<Rodape />
	</Palco>
);

export const CapaOriginalPilatesGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaOriginalPilates />
		</div>
	</div>
);
