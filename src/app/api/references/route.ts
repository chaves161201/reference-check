import { NextRequest, NextResponse } from "next/server";
import type { ReferenceSearchRequest, ReferenceSearchResponse } from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";

export async function POST(request: NextRequest) {
  let body: ReferenceSearchRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Requisição inválida." } satisfies ReferenceSearchResponse,
      { status: 400 }
    );
  }

  const validation = validateLinkedInUrl(body.linkedinUrl);
  if (!validation.valid) {
    return NextResponse.json(
      { success: false, message: validation.error! } satisfies ReferenceSearchResponse,
      { status: 422 }
    );
  }

  const validTypes = ["ex-leaders", "peers", "all"];
  if (!validTypes.includes(body.referenceType)) {
    return NextResponse.json(
      { success: false, message: "Tipo de referência inválido." } satisfies ReferenceSearchResponse,
      { status: 422 }
    );
  }

  // TODO: integrar com HDW/Anysite para busca real de dados do LinkedIn
  // TODO: integrar com Claude API para análise de relações profissionais
  // TODO: integrar com banco de dados para cache e histórico

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return NextResponse.json({
    success: true,
    message: "Pesquisa real ainda não conectada. Integração em desenvolvimento.",
    data: [],
  } satisfies ReferenceSearchResponse);
}
