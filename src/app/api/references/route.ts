import { NextRequest, NextResponse } from "next/server";
import type { ReferenceSearchRequest, ReferenceSearchResponse } from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";
import { excludeCurrentCoworkers } from "@/lib/filters";
import type { CompanyIdentifier, ReferenceCandidate } from "@/lib/linkedin-types";
import { extractCurrentCompany } from "@/lib/linkedin-types";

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

  // TODO: buscar perfil do candidato via HDW /linkedin/user
  // TODO: buscar candidatos a referencia via HDW /linkedin/search
  // TODO: enriquecer candidatos com /linkedin/user individual
  // TODO: classificar relacao via Claude API

  // Stub: quando a integracao estiver pronta, o fluxo sera:
  // 1. fetchCandidateProfile(body.linkedinUrl) -> CandidateProfile
  // 2. candidateCurrentCompany = extractCurrentCompany(profile.experience)
  // 3. rawReferences = searchReferences(profile, body.referenceType)
  // 4. { accepted } = excludeCurrentCoworkers(candidateCurrentCompany, rawReferences)  <-- OBRIGATORIO
  // 5. scored = scoreAndRank(accepted)
  // 6. return mapped ReferenceResult[]

  const stubCandidateCompany: CompanyIdentifier | null = null;
  const stubReferences: ReferenceCandidate[] = [];
  const { accepted } = excludeCurrentCoworkers(stubCandidateCompany, stubReferences);

  void accepted;

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return NextResponse.json({
    success: true,
    message: "Pesquisa real ainda não conectada. Integração em desenvolvimento.",
    data: [],
  } satisfies ReferenceSearchResponse);
}
