import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaArmadilha} from "./cenasMichelangeloV2";

// Capa Anônima (história 128, Michelangelo / Capela Sistina): cena real do vídeo (a virada: a
// armadilha do projeto menor que ele odiava), sem nome nem categoria.
export const CapaAnonimaMichelangelo: React.FC = () => (
	<Palco fundo="#CDE8D6">
		<Pista linhas={["Odiava aquilo.", "Virou eterno."]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CDE8D6">
			<CenaArmadilha />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaMichelangeloGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaMichelangelo />
		</div>
	</div>
);
