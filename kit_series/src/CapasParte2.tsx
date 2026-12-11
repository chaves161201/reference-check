import React from "react";
import {COR, FONTE} from "./base";
import {FundoSorveteria, Palco, Pos} from "./cenas";
import {Personagem} from "./Personagem";
import {Bg} from "./cenasHistoria";
import {Carro, FundoRua, Fumaca, Treme} from "./cenasKit";
import {Pista, Rodape} from "./Capas";
import {CapaFundoGatorade} from "./cenasGatorade";
import {CapaFundoHabibs} from "./cenasHabibs";
import {CapaFundoApple} from "./cenasApple";
import {CapaFundoLocaliza} from "./cenasLocaliza";
import {CapaFundoItunes} from "./cenasItunes";
import {CapaFundoBarbie} from "./cenasBarbie";
import {CapaFundoVictoriasSecret} from "./cenasVictoriasSecret";

// Capas da Parte 2 do TikTok. Mesmo molde da capa da Parte 1 (cena da história, frase-pista, faixa de papel e marca no rodapé),
// mas SEM o nome da empresa (quem está no feed precisa assistir para saber). A frase-pista é "A empresa revelada" e a faixa troca o gancho por "Parte 2: a história completa".
// A Parte 1 usa a própria capa do Instagram.

export const FaixaParte2: React.FC = () => (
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
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>Parte 2:</span> a história completa
	</div>
);

const FundoCreme: React.FC = () => (
	<Bg>
		<circle cx={540} cy={860} r={470} fill="#FFD9A0" />
	</Bg>
);

export const CapaParte2Toyota: React.FC = () => (
	<Palco fundo="#D9F0FF">
		<FundoRua />
		<Treme x={190} y={820} w={700} />
		<Fumaca x={20} y={700} s={1.5} />
		<div style={{position: "absolute", left: 190, top: 770}}>
			<Carro w={700} cor={COR.coral} />
		</div>
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2Gatorade: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoCreme />
		<CapaFundoGatorade />
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2Haagen: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={540} pesY={1250} largura={330}>
			<Personagem tipo="fabricante" expr="feliz" item="cone" largura={330} />
		</Pos>
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2Habibs: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoCreme />
		<CapaFundoHabibs />
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2Apple: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoCreme />
		<CapaFundoApple />
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2Localiza: React.FC = () => (
	<Palco fundo="#BFE6F2">
		<Bg>
			<circle cx={540} cy={820} r={470} fill="#D9F0FF" />
		</Bg>
		<CapaFundoLocaliza />
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2Itunes: React.FC = () => (
	<Palco fundo="#FFF0B8">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFE98A" />
		</Bg>
		<CapaFundoItunes />
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2Barbie: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#FFD9A0" />
		</Bg>
		<CapaFundoBarbie />
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);

export const CapaParte2VictoriasSecret: React.FC = () => (
	<Palco fundo="#FDE7EE">
		<Bg>
			<circle cx={540} cy={900} r={470} fill="#F9C6D6" />
		</Bg>
		<CapaFundoVictoriasSecret />
		<Pista linhas={["A empresa", "revelada"]} />
		<FaixaParte2 />
		<Rodape />
	</Palco>
);
