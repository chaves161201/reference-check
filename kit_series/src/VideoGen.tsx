import React from "react";
import {AbsoluteFill, Easing, interpolate, Sequence, staticFile, useCurrentFrame} from "remotion";
import {Audio} from "@remotion/media";
import {COR, FONTE, useOswald} from "./base";
import {ModoVideo} from "./modo";
import type {Quadro} from "./Storyboard";

// Vídeo genérico (mesma lógica do VideoNike/VideoEp18): uma cena por frase, legenda na tira de papel creme,
// destaque amarelo, 62 s exatos (voz a partir de 0,5 s, card final nos últimos 4,5 s).
export const FPS_GEN = 30;
export const TOTAL_GEN = 62 * FPS_GEN;
export const TOTAL_30 = 30 * FPS_GEN; // versão curta do Instagram (teste de 10/12/2026)
const LEAD = 0.5;
const CARD = 4.5;
const PRE = 0.1;

const norm = (w: string) => w.toLowerCase().replace(/[.,:;!?]/g, "");

type Pal = {texto: string; ini: number; fim: number; destaque: boolean};
type Frase = {ini: number; fim: number; chunks: Pal[][]};

type Cfg = {
	voz: {palavras: {palavra: string; inicio: number; fim: number}[]};
	mp3: string;
	quadros: Quadro[];
	palavrasPorFrase: number[];
	destaque: string[][];
	total?: number; // duração em segundos (padrão 62)
	card?: number; // duração do card final em segundos (padrão 4,5)
	// Modo "mundo contínuo" (escada V2): um único componente desenha todas as cenas (câmera que se move) e recebe o início de cada frase.
	// Nesse modo quadros[0] é só o card final.
	mundo?: React.FC<{inicios: number[]}>;
};

const CenaAnimada: React.FC<{dur: number; children: React.ReactNode}> = ({dur, children}) => {
	const frame = useCurrentFrame();
	const entra = interpolate(frame, [0, 8], [0, 1], {extrapolateRight: "clamp", easing: Easing.out(Easing.cubic)});
	const zoom = interpolate(frame, [0, dur], [1, 1.06]);
	return (
		<AbsoluteFill style={{opacity: entra, transform: `translateX(${(1 - entra) * 70}px) scale(${zoom})`, transformOrigin: "50% 60%"}}>
			{children}
		</AbsoluteFill>
	);
};

export const criarVideo = (cfg: Cfg): React.FC => {
	const TOTAL = cfg.total ?? 62;
	const CARD_S = cfg.card ?? CARD;
	const FRASES: Frase[] = (() => {
		let i = 0;
		return cfg.palavrasPorFrase.map((n, f) => {
			const ws: Pal[] = cfg.voz.palavras.slice(i, i + n).map((p) => ({
				texto: p.palavra,
				ini: p.inicio + LEAD,
				fim: p.fim + LEAD,
				destaque: cfg.destaque[f].includes(norm(p.palavra)),
			}));
			i += n;
			const nc = Math.ceil(ws.length / 6);
			const tam = Math.ceil(ws.length / nc);
			return {ini: ws[0].ini, fim: ws[ws.length - 1].fim, chunks: Array.from({length: nc}, (_, k) => ws.slice(k * tam, (k + 1) * tam))};
		});
	})();
	const INICIOS = [0, ...FRASES.slice(1).map((f) => f.ini - PRE), TOTAL - CARD_S, TOTAL];

	const Legenda: React.FC = () => {
		useOswald();
		const t = useCurrentFrame() / FPS_GEN;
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
					const escala = interpolate(idade, [0, 0.12], [0.7, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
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

	const CardQ: React.FC = () => {
		const C = cfg.quadros[0].Cena;
		return <C />;
	};
	const Video: React.FC = () => (
		<ModoVideo.Provider value={true}>
			<AbsoluteFill style={{background: "#000"}}>
				{cfg.mundo && (
					<>
						<Sequence from={0} durationInFrames={Math.round(INICIOS[FRASES.length] * FPS_GEN)}>
							<cfg.mundo inicios={INICIOS} />
						</Sequence>
						<Sequence from={Math.round(INICIOS[FRASES.length] * FPS_GEN)}>
							<CenaAnimada dur={Math.round((TOTAL - INICIOS[FRASES.length]) * FPS_GEN)}>
								<CardQ />
							</CenaAnimada>
						</Sequence>
					</>
				)}
				{!cfg.mundo && cfg.quadros.map((q, i) => {
					const from = Math.round(INICIOS[i] * FPS_GEN);
					const dur = Math.round(INICIOS[i + 1] * FPS_GEN) - from;
					const ultima = i === cfg.quadros.length - 1;
					return (
						<Sequence key={q.n} from={from} durationInFrames={dur + (ultima ? 0 : 6)}>
							<CenaAnimada dur={dur}>
								<q.Cena />
							</CenaAnimada>
						</Sequence>
					);
				})}
				<Legenda />
				<Sequence from={Math.round(LEAD * FPS_GEN)}>
					<Audio src={staticFile(cfg.mp3)} />
				</Sequence>
			</AbsoluteFill>
		</ModoVideo.Provider>
	);
	return Video;
};
