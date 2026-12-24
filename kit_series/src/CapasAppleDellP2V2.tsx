import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaDezAnos} from "./cenasAppleDellP2V2";

// Capa da Parte 2 (TikTok), estilo novo: cena real do vídeo (o relógio dos 10 anos de trabalho), sem o nome da empresa.
export const CapaParte2AppleDellV2: React.FC = () => (
	<Palco fundo="#D8E6EA">
		<Pista linhas={["Dez anos depois.", "Ninguém imaginava."]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#D8E6EA">
			<CenaDezAnos />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
