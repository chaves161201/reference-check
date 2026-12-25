import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaInvencao} from "./cenasMelittaV2";

// Capa Anônima (história 76, Melitta): cena real do vídeo (a virada: furos na panela + papel),
// sem nome nem produto.
export const CapaAnonimaMelitta: React.FC = () => (
	<Palco fundo="#CDE8D6">
		<Pista linhas={["Furou uma panela.", "Mudou o mundo."]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CDE8D6">
			<CenaInvencao />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaMelittaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaMelitta />
		</div>
	</div>
);
