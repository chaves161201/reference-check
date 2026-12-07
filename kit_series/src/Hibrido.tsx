import React from "react";
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from "remotion";
import {FONTE, H, W, useOswald} from "./base";
import {Personagem} from "./Personagem";
import type {Expr, Item} from "./Personagem";
import {Balao, Legenda, Marca, Pos} from "./cenas";

// Teste "híbrido": foto realista de fundo + personagem ilustrado por cima.
// O personagem ganha sombra no chão e uma camada de cor para casar com a luz da foto.
type Props = {
	foto: string;
	tom: string; // cor da luz da foto (camada leve por cima)
	x: number;
	pesY: number;
	largura: number;
	expr: Expr;
	item?: Item;
	balao?: {x: number; y: number; w: number; texto: string};
	legenda: {antes?: string; destaque: string; depois?: string};
};

const Hibrido: React.FC<Props> = ({foto, tom, x, pesY, largura, expr, item = "nenhum", balao, legenda}) => {
	useOswald();
	const frame = useCurrentFrame();
	// zoom lento tipo documentário
	const zoom = interpolate(frame, [0, 150], [1.0, 1.06], {extrapolateRight: "clamp"});
	return (
		<AbsoluteFill style={{background: "#000", fontFamily: FONTE}}>
			<AbsoluteFill style={{transform: `scale(${zoom})`}}>
				<Img src={staticFile(foto)} style={{width: W, height: H, objectFit: "cover"}} />
			</AbsoluteFill>
			{/* escurece de leve o fundo para o personagem e a legenda se destacarem */}
			<AbsoluteFill
				style={{
					background:
						"linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.05) 40%, rgba(0,0,0,0.35) 100%)",
				}}
			/>
			{/* sombra do personagem no chão */}
			<div
				style={{
					position: "absolute",
					left: x - largura * 0.42,
					top: pesY - 26,
					width: largura * 0.84,
					height: 60,
					borderRadius: "50%",
					background: "radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)",
				}}
			/>
			<Pos x={x} pesY={pesY} largura={largura}>
				<div style={{filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.35)) saturate(0.92)"}}>
					<Personagem tipo="fabricante" expr={expr} item={item} largura={largura} />
				</div>
			</Pos>
			{/* camada de cor da luz da foto sobre o personagem e o fundo, une os dois estilos */}
			<AbsoluteFill style={{background: tom, mixBlendMode: "soft-light", opacity: 0.55}} />
			{balao && (
				<Balao x={balao.x} y={balao.y} w={balao.w}>
					{balao.texto}
				</Balao>
			)}
			<Marca />
			<Legenda {...legenda} />
		</AbsoluteFill>
	);
};

export const HibSorveteria: React.FC = () => (
	<Hibrido
		foto="real/sorveteria.png"
		tom="#FFB45E"
		x={640}
		pesY={1380}
		largura={470}
		expr="feliz"
		item="cone"
		legenda={{antes: "Um imigrante fazia sorvete de qualidade ", destaque: "altíssima"}}
	/>
);

export const HibRua: React.FC = () => (
	<Hibrido
		foto="real/rua.png"
		tom="#FFC27A"
		x={540}
		pesY={1500}
		largura={440}
		expr="neutro"
		balao={{x: 60, y: 470, w: 520, texto: "Nova York, 1961"}}
		legenda={{antes: "Já fazia isso havia ", destaque: "30 anos"}}
	/>
);

export const HibBiblioteca: React.FC = () => (
	<Hibrido
		foto="real/biblioteca.png"
		tom="#9BD6A0"
		x={620}
		pesY={1420}
		largura={450}
		expr="pensando"
		legenda={{antes: "Inventou uma palavra que soava ", destaque: "escandinava"}}
	/>
);
