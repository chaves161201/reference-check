import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaBolinha} from "./cenasBicP2";

// Capa da Parte 2 (TikTok), estilo novo: cena real do vídeo da Parte 2 que não revela o nome da empresa
// (a bolinha de aço na ponta do tubo, antes da revelação). Faixa "Parte 2: a história completa".
export const CapaParte2Bic: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A empresa", "revelada"]} tamanho={124} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaBolinha />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
