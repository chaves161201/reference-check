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

// ---------- Capa com molde fixo e miolo por história ----------
import {Balao, FundoSorveteria, Pos} from "./cenas";
import {BandeiraDK} from "./cenasHistoria";
import {Personagem} from "./Personagem";

const Selo: React.FC = () => (
	<div style={{position: "absolute", left: 0, right: 0, top: 305, display: "flex", justifyContent: "center"}}>
		<div
			style={{
				background: COR.amarelo,
				color: COR.navy,
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 46,
				letterSpacing: 8,
				padding: "6px 32px",
				borderRadius: 999,
				border: `5px solid ${COR.navy}`,
			}}
		>
			ANÔNIMA
		</div>
	</div>
);

const FaixaGancho: React.FC = () => (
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
		Duvido você adivinhar o nome{" "}
		<span style={{background: `linear-gradient(transparent 52%, ${COR.amarelo} 52%)`, padding: "0 6px"}}>dessa empresa</span>
	</div>
);

const Rodape: React.FC = () => (
	<div style={{position: "absolute", left: 0, right: 0, top: 1540, display: "flex", justifyContent: "center"}}>
		<div style={{background: COR.navy, borderRadius: 999}}>
			<MarcaDagua Icone={IconeBalao} altura={78} />
		</div>
	</div>
);

const Pista: React.FC<{linhas: [string, string]}> = ({linhas}) => (
	<div
		style={{
			position: "absolute",
			left: 60,
			right: 60,
			top: 385,
			textAlign: "center",
			fontFamily: FONTE,
			fontWeight: 700,
			fontSize: 124,
			lineHeight: 1.02,
			textTransform: "uppercase",
			color: "#fff",
			WebkitTextStroke: `18px ${COR.navy}`,
			paintOrder: "stroke fill",
			textShadow: `0 10px 0 ${COR.navy}`,
		}}
	>
		<div>{linhas[0]}</div>
		<div style={{color: COR.amarelo}}>{linhas[1]}</div>
	</div>
);

// V1: cena da sorveteria com o fabricante
export const CapaV1: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={540} pesY={1250} largura={330}>
			<Personagem tipo="fabricante" expr="feliz" item="cone" largura={330} />
		</Pos>
		<Pista linhas={["O sorvete", "dinamarquês"]} />
		<Selo />
		<FaixaGancho />
		<Rodape />
	</Palco>
);

// V2: cone gigante com "?" e bandeira da Dinamarca
export const CapaV2: React.FC = () => (
	<Palco fundo="#CDB8F5">
		<svg width={W} height={H} style={{position: "absolute", inset: 0}}>
			<circle cx={540} cy={900} r={470} fill="#DCCBFA" />
			<circle cx={540} cy={900} r={330} fill="#E9DDFD" />
			<g transform="translate(444,690) scale(3.4)">
				<path d="M0 80 L56 80 L28 168 Z" fill="#E0A458" />
				<circle cx={28} cy={58} r={38} fill="#F7A8C4" />
				<circle cx={14} cy={46} r={9} fill="#fff" opacity={0.5} />
			</g>
			<text x={539} y={950} textAnchor="middle" fontFamily={FONTE} fontWeight={700} fontSize={200} fill={COR.navy}>
				?
			</text>
			<g transform="rotate(12 760 860)">
				<BandeiraDK x={680} y={800} w={190} />
			</g>
		</svg>
		<Pista linhas={["O sorvete", "dinamarquês"]} />
		<Selo />
		<FaixaGancho />
		<Rodape />
	</Palco>
);

// V3: cliente decepcionado com o balão "jurava que era dinamarquês"
export const CapaV3: React.FC = () => (
	<Palco fundo="#FFE9C7">
		<FundoSorveteria />
		<Pos x={760} pesY={1270} largura={340}>
			<Personagem tipo="fabricante" expr="triste" largura={340} />
		</Pos>
		<Pos x={340} pesY={1270} largura={440}>
			<Personagem tipo="cliente" expr="triste" item="cone" largura={440} />
		</Pos>
		<Balao x={110} y={400} w={860}>
			Jurava que era dinamarquês!
		</Balao>
		<Selo />
		<FaixaGancho />
		<Rodape />
	</Palco>
);

const GradeV: React.FC<{C: React.FC}> = ({C}) => (
	<div style={{width: 400, height: 500, overflow: "hidden", position: "relative", borderRadius: 12, outline: `4px solid ${COR.navy}`}}>
		<div style={{position: "absolute", top: -285 * (400 / W), left: 0, width: W, height: H, transform: `scale(${400 / W})`, transformOrigin: "top left"}}>
			<C />
		</div>
	</div>
);

export const PranchaCapas: React.FC = () => (
	<div style={{width: 1800, height: 780, background: "#FFF6E3", fontFamily: FONTE, color: COR.navy, position: "relative"}}>
		<div style={{position: "absolute", top: 30, left: 40, fontSize: 56, fontWeight: 700, letterSpacing: 3}}>
			CAPAS · molde fixo, miolo por história (como aparece na grade 4:5)
		</div>
		<div style={{position: "absolute", top: 130, left: 40, display: "flex", gap: 40}}>
			{[
				{t: "ATUAL", C: CapaAnonima},
				{t: "V1 · CENA", C: CapaV1},
				{t: "V2 · OBJETO", C: CapaV2},
				{t: "V3 · FALA", C: CapaV3},
			].map((x) => (
				<div key={x.t}>
					<GradeV C={x.C} />
					<div style={{marginTop: 10, fontSize: 36, fontWeight: 700, color: COR.coral}}>{x.t}</div>
				</div>
			))}
		</div>
	</div>
);
