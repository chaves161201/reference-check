import React from "react";
import {H, W} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {CenaVoltaBibliotecaCapa} from "./cenasCocaColaV3";
import {PainelCena} from "./CapasBarbie";

// Capa do Anônima (Coca-Cola, V3). Cena real do vídeo (a do assistente voltando da biblioteca), sem a garrafa nem o nome.
// Pista (de 3 candidatas, em REVISAO.md): "Um erro de biblioteca / criou um ícone".
export const CapaAnonimaCocaColaV3: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Erro de biblioteca", "criou um ícone"]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaVoltaBibliotecaCapa />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaCocaColaV3Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaCocaColaV3 />
		</div>
	</div>
);
