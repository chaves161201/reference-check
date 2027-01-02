import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaMausoleu} from "./cenasMichelangeloP2V2";

// Capa da Parte 2 (TikTok): cena real do vídeo da Parte 2 que NÃO mostra o nome da obra (o
// mausoléu que ele quase construiu), frase-pista sem o nome e a faixa "Parte 2".
export const CapaParte2Michelangelo: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Era um túmulo.", "Virou outra coisa."]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaMausoleu />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
