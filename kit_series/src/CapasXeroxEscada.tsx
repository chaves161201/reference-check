import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoXerox} from "./EscadaMundoXerox";
import voz from "./data/escada_xerox_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo no fim da cena 22
// ("essa é a invenção que ninguém via vindo", a máquina pronta na bancada), sem nenhum nome visível.
const PPF = [4, 7, 6, 6, 6, 5, 7, 5, 6, 7, 6, 8, 7, 6, 8, 6, 7, 7, 6, 7, 7, 8, 5, 5, 5, 7, 7, 7, 8, 7, 6, 8, 6, 11, 8, 7];
const INICIOS_XEROX = (() => {
	let i = 0;
	const ini = PPF.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 85.5, 88.5];
})();
const FREEZE_S = INICIOS_XEROX[22]; // início da cena 23 = fim da cena 22 (rótulo ainda na tela, na pausa)
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(FREEZE_S * 30)}>
		<MundoXerox inicios={INICIOS_XEROX} />
	</Sequence>
);

// Capa do modelo "escada" (Xerox): número absurdo + a máquina recém-inventada, sem o nome.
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

export const CapaXeroxEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Empresa de mais de", "7 bilhões"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaXeroxEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaXeroxEscada />
		</div>
	</div>
);
