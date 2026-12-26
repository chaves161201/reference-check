import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaRadiogravadores} from "./cenasSonyP2";

// Capa da Parte 2 (TikTok): cena real do vídeo da Parte 2 que NÃO mostra o nome da empresa
// (a prateleira de radiogravadores), frase-pista sem o nome e a faixa "Parte 2: a história completa".
export const CapaParte2Sony: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Pista linhas={["Ele não queria gravar.", "Chegou a 300 milhões."]} tamanho={82} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#E4E7F7">
			<CenaRadiogravadores />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
