import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaGraosOrigem} from "./cenasStarbucksV2";

// Capa Anônima (história 100, Starbucks): cena real do vídeo (prateleiras com os grãos de 4 origens),
// sem nunca mostrar o nome da empresa. Frase-pista: a demissão que virou uma rede gigante.
export const CapaAnonimaStarbucks: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Pediu demissão.", "Virou 40 mil lojas"]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#5A3A24">
			<CenaGraosOrigem />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

// A mesma capa vista pelo recorte 4:5 da grade do perfil (1080x1350).
export const CapaAnonimaStarbucksGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaStarbucks />
		</div>
	</div>
);
