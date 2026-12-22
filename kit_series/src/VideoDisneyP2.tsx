import {criarVideo} from "./VideoGen";
import {QUADROS_DISNEY_P2V2} from "./cenasDisneyP2";
import voz from "./data/parte2_disney.json";

export const Parte2DisneyV2 = criarVideo({
	voz,
	mp3: "voz/parte2_disney.mp3",
	quadros: QUADROS_DISNEY_P2V2,
	palavrasPorFrase: [2, 18, 4, 13, 14, 12, 15, 12, 15, 14, 10, 14, 16, 12, 9],
	destaque: [
		["parte", "2"],
		["viagem", "trem"],
		["walt", "disney"],
		["mickey", "mouse"],
		["walter", "elias"],
		["estúdio", "animação"],
		["nova", "york"],
		["substituí-lo"],
		["kansas", "city"],
		["1928"],
		["íntegro", "divertido"],
		["perigosos"],
		["disney"],
		["empurrão"],
		["salva", "comenta"],
	],
});
