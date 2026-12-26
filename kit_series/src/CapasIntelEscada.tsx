import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoIntel} from "./EscadaMundoIntel";
import voz from "./data/escada_intel_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo em 16,5 s, dentro da cena 10
// ("esse é o vale da morte"), com a fábrica, o gráfico caindo e você, sem a sala, a porta e sem nome.
const PPF = [4, 7, 6, 6, 7, 6, 5, 6, 6, 6, 6, 6, 6, 6, 5, 6, 5, 5, 6, 5, 6, 5, 7, 5, 7, 6, 7, 6, 6, 5, 7, 5, 7, 7, 7, 7, 5, 7, 5, 6, 8, 7];
const INICIOS_INTEL = (() => {
	let i = 0;
	const ini = PPF.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 83, 86];
})();
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(16.5 * 30)}>
		<MundoIntel inicios={INICIOS_INTEL} />
	</Sequence>
);

// Capa do modelo "escada" (Intel): número absurdo + a fábrica com o gráfico caindo, sem nome. A faixa promete a revelação.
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

export const CapaIntelEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Empresa de mais", "de 50 bilhões de dólares"]} tamanho={76} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaIntelEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaIntelEscada />
		</div>
	</div>
);
