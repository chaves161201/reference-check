import React from "react";
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from "remotion";
import {COR, FONTE, useOswald} from "./base";
import {ModoVideo} from "./modo";
import {CENAS_T, FIM_LEGENDA, FPS, FRASES_T} from "./roteiro";
import {QUADROS} from "./Storyboard";

const CenaAnimada: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
	const frame = useCurrentFrame();
	const entra = interpolate(frame, [0, 8], [0, 1], {
		extrapolateRight: "clamp",
		easing: Easing.out(Easing.cubic),
	});
	const zoom = interpolate(frame, [0, dur], [1, 1.06]);
	return (
		<AbsoluteFill
			style={{
				opacity: entra,
				transform: `translateX(${(1 - entra) * 70}px) scale(${zoom})`,
				transformOrigin: "50% 60%",
			}}
		>
			{children}
		</AbsoluteFill>
	);
};

const LegendaVideo: React.FC = () => {
	useOswald();
	const t = useCurrentFrame() / FPS;
	if (t >= FIM_LEGENDA) return null;
	const todos = FRASES_T.flatMap((f) => f.chunks);
	let atual = todos[0];
	for (const c of todos) if (c[0].ini <= t) atual = c;
	if (t < atual[0].ini) return null;
	return (
		<div
			style={{
				position: "absolute",
				left: 80,
				right: 140,
				bottom: 470,
				background: "#FFF6E3",
				color: COR.navy,
				fontFamily: FONTE,
				fontWeight: 700,
				fontSize: 62,
				lineHeight: 1.2,
				textAlign: "center",
				textTransform: "uppercase",
				padding: "28px 36px",
				borderRadius: 6,
				transform: "rotate(-1.5deg)",
				boxShadow: "0 14px 22px rgba(0,0,0,0.35)",
			}}
		>
			{atual.map((p, i) => {
				const idade = t - p.ini;
				const escala = interpolate(idade, [0, 0.12], [0.7, 1], {
					extrapolateLeft: "clamp",
					extrapolateRight: "clamp",
				});
				return (
					<React.Fragment key={i}>
						<span
							style={{
								display: "inline-block",
								opacity: idade >= 0 ? 1 : 0,
								transform: `scale(${escala})`,
								background: p.destaque ? `linear-gradient(transparent 52%, ${COR.amarelo} 52%)` : undefined,
								padding: "0 6px",
							}}
						>
							{p.texto}
						</span>{" "}
					</React.Fragment>
				);
			})}
		</div>
	);
};

export const AnonimaEp: React.FC = () => (
	<ModoVideo.Provider value={true}>
		<AbsoluteFill style={{background: "#000"}}>
			{CENAS_T.map((c) => {
				const Cena = QUADROS[c.n - 1].Cena;
				return (
					<Sequence key={c.n} from={c.from} durationInFrames={c.dur + (c.n < 15 ? 6 : 0)}>
						<CenaAnimada dur={c.dur}>
							<Cena />
						</CenaAnimada>
					</Sequence>
				);
			})}
			<LegendaVideo />
		</AbsoluteFill>
	</ModoVideo.Provider>
);
