import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaAbracaCaos} from "./cenasRodizio";

// Capa Anônima (história 64, rodízio / Fogo de Chão): cena real do vídeo (a virada: abraçar o caos),
// sem nome nem categoria.
export const CapaAnonimaRodizio: React.FC = () => (
	<Palco fundo="#CFE0F7">
		<Pista linhas={["Virou o erro.", "Criou um hábito."]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CFE0F7">
			<CenaAbracaCaos />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaRodizioGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaRodizio />
		</div>
	</div>
);
