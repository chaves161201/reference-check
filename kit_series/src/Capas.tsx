import React from "react";
import {COR, FONTE, H, W} from "./base";
import {IconeBalao, MarcaDagua} from "./Logo";
import {Palco} from "./cenas";

// Capa fixa do formato Anônima: igual em todos os episódios.
// Tudo dentro do recorte 4:5 da grade (y de 285 a 1635) e da área segura.
export const CapaAnonima: React.FC = () => (
	<Palco fundo={COR.navy}>
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<circle cx={540} cy={730} r={460} fill="#1E1E40" />
			<circle cx={540} cy={730} r={300} fill={COR.amarelo} />
			<text x={540} y={955} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={520} fill={COR.navy}>
				?
			</text>
		</svg>
		<div
			style={{
				position: "absolute",
				left: 80,
				right: 80,
				top: 1090,
				textAlign: "center",
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 104,
				lineHeight: 1.08,
				textTransform: "uppercase",
				color: COR.branco,
			}}
		>
			<div>Duvido você</div>
			<div>adivinhar o nome</div>
			<div style={{color: COR.amarelo}}>dessa empresa</div>
		</div>
		<div style={{position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center"}}>
			<MarcaDagua Icone={IconeBalao} altura={84} />
		</div>
		<div
			style={{
				position: "absolute",
				left: 0,
				right: 0,
				top: 330,
				display: "flex",
				justifyContent: "center",
			}}
		>
			<div
				style={{
					background: COR.amarelo,
					color: COR.navy,
					fontFamily: FONTE,
					fontWeight: 700,
					fontSize: 52,
					letterSpacing: 8,
					padding: "8px 36px",
					borderRadius: 999,
				}}
			>
				ANÔNIMA
			</div>
		</div>
	</Palco>
);

// Mesma capa vista pelo recorte 4:5 da grade do perfil (1080x1350).
export const CapaAnonimaGrade: React.FC = () => (
	<div style={{width: W, height: 1350, overflow: "hidden", position: "relative"}}>
		<div style={{position: "absolute", top: -285, left: 0, width: W, height: H}}>
			<CapaAnonima />
		</div>
	</div>
);
