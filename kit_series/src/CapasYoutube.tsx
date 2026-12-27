import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaHookCapa} from "./cenasYoutube";

// Capa Anônima (história 89, Chad Hurley e Steven Chen / YouTube): cena real do vídeo (o site de
// paquera com o coração na tela), sem nome de empresa nem produto.
export const CapaAnonimaYoutube: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Pista linhas={["Queria paquera.", "Virou gigante."]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#E4E7F7">
			<CenaHookCapa />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaYoutubeGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaYoutube />
		</div>
	</div>
);
