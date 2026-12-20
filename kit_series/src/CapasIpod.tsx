import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaCapaIpod} from "./cenasIpod";

// Capa Anônima (história 32, Apple/Steve Jobs/iPod): cena real do vídeo (a virada: "Ele se perguntou..."),
// sem nome nem produto.
export const CapaAnonimaIpod: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Reclamação virou", "o maior sucesso."]} tamanho={74} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaCapaIpod />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaIpodGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaIpod />
		</div>
	</div>
);
