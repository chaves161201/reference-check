import React from "react";
import {H, W} from "./base";
import {Palco} from "./cenas";
import {Bg} from "./cenasHistoria";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {CapaFundoApple} from "./cenasApple";

export const CapaAnonimaApple: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={860} r={470} fill="#FFD9A0" />
		</Bg>
		<CapaFundoApple />
		<Pista linhas={["Demitido da", "própria empresa"]} />
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaAppleGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaApple />
		</div>
	</div>
);
