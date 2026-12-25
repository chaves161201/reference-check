import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoLamborghini} from "./EscadaMundoLamborghini";
import voz from "./data/escada_lamborghini_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo em 22 s, dentro da cena 12
// ("esse é o cliente que ninguém ouviu"), com o escritório da rival, a sala de espera e você.
const PPF = [4, 7, 6, 6, 6, 7, 7, 6, 6, 5, 5, 7, 7, 8, 6, 6, 6, 6, 6, 6, 7, 8, 8, 8, 7, 5, 7, 5, 7, 7, 6, 7, 9, 6, 8, 7, 7];
const INICIOS_LAMBO = (() => {
	let i = 0;
	const ini = PPF.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 82, 85];
})();
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(22 * 30)}>
		<MundoLamborghini inicios={INICIOS_LAMBO} />
	</Sequence>
);

// Capa do modelo "escada" (Lamborghini): número absurdo + o escritório da rival, sem nome. A faixa promete a revelação.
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
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>qual marca</span>
	</div>
);

export const CapaLamborghiniEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Marca de mais de", "3 bilhões de euros"]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaLamborghiniEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaLamborghiniEscada />
		</div>
	</div>
);
