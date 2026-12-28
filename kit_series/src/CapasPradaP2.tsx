import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaNylonItaliano} from "./cenasPradaP2V2";

// Capa da Parte 2 (TikTok): cena real do vídeo da Parte 2 que NÃO mostra o nome da empresa
// (o náilon dos paraquedas militares italianos), frase-pista sem o nome e a faixa "Parte 2".
export const CapaParte2Prada: React.FC = () => (
	<Palco fundo="#CFE8D6">
		<Pista linhas={["Era feito para a guerra.", "Virou luxo mundial."]} tamanho={82} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CFE8D6">
			<CenaNylonItaliano />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
