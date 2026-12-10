import React from "react";
import {H, W} from "./base";
import {Palco} from "./cenas";
import {Bg} from "./cenasHistoria";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {CapaFundoItunes} from "./cenasItunes";

export const CapaAnonimaItunes: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
		</Bg>
		<CapaFundoItunes />
		<Pista linhas={["Ela revolucionou", "a música"]} />
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaItunesGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaItunes />
		</div>
	</div>
);
