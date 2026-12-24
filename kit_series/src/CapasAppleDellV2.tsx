import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaHookCapa} from "./cenasAppleDellV2";

// Capa Anônima (história 141, Apple/Dell/Steve Jobs): cena real do vídeo (o conflito: a provocação
// "ACABOU" contra a rival), sem nome de empresa nem produto.
export const CapaAnonimaAppleDellV2: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Pista linhas={["Decretou a morte.", "Ela se vingou."]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#E4E7F7">
			<CenaHookCapa />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaAppleDellV2Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaAppleDellV2 />
		</div>
	</div>
);
