import React from "react";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaVirada} from "./cenasToyotaLexusV2";
import {CenaPlanoP2} from "./cenasToyotaLexusP2V2";

// Capa (regra de 11/12/2026): a arte é a cena da virada do vídeo, sem o nome da empresa.

export const CapaAnonimaToyotaLexusV2: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Bateu os carros", "que copiou"]} tamanho={108} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaVirada />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

// Capa da Parte 2 (TikTok): cena do vídeo da Parte 2 que NÃO revela a empresa (o plano em 4 etapas).
export const CapaParte2ToyotaLexusV2: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["O plano secreto", "em 4 etapas"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaPlanoP2 />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
