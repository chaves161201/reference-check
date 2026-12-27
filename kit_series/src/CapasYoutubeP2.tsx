import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaTrunfo} from "./cenasYoutubeP2";

// Capa da Parte 2 (TikTok), estilo novo: cena real do vídeo (o monitor com o play escondido, o "trunfo"
// que ninguém esperava), sem o nome da empresa.
export const CapaParte2Youtube: React.FC = () => (
	<Palco fundo="#171A2E">
		<Pista linhas={["O trunfo escondido.", "Ninguém esperava."]} tamanho={88} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#171A2E">
			<CenaTrunfo />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
