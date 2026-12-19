import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaCapaGates} from "./cenasGates";

// Capa Anônima (história 144, Bill Gates/Microsoft/IBM): cena real do vídeo (a virada: "Não tinha nada."),
// sem nome nem produto.
export const CapaAnonimaGates: React.FC = () => (
	<Palco fundo="#F7C6CF">
		<Pista linhas={["Blefou duas vezes.", "Virou bilionário."]} tamanho={82} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#F7C6CF">
			<CenaCapaGates />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaGatesGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaGates />
		</div>
	</div>
);
