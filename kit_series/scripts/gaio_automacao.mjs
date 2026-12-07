// Cria (e publica) na Gaio a automação de comentário -> direct de UM post.
// Uso:
//   NODE_USE_ENV_PROXY=1 node scripts/gaio_automacao.mjs <slug> "<frase da legenda>" <resposta_direct.txt> [--publicar]
// Sem --publicar só valida (nada é criado). A chave vem do proxy da sessão (GAIO_API_KEY só fora da nuvem).
import {readFileSync} from "node:fs";
import {randomUUID} from "node:crypto";

const [slug, frase, arquivo, ...flags] = process.argv.slice(2);
const flag = flags.includes("--publicar") ? "--publicar" : "";
const ATUALIZAR = (flags.find((f) => f.startsWith("--atualizar=")) || "").split("=")[1];
if (!slug || !frase || !arquivo) {
	console.error('Uso: node scripts/gaio_automacao.mjs <slug> "<frase da legenda>" <resposta_direct.txt> [--publicar]');
	process.exit(1);
}
const PUBLICAR = flag === "--publicar" || !!ATUALIZAR;
const BASE = "https://api.gaio.social";
const KEY = process.env.GAIO_API_KEY || "proxy";
const LISTA = "Olha o direct";
const RESPOSTAS = [
	"Te mandei no direct! 📩",
	"Olha seu direct, a resposta já está lá! 👀",
	"Confere o direct, mandei pra você! 📬",
	"Resposta enviada no seu direct! 🎯",
	"Dá uma olhada no direct, já te respondi! 😉",
	"Mandei a resposta no direct, vai lá ver! 🔥",
	"Seu direct já tem a resposta! 📩",
	"Direct enviado! Vai lá conferir 👀",
	"Corre no direct, te contei tudo! 🏃",
];

const api = async (metodo, caminho, corpo, extra = {}) => {
	const r = await fetch(BASE + caminho, {
		method: metodo,
		headers: {
			Authorization: `Bearer ${KEY}`,
			"Content-Type": "application/json",
			...(metodo === "POST" || metodo === "PATCH" ? {"Idempotency-Key": randomUUID()} : {}),
			...extra,
		},
		body: corpo ? JSON.stringify(corpo) : undefined,
	});
	const txt = await r.text();
	let json;
	try {
		json = txt ? JSON.parse(txt) : null;
	} catch {
		json = txt;
	}
	return {status: r.status, json, etag: r.headers.get("etag")};
};
const falha = (msg, d) => {
	console.error("ERRO:", msg, d ? JSON.stringify(d, null, 1) : "");
	process.exit(2);
};

// 1. texto da resposta (uma mensagem só, até 1000 caracteres, sem chaves)
const texto = readFileSync(arquivo, "utf8").trim();
if (!texto) falha("resposta_direct vazia");
if (texto.length > 1000) falha(`resposta_direct tem ${texto.length} caracteres (máximo 1000 no Instagram)`);
if (texto.includes("----------")) falha("resposta_direct tem separador: precisa ser um bloco só");
if (/[{}]/.test(texto)) falha("resposta_direct tem chaves, que a Gaio lê como variável");

// 2. achar o post pela legenda
// lista os mais recentes e filtra aqui (a busca por texto da Gaio demora a indexar posts novos)
const busca = await api("GET", "/v1/instagram/posts?limit=30");
if (busca.status !== 200) falha("não consegui listar os posts", busca);
const achados = busca.json.data.filter((p) => (p.caption || "").includes(frase.replace(/…$/, "")));
if (achados.length !== 1) falha(`esperava 1 post com essa legenda, achei ${achados.length}`, busca.json.data.map((p) => ({id: p.id, caption: (p.caption || "").slice(0, 80), published_at: p.published_at})));
const post = achados[0];
console.log("Post:", post.id, "|", (post.caption || "").slice(0, 70), "|", post.published_at);

// 2b. não duplicar: se o post já tem automação publicada, parar (a não ser com --atualizar)
if (PUBLICAR && !ATUALIZAR) {
	const w = await api("GET", "/v1/workflows?limit=100&channel=instagram&trigger_event=comment&status=published");
	const ja = (w.json?.data || []).find((f) => (f.trigger.posts || []).some((p) => p.id === post.id));
	if (ja) {
		console.log("JÁ EXISTE automação publicada para este post:", ja.id, "-", ja.title);
		process.exit(0);
	}
}

// 3. lista de respostas públicas (cria uma vez, reaproveita)
const listas = await api("GET", "/v1/replies-lists");
if (listas.status !== 200) falha("não consegui listar as listas de respostas", listas);
let lista = listas.json.data.find((l) => l.name.toLowerCase() === LISTA.toLowerCase());
if (!lista && PUBLICAR) {
	const c = await api("POST", "/v1/replies-lists", {name: LISTA, replies: RESPOSTAS});
	if (c.status === 201) lista = c.json;
	else if (c.status === 409 && c.json?.context?.replies_list_id) lista = {id: c.json.context.replies_list_id};
	else falha("não criei a lista de respostas", c);
}
console.log("Lista de respostas:", lista ? lista.id : "(será criada ao publicar)");

