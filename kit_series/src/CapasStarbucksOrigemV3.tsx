import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaDecisao} from "./cenasStarbucksOrigemV3";

// Capa Anônima V3 (história 77, Starbucks - os três fundadores): cena real do vídeo (a virada, a decisão de
// abrir sem esperar lucro), sem nome nem produto em tela.
export const CapaAnonimaStarbucksOrigemV3: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Três amigos leigos.", "Criaram um gigante."]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaDecisao />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaStarbucksOrigemV3Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaStarbucksOrigemV3 />
		</div>
	</div>
);
