import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaCapaParte2Gillette} from "./cenasGilletteP2";

// Capa da Parte 2 (TikTok), estilo novo (11/12/2026): cena real do vídeo da Parte 2 que NÃO mostra
// o nome da empresa (o lembrete das rolhas), frase-pista sem o nome e a faixa "Parte 2: a história completa".
export const CapaParte2Gillette: React.FC = () => (
	<Palco fundo="#171A2E">
		<Pista linhas={["Quem era", "aquele vendedor?"]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#171A2E">
			<CenaCapaParte2Gillette />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
