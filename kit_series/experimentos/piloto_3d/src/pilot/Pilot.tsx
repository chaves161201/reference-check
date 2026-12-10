import React, {useMemo} from "react";
import * as THREE from "three";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useThree} from "@react-three/fiber";
import {EffectComposer, N8AO} from "@react-three/postprocessing";
import {BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode, HueSaturationEffect, VignetteEffect} from "postprocessing";
import {Card} from "./chars";
import {LensBlur} from "./lensblur";
import {CHAR} from "./shade";
import type {Outfit} from "./toon";

const OFFICE_BOY: Outfit = {jacket: "#F4EFE3", pants: "#34476E", boots: "#241726", hat: "hair", hair: "#4a2f1c", build: "adult", skin: "#ffffff", tie: "#E8553D"};

const boardTexture = () => {
	const c = document.createElement("canvas");
	c.width = 1024; c.height = 700;
	const g = c.getContext("2d")!;
	g.fillStyle = "#14142B"; g.fillRect(0, 0, 1024, 700);
	g.fillStyle = "#FFE135"; g.fillRect(0, 0, 1024, 150);
	g.fillStyle = "#14142B"; g.font = "bold 96px Impact, Oswald, sans-serif"; g.textAlign = "center";
	g.fillText("TABELA DE PREÇOS", 512, 112);
	const rows = ["FUSCA", "KOMBI", "VARIANT", "BRASÍLIA"];
	rows.forEach((r, i) => {
		const y = 230 + i * 118;
		g.fillStyle = "#F4EFE3"; g.font = "bold 70px Impact, sans-serif"; g.textAlign = "left"; g.fillText(r, 70, y);
		g.fillStyle = "#7FD1C7"; g.fillRect(560, y - 62, 400, 72);
		g.fillStyle = "#14142B"; g.font = "bold 64px Impact, sans-serif"; g.textAlign = "center"; g.fillText("$ $ $ $", 760, y - 6);
		g.fillStyle = "rgba(255,255,255,0.15)"; g.fillRect(60, y + 22, 904, 4);
	});
	const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
	return t;
};

const mat = (color: string) => new THREE.MeshLambertMaterial({color});

const buildSet = () => {
	const root = new THREE.Group();
	const add = (g: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number], s: [number, number, number] = [1, 1, 1], r: [number, number, number] = [0, 0, 0]) => {
		const mesh = new THREE.Mesh(g, m); mesh.position.set(...p); mesh.scale.set(...s); mesh.rotation.set(...r);
		mesh.castShadow = true; mesh.receiveShadow = true; root.add(mesh); return mesh;
	};
	// tabletop
	const ground = add(new THREE.PlaneGeometry(60, 40), mat("#E9CC9A"), [0, 0, 0], [1, 1, 1], [-Math.PI / 2, 0, 0]); ground.castShadow = false;
	// pavement strip
	add(new THREE.BoxGeometry(60, 0.08, 3.2), mat("#B7AE9F"), [0, 0.04, 4.2]);
	// building
	add(new THREE.BoxGeometry(9, 4.2, 1.2), mat("#F6E6C8"), [0, 2.1, -1.8]);
	add(new THREE.BoxGeometry(9.4, 0.35, 1.6), mat("#E8553D"), [0, 4.3, -1.7]);
	// awning stripes
	for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(1, 0.12, 1.4), mat(i % 2 ? "#F6E6C8" : "#E8553D"), [-4 + i, 3.1, -0.7], [1, 1, 1], [0.25, 0, 0]);
	// door + window
	add(new THREE.BoxGeometry(1.3, 2.4, 0.1), mat("#8B5E3C"), [-3, 1.2, -1.18]);
	add(new THREE.BoxGeometry(2, 1.3, 0.1), mat("#BFE6F2"), [-0.4, 1.7, -1.18]);
	// price board on the wall
	const board = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.3, 0.15), [mat("#14142B"), mat("#14142B"), mat("#14142B"), mat("#14142B"), new THREE.MeshBasicMaterial({map: boardTexture()}), mat("#14142B")]);
	board.position.set(2.6, 2.3, -1.12); board.castShadow = true; root.add(board);
	// toy car (beetle-like)
	const car = new THREE.Group(); car.position.set(-4.6, 0, 2.4); car.rotation.y = 0.35; root.add(car);
	const cadd = (g: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number], s: [number, number, number] = [1, 1, 1], r: [number, number, number] = [0, 0, 0]) => {
		const mesh = new THREE.Mesh(g, m); mesh.position.set(...p); mesh.scale.set(...s); mesh.rotation.set(...r); mesh.castShadow = true; mesh.receiveShadow = true; car.add(mesh);
	};
	cadd(new THREE.SphereGeometry(1, 32, 24), mat("#7FD1C7"), [0, 0.75, 0], [1.7, 0.7, 0.95]);
	cadd(new THREE.SphereGeometry(1, 32, 24), mat("#BFE6F2"), [-0.1, 1.2, 0], [0.9, 0.5, 0.78]);
	[[-1, 0.9], [1, 0.9], [-1, -0.9], [1, -0.9]].forEach(([x, z]) => cadd(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 24), mat("#14142B"), [x * 0.95, 0.32, z * 0.85], [1, 1, 1], [Math.PI / 2, 0, 0]));
	[0.35, -0.35].forEach((z) => cadd(new THREE.SphereGeometry(0.14, 16, 12), mat("#FFE135"), [1.62, 0.85, z]));
	// lamp post
	add(new THREE.CylinderGeometry(0.05, 0.07, 3, 12), mat("#14142B"), [5.2, 1.5, 3.4]);
	add(new THREE.SphereGeometry(0.22, 16, 12), new THREE.MeshBasicMaterial({color: "#FFE9A8"}), [5.2, 3.1, 3.4]);
	// bushes
	[[-6.2, -0.6], [6.2, -0.8], [4.8, 1.0]].forEach(([x, z]) => add(new THREE.SphereGeometry(0.6, 16, 12), mat("#8DBF6A"), [x, 0.5, z], [1.3, 0.9, 1]));
	return root;
};

