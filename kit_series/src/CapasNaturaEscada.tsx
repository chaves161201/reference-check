import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoNatura, PPF_NATURA} from "./EscadaMundoNatura";
import voz from "./data/escada_natura_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo na pausa da cena 13
// ("essa é a consultoria que vende"), com a lojinha e a placa, sem a rua de casas, o mapa ou o nome.
const INICIOS_NATURA = (() => {
	let i = 0;
	const ini = PPF_NATURA.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 74.5, 77.5];
})();
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(26.3 * 30)}>
		<MundoNatura inicios={INICIOS_NATURA} />
	</Sequence>
);

// Capa do modelo "escada" (Natura): número absurdo + a lojinha, sem nome. A faixa promete a revelação.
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

export const CapaNaturaEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Empresa de", "22 bilhões"]} tamanho={112} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaNaturaEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaNaturaEscada />
		</div>
	</div>
);
