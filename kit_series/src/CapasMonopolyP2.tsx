import React from "react";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaRuasReais} from "./cenasMonopolyP2";

// Capa da Parte 2 (TikTok): cena real do vídeo da Parte 2 que NÃO mostra o nome do jogo nem da
// editora (o tabuleiro genérico, "não eram inventadas"), frase-pista sem o nome e a faixa "Parte 2: a história completa".
export const CapaParte2Monopoly: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Rejeitado 52x.", "As ruas eram reais."]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaRuasReais />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
