import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaSeguiuCrescendo} from "./cenasRodizioP2";

// Capa da Parte 2 (TikTok): cena real do vídeo da Parte 2 que NÃO mostra o nome da empresa (a seta de
// crescimento), frase-pista sem o nome e a faixa "Parte 2".
export const CapaParte2Rodizio: React.FC = () => (
	<Palco fundo="#7FD1C7">
		<Pista linhas={["O erro virou", "hábito do mundo."]} tamanho={90} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#7FD1C7">
			<CenaSeguiuCrescendo />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
