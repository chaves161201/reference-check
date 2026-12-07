import React from "react";
import {COR, FONTE, H, W} from "./base";
import {IconeBalao, MarcaDagua} from "./Logo";
import {FundoSorveteria, Palco, Pos} from "./cenas";
import {Personagem} from "./Personagem";

// Capa do formato Anônima: molde fixo (selo, faixa do gancho, marca) e miolo por história
// (cena da história + frase-pista de até 4 palavras, sem nunca entregar o nome da empresa).
// Tudo dentro do recorte 4:5 da grade do perfil (y de 285 a 1635).

const Selo: React.FC = () => (
	<div style={{position: "absolute", left: 0, right: 0, top: 305, display: "flex", justifyContent: "center"}}>
		<div
			style={{
				background: COR.amarelo,
				color: COR.navy,
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 46,
				letterSpacing: 8,
				padding: "6px 32px",
				borderRadius: 999,
				border: `5px solid ${COR.navy}`,
			}}
		>
			ANÔNIMA
		</div>
	</div>
);

const FaixaGancho: React.FC = () => (
	<div
		style={{
			position: "absolute",
			left: 80,
			right: 80,
			top: 1285,
			background: "#FFF6E3",
			color: COR.navy,
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 60,
			lineHeight: 1.2,
			textAlign: "center",
			textTransform: "uppercase",
			padding: "22px 36px",
			borderRadius: 6,
			transform: "rotate(-1.5deg)",
			boxShadow: "0 14px 22px rgba(0,0,0,0.35)",
		}}
	>
		Duvido você adivinhar o nome{" "}
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>dessa empresa</span>
	</div>
);

const Rodape: React.FC = () => (
	<div style={{position: "absolute", left: 0, right: 0, top: 1540, display: "flex", justifyContent: "center"}}>
		<div style={{background: COR.navy, borderRadius: 999}}>
			<MarcaDagua Icone={IconeBalao} altura={78} />
		</div>
	</div>
);

const Pista: React.FC<{linhas: [string, string]}> = ({linhas}) => (
	<div
		style={{
			position: "absolute",
			left: 60,
			right: 60,
			top: 385,
			textAlign: "center",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 124,
			lineHeight: 1.02,
			textTransform: "uppercase",
			color: "#fff",
			WebkitTextStroke: `18px ${COR.navy}`,
			paintOrder: "stroke fill",
			textShadow: `0 10px 0 ${COR.navy}`,
		}}
	>
		<div>{linhas[0]}</div>
		<div style={{color: COR.amarelo}}>{linhas[1]}</div>
	</div>
);

// Modelo V1: cena da história. Aqui, a sorveteria da Häagen-Dazs.
// Em outras histórias, troca-se o cenário e o personagem; o molde não muda.
export const CapaAnonimaEp18: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={540} pesY={1250} largura={330}>
			<Personagem tipo="fabricante" expr="feliz" item="cone" largura={330} />
		</Pos>
		<Pista linhas={["O sorvete", "dinamarquês"]} />
		<Selo />
		<FaixaGancho />
		<Rodape />
	</Palco>
);

// A mesma capa vista pelo recorte 4:5 da grade do perfil (1080x1350).
export const CapaAnonimaEp18Grade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonimaEp18 />
		</div>
	</div>
);
