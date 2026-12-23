import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/auth";
import { searchLinkedInCompanies } from "@/lib/hdw-client";
import { hdwEnabled } from "@/profile/manual";

/** Sugestões de empresa (páginas do LinkedIn pelo HDW) pro campo "Onde trabalharam juntos". Só pra quem está logado. */
export async function GET(req: NextRequest) {
  const session = await auth();
  if (!(session?.user as { id?: string } | undefined)?.id) return NextResponse.json({ error: "login" }, { status: 401 });
  const q = (req.nextUrl.searchParams.get("q") ?? "").trim();
  if (q.length < 3 || !hdwEnabled()) return NextResponse.json({ hits: [] });
  try {
    const hits = await searchLinkedInCompanies(q, 6);
    return NextResponse.json({ hits: hits.map((h) => ({ name: h.name, slug: h.slug, logo: h.logo, industry: h.industry })) });
  } catch {
    return NextResponse.json({ hits: [] });
  }
}
