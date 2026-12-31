import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaPrecoBanana} from "./cenasMaspV2";

// Capa Anônima (história 127, MASP): cena real do vídeo (a virada: comprar heranças a preço de
// banana), sem nome nem categoria.
export const CapaAnonimaMasp: React.FC = () => (
	<Palco fundo="#CFE0F7">
		<Pista linhas={["Pagou por nada.", "Criou um tesouro."]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CFE0F7">
			<CenaPrecoBanana />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaMaspGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaMasp />
		</div>
	</div>
);
