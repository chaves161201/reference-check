import React from "react";
import {H, W} from "./base";
import {Palco} from "./cenas";
import {Bg} from "./cenasHistoria";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {CapaFundoLocaliza} from "./cenasLocaliza";

export const CapaAnonimaLocaliza: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
		</Bg>
		<CapaFundoLocaliza />
		<Pista linhas={["Office-boy criou", "a maior locadora"]} />
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaLocalizaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaLocaliza />
		</div>
	</div>
);
