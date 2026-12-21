import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoLacoste} from "./EscadaMundoLacoste";
import voz from "./data/escada_lacoste_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo no fim da cena 18
// ("esse é o escândalo que todo mundo comenta", a torcida dividida reagindo), sem nenhum nome visível.
const PPF = [4, 6, 6, 6, 5, 7, 4, 5, 6, 6, 6, 6, 7, 6, 5, 6, 7, 8, 5, 5, 5, 6, 5, 7, 6, 6, 6, 7, 7, 8, 6, 6, 7, 7, 9, 8, 7];
const INICIOS_LACOSTE = (() => {
	let i = 0;
	const ini = PPF.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 81.5, 84.5];
})();
const FREEZE_S = INICIOS_LACOSTE[18]; // início da cena 19 = fim da cena 18 (rótulo ainda na tela, na pausa)
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(FREEZE_S * 30)}>
		<MundoLacoste inicios={INICIOS_LACOSTE} />
	</Sequence>
);

// Capa do modelo "escada" (Lacoste): número absurdo + a torcida dividida na quadra, sem o nome.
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

export const CapaLacosteEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Marca de quase", "3 bilhões de euros"]} tamanho={92} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaLacosteEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaLacosteEscada />
		</div>
	</div>
);