const seg = (f: number, a: number, b: number) => Math.max(0, Math.min(1, (f - a) / (b - a)));
const word = <T,>(f: number, seq: [number, T][]) => { let e = seq[0][1]; for (const [at, x] of seq) if (f >= at) e = x; return e; };

const Inner: React.FC = () => {
	const f = useCurrentFrame();
	const {camera, scene} = useThree();
	const set = useMemo(() => { const s = buildSet(); scene.add(s); return s; }, [scene]);
	const boy = useMemo(() => new Card(scene, OFFICE_BOY, "none"), [scene]);
	const sun = useMemo(() => {
		const l = new THREE.DirectionalLight("#FFE2B0", 3.2);
		l.position.set(-8, 12, 9); l.target.position.set(0, 0, 0);
		l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 5; l.shadow.bias = -0.0004;
		Object.assign(l.shadow.camera, {left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 40});
		scene.add(l, l.target, new THREE.HemisphereLight("#BFE6F2", "#E9CC9A", 1.1));
		scene.background = new THREE.Color("#BFE6F2");
		return l;
	}, [scene]);
	const fx = useMemo(() => {
		const bloom = new BloomEffect({blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 6, radius: 0.7});
		return {lens: new LensBlur({maxCoC: 30, nearScale: 1.4}), bloom, tone: new ToneMappingEffect({mode: ToneMappingMode.NEUTRAL}), sat: new HueSaturationEffect({saturation: 0.25}), vig: new VignetteEffect({offset: 0.3, darkness: 0.45})};
	}, []);
	void set; void sun;

	// camera: high, looking down into the model, slow push-in with a small orbit
	const cam = camera as THREE.PerspectiveCamera;
	const t = seg(f, 0, 150);
	cam.position.set(interpolate(t, [0, 1], [-0.2, 1.8]), interpolate(t, [0, 1], [4.8, 3.9]), interpolate(t, [0, 1], [13.5, 11.2]));
	const target = new THREE.Vector3(interpolate(t, [0, 1], [0.6, 1.8]), interpolate(t, [0, 1], [1.9, 2.0]), 2.4);
	cam.lookAt(target);
	if (cam.fov !== 40) { cam.fov = 40; cam.updateProjectionMatrix(); }
	const fwd = new THREE.Vector3(); cam.getWorldDirection(fwd);
	fx.lens.cInf = 15;
	CHAR.uCharTint.value.set(1, 0.98, 0.95); CHAR.uCharShade.value = 0.9;

	// acting: walks in, stops, looks up at the board, gets the idea
	const walkK = seg(f, 0, 48), walking = f < 50;
	const x = interpolate(walkK, [0, 1], [-2.4, 0.9]);
	boy.draw({
		mode: walking ? "stroll" : "stand", phase: f / 14, prop: "letter", facing: 1, turn: walking ? 0.2 : 0.75, look: f > 56 ? 1 : 0,
		expr: word<any>(f, [[0, "neutral"], [54, "awe"], [96, "idea"]]),
		arm: f > 100 ? "fist" : undefined, armK: seg(f, 100, 112), lean: f > 54 && f < 96 ? -3 : 0, headTilt: f > 54 && f < 96 ? -7 : 0,
		blink: f % 74 > 70 ? 1 : 0, seed: 5, talk: 0,
	});
	boy.place(x, 3.3, cam, 0.85);
	fx.lens.focus = Math.max(0.3, new THREE.Vector3(x, 1.3, 3.3).sub(cam.position).dot(fwd));
	return (
		<EffectComposer multisampling={4} autoClear={false}>
			<>
				<N8AO aoRadius={0.9} distanceFalloff={0.6} intensity={2.2} aoSamples={16} denoiseSamples={8} denoiseRadius={8} halfRes={false} />
				<primitive object={fx.lens.pre} dispose={null} />
				<primitive object={fx.lens.main} dispose={null} />
				<primitive object={fx.bloom} dispose={null} />
				<primitive object={fx.tone} dispose={null} />
				<primitive object={fx.sat} dispose={null} />
				<primitive object={fx.vig} dispose={null} />
			</>
		</EffectComposer>
	);
};

export const Pilot: React.FC = () => (
	<AbsoluteFill style={{background: "#BFE6F2"}}>
		<ThreeCanvas width={1080} height={1920} shadows="soft" gl={{antialias: false, stencil: false, powerPreference: "high-performance"}} camera={{fov: 40, near: 0.1, far: 300}}>
			<Inner />
		</ThreeCanvas>
	</AbsoluteFill>
);
