import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaVisaoLider} from "./cenasSonyV2";

// Capa Anônima (história 136, Sony): cena real do vídeo (a virada: a equipe passa a ver a visão do
// presidente), sem nome nem produto.
export const CapaAnonimaSony: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Pista linhas={["Apostou o cargo.", "Venceu o mundo."]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#E4E7F7">
			<CenaVisaoLider />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaSonyGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaSony />
		</div>
	</div>
);
