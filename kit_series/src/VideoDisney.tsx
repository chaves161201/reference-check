import {criarVideo} from "./VideoGen";
import {BASE_DISNEY_V2} from "./cenasDisney";
import voz from "./data/anonima_disney.json";

// Anônima | história 129 (Walt Disney / Mickey Mouse). Instagram, modelo novo (12/12/2026): hook direto na
// aposta, categoria escondida, sem as 3 opções. TikTok Parte 1 (mesmas cenas e voz) fica em VideoDisneyTT.tsx.

export const FPS_DISNEY_V2 = 30;
export const TOTAL_DISNEY_V2 = 56 * FPS_DISNEY_V2;

export const AnonimaDisneyV2 = criarVideo({
	voz,
	mp3: "voz/anonima_disney.mp3",
	quadros: BASE_DISNEY_V2,
	palavrasPorFrase: [12, 12, 7, 11, 15, 14, 11, 14, 10, 9, 15, 15, 9],
	destaque: [
		["ódio"],
		["garagem", "modesta"],
		["sucesso"],
		["distribuidora"],
		["todos", "direitos"],
		["contratou", "equipe"],
		["traído"],
		["novo", "personagem"],
		["ratos"],
		["repugnante"],
		["confiável"],
		["94", "bilhões"],
		["comenta"],
	],
	total: 56,
	card: 3,
});
