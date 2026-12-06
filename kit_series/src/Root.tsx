import {Still} from "remotion";
import {H, W} from "./base";
import {FichaCard, FichaCTA, FichaFrase, FichaHook, FichaPaleta, FichaZona} from "./Ficha";

export const RemotionRoot: React.FC = () => {
	const dim = {width: W, height: H};
	return (
		<>
			<Still id="FichaPaleta" component={FichaPaleta} {...dim} />
			<Still id="FichaHook" component={FichaHook} {...dim} />
			<Still id="FichaFrase" component={FichaFrase} {...dim} />
			<Still id="FichaCTA" component={FichaCTA} {...dim} />
			<Still id="FichaCard" component={FichaCard} {...dim} />
			<Still id="FichaZona" component={FichaZona} {...dim} />
		</>
	);
};
