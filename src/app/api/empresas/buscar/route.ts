import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/auth";
import { searchLinkedInCompanies } from "@/lib/hdw-client";
import { hdwEnabled } from "@/profile/manual";
import { searchCompanies } from "@/jobs/feed";
import { db } from "@/db";

/** Cache curto das buscas no LinkedIn, pra não gastar crédito nem tempo repetindo a mesma pesquisa. */
const cache = new Map<string, { at: number; hits: unknown[] }>();
const TTL = 10 * 60 * 1000;

/** Sugestões de empresa (páginas do LinkedIn pelo HDW) pro campo "Onde trabalharam juntos". Só pra quem está logado. */
export async function GET(req: NextRequest) {
  const session = await auth();
  if (!(session?.user as { id?: string } | undefined)?.id) return NextResponse.json({ error: "login" }, { status: 401 });
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim();
  // resposta instantânea: empresas que já usam o Trust Work
  if (req.nextUrl.searchParams.get("fonte") === "local") {
    if (q.length < 2) return NextResponse.json({ hits: [] });
    const local = await searchCompanies(db(), q);
    return NextResponse.json({ hits: local.slice(0, 4).map((c) => ({ name: c.name, slug: c.slug, logo: c.logoUrl, industry: null })) });
  }
  if (q.length < 3 || !hdwEnabled()) return NextResponse.json({ hits: [] });
  const key = q.toLowerCase();
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL) return NextResponse.json({ hits: hit.hits });
  try {
    const found = await searchLinkedInCompanies(q, 6);
    const hits = found.map((h) => ({ name: h.name, slug: h.slug, logo: h.logo, industry: h.industry }));
    cache.set(key, { at: Date.now(), hits });
    return NextResponse.json({ hits });
  } catch {
    return NextResponse.json({ hits: [] });
  }
}
