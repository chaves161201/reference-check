import React from "react";
import {H, W} from "./base";
import {Palco} from "./cenas";
import {Bg} from "./cenasHistoria";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {CapaFundoVictoriasSecret} from "./cenasVictoriasSecret";

export const CapaAnonimaVictoriasSecret: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#F9C6D6" />
		</Bg>
		<CapaFundoVictoriasSecret />
		<Pista linhas={["De falida a", "bilionária"]} />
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
