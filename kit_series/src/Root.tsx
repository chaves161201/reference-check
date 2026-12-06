import {Still} from "remotion";
import {H, W} from "./base";
import {CenaBiblioteca, CenaSorveteria, CenaSupermercado, FichaPersonagens} from "./cenas";

export const RemotionRoot: React.FC = () => {
	const dim = {width: W, height: H};
	return (
		<>
			<Still id="FichaPersonagens" component={FichaPersonagens} {...dim} />
			<Still id="CenaSorveteria" component={CenaSorveteria} {...dim} />
			<Still id="CenaBiblioteca" component={CenaBiblioteca} {...dim} />
			<Still id="CenaSupermercado" component={CenaSupermercado} {...dim} />
		</>
	);
};
