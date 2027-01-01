import { NextResponse, type NextRequest } from "next/server";
import { and, eq, inArray } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db";
import { experiences, referrals } from "@/db/schema";
import { hdwErrorMessage } from "@/lib/hdw-error";
import { validateLinkedInUrl } from "@/lib/validation";
import { chooseFetcher, hdwEnabled } from "@/profile/manual";
import { findOrCreateReferee } from "@/referrals/referee";
import { sameCompany } from "@/referrals/common-company";

/** Empresas em comum entre quem indica e a pessoa do link. Lê (e guarda) o perfil da pessoa uma vez. */
export async function GET(req: NextRequest) {
  const session = await auth();
  const me = (session?.user as { id?: string } | undefined)?.id;
  if (!me) return NextResponse.json({ error: "login" }, { status: 401 });
  const url = (req.nextUrl.searchParams.get("url") ?? "").trim();
  if (!validateLinkedInUrl(url).valid) return NextResponse.json({ status: "invalid" });
  if (!hdwEnabled()) return NextResponse.json({ status: "unknown" });
  try {
    const person = await findOrCreateReferee(db(), url, chooseFetcher({}));
    if (person.id === me) return NextResponse.json({ status: "self" });
    const [dup] = await db().select({ id: referrals.id }).from(referrals).where(and(eq(referrals.referrerId, me), eq(referrals.refereeId, person.id)));
    if (dup) return NextResponse.json({ status: "duplicate", name: person.name });
    const rows = await db().select().from(experiences).where(inArray(experiences.userId, [me, person.id]));
    const mine = [...new Set(rows.filter((r) => r.userId === me).map((r) => r.companyName))];
    const theirs = rows.filter((r) => r.userId === person.id).map((r) => r.companyName);
    if (!mine.length || !theirs.length) return NextResponse.json({ status: "unknown", name: person.name });
    const companies = mine.filter((m) => theirs.some((t) => sameCompany(m, t)));
    return NextResponse.json({ status: companies.length ? "common" : "none", name: person.name, companies });
  } catch (e) {
    return NextResponse.json({ status: "error", message: hdwErrorMessage(e) });
  }
}
