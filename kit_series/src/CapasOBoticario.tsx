import React from "react";
import {W, H} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {CenaCapaOB} from "./cenasOBoticario";

// Capa Anônima (história 47, O Boticário): cena real do vídeo (a virada: clientes preferem esperar
// a enfrentar a ladeira de novo), sem nome nem produto.
export const CapaAnonimaOBoticario: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Ninguém queria subir.", "Virou 4 mil lojas"]} tamanho={82} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#CDE8D6">
			<CenaCapaOB />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaOBoticarioGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaOBoticario />
		</div>
	</div>
);
