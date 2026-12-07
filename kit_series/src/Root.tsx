import {Composition, Still} from "remotion";
import {H, W} from "./base";
import {FichaPersonagens} from "./cenas";
import {FPS, TOTAL_FRAMES} from "./roteiro";
import {PranchaA, PranchaB, QUADROS, Prancha} from "./Storyboard";
import {QUADROS_EP18} from "./cenasEp18";
import {AnonimaEp} from "./VideoEp";
import {LogoOpcoes, LogoZona} from "./Logo";

export const RemotionRoot: React.FC = () => {
	const dim = {width: W, height: H};
	return (
		<>
			<Composition id="AnonimaEp" component={AnonimaEp} durationInFrames={TOTAL_FRAMES} fps={FPS} {...dim} />
			<Still id="FichaPersonagens" component={FichaPersonagens} {...dim} />
			{QUADROS.map((q) => (
				<Still key={q.n} id={`Quadro${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			{QUADROS_EP18.map((q) => (
				<Still key={q.n} id={`Ep18Q${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still
				id="Ep18PranchaA"
				component={() => <Prancha titulo="Anônima · roteiro v3" parte="parte 1 de 2" quadros={QUADROS_EP18.slice(0, 8)} />}
				width={1760}
				height={1960}
			/>
			<Still
				id="Ep18PranchaB"
				component={() => <Prancha titulo="Anônima · roteiro v3" parte="parte 2 de 2" quadros={QUADROS_EP18.slice(8)} />}
				width={1760}
				height={1960}
			/>
			<Still id="PranchaA" component={PranchaA} width={1760} height={1960} />
			<Still id="PranchaB" component={PranchaB} width={1760} height={1960} />
			<Still id="LogoOpcoes" component={LogoOpcoes} width={1700} height={1900} />
			<Still id="LogoZona" component={LogoZona} {...dim} />
		</>
	);
};
