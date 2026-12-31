import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaArtistas} from "./cenasMaspP2V2";

// Capa da Parte 2 (TikTok): cena real do vídeo da Parte 2 que NÃO mostra o nome da instituição
// (a parede com os nomes dos artistas comprados), frase-pista sem o nome e a faixa "Parte 2".
export const CapaParte2Masp: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Pista linhas={["Comprou obras", "dos maiores."]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#E4E7F7">
			<CenaArtistas />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
