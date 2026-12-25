import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaMataBorrao} from "./cenasMelittaP2";

// Capa da Parte 2 (TikTok): cena real do vídeo da Parte 2 que NÃO mostra o nome da empresa
// (o papel usado para secar tinta), frase-pista sem o nome e a faixa "Parte 2: a história completa".
export const CapaParte2Melitta: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Usou papel de tinta.", "Virou bilhões."]} tamanho={86} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaMataBorrao />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
