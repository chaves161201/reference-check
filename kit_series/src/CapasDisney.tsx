import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaQuartoRatos} from "./cenasDisney";

// Capa Anônima (história 129, Walt Disney / Mickey Mouse): cena real do vídeo (a virada: o quarto cheio de
// ratos que inspirou o novo personagem), sem nome nem personagem revelado.
export const CapaAnonimaDisneyV2: React.FC = () => (
	<Palco fundo="#9AA3C7">
		<Pista linhas={["Perdeu tudo.", "Criou um império."]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#9AA3C7">
			<CenaQuartoRatos />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaDisneyV2Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaDisneyV2 />
		</div>
	</div>
);

// Capa da Parte 2 (TikTok): mesmo cenário da Parte 1, sem revelar a empresa (faixa "Parte 2: a história completa").
export const CapaParte2DisneyV2: React.FC = () => (
	<Palco fundo="#9AA3C7">
		<Pista linhas={["A empresa", "revelada"]} tamanho={108} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#9AA3C7">
			<CenaQuartoRatos />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
