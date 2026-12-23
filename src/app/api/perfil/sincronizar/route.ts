import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db";
import { hdwProfileToCandidateProfile } from "@/lib/discovery";
import { fetchProfileExact, HdwError } from "@/lib/hdw-client";
import { validateLinkedInUrl } from "@/lib/validation";
import { syncProfile } from "@/profile/sync";

export async function POST(req: Request) {
  const session = await auth();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) return NextResponse.json({ error: "Faça login." }, { status: 401 });

  const { linkedinUrl } = (await req.json().catch(() => ({}))) as {
    linkedinUrl?: string;
  };
  const v = validateLinkedInUrl(linkedinUrl ?? "");
  if (!v.valid) {
    return NextResponse.json({ error: "Link do LinkedIn inválido." }, { status: 400 });
  }
  try {
    const result = await syncProfile(db(), userId, linkedinUrl!, async (url) =>
      hdwProfileToCandidateProfile(await fetchProfileExact(url)),
    );
    return NextResponse.json(result);
  } catch (e) {
    if (e instanceof HdwError && e.status === 404) {
      return NextResponse.json({ error: "Perfil não encontrado." }, { status: 404 });
    }
    return NextResponse.json({ error: "Não foi possível sincronizar agora." }, { status: 502 });
  }
}
