import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaForaDoAr} from "./cenasMcdonaldsV2";

// Capa Anônima (história 51): cena real do vídeo (o programa cancelado, o conflito), sem nome nem personagem revelado.
export const CapaAnonimaMcdonaldsV2: React.FC = () => (
	<Palco fundo="#2A2F45">
		<Pista linhas={["O show acabou.", "Virou o mais famoso"]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#2A2F45">
			<CenaForaDoAr />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaMcdonaldsV2Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaMcdonaldsV2 />
		</div>
	</div>
);

// Capa da Parte 2 (TikTok): mesmo cenário da Parte 1, sem revelar a empresa (faixa "Parte 2: a história completa").
export const CapaParte2McdonaldsV2: React.FC = () => (
	<Palco fundo="#2A2F45">
		<Pista linhas={["A empresa", "revelada"]} tamanho={108} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#2A2F45">
			<CenaForaDoAr />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
