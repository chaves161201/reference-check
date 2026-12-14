import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaColaFraca} from "./cenasPostitV3";

// Capa Anônima (história 59): cena real do vídeo (a cola que gruda de leve), sem nome nem produto em tela.
export const CapaAnonimaPostit: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Fracasso esquecido", "mudou os escritórios"]} tamanho={84} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#D8E6EA">
			<CenaColaFraca />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaPostitGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaPostit />
		</div>
	</div>
);
