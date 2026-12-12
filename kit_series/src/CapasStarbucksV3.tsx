import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaLigaEsposa} from "./cenasStarbucksV2";

// Capa Anônima V3 (história 100): cena real do vídeo (a ligação para a esposa, a virada), sem nome nem produto.
export const CapaAnonimaStarbucksV3: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Pediu demissão.", "Virou 40 mil lojas"]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#171A2E">
			<CenaLigaEsposa />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaStarbucksV3Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaStarbucksV3 />
		</div>
	</div>
);
