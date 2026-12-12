import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaGraosOrigem} from "./cenasStarbucksV2";

// Capa da Parte 2 (TikTok): mesma cena da capa da Parte 1 (não mostra o nome da empresa), frase-pista
// "A empresa revelada" e a faixa "Parte 2: a história completa" (regra de 11/12/2026).
export const CapaParte2Starbucks: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A empresa", "revelada"]} tamanho={112} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#5A3A24">
			<CenaGraosOrigem />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
