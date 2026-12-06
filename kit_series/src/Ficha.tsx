import React from "react";
import {AbsoluteFill} from "remotion";
import {COR, FONTE, H, SEGURA, useOswald, W} from "./base";

const Marca: React.FC = () => (
	<div
		style={{
			position: "absolute",
			top: 120,
			left: SEGURA.left,
			display: "flex",
			alignItems: "center",
			gap: 20,
			fontFamily: FONTE,
			fontWeight: 500,
			fontSize: 34,
			letterSpacing: 8,
			color: COR.amarelo,
		}}
	>
		<div style={{width: 64, height: 6, background: COR.amarelo}} />
		OPORTUNIDADES DISFARÇADAS
	</div>
);

const Palco: React.FC<{children: React.ReactNode}> = ({children}) => {
	useOswald();
	return (
		<AbsoluteFill style={{background: COR.fundo, fontFamily: FONTE, color: COR.branco}}>
			{children}
		</AbsoluteFill>
	);
};

const Centro: React.FC<{children: React.ReactNode}> = ({children}) => (
	<div
		style={{
			position: "absolute",
			top: SEGURA.top,
			bottom: SEGURA.bottom,
			left: SEGURA.left,
			right: SEGURA.right,
			display: "flex",
			flexDirection: "column",
			justifyContent: "center",
		}}
	>
		{children}
	</div>
);

const Linha: React.FC<{size: number; children: React.ReactNode; cor?: string}> = ({
	size,
	children,
	cor = COR.branco,
}) => (
	<div
		style={{
			fontSize: size,
			fontWeight: 700,
			lineHeight: 1.18,
			textTransform: "uppercase",
			color: cor,
		}}
	>
		{children}
	</div>
);

export const FichaPaleta: React.FC = () => {
	const cores = [
		{nome: "Fundo", hex: COR.fundo, uso: "todo o vídeo"},
		{nome: "Branco", hex: COR.branco, uso: "texto principal"},
		{nome: "Amarelo", hex: COR.amarelo, uso: "palavra de impacto, marca, CTA"},
		{nome: "Cinza", hex: COR.apoio, uso: "apoio, legendas pequenas"},
	];
	return (
		<Palco>
			<Marca />
			<Centro>
				<div style={{fontSize: 40, letterSpacing: 6, color: COR.apoio, marginBottom: 36}}>
					FICHA VISUAL
				</div>
				{cores.map((c) => (
					<div
						key={c.nome}
						style={{display: "flex", alignItems: "center", gap: 36, marginBottom: 28}}
					>
						<div
							style={{
								width: 130,
								height: 130,
								background: c.hex,
								border: `3px solid ${COR.apoio}`,
								flexShrink: 0,
							}}
						/>
						<div>
							<div style={{fontSize: 52, fontWeight: 700, lineHeight: 1.1}}>{c.nome.toUpperCase()}</div>
							<div style={{fontSize: 36, color: COR.amarelo}}>{c.hex}</div>
							<div style={{fontSize: 30, color: COR.apoio, fontWeight: 300}}>{c.uso}</div>
						</div>
					</div>
				))}
				<div style={{marginTop: 24, borderTop: `3px solid ${COR.painel}`, paddingTop: 36}}>
					<div style={{fontSize: 36, letterSpacing: 4, color: COR.apoio}}>FONTE: OSWALD</div>
					<div style={{fontSize: 84, fontWeight: 700, lineHeight: 1.1}}>BOLD 700</div>
					<div style={{fontSize: 46, fontWeight: 300, color: COR.apoio}}>
						Light 300 só para apoio
					</div>
				</div>
			</Centro>
		</Palco>
	);
};

export const FichaHook: React.FC = () => (
	<Palco>
		<Marca />
		<Centro>
			<Linha size={135}>A palavra</Linha>
			<Linha size={135}>não significa</Linha>
			<Linha size={280} cor={COR.amarelo}>
				nada
			</Linha>
			<Linha size={135}>em dinamarquês</Linha>
		</Centro>
	</Palco>
);

export const FichaFrase: React.FC = () => (
	<Palco>
		<Marca />
		<Centro>
			<div style={{fontSize: 260, fontWeight: 700, color: COR.amarelo, lineHeight: 0.7}}>“</div>
			<Linha size={130}>Jurava que</Linha>
			<Linha size={130}>era</Linha>
			<Linha size={135} cor={COR.amarelo}>
				dinamarquês
			</Linha>
			<div style={{fontSize: 48, fontWeight: 300, color: COR.apoio, marginTop: 40}}>
				a frase que era o maior problema do negócio
			</div>
		</Centro>
	</Palco>
);

const Balao: React.FC<{size: number}> = ({size}) => (
	<svg width={size} height={size} viewBox="0 0 24 24" fill={COR.amarelo}>
		<path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
	</svg>
);

export const FichaCTA: React.FC = () => (
	<Palco>
		<Marca />
		<Centro>
			<div style={{marginBottom: 40}}>
				<Balao size={200} />
			</div>
			<Linha size={170}>Qual</Linha>
			<Linha size={170} cor={COR.amarelo}>
				empresa
			</Linha>
			<Linha size={170}>é essa?</Linha>
			<div style={{fontSize: 48, fontWeight: 300, color: COR.apoio, marginTop: 40}}>
				comenta o que você acha
			</div>
		</Centro>
	</Palco>
);

export const FichaCard: React.FC = () => (
	<Palco>
		<AbsoluteFill style={{alignItems: "center", justifyContent: "center"}}>
			<div style={{width: W - 2 * SEGURA.left, textAlign: "center"}}>
				<div style={{width: 160, height: 10, background: COR.amarelo, margin: "0 auto 60px"}} />
				<Linha size={120}>Oportunidades</Linha>
				<Linha size={120} cor={COR.amarelo}>
					Disfarçadas
				</Linha>
				<div style={{fontSize: 80, fontWeight: 300, marginTop: 70, letterSpacing: 4}}>
					VOCÊ SABE QUAL É?
				</div>
			</div>
		</AbsoluteFill>
	</Palco>
);

export const FichaZona: React.FC = () => (
	<Palco>
		<AbsoluteFill>
			<div
				style={{
					position: "absolute",
					top: SEGURA.top,
					bottom: SEGURA.bottom,
					left: SEGURA.left,
					right: SEGURA.right,
					border: `4px dashed ${COR.amarelo}`,
				}}
			/>
			<div
				style={{
					position: "absolute",
					top: 0,
					left: 0,
					width: W,
					height: SEGURA.top,
					background: "#2a0000",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontSize: 44,
					color: COR.apoio,
				}}
			>
				UI DO APP (topo)
			</div>
			<div
				style={{
					position: "absolute",
					bottom: 0,
					left: 0,
					width: W,
					height: SEGURA.bottom,
					background: "#2a0000",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontSize: 44,
					color: COR.apoio,
				}}
			>
				UI DO APP (legenda e botões)
			</div>
			<div
				style={{
					position: "absolute",
					top: SEGURA.top,
					bottom: SEGURA.bottom,
					right: 0,
					width: SEGURA.right,
					background: "#2a0000",
				}}
			/>
			<div
				style={{
					position: "absolute",
					top: H / 2 - 120,
					left: SEGURA.left,
					fontSize: 60,
					fontWeight: 700,
					color: COR.amarelo,
				}}
			>
				TEXTO SÓ AQUI DENTRO
			</div>
		</AbsoluteFill>
	</Palco>
);
