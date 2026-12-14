import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaViradaEsfera} from "./cenasBicV3";

// Capa Anônima V3 (história 84, Bic): cena real do vídeo (a virada, a esfera de aço na ponta do tubo), sem
// nome nem produto em tela.
export const CapaAnonimaBicV3: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A ideia foi dele.", "A fama foi de outro."]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaViradaEsfera />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaBicV3Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaBicV3 />
		</div>
	</div>
);
