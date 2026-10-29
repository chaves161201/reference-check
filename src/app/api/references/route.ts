import { NextRequest, NextResponse } from "next/server";
import type {
  ReferenceSearchRequest,
  ReferenceSearchResponse,
  ReferenceResult,
} from "@/lib/types";
import { validateLinkedInUrl } from "@/lib/validation";
import { runPipeline, type ScoredReference } from "@/lib/pipeline";
import {
  hdwProfileToCandidateProfile,
  apiResponseToReferenceCandidate,
} from "@/lib/discovery";
import { fetchProfile, searchByCompany, HdwError } from "@/lib/hdw-client";
import type { ExperienceEntry } from "@/lib/linkedin-types";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = Number(process.env.RATE_LIMIT) || 5;
export const ipBuckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const bucket = ipBuckets.get(ip);
  if (!bucket || now > bucket.resetAt) {
    ipBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  bucket.count++;
  return bucket.count > RATE_MAX_REQUESTS;
}

function extractTargetCompanyUrn(
  experience: ExperienceEntry[],
  currentCompanyUrn: string | null,
): string | null {
  const previous = experience.find(
    (e) =>
      e.endDate !== null &&
      e.company.urn !== "" &&
      e.company.urn !== currentCompanyUrn,
  );
  return previous?.company.urn ?? null;
}

function scoredToResult(sr: ScoredReference): ReferenceResult {
  return {
    id: sr.candidate.urn || sr.candidate.url,
    name: sr.candidate.name,
    role: sr.relationship.referenceRole || "",
    company: sr.relationship.sharedCompany || "",
    relationship: sr.relationship.type,
    period:
      sr.relationship.overlapMonths > 0
        ? `${sr.relationship.overlapMonths} meses de sobreposição`
        : "",
    linkedinUrl: sr.candidate.url || undefined,
    score: sr.score,
    overlapMonths: sr.relationship.overlapMonths,
    seniorityLevel: sr.relationship.seniorityLevel,
    reasoning: sr.relationship.reasoning,
  };
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        success: false,
        message: "Muitas requisições. Tente novamente em 1 minuto.",
      } satisfies ReferenceSearchResponse,
      { status: 429 },
    );
  }

  let body: ReferenceSearchRequest;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        message: "Requisição inválida.",
      } satisfies ReferenceSearchResponse,
      { status: 400 },
    );
  }

  const validation = validateLinkedInUrl(body.linkedinUrl);
  if (!validation.valid) {
    return NextResponse.json(
      {
        success: false,
        message: validation.error!,
      } satisfies ReferenceSearchResponse,
      { status: 422 },
    );
  }

  const validTypes = ["ex-leaders", "peers", "all"];
  if (!validTypes.includes(body.referenceType)) {
    return NextResponse.json(
      {
        success: false,
        message: "Tipo de referência inválido.",
      } satisfies ReferenceSearchResponse,
      { status: 422 },
    );
  }

  try {
    const hdwProfile = await fetchProfile(body.linkedinUrl);
    const candidate = hdwProfileToCandidateProfile(hdwProfile);

    const targetCompanyUrn = extractTargetCompanyUrn(
      candidate.experience,
      candidate.currentCompany?.urn ?? null,
    );
    if (!targetCompanyUrn) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Nenhuma empresa anterior encontrada no perfil. Necessário pelo menos uma experiência encerrada com URN.",
        } satisfies ReferenceSearchResponse,
        { status: 422 },
      );
    }

    const companyIdNumeric = targetCompanyUrn.replace("company:", "");
    const hdwResults = await searchByCompany(companyIdNumeric);
    const references = hdwResults.map(apiResponseToReferenceCandidate);

    const pipelineResult = runPipeline(
      candidate,
      references,
      targetCompanyUrn,
    );

    let scored = pipelineResult.scored;
    if (body.referenceType === "ex-leaders") {
      scored = scored.filter(
        (s) => s.relationship.type === "possible_leadership",
      );
    } else if (body.referenceType === "peers") {
      scored = scored.filter(
        (s) => s.relationship.type === "operational_overlap",
      );
    }

    const targetCompanyName =
      candidate.experience.find((e) => e.company.urn === targetCompanyUrn)
        ?.company.name ?? companyIdNumeric;

    const results = scored.map(scoredToResult);

    return NextResponse.json({
      success: true,
      message: `${results.length} referência(s) encontrada(s).`,
      data: results,
      meta: {
        candidateName: candidate.name,
        targetCompany: targetCompanyName,
        totalFound: hdwResults.length,
        excluded: pipelineResult.excluded.length,
        filteredByOverlap: pipelineResult.filteredByOverlap.length,
      },
    } satisfies ReferenceSearchResponse);
  } catch (error) {
    if (error instanceof HdwError) {
      const status = error.status >= 400 && error.status < 600 ? error.status : 502;
      return NextResponse.json(
        {
          success: false,
          message: `Erro na API de dados: ${error.message}`,
        } satisfies ReferenceSearchResponse,
        { status },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Erro interno ao processar a busca.",
      } satisfies ReferenceSearchResponse,
      { status: 500 },
    );
  }
}
