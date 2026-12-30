import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaFicouAmericaLatina} from "./cenasAvonP2V2";

// Capa da Parte 2 (TikTok, história 09, Avon): cena real do vídeo da Parte 2 que NÃO mostra o nome
// da empresa (o mapa encolhendo para a América Latina), frase-pista sem o nome e a faixa
// "Parte 2: a história completa".
export const CapaParte2Avon: React.FC = () => (
	<Palco fundo="#CDE8D6">
		<Pista linhas={["Vendia errado.", "Hoje, só 1 região."]} tamanho={96} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CDE8D6">
			<CenaFicouAmericaLatina />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
