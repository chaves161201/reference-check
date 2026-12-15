import React from "react";
import {Pessoa} from "./pessoasV2";
import {Mundo, Pop, Sobre, Rotulo, Nuvem, Predio, Chao, useCamera, type Pose} from "./escadaLib";

// MOLDE do mundo contínuo do modelo ESCADA. Copie para src/EscadaMundo<Empresa>.tsx e troque o conteúdo.
// Regras (PRODUCAO_ESCADA.md): um mundo só; uma câmera que anda; cada frase = um movimento de câmera ou um objeto novo
// no MESMO cenário; nada de imagens soltas; nada com o nome da empresa até a última frase.
// Este molde tem 3 cenas só para mostrar o uso; a história real tem uma entrada em POSES por frase (30 a 45).

const POSES: Pose[] = [
	[300, 900, 0.8], // cena 1
	[600, 900, 1.0], // cena 2
	[600, 900, 1.25], // cena 3
];

const VOCE = {pele: "#F2C6A0", cabelo: "#3A2A20", roupa: "#FFFFFF", detalhe: "#9AA3C7"};

export const MundoModelo: React.FC<{inicios: number[]}> = ({inicios: S}) => {
	const {t, viewBox} = useCamera(POSES, S);
	const A = (i: number) => S[i - 1]; // início da cena i (1 a N)
	return (
		<Mundo viewBox={viewBox}>
			<Nuvem x={200} y={100} s={1.2} />
			<Nuvem x={900} y={0} s={1} />
			<Chao />
			<Predio cx={300} chao={1200} cor="#9BD0F0" />
			{/* objeto que entra na cena 2 */}
			<Pop t={t} de={A(2) + 0.2} ox={600} oy={1200}>
				<Pessoa x={600} y={1200} s={0.5} tipo="pai" expr="feliz" {...VOCE} />
			</Pop>
			{/* rótulo de etapa, em coordenadas de tela */}
			<Sobre t={t} de={A(3)}>
				<Rotulo texto="Esse é o ponto" />
			</Sobre>
		</Mundo>
	);
};
