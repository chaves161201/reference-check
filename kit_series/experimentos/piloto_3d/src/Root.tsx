import React from "react";
import {Composition} from "remotion";
import {Scene} from "./Scene";
import {Pilot} from "./pilot/Pilot";
export const Root: React.FC = () => (
	<>
		<Composition id="Teste3D" component={Scene} durationInFrames={90} fps={30} width={1080} height={1920} />
		<Composition id="PilotoLocaliza" component={Pilot} durationInFrames={150} fps={30} width={1080} height={1920} />
	</>
);
