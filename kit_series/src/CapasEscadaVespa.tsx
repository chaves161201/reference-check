import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoVespa} from "./EscadaMundoVespa";
import {PPF_VESPA} from "./VideoEscadaVespa";
import voz from "./data/escada_vespa_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo na cena 28, quando o nome aparece como "?????".
const INICIOS_VESPA = (() => {
	let i = 0;
	const ini = PPF_VESPA.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 80, 83];
})();
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(52.0 * 30)}>
		<MundoVespa inicios={INICIOS_VESPA} />
	</Sequence>
);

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
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>qual veículo</span>
	</div>
);

export const CapaEscadaVespa: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Veículo de", "19 milhões"]} tamanho={112} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#CFE8F7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaEscadaVespaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaEscadaVespa />
		</div>
	</div>
);
