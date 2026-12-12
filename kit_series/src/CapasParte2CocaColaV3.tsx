import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaCacauErrado} from "./cenasCocaColaV2";

// Capa da Parte 2 (TikTok), estilo novo: cena real do vídeo (o cacau no lugar da planta certa), sem o nome da empresa.
export const CapaParte2CocaColaV3: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Pediram uma planta.", "Veio um cacau."]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaCacauErrado />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
