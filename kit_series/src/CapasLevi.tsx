import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, FaixaGancho, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {PainelCena} from "./CapasBarbie";
import {CenaDuvida} from "./cenasLevi";

// Capa Instagram e Parte 1 TikTok (cópia): cena real do vídeo (o alfaiate duvidando), sem revelar a empresa.
export const CapaAnonimaLevi: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Alfaiate duvidou.", "Nasceu um clássico."]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaDuvida />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaLeviGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaLevi />
		</div>
	</div>
);

// Capa da Parte 2 (TikTok): mesmo cenário da Parte 1, frase-pista genérica "A empresa revelada" e faixa de Parte 2.
export const CapaParte2Levi: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A empresa", "revelada"]} tamanho={112} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#FFE9C7">
			<CenaDuvida />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
