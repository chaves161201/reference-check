import React from "react";
import {H, W} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {CenaCacauErrado} from "./cenasCocaColaV2";
import {PainelCena} from "./CapasBarbie";

// Capa do Anônima (Coca-Cola, a garrafa). Cena da virada: o cacau errado ao lado da planta certa.
// Pista escolhida (de 3 candidatas, registradas em REVISAO.md): "A planta errada" / "criou um ícone".
export const CapaAnonimaCocaCola: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A planta errada", "criou um ícone"]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaCacauErrado />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaCocaColaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaCocaCola />
		</div>
	</div>
);
