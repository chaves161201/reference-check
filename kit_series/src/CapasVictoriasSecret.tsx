import React from "react";
import {H, W} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaParaElas} from "./cenasVictoriasV2";

// Hook: rede falida em 1982 e o resultado; a arte é a virada da história (a loja passa a vender para elas).
export const CapaAnonimaVictoriasSecret: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Pista linhas={["Falida em 1982.", "1,8 bi em 10 anos"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#F9C6D6">
			<CenaParaElas />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaVictoriasSecretGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaVictoriasSecret />
		</div>
	</div>
);
