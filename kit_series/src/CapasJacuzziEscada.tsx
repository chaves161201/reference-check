import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoJacuzzi} from "./EscadaMundoJacuzzi";
import {PPF_JACUZZI} from "./VideoJacuzziEscada";
import voz from "./data/escada_jacuzzi_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo no fim da cena 12
// ("essa é a cura que já estava na oficina", fim da etapa 1), sem nome nem banheira ainda.
const INICIOS_JACUZZI = (() => {
	let i = 0;
	const ini = PPF_JACUZZI.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 71, 74.5];
})();
const FREEZE_S = INICIOS_JACUZZI[12] - 0.3; // pouco antes da cena 13 (banheira) começar
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(FREEZE_S * 30)}>
		<MundoJacuzzi inicios={INICIOS_JACUZZI} />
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

export const CapaJacuzziEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Empresa em mais", "de 100 países"]} tamanho={100} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#CFE8F7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaJacuzziEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaJacuzziEscada />
		</div>
	</div>
);
