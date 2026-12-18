import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoMcdonalds} from "./EscadaMundoMcdonalds";
import voz from "./data/escada_mcdonalds_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo no fim da cena 12
// ("esse é o contrato que quase te quebra"), igual ao Boticário.
const PPF = [4, 6, 6, 6, 6, 8, 7, 8, 8, 6, 6, 8, 7, 7, 6, 7, 7, 8, 6, 7, 7, 7, 8, 5, 5, 7, 7, 7, 6, 6, 7, 7, 8, 9, 7];
const INICIOS_MCD = (() => {
	let i = 0;
	const ini = PPF.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 82.5, 85.5];
})();
const FREEZE_S = INICIOS_MCD[12]; // início da cena 13 = fim da cena 12 (rótulo ainda na tela, na pausa)
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(FREEZE_S * 30)}>
		<MundoMcdonalds inicios={INICIOS_MCD} />
	</Sequence>
);

// Capa do modelo "escada" (McDonald's): número absurdo + a lanchonete minúscula, sem nome.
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

export const CapaMcdonaldsEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Empresa de quase", "140 bilhões"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaMcdonaldsEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaMcdonaldsEscada />
		</div>
	</div>
);