// 4. etiqueta do post (evita mandar duas vezes para a mesma pessoa)
const tag = `${slug.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-respondido`;
const tags = await api("GET", "/v1/tags?limit=100");
let tagOk = tags.status === 200 && (tags.json.data || []).some((t) => t.name === tag);
if (!tagOk && PUBLICAR) {
	const c = await api("POST", "/v1/tags", {name: tag});
	if (c.status !== 201 && c.status !== 409) falha("não criei a etiqueta", c);
}

// 5. definição da automação (mesmo desenho da primeira automação feita à mão, a da Häagen-Dazs):
//   sem etiqueta -> é seguidor? sim: manda a história e etiqueta | não: pede para seguir, botão "Já segui!" volta a checar
const PEDIDO_SEGUIR = "Pra liberar a resposta no direct, me segue aqui e toca no botão. Se já segue, é só tocar 😉";
const gatilho = {
	events: ["comment"],
	match: "any",
	posts: [{type: "feed", id: post.id}],
	...(lista ? {replies_list_id: lista.id} : {}),
};
const configuracoes = {allow_concurrency: false, keep_run_in_progress: false, start_on_media: true};
const grafo = {
	nodes: {
		root: {type: "root", data: {next: ["n1"]}, position: {x: 0, y: 192.5}},
		n1: {
			type: "conditional",
			data: {field_type: "tag", field_name: tag, operator: "not_has_tag", next: ["n2", null]},
			position: {x: 566, y: 192.5},
		},
		n2: {
			type: "conditional",
			data: {field_type: "follower_status", field_name: "follower", operator: "is_follower", next: ["n3", "n5"]},
			position: {x: 1106, y: 0},
		},
		n3: {type: "message", data: {text: texto, next: ["n4"]}, position: {x: 1646, y: 0}},
		n4: {type: "tags", data: {operation: "add", tags: [tag], next: [null]}, position: {x: 2186, y: 0}},
		n5: {
			type: "buttons",
			data: {subtitle: PEDIDO_SEGUIR, buttons: [{id: "b1", title: "Já segui!"}], next: ["n2", null, null, "n6", null]},
			position: {x: 1646, y: 365},
		},
		// quem recebeu o pedido para seguir também ganha a etiqueta: se comentar de novo, não recebe nada outra vez
		n6: {type: "tags", data: {operation: "add", tags: [tag], next: [null]}, position: {x: 2186, y: 365}},
	},
};
const definicao = {channel: {type: "instagram"}, trigger: gatilho, graph: grafo};

const val = await api("POST", "/v1/workflows/validate", definicao);
console.log("Validação:", JSON.stringify(val.json));
// na simulação a etiqueta ainda não existe: esse erro é esperado
const erros = (val.json.errors || []).filter((e) => !(!PUBLICAR && !tagOk && e.code === "tag_not_found"));
if (val.status !== 200 || erros.length) falha("definição inválida", val.json);
if (!PUBLICAR) {
	console.log("Só validei. Rode com --publicar para criar e publicar.");
	process.exit(0);
}

// 6. criar (ou atualizar) e publicar
if (ATUALIZAR) {
	const atual = await api("GET", `/v1/workflows/${ATUALIZAR}`);
	if (atual.status !== 200) falha("não achei a automação para atualizar", atual);
	if (atual.json.trigger?.posts?.[0]?.id !== post.id) falha("a automação a atualizar é de outro post", atual.json.trigger);
	const up = await api("PATCH", `/v1/workflows/${ATUALIZAR}`, {trigger: gatilho, graph: grafo, settings: configuracoes}, {"If-Match": atual.etag});
	if (up.status !== 200) falha("não atualizei", up);
	const pub2 = await api("POST", `/v1/workflows/${ATUALIZAR}/publish`, undefined, {"If-Match": up.etag});
	if (pub2.status !== 200) falha("não publiquei a atualização", pub2);
	console.log("ATUALIZADA E PUBLICADA:", ATUALIZAR, "| status:", pub2.json.status);
	process.exit(0);
}
const criada = await api("POST", "/v1/workflows", {title: `${slug} (comentário para direct)`, ...definicao, settings: configuracoes});
if (criada.status !== 201) falha("não criei a automação", criada);
const pub = await api("POST", `/v1/workflows/${criada.json.id}/publish`, undefined, {"If-Match": criada.etag});
if (pub.status !== 200) falha("não publiquei", pub);
console.log("PUBLICADA:", criada.json.id, "| status:", pub.json.status, "| post:", post.id);
