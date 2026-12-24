import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoHonda} from "./EscadaMundoHonda";
import voz from "./data/escada_honda_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo em 23 s, dentro da cena 11
// ("esse é o produto que ninguém queria"), com a loja, as motos grandes e você triste, sem as cinquentinhas e sem nome.
const PPF = [4, 8, 6, 6, 6, 5, 7, 7, 7, 7, 7, 6, 5, 6, 6, 6, 6, 8, 6, 6, 6, 6, 7, 5, 5, 4, 5, 6, 8, 6, 7, 8, 5, 6, 8, 7];
const INICIOS_HONDA = (() => {
	let i = 0;
	const ini = PPF.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 79, 81.5];
})();
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(23 * 30)}>
		<MundoHonda inicios={INICIOS_HONDA} />
	</Sequence>
);

// Capa do modelo "escada" (Honda): número absurdo + a loja de motos grandes, sem nome. A faixa promete a revelação.
const FaixaEscada: React.FC = () => (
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
		Fica até o final pra ver{" "}
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>qual empresa</span>
	</div>
);

export const CapaHondaEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Mais de 500 milhões", "de motos fabricadas"]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaHondaEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaHondaEscada />
		</div>
	</div>
);
