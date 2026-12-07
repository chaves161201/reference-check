// Lista os posts recentes do Instagram que ainda NÃO têm automação de comentário publicada na Gaio.
// Uso: NODE_USE_ENV_PROXY=1 node scripts/gaio_pendentes.mjs [horas=48]
const HORAS = Number(process.argv[2] || 48);
const BASE = "https://api.gaio.social";
const KEY = process.env.GAIO_API_KEY || "proxy";
const get = async (c) => {
	const r = await fetch(BASE + c, {headers: {Authorization: `Bearer ${KEY}`}});
	if (!r.ok) throw new Error(`${c} -> ${r.status} ${await r.text()}`);
	return r.json();
};
const posts = (await get("/v1/instagram/posts?limit=30")).data;
const cobertos = new Set();
let cursor = "";
do {
	const w = await get(`/v1/workflows?limit=100&channel=instagram&trigger_event=comment${cursor ? `&cursor=${cursor}` : ""}`);
	for (const f of w.data) if (f.status === "published") for (const p of f.trigger.posts || []) cobertos.add(p.id);
	cursor = w.next_cursor || "";
} while (cursor);
const desde = Date.now() - HORAS * 3600 * 1000;
const pendentes = posts
	.filter((p) => p.published_at && Date.parse(p.published_at) >= desde && (process.env.GAIO_IGNORAR_COBERTOS || !cobertos.has(p.id)))
	.map((p) => ({id: p.id, published_at: p.published_at, is_reel: p.is_reel, inicio_legenda: (p.caption || "").split("\n")[0].replace(/…$/, "").slice(0, 80)}));
console.log(JSON.stringify(pendentes, null, 1));
