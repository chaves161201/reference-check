import React from "react";
import {COR, H, W} from "./base";
import {Palco} from "./cenas";
import {FaixaGancho, Pista, Rodape} from "./Capas";
import {CenaMaridoNegou, SemChrome} from "./cenasBarbieV2";

// Painel com a cena da história (a arte do vídeo, sem marca nem legenda), reduzida para caber entre a frase-pista e a faixa.
export const PainelCena: React.FC<{escala: number; topoCena: number; alturaCena: number; fundo: string; children: React.ReactNode}> = ({escala, topoCena, alturaCena, fundo, children}) => {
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

// Hook: o marido vetou a ideia (a cena é a do marido mandando engavetar o projeto), e o resultado que a história cumpre.
export const CapaAnonimaBarbie: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Marido vetou.", "Vendeu 1 bilhão"]} tamanho={112} />
		<PainelCena escala={0.74} topoCena={392} alturaCena={812} fundo="#E4E7F7">
			<CenaMaridoNegou />
		</PainelCena>
		<FaixaGancho />
		<Rodape />
	</Palco>
);

export const CapaAnonimaBarbieGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaBarbie />
		</div>
	</div>
);
