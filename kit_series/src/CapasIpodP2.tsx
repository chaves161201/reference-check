import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaCapaParte2Ipod} from "./cenasIpodP2";

// Capa da Parte 2 (TikTok), estilo novo (11/12/2026): cena real do vídeo da Parte 2 que NÃO mostra
// o nome da empresa (o lembrete do erro que virou ouro), frase-pista sem o nome e a faixa
// "Parte 2: a história completa".
export const CapaParte2Ipod: React.FC = () => (
	<Palco fundo="#FFE135">
		<Pista linhas={["Qual erro virou", "o maior sucesso?"]} tamanho={74} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE135">
			<CenaCapaParte2Ipod />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
