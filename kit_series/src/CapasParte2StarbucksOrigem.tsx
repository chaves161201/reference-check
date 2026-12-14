import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaVancouver} from "./cenasStarbucksOrigemP2";

// Capa da Parte 2 (TikTok), estilo novo: cena real do vídeo da Parte 2 que não revela o nome da empresa (o saco
// de grãos genérico da viagem a Vancouver, antes da revelação do nome). Faixa "Parte 2: a história completa".
export const CapaParte2StarbucksOrigem: React.FC = () => (
	<Palco fundo="#D8E6EA">
		<Pista linhas={["A empresa", "revelada"]} tamanho={124} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#D8E6EA">
			<CenaVancouver />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
