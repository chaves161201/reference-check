import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaCapaGillette} from "./cenasGillette";

// Capa Anônima (história 73, Gillette): cena real do vídeo (a virada: o corte por distração),
// sem nome nem produto.
export const CapaAnonimaGillette: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Um corte por acaso", "criou o produto"]} tamanho={82} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaCapaGillette />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaGilletteGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaGillette />
		</div>
	</div>
);
