import {Composition, Still} from "remotion";
import {H, W} from "./base";
import {FichaPersonagens} from "./cenas";
import {FPS, TOTAL_FRAMES} from "./roteiro";
import {PranchaA, PranchaB, QUADROS} from "./Storyboard";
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
			<Still id="PranchaA" component={PranchaA} width={1760} height={1960} />
			<Still id="PranchaB" component={PranchaB} width={1760} height={1960} />
			<Still id="LogoOpcoes" component={LogoOpcoes} width={1700} height={1900} />
			<Still id="LogoZona" component={LogoZona} {...dim} />
		</>
	);
};
