import React from "react";
import {Sequence} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {MundoHarley} from "./EscadaMundoHarley";
import {PPF_HARLEY} from "./VideoHarleyEscada";
import voz from "./data/escada_harley_p.json";

// Capa do Escada Harley-Davidson: mundo congelado no encontro de motoqueiros (cena 18, motos customizadas
// estacionadas), sem o nome da empresa.
const TOTAL = 80.5;
const INICIOS_HARLEY = (() => {
	let i = 0;
	const ini = PPF_HARLEY.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), TOTAL - 3, TOTAL];
})();

const FREEZE_T = 18.4; // dentro da cena 18 (encontro de motoqueiros, motos customizadas em fila)

const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(FREEZE_T * 30)}>
		<MundoHarley inicios={INICIOS_HARLEY} />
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
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>qual empresa</span>
	</div>
);

export const CapaHarleyEscada: React.FC = () => (
	<Palco fundo="#CFE8F7">
		<Pista linhas={["Empresa de quase", "4,5 bilhões"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#CFE8F7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaHarleyEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaHarleyEscada />
		</div>
	</div>
);
