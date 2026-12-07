import {useEffect, useState} from "react";
import {continueRender, delayRender, staticFile} from "remotion";

export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const COR = {
	fundo: "#080808",
	painel: "#151515",
	branco: "#FFFFFF",
	amarelo: "#FFE135",
	apoio: "#8C8C8C",
	navy: "#14142B",
	coral: "#E8553D",
	turquesa: "#7FD1C7",
} as const;

export const FONTE = "Oswald, sans-serif";

// Marca d'água discreta: não pode roubar a atenção da história.
export const MARCA_OPACIDADE = 0.5;

// Zona segura para TikTok e Reels: UI cobre topo, rodapé e lateral direita.
export const SEGURA = {top: 220, bottom: 460, left: 80, right: 140} as const;

export const useOswald = () => {
	const [handle] = useState(() => delayRender("Oswald"));
	useEffect(() => {
		const face = new FontFace("Oswald", `url(${staticFile("fonts/Oswald.woff2")})`, {
			weight: "200 700",
		});
		face
			.load()
			.then((f) => {
				document.fonts.add(f);
				continueRender(handle);
			})
			.catch((e) => {
				console.error(e);
				continueRender(handle);
			});
	}, [handle]);
};
