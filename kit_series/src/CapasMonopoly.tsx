import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaEditoraLigaDeVolta} from "./cenasMonopolyV2";

// Capa Anônima (história 02, Monopoly): cena real do vídeo (a virada: a editora que recusou liga de
// volta e compra o jogo), sem nome de empresa nem do jogo.
export const CapaAnonimaMonopoly: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Recusado 52x.", "Virou milionário."]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaEditoraLigaDeVolta />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaMonopolyGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaMonopoly />
		</div>
	</div>
);
