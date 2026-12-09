import React from "react";
import {COR, FONTE, H, W} from "./base";
import {Palco} from "./cenas";
import {Bg} from "./cenasHistoria";
import {Pista, Rodape} from "./Capas";

// Capa do Original TAM: mesmo molde (frase-pista, faixa do gancho, marca no rodapé), dentro do recorte 4:5.
const FaixaGanchoTam: React.FC = () => (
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
		Você vai se surpreender como a{" "}
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>TAM</span> reagiu ao pior acidente da sua história
	</div>
);

export const CapaOriginalTam: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<Bg>
			<circle cx={540} cy={960} r={470} fill="#BFE0F7" />
			<circle cx={540} cy={960} r={340} fill="#D9F0FF" />
		</Bg>
		<Pista linhas={["TAM e a", "crise"]} />
		<CenaGanchoTamAviao />
		<FaixaGanchoTam />
		<Rodape />
	</Palco>
);

import {AviaoExport} from "./cenasTam";
const CenaGanchoTamAviao: React.FC = () => (
	<div style={{position: "absolute", left: 150, top: 800, transform: "rotate(-6deg)"}}>
		<AviaoExport w={780} />
	</div>
);

export const CapaOriginalTamGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaOriginalTam />
		</div>
	</div>
);
