import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaFechaMaleta} from "./cenasAvonV2";

// Capa Anônima (história 09, Avon): cena real do vídeo (a virada: fecha a maleta de enciclopédias
// para sempre e abre só a de frascos), sem nome de empresa nem produto.
export const CapaAnonimaAvon: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Vendia errado.", "Criou um império."]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaFechaMaleta />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaAvonGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaAvon />
		</div>
	</div>
);
