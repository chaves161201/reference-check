import React, {useMemo} from "react";
import {useCurrentFrame, interpolate} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import * as THREE from "three";

const Prediio: React.FC<{p: [number, number, number]; s: [number, number, number]; c: string}> = ({p, s, c}) => (
	<group position={p}>
		<mesh castShadow receiveShadow position={[0, s[1] / 2, 0]}>
			<boxGeometry args={s} />
			<meshToonMaterial color={c} />
		</mesh>
		<mesh scale={1.04} position={[0, s[1] / 2, 0]}>
			<boxGeometry args={s} />
			<meshBasicMaterial color="#14142B" side={THREE.BackSide} />
		</mesh>
		<mesh castShadow position={[0, s[1] + 0.4, 0]}>
			<coneGeometry args={[s[0] * 0.75, 0.9, 4]} />
			<meshToonMaterial color="#E8553D" />
		</mesh>
	</group>
);

const Carta: React.FC<{p: [number, number, number]; c: string}> = ({p, c}) => (
	<group position={p}>
		<mesh castShadow position={[0, 1, 0]}>
			<planeGeometry args={[1, 2]} />
			<meshToonMaterial color={c} side={THREE.DoubleSide} />
		</mesh>
		<mesh position={[0, 1, -0.01]} scale={1.08}>
			<planeGeometry args={[1, 2]} />
			<meshBasicMaterial color="#14142B" side={THREE.DoubleSide} />
		</mesh>
	</group>
);

export const Scene: React.FC = () => {
	const frame = useCurrentFrame();
	const items = useMemo(() => {
		const a: React.ReactNode[] = [];
		for (let i = 0; i < 250; i++) {
			const x = ((i % 25) - 12) * 3;
			const z = Math.floor(i / 25) * -4 - 3;
			a.push(<Prediio key={i} p={[x, 0, z]} s={[2, 1.5 + ((i * 7) % 5) * 0.8, 2]} c={["#FFE135", "#7FD1C7", "#F4B183", "#BFE6F2"][i % 4]} />);
		}
		return a;
	}, []);
	const camX = interpolate(frame, [0, 90], [-6, 6]);
	return (
		<ThreeCanvas width={1080} height={1920} shadows camera={{position: [camX, 5, 12], fov: 42}} onCreated={({camera}) => camera.lookAt(0, 1.5, 0)}>
			<color attach="background" args={["#BFE6F2"]} />
			<fog attach="fog" args={["#BFE6F2", 25, 70]} />
			<ambientLight intensity={0.8} />
			<directionalLight position={[10, 20, 10]} intensity={2} castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-40} shadow-camera-right={40} shadow-camera-top={40} shadow-camera-bottom={-40} />
			<mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
				<planeGeometry args={[200, 200]} />
				<meshToonMaterial color="#D9F0FF" />
			</mesh>
			{items}
			<Carta p={[-1, 0, 6]} c="#E8553D" />
			<Carta p={[1, 0, 6]} c="#14142B" />
		</ThreeCanvas>
	);
};
