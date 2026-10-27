import { NextRequest, NextResponse } from "next/server";
import type { ReferenceSearchRequest, ReferenceSearchResponse } from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";
import { findReferences } from "@/lib/references";
import { AnysiteError } from "@/lib/anysite";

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

  try {
    const { profileName, results, limitations } = await findReferences(
      body.linkedinUrl.trim(),
      body.referenceType
    );

    if (results.length === 0) {
      return NextResponse.json({
        success: true,
        profileName,
        message:
          "Nenhuma referência encontrada com evidências suficientes para este perfil. " +
          "Isso pode acontecer quando o histórico profissional tem poucas informações públicas.",
        data: [],
        limitations,
      } satisfies ReferenceSearchResponse);
    }

    return NextResponse.json({
      success: true,
      profileName,
      message: `${results.length} pessoa(s) encontrada(s) com vínculo na mesma empresa.`,
      data: results,
      limitations,
    } satisfies ReferenceSearchResponse);
  } catch (err) {
    if (err instanceof AnysiteError) {
      return NextResponse.json(
        { success: false, message: err.message } satisfies ReferenceSearchResponse,
        { status: err.statusCode }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Erro inesperado ao processar a busca. Tente novamente.",
      } satisfies ReferenceSearchResponse,
      { status: 500 }
    );
  }
}
