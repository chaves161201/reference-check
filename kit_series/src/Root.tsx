import {Still} from "remotion";
import {H, W} from "./base";
import {FichaPersonagens} from "./cenas";
import {PranchaA, PranchaB, QUADROS} from "./Storyboard";

export const RemotionRoot: React.FC = () => {
	const dim = {width: W, height: H};
	return (
		<>
			<Still id="FichaPersonagens" component={FichaPersonagens} {...dim} />
			{QUADROS.map((q) => (
				<Still key={q.n} id={`Quadro${String(q.n).padStart(2, "0")}`} component={q.Cena} {...dim} />
			))}
			<Still id="PranchaA" component={PranchaA} width={1760} height={1960} />
			<Still id="PranchaB" component={PranchaB} width={1760} height={1960} />
		</>
	);
};
