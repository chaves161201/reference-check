import React from "react";
import {COR, H, W} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {FaixaParte2} from "./CapasParte2";
import {CenaNomeOcupado, SemChrome} from "./cenasPlayboyV2";

// Painel com a cena real do vídeo (sem marca nem legenda), usando o SemChrome deste módulo.
const PainelCena: React.FC<{escala: number; topoCena: number; alturaCena: number; fundo: string; children: React.ReactNode}> = ({escala, topoCena, alturaCena, fundo, children}) => {
	const largura = W * escala;
	const altura = alturaCena * escala;
	return (
		<div
			style={{
				position: "absolute",
				left: (W - largura) / 2,
				top: 650,
				width: largura,
				height: altura,
				overflow: "hidden",
				borderRadius: 36,
				border: `8px solid ${COR.navy}`,
				boxSizing: "content-box",
				marginLeft: -8,
				background: fundo,
				boxShadow: "0 14px 22px rgba(0,0,0,0.3)",
			}}
		>
			<div style={{position: "absolute", left: 0, top: -topoCena * escala, width: W, height: H, transform: `scale(${escala})`, transformOrigin: "0 0"}}>
				<SemChrome.Provider value={true}>{children}</SemChrome.Provider>
			</div>
		</div>
	);
};

// Capa (regra de 11/12/2026): a arte é a cena real do vídeo (aqui, o obstáculo "JÁ EXISTE!"),
// nunca um ícone solto. A frase-pista não entrega a empresa.
export const CapaAnonimaPlayboy: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Uma das maiores revistas", "quase ficou sem nome"]} tamanho={72} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#E4E7F7">
			<CenaNomeOcupado />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

// Capa da Parte 2 (TikTok): mesmo cenário da capa da Parte 1, sem nunca mostrar o nome da empresa,
// com a faixa "Parte 2: a história completa" (regra de 11/12/2026).
export const CapaParte2Playboy: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["A empresa", "revelada"]} tamanho={112} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#E4E7F7">
			<CenaNomeOcupado />
		</PainelCena>
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export {SemChrome};
