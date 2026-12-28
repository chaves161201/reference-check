import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaParaquedas} from "./cenasPradaV2";

// Capa Anônima (história 16, Prada): cena real do vídeo (a virada: o tecido de paraquedas militar),
// sem nome nem produto.
export const CapaAnonimaPrada: React.FC = () => (
	<Palco fundo="#CFE8D6">
		<Pista linhas={["O material errado.", "Virou luxo mundial."]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CFE8D6">
			<CenaParaquedas />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaPradaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaPrada />
		</div>
	</div>
);
