import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaMisturaTintaCola} from "./cenasLiquidPaperV2";

// Capa Anônima (história 82, Liquid Paper): cena real do vídeo (a virada: mistura caseira), sem nome nem produto revelado.
export const CapaAnonimaLiquidPaperV2: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Tinha vergonha.", "Virou milhões."]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMisturaTintaCola />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaLiquidPaperV2Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaLiquidPaperV2 />
		</div>
	</div>
);

// Capa da Parte 2 (TikTok): mesmo cenário da Parte 1, sem revelar a empresa (faixa "Parte 2: a história completa").
export const CapaParte2LiquidPaperV2: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A empresa", "revelada"]} tamanho={108} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMisturaTintaCola />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
