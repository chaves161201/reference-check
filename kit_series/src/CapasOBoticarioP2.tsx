import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaAfonsoPena} from "./cenasOBoticarioP2";

// Capa da Parte 2 (TikTok), estilo novo (11/12/2026): cena real do vídeo da Parte 2 que NÃO mostra
// o nome da empresa (a aposta no aeroporto), frase-pista sem o nome e a faixa "Parte 2: a história completa".
export const CapaParte2OBoticario: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A aposta que", "ninguém esperava"]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CFE8F7">
			<CenaAfonsoPena />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
