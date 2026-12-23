import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/auth";
import { analyzeWithClaude } from "@/referrals/grade-text";

/** Análise do texto da indicação enquanto a pessoa escreve. Só logado, e com intervalo mínimo por pessoa. */
const last = new Map<string, number>();

export async function POST(req: NextRequest) {
  const session = await auth();
  const uid = (session?.user as { id?: string } | undefined)?.id;
  if (!uid) return NextResponse.json({ error: "login" }, { status: 401 });
  const now = Date.now();
  if (now - (last.get(uid) ?? 0) < 1500) return NextResponse.json({ analysis: null, wait: true });
  last.set(uid, now);
  const { text } = (await req.json().catch(() => ({}))) as { text?: string };
  if (!text || text.trim().length < 40) return NextResponse.json({ analysis: null });
  const r = await analyzeWithClaude(text.trim());
  if (!r.analysis) console.error("analise-ia:", r.reason);
  const admin = (process.env.ADMIN_EMAILS ?? "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean).includes(String((session?.user as { email?: string } | undefined)?.email ?? "").toLowerCase());
  return NextResponse.json({ analysis: r.analysis, ...(admin && r.reason ? { reason: r.reason } : {}) });
}
