import {criarVideo} from "./VideoGen";
import {BASE_VS_V2, OPCOES_VS, QUADROS_VS_V2} from "./cenasVictoriasV2";
import {comCtaOpcoes} from "./cenasKit";
import {COR} from "./base";
import vozTT from "./data/anonima_victoriassecret_v2_tt.json";
import voz from "./data/anonima_victoriassecret_v2_opc.json";

// Instagram, versão 2 (11/12/2026): história com tensão, 57,5 s, com as 3 opções no final.
export const FPS_VS_V2 = 30;
export const TOTAL_VS_V2 = Math.round(57.5 * FPS_VS_V2);

export const AnonimaVictoriasSecretV2 = criarVideo({
	voz,
	mp3: "voz/anonima_victoriassecret_v2_opc.mp3",
	quadros: QUADROS_VS_V2,
	palavrasPorFrase: [7, 14, 14, 15, 8, 10, 13, 6, 13, 15, 14, 11, 13],
	destaque: [
		["dessa", "empresa"],
		["britânica", "mentira"],
		["1980", "feminilidade"],
		["1982", "seis", "lojas"],
		["homens"],
		["elas"],
		["vivaldi", "bach"],
		["sonho"],
		["invenção", "estados", "unidos"],
		["dez", "vezes"],
		["7", "1", "bilhão", "800"],
		["6", "bilhões", "meio"],
		["comenta"],
	],
	total: 57.5,
	card: 3,
});

// TikTok, Parte 1: o MESMO vídeo, com o final trocado (opções + "A resposta está na Parte 2") e card até 62 s.
export const AnonimaVictoriasSecretV2TT = criarVideo({
	voz: vozTT,
	mp3: "voz/anonima_victoriassecret_v2_tt.mp3",
	quadros: comCtaOpcoes(BASE_VS_V2, OPCOES_VS, "parte2", {camisaCor: COR.coral}),
	palavrasPorFrase: [7, 14, 14, 15, 8, 10, 13, 6, 13, 15, 14, 11, 5, 6],
	destaque: [
		["dessa", "empresa"],
		["britânica", "mentira"],
		["1980", "feminilidade"],
		["1982", "seis", "lojas"],
		["homens"],
		["elas"],
		["vivaldi", "bach"],
		["sonho"],
		["invenção", "estados", "unidos"],
		["dez", "vezes"],
		["7", "1", "bilhão", "800"],
		["6", "bilhões", "meio"],
		["comenta"],
		["parte", "2"],
	],
	total: 62,
	card: 7,
});
