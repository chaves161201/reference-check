import {criarVideo} from "./VideoGen";
import {QUADROS_GATES_P2} from "./cenasGatesP2";
import voz from "./data/parte2_gates.json";

// Bill Gates / Microsoft / IBM (história 144), Parte 2. Voz desacelerada em 0,9315x (AJUSTE DE
// DURAÇÃO) para cair no alvo de 52-56,5s (ficou em 55,538 s). card = 62 - (55,538 + 0,5 + 0,3) =
// 5,662 -> 5,5 s.
export const FPS_GATES_P2 = 30;
export const TOTAL_GATES_P2 = 62 * FPS_GATES_P2;

export const Parte2Gates = criarVideo({
	voz,
	mp3: "voz/parte2_gates.mp3",
	quadros: QUADROS_GATES_P2,
	total: 62,
	card: 5.5,
	palavrasPorFrase: [9, 11, 16, 17, 3, 17, 5, 17, 17, 10, 16, 10, 9],
	destaque: [
		["ganhou", "duas", "vezes"],
		["bill", "gates"],
		["apple"],
		["perfeito"],
		["nada"],
		["recusou"],
		["ibm"],
		["software"],
		["ms-dos"],
		["maiores", "erros", "estratégicos"],
		["microsoft"],
		["4", "trilhões"],
		["salva", "comenta"],
	],
});
