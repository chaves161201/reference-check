import React from "react";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaVirada} from "./cenasToyotaLexusV3";

// Capa V3 (13/12/2026): a cena da virada do vídeo (sem carro na tela), sem o nome da empresa.
export const CapaAnonimaToyotaLexusV3: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Marca barata virou", "o desejo dos ricos"]} tamanho={88} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaVirada />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);
