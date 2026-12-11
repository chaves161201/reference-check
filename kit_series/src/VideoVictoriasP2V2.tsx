import {criarVideo} from "./VideoGen";
import {QUADROS_VS_P2V2} from "./cenasVictoriasP2V2";
import voz from "./data/parte2_victoriassecret_v2.json";

// Parte 2 (TikTok). Voz acelerada 1,072x (ajuste de duração do manual, sem gerar de novo).
export const Parte2VictoriasSecretV2 = criarVideo({
	voz,
	mp3: "voz/parte2_victoriassecret_v2.mp3",
	quadros: QUADROS_VS_P2V2,
	palavrasPorFrase: [11, 10, 15, 10, 13, 11, 11, 11, 7, 15, 15, 18, 9],
	destaque: [
		["parte", "2", "britânica"],
		["victoria's", "secret", "leslie", "wexner"],
		["londres", "ohio"],
		["deixava"],
		["varejo", "seis", "lojas", "1982"],
		["dilema", "feminilidade"],
		["significava"],
		["sonho", "sedução", "magia"],
		["vivaldi", "beethoven", "bach"],
		["precisam", "desejam", "lingerie"],
		["desejam"],
		["desejo", "bilhões"],
		["salva", "comenta"],
	],
});
