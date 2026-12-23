import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaQuote} from "./cenasSadiaP2V2";

// Capa da Parte 2 (TikTok), estilo novo: cena real do vídeo (a pergunta que decidiu tudo), sem o nome da empresa.
export const CapaParte2SadiaV2: React.FC = () => (
	<Palco fundo="#CDB68A">
		<Pista linhas={["A pergunta", "que criou tudo"]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CDB68A">
			<CenaQuote />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
