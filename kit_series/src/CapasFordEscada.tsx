import React from "react";
import {Sequence} from "remotion";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {MundoFord} from "./EscadaMundoFord";
import {PPF_FORD} from "./VideoFordEscada";
import voz from "./data/escada_ford_p.json";

// Capa do Escada Ford: mundo congelado no salão de lançamento (cena 12-13, carro no pedestal), sem o nome da empresa.
const TOTAL = 71.5;
const INICIOS_FORD = (() => {
	let i = 0;
	const ini = PPF_FORD.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), TOTAL - 3, TOTAL];
})();

const FREEZE_T = 17.3; // dentro da cena 12-13 (salão de lançamento, carro no pedestal)

const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(FREEZE_T * 30)}>
		<MundoFord inicios={INICIOS_FORD} />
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

export const CapaFordEscada: React.FC = () => (
	<Palco fundo="#E4E7F7">
		<Pista linhas={["Empresa de quase", "185 bilhões"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#E4E7F7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaFordEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaFordEscada />
		</div>
	</div>
);
