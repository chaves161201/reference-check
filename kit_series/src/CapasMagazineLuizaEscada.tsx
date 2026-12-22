import React from "react";
import {COR, FONTE, W, H} from "./base";
import {Palco} from "./cenas";
import {Pista, Rodape} from "./Capas";
import {PainelCena} from "./CapasBarbie";
import {Sequence} from "remotion";
import {MundoMagazineLuiza} from "./EscadaMundoMagazineLuiza";
import voz from "./data/escada_magazineluiza_p.json";

// início de cada frase (mesma conta do criarVideo): a capa congela o mundo no fim da cena 11
// ("esse é o endereço que ninguém quer", o rótulo ainda na tela, na pausa), sem nenhum nome visível.
const PPF = [4, 6, 6, 6, 8, 5, 6, 5, 7, 6, 7, 5, 5, 7, 4, 7, 7, 7, 4, 6, 3, 5, 7, 7, 6, 5, 5, 7, 4, 5, 6, 7, 8, 5, 6, 5, 8, 7, 5, 3];
const INICIOS_ML = (() => {
	let i = 0;
	const ini = PPF.map((n) => {
		const a = voz.palavras[i].inicio + 0.5;
		i += n;
		return a;
	});
	return [0, ...ini.slice(1).map((a) => a - 0.1), 78.5, 81.5];
})();
const FREEZE_S = INICIOS_ML[11]; // início da cena 12 = fim da cena 11 (rótulo ainda na tela, na pausa)
const CenaMundoFixa: React.FC = () => (
	<Sequence from={-Math.round(FREEZE_S * 30)}>
		<MundoMagazineLuiza inicios={INICIOS_ML} />
	</Sequence>
);

// Capa do modelo "escada" (Magazine Luiza): número absurdo + a lojinha no ponto barato, sem o nome.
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

export const CapaMagazineLuizaEscada: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Pista linhas={["Empresa de quase", "40 bilhões"]} tamanho={104} />
		<PainelCena escala={0.74} topoCena={400} alturaCena={800} fundo="#FFE9C7">
			<CenaMundoFixa />
		</PainelCena>
		<FaixaEscada />
		<Rodape />
	</Palco>
);

export const CapaMagazineLuizaEscadaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaMagazineLuizaEscada />
		</div>
	</div>
);
