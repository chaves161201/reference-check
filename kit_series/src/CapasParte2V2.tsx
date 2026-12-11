import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaSuica} from "./cenasBarbieV2";
import {CenaOhio} from "./cenasVictoriasP2V2";

// Capas da Parte 2 (TikTok), estilo novo (11/12/2026): a arte é uma cena real do vídeo da Parte 2, sem o nome da empresa
// (quem está no feed precisa assistir para saber). Faixa "Parte 2: a história completa".

export const CapaParte2BarbieV2: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A ideia vetada", "que virou ícone"]} tamanho={112} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CFE8F7">
			<CenaSuica />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2VictoriasSecretV2: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Pista linhas={["Não era britânica.", "Era de Ohio."]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CFE8F7">
			<CenaOhio />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
