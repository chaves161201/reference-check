import React from "react";
import {COR, FONTE, H, W} from "./base";
import {IconeBalao, MarcaDagua} from "./Logo";
import {FundoSorveteria, Palco, Pos} from "./cenas";
import {Personagem} from "./Personagem";
import {Aparelho, Tenis} from "./cenasNike";
import {Bg} from "./cenasHistoria";

// Capa do formato Anônima: molde fixo (frase-pista, faixa do gancho, marca; sem o nome do formato) e miolo por história
// (cena da história + frase-pista de até 4 palavras, sem nunca entregar o nome da empresa).
// Tudo dentro do recorte 4:5 da grade do perfil (y de 285 a 1635).

export const FaixaGancho: React.FC = () => (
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

export const Rodape: React.FC = () => (
	<div style={{position: "absolute", left: 0, right: 0, top: 1540, display: "flex", justifyContent: "center"}}>
		<div style={{background: COR.navy, borderRadius: 999}}>
			<MarcaDagua Icone={IconeBalao} altura={78} />
		</div>
	</div>
);

export const Pista: React.FC<{linhas: [string, string]; tamanho?: number}> = ({linhas, tamanho = 124}) => (
	<div
		style={{
			position: "absolute",
			left: 60,
			right: 60,
			top: 385,
			textAlign: "center",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: tamanho,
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

// Capa do formato Original (Nike): mesmo molde (frase-pista, faixa do gancho, marca no rodapé, sem o nome do formato).
// No Original a empresa já é revelada, então o nome pode aparecer na frase-pista.
const FaixaGanchoNike: React.FC = () => (
	<div
		style={{
			position: "absolute",
			left: 80,
			right: 80,
			top: 1250,
			background: "#FFF6E3",
			color: COR.navy,
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 52,
			lineHeight: 1.2,
			textAlign: "center",
			textTransform: "uppercase",
			padding: "22px 36px",
			borderRadius: 6,
			transform: "rotate(-1.5deg)",
			boxShadow: "0 14px 22px rgba(0,0,0,0.35)",
		}}
	>
		Você vai se surpreender como a{" "}
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>Nike</span> criou o solado do tênis num aparelho de waffle
	</div>
);

export const CapaOriginalNike: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={960} r={470} fill="#FFE98A" />
			<circle cx={540} cy={960} r={340} fill="#FFF0B8" />
		</Bg>
		<Pista linhas={["Nike e o", "waffle"]} />
		<div style={{position: "absolute", left: 290, top: 840}}>
			<Aparelho w={500} />
		</div>
		<div style={{position: "absolute", left: 320, top: 655}}>
			<Tenis w={440} waffle />
		</div>
		<FaixaGanchoNike />
		<Rodape />
	</Palco>
);

export const CapaOriginalNikeGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaOriginalNike />
		</div>
	</div>
);
