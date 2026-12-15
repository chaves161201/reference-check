import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoEscada} from "./EscadaMundo";
import voz from "./data/escada_boticario_v2.json";

// início de cada frase da V2 (mesma conta do criarVideo): a capa congela o mundo no fim da cena 12 ("o ponto que ninguém quer").
const PPF = [4, 6, 6, 6, 6, 7, 6, 5, 5, 6, 6, 7, 5, 5, 7, 6, 7, 8, 8, 5, 5, 5, 4, 7, 5, 5, 5, 5, 4, 4, 5, 6, 6, 7, 5, 4, 4, 6, 8, 7, 7];
const INICIOS_V2 = (() => {
	let i = 0;
	const ini = PPF.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 75.5, 78.5];
})();
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(20.2 * 30)}>
		<MundoEscada inicios={INICIOS_V2} />
	</Sequence>
);

// Capa do modelo "escada" (O Boticário): número absurdo + a lojinha minúscula, sem nome. A faixa promete a revelação.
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

export const CapaEscadaBoticario: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Empresa de quase", "40 bilhões"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaEscadaBoticarioGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaEscadaBoticario />
		</div>
	</div>
);
