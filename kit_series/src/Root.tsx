import {Composition, Still} from "remotion";
import {H, W} from "./base";
import {FichaPersonagens} from "./cenas";
import {FPS, TOTAL_FRAMES} from "./roteiro";
import {PranchaA, PranchaB, QUADROS, Prancha} from "./Storyboard";
import {QUADROS_EP18} from "./cenasEp18";
import {EstB1, EstB7, EstB13, EstC1, EstC7, EstC13, EstD1, EstD7, EstD13, PranchaEstilos} from "./estilos";
import {AnonimaEp} from "./VideoEp";
import {AnonimaEp18, FPS_EP18, TOTAL_EP18} from "./VideoEp18";
import {CapaAnonima, CapaAnonimaGrade, CapaV1, CapaV2, CapaV3, PranchaCapas} from "./Capas";
import {LogoOpcoes, LogoZona} from "./Logo";

export const RemotionRoot: React.FC = () => {
	const dim = {width: W, height: H};
	return (
		<>
			<Composition id="AnonimaEp" component={AnonimaEp} durationInFrames={TOTAL_FRAMES} fps={FPS} {...dim} />
			<Composition id="AnonimaEp18" component={AnonimaEp18} durationInFrames={TOTAL_EP18} fps={FPS_EP18} {...dim} />
			<Still id="CapaAnonima" component={CapaAnonima} {...dim} />
			<Still id="CapaAnonimaGrade" component={CapaAnonimaGrade} width={W} height={1350} />
			<Still id="CapaV1" component={CapaV1} {...dim} />
			<Still id="CapaV2" component={CapaV2} {...dim} />
			<Still id="CapaV3" component={CapaV3} {...dim} />
			<Still id="PranchaCapas" component={PranchaCapas} width={1800} height={780} />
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
			<Still id="Ep18Estilos" component={PranchaEstilos} width={1760} height={2500} />
			{[
				["EstB1", EstB1], ["EstB7", EstB7], ["EstB13", EstB13],
				["EstC1", EstC1], ["EstC7", EstC7], ["EstC13", EstC13],
				["EstD1", EstD1], ["EstD7", EstD7], ["EstD13", EstD13],
			].map(([id, C]) => (
				<Still key={id as string} id={id as string} component={C as React.FC} {...dim} />
			))}
			<Still id="PranchaA" component={PranchaA} width={1760} height={1960} />
			<Still id="PranchaB" component={PranchaB} width={1760} height={1960} />
			<Still id="LogoOpcoes" component={LogoOpcoes} width={1700} height={1900} />
			<Still id="LogoZona" component={LogoZona} {...dim} />
		</>
	);
};
