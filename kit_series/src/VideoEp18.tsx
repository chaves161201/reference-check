import React from "react";
import {AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from "remotion";
import {Audio} from "@remotion/media";
import {COR, FONTE, useOswald} from "./base";
import {ModoVideo} from "./modo";
import {QUADROS_EP18} from "./cenasEp18";
import voz from "./data/anonima_ep18.json";

export const FPS_EP18 = 30;
export const TOTAL_EP18 = 62 * FPS_EP18; // todos os vídeos têm 1:02
const LEAD = 0.5; // s de silêncio antes da voz
const CARD = 4.5; // s do card final
const PRE = 0.1; // a cena entra um pouco antes da frase

// Quantas palavras tem cada frase do roteiro v3 (a soma bate com o json da voz).
const PALAVRAS_POR_FRASE = [7, 15, 11, 6, 4, 12, 17, 9, 3, 15, 6, 13, 12, 22, 9];
const DESTAQUE: string[][] = [
	["dessa", "empresa"],
	["altíssima"],
	["ninguém", "ligava"],
	["não", "era"],
	["origem"],
	["dinamarquês"],
	["dinamarquês"],
	["mudar", "cabeça"],
	["contrário"],
	["escandinava"],
	["nada"],
	["exatamente"],
	["1961"],
	["premium", "50", "países"],
	["comenta"],
];

const norm = (w: string) => w.toLowerCase().replace(/[.,:;!?]/g, "");

type Pal = {texto: string; ini: number; fim: number; destaque: boolean};
type Frase = {ini: number; fim: number; chunks: Pal[][]};

const FRASES: Frase[] = (() => {
	let i = 0;
	return PALAVRAS_POR_FRASE.map((n, f) => {
		const ws: Pal[] = voz.palavras.slice(i, i + n).map((p) => ({
			texto: p.palavra,
			ini: p.inicio + LEAD,
			fim: p.fim + LEAD,
			destaque: DESTAQUE[f].includes(norm(p.palavra)),
		}));
		i += n;
		const nc = Math.ceil(ws.length / 6);
		const tam = Math.ceil(ws.length / nc);
		return {
			ini: ws[0].ini,
			fim: ws[ws.length - 1].fim,
			chunks: Array.from({length: nc}, (_, k) => ws.slice(k * tam, (k + 1) * tam)),
		};
	});
})();

const INICIO_CARD = 62 - CARD;

// Início de cada cena (s). Cena 1 começa em 0; a 16 é o card final.
const INICIOS = [0, ...FRASES.slice(1).map((f) => f.ini - PRE), INICIO_CARD, 62];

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
	const t = useCurrentFrame() / FPS_EP18;
	// No CTA o quadro já traz o texto na tela, então a legenda sai.
	if (t >= FRASES[FRASES.length - 1].ini) return null;
	const todos = FRASES.slice(0, -1).flatMap((f) => f.chunks);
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

export const AnonimaEp18: React.FC = () => (
	<ModoVideo.Provider value={true}>
		<AbsoluteFill style={{background: "#000"}}>
			{QUADROS_EP18.map((q, i) => {
				const from = Math.round(INICIOS[i] * FPS_EP18);
				const dur = Math.round(INICIOS[i + 1] * FPS_EP18) - from;
				const ultima = i === QUADROS_EP18.length - 1;
				return (
					<Sequence key={q.n} from={from} durationInFrames={dur + (ultima ? 0 : 6)}>
						<CenaAnimada dur={dur}>
							<q.Cena />
						</CenaAnimada>
					</Sequence>
				);
			})}
			<LegendaVideo />
			<Sequence from={Math.round(LEAD * FPS_EP18)}>
				<Audio src={staticFile("voz/anonima_ep18.mp3")} />
			</Sequence>
		</AbsoluteFill>
	</ModoVideo.Provider>
);
