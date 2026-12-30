import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoAirbus, PPF_AIRBUS} from "./EscadaMundoAirbus";
import voz from "./data/escada_airbus_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo dentro da pausa da cena 18
// ("essa é a aliança improvável"), com a mesa, as quatro bandeiras e você, sem a assinatura, a Europa, os EUA ou o nome.
const INICIOS_AIRBUS = (() => {
	let i = 0;
	const ini = PPF_AIRBUS.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 82.5, 85.5];
})();
const CenaMundoFixa: React.FC = () => {
	const congelarEm = INICIOS_AIRBUS[17] + 0.4; // meio da pausa depois da frase 18
	return (
		<Sequence from={-Math.round(congelarEm * 30)}>
			<MundoAirbus inicios={INICIOS_AIRBUS} />
		</Sequence>
	);
};

// Capa do modelo "escada" (Airbus): número absurdo + a mesa das quatro bandeiras, sem nome. A faixa promete a revelação.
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

export const CapaAirbusEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Empresa de quase", "70 bilhões"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaAirbusEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAirbusEscada />
		</div>
	</div>
);
