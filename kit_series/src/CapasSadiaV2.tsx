import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaDonoIdeia} from "./cenasSadiaV2";

// Capa Anônima (história 142, Sadia/Transbrasil): cena real do vídeo (a virada: o dono olhando o mapa,
// pensando em ir pelo ar), sem nome de empresa nem produto.
export const CapaAnonimaSadiaV2: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Pista linhas={["Resolveu um problema.", "Virou dono do céu."]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#E4E7F7">
			<CenaDonoIdeia />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaSadiaV2Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaSadiaV2 />
		</div>
	</div>
);
